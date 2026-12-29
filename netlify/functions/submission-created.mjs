// Netlify runs this automatically for every form submission it accepts (spam-flagged
// submissions never trigger it). Rental-analysis leads are forwarded to n8n, which creates
// the owner lead in BoomCRM for Robert (workflow "MPM · Website Owner Leads → Boom").
// The secret lives only in the Netlify env var MPM_LEAD_HOOK_SECRET (production context);
// the same value is checked in the n8n workflow, so change both together.
// Netlify's own email notifications to Noah and Robert are unaffected by anything here.

const HOOK_URL = 'https://mcbrideteam.app.n8n.cloud/webhook/mpm-website-owner-lead';
const FORMS = new Set(['rental-analysis']);

const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

export const handler = async (event) => {
  let payload;
  try {
    payload = JSON.parse(event.body || '{}').payload || {};
  } catch (err) {
    console.error('submission-created: could not parse event body', err);
    return { statusCode: 200, body: 'ignored' };
  }

  const form = payload.form_name || (payload.data && payload.data['form-name']) || '';
  if (!FORMS.has(form)) return { statusCode: 200, body: 'not forwarded' };

  const secret = process.env.MPM_LEAD_HOOK_SECRET;
  if (!secret) {
    console.warn('submission-created: MPM_LEAD_HOOK_SECRET is not set in this context; lead not sent to Boom');
    return { statusCode: 200, body: 'no secret' };
  }

  const body = JSON.stringify({ payload });
  for (let attempt = 1; attempt <= 3; attempt += 1) {
    try {
      const res = await fetch(HOOK_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'X-MPM-Secret': secret },
        body,
        signal: AbortSignal.timeout(2500),
      });
      if (res.ok) return { statusCode: 200, body: 'forwarded' };
      console.error(`submission-created: n8n answered ${res.status} (attempt ${attempt}) for submission ${payload.id}`);
    } catch (err) {
      console.error(`submission-created: n8n unreachable (attempt ${attempt}) for submission ${payload.id}`, err);
    }
    if (attempt < 3) await sleep(attempt * 700);
  }
  return { statusCode: 200, body: 'forward failed' };
};
