#!/usr/bin/env python3
"""Render McBride Brand Studio templates headlessly: the same drawing code as the editable studio, no browser window.

    python3 render.py job.json out/            # writes out/<task id>.jpg (or .png) and out/manifest.json

Job file:
    {"tasks": [{"id": "2026-12-15-pm-rental",  "n": 26,
                "fields": {"Inquiry": "...", "Location": "Evans, GA", "Rent": "$1,850", "Details": "...", "Label": "For rent"},
                "photos": [{"path": "photos/front.jpg", "x": 0.5, "y": 0.45, "z": 1}],
                "logo": "Gold", "firm": "", "type": "jpg", "proof": false}]}

Rules enforced for every task that is not a proof (proof: true stamps the image and allows sample content):
  - every field the template has is given, and none still holds a [bracketed] blank;
  - every photo slot is given a real file (a sample photo from the studio never reaches a live post);
  - PM logo is Blue, Gold, White (or Original on 26-41).
Photo paths are relative to the job file. Python standard library plus Pillow; Chrome or Chromium on the machine.
Used by: the PM studio on GitHub Actions (look "template"), the Team engine, and the C&C routine. See README.md.
"""
import base64, html, io, json, os, re, shutil, subprocess, sys, tempfile

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, HERE)
import build  # noqa: E402


class RenderError(Exception):
    pass


# Every face in assets/fonts.css, so each one loads before painting starts.
FONT_FACES = [('Montserrat', 'normal', w) for w in (500, 600, 700, 800)] + [('Open Sans', 'normal', 400), ('Open Sans', 'normal', 600),
              ('Fraunces', 'normal', 400), ('Fraunces', 'italic', 400), ('Instrument Serif', 'normal', 400), ('Instrument Serif', 'italic', 400),
              ('Nunito Sans', 'normal', 500), ('Nunito Sans', 'normal', 600), ('Nunito Sans', 'normal', 700), ('Nunito Sans', 'italic', 400),
              ('Libre Caslon Display', 'normal', 400), ('Bodoni Moda', 'normal', 400), ('Bodoni Moda', 'italic', 400), ('Caveat', 'normal', 500)]


def chrome():
    for c in (os.environ.get('CHROME'), shutil.which('google-chrome'), shutil.which('google-chrome-stable'), shutil.which('chromium'),
              shutil.which('chromium-browser'), '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome'):
        if c and os.path.exists(c):
            return c
    raise RenderError('No Chrome found. Set CHROME=/path/to/chrome')


def photo_url(path, max_side=2400, quality=88):
    from PIL import Image, ImageOps
    im = ImageOps.exif_transpose(Image.open(path))   # honors phone rotation; the re-encode drops EXIF and GPS
    im.thumbnail((max_side, max_side))
    if im.mode not in ('RGB', 'RGBA'):
        im = im.convert('RGB')
    buf = io.BytesIO()
    im.save(buf, 'WEBP', quality=quality, method=4)
    return 'data:image/webp;base64,' + base64.b64encode(buf.getvalue()).decode()


def check(task, t):
    """Return a list of problems; an empty list means the task can render as a live piece."""
    if task.get('proof'):
        return []
    bad = []
    given = task.get('fields') or {}
    for k in t['fields']:
        if k not in given:
            bad.append(f'field "{k}" is missing (live pieces never fall back to sample text)')
        elif re.search(r'\[[^\]]*\]', str(given[k])):
            bad.append(f'field "{k}" still holds a blank: {given[k]}')
    for k in given:
        if k not in t['fields']:
            bad.append(f'template {t["n"]:02d} has no field "{k}"')
    ph = task.get('photos') or []
    for i in range(len(t['pics'])):
        if i >= len(ph) or not (ph[i] or {}).get('path'):
            bad.append(f'photo slot {i + 1} is missing (live pieces never use the sample photo)')
    if t['b'] == 1 and task.get('logo') and task['logo'] not in ('Blue', 'Gold', 'White', 'Original'):
        bad.append('logo must be Blue, Gold, White, or Original')
    if t['b'] == 1 and task.get('logo') == 'Original' and t['n'] >= 59:
        bad.append('59-70 have no Original logo; use Blue, Gold, or White')
    return bad


def render(tasks, out_dir, base_dir='.', timeout=300):
    """Render tasks into out_dir. Returns the manifest list (one entry per task, with status, file, and warnings)."""
    ts = build.registry()
    by_n = {t['n']: t for t in ts}
    os.makedirs(out_dir, exist_ok=True)
    manifest, todo, assets = [], [], {}
    for task in tasks:
        tid = str(task.get('id', ''))
        entry = {'id': tid, 'n': task.get('n')}
        t = by_n.get(task.get('n'))
        problems = ['unknown template number'] if not t else check(task, t)
        if not re.fullmatch(r'[A-Za-z0-9._-]{2,90}', tid):
            problems.append('task id must be letters, numbers, dot, dash, or underscore')
        if problems:
            entry.update(status='error', error='; '.join(problems))
            manifest.append(entry)
            continue
        photos = []
        for i, p in enumerate(task.get('photos') or []):
            if p and p.get('path'):
                key = f'job-{tid}-{i}'
                src = p['path'] if os.path.isabs(p['path']) else os.path.join(base_dir, p['path'])
                if not os.path.exists(src):
                    entry.update(status='error', error=f'photo not found: {p["path"]}')
                    break
                assets[key] = photo_url(src)
                photos.append({'src': key, **{k: p[k] for k in ('x', 'y', 'z') if k in p}})
            else:
                photos.append(None)
        if entry.get('status') == 'error':
            manifest.append(entry)
            continue
        for k in build.needed_keys([t]):
            if k in t['pics'] and not task.get('proof') and all(ph for ph in photos):
                continue   # live piece: the sample photo is not even loaded
            assets.setdefault(k, build.data_url(k))
        todo.append({'id': tid, 'n': t['n'], 'fields': task.get('fields') or {}, 'photos': photos, 'logo': task.get('logo'),
                     'firm': task.get('firm') or '', 'proof': bool(task.get('proof')), 'type': task.get('type', 'jpg'),
                     'scale': task.get('scale', 1), 'imprint': bool(task.get('imprint'))})
        manifest.append(entry)
    if todo:
        results = _run_chrome({'assets': assets, 'tasks': todo}, [t for t in ts if t['n'] in {x['n'] for x in todo}], timeout)
        by_id = {r['id']: r for r in results}
        for entry in manifest:
            r = by_id.get(entry['id'])
            if not r or entry.get('status'):
                continue
            if r.get('error'):
                entry.update(status='error', error=r['error'])
                continue
            head, b64 = r['data'].split(',', 1)
            ext = 'png' if 'png' in head else 'jpg'
            path = os.path.join(out_dir, f"{entry['id']}.{ext}")
            open(path, 'wb').write(base64.b64decode(b64))
            entry.update(status='ok' if not r['warnings'] else 'warn', file=path, size=[r['w'], r['h']],
                         warnings=[f'text shrank to fit, shorten it: {w}' for w in r['warnings']])
    return manifest


def _run_chrome(job, ts, timeout):
    work = tempfile.mkdtemp(prefix='brandstudio-')
    try:
        page = os.path.join(work, 'render.html')
        fonts = open(os.path.join(build.ASSETS, 'fonts.css')).read()
        sample = ''.join(f'<span style="font:{st} {wt} 20px \'{fam}\'">Aa Bb 0123 McBRIDE ’ “ ” · /</span>'
                         for fam, st, wt in FONT_FACES)
        imgs = ''.join(f'<img data-key="{k}" src="{v}">' for k, v in job['assets'].items())
        tasks = json.dumps(job['tasks']).replace('</', '<\\/')
        open(page, 'w').write('<!doctype html><html><head><meta charset="utf-8"><style>' + fonts + '</style></head><body>'
                              + '<div style="position:absolute;left:-5000px;top:0;width:4000px">' + sample + imgs + '</div><script>'
                              + build.core_js(ts) + '\n' + open(os.path.join(build.SRC, 'render.js')).read()
                              + '\naddEventListener("load",()=>{try{renderJob({tasks:' + tasks + '})}catch(e){document.body.textContent="RENDER-FAILED "+e}})'
                              + '</script></body></html>')
        cmd = [chrome(), '--headless=new', '--disable-gpu', '--no-sandbox', '--hide-scrollbars', '--no-first-run', '--disable-extensions',
               f'--user-data-dir={os.path.join(work, "profile")}', '--virtual-time-budget=120000', '--dump-dom', 'file://' + page]
        pr = subprocess.run(cmd, capture_output=True, timeout=timeout)
        dom = pr.stdout.decode('utf8', 'replace')
        m = re.search(r'<pre id="result">(.*?)</pre>', dom, re.S)
        if not m:
            raise RenderError('Chrome returned no result: ' + (re.sub(r'<[^>]+>', ' ', dom)[-300:].strip() or pr.stderr.decode()[-300:]))
        res = json.loads(html.unescape(m.group(1)))
        if res['fonts']:
            raise RenderError('fonts not loaded before painting: ' + ', '.join(res['fonts']))
        return res['results']
    finally:
        shutil.rmtree(work, ignore_errors=True)


if __name__ == '__main__':
    if len(sys.argv) < 3:
        raise SystemExit(__doc__)
    job_path, out = sys.argv[1], sys.argv[2]
    job = json.load(open(job_path))
    res = render(job['tasks'], out, os.path.dirname(os.path.abspath(job_path)))
    json.dump(res, open(os.path.join(out, 'manifest.json'), 'w'), indent=1)
    for r in res:
        print(r['status'].ljust(5), r['id'], r.get('file', ''), r.get('error', ''), '; '.join(r.get('warnings', [])))
    sys.exit(1 if any(r['status'] == 'error' for r in res) else 0)
