// Headless runner: paints a job with the same code the studio uses and leaves the images in <pre id="result">.
// Driven by render.py through Chrome --dump-dom. Job: {assets:{key:dataURL}, tasks:[{id,n,fields,photos,logo,firm,proof,type,scale,imprint}]}
// Images arrive as <img data-key> tags and fonts through a hidden sample line, so both are loaded before the load event;
// painting is synchronous, so Chrome's --dump-dom sees the result.
function renderJob(job){
 for(const el of document.querySelectorAll('img[data-key]'))images[el.dataset.key]=el
 const missingFonts=[...document.fonts].filter(f=>f.status!=='loaded').map(f=>f.family+' '+f.style+' '+f.weight)
 const out=[]
 for(const task of job.tasks){
  const t=catalog.find(c=>NUM[c.id]===task.n)
  if(!t){out.push({id:task.id,n:task.n,error:'no template numbered '+task.n});continue}
  const st={fields:task.fields||{},photos:(task.photos||[]).map(p=>p?{...p}:{}),logo:task.logo,firm:task.firm,imprint:!!task.imprint}
  try{
   const cv=document.createElement('canvas'),warnings=paint(cv,t,st,task.scale||1)
   if(task.proof){const c=cv.getContext('2d'),s=cv.width/t.w;c.fillStyle='#17191bea';c.fillRect(0,0,cv.width,50*s);c.fillStyle='#fff';c.font='600 '+Math.round(22*s)+'px Montserrat';c.textAlign='center';c.fillText('DESIGN PROOF    /    SAMPLE CONTENT',cv.width/2,34*s)}
   const png=task.type==='png'||!!task.imprint
   out.push({id:task.id,n:task.n,w:cv.width,h:cv.height,warnings,data:cv.toDataURL(png?'image/png':'image/jpeg',.92)})
  }catch(e){out.push({id:task.id,n:task.n,error:String(e&&e.message||e)})}
 }
 const pre=document.createElement('pre');pre.id='result';pre.textContent=JSON.stringify({fonts:missingFonts,results:out});document.body.replaceChildren(pre)
}
