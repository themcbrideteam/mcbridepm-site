const N='#060644',G='#B2995A',W='#FFFFFF',I='#F6F3EB',K='#152439',H='#304939',S='#779774',P='#F5DFDC',B='#A9BDD2',C='#FFF9F0',R='#964b5c',M='Montserrat',O='Open Sans',F='Fraunces',U='Nunito Sans',L='Libre Caslon Display',J='Instrument Serif',A='Caveat',D='Bodoni Moda',Y='#ead59e';
const brands=['The McBride Team','McBride Property Management','Cuddles & Carriages'];
// GREC 520-1-.09: Team pieces carry the registered firm name and a broker phone (social-media-playbook.md). Edit here, nowhere else.
const TEAM_FIRM='CENTURY 21 MAGNOLIA    /    706.701.5940',TEAM_FIRM_SHORT='Century 21 Magnolia    /    706.701.5940';
const formats={Feed:[1080,1350],Story:[1080,1920],Wide:[1920,1080],Print:[1800,1200],Merch:[1500,1500],Photo:[1200,900],Tag:[900,1500],Sign:[2400,1800]};
const titles={Feed:'Feed',Story:'Story / Reel cover',Wide:'YouTube thumbnail',Print:'6 × 4 in card',Merch:'Merch mockup',Photo:'Google photo',Tag:'3 × 5 in tag',Sign:'24 × 18 in sign study'};
const catalog=[];
function add(b,id,name,group,fields,pics,format='Feed',tip=''){
 let [w,h]=formats[format];catalog.push({b,id,name,group,fields,pics,format,w,h,tip})
}
//@@REGISTRY@@
const shop='CUDDLES & CARRIAGES',ev='EVANS, GEORGIA',site='CUDDLESANDCARRIAGES.COM'
const pmNew=["soon", "inside", "tourpm", "services", "estimate", "pollpm", "welcomehome", "keysready", "referral", "letsign", "pmhood", "pmtote"],pmDefaults={"soon": "Blue", "inside": "White", "tourpm": "Gold", "services": "Blue", "estimate": "Gold", "pollpm": "White", "welcomehome": "Blue", "keysready": "Gold", "referral": "White", "letsign": "Blue", "pmhood": "Gold", "pmtote": "Blue"};
const images={};
function paint(canvas,t,state={},scale=1){
const {b,id,w,h}=t,v={...t.fields,...state.fields},pics=state.photos||[],warnings=[],ctx=canvas.getContext('2d');
canvas.width=Math.round(w*scale);canvas.height=Math.round(h*scale);ctx.scale(canvas.width/w,canvas.height/h);ctx.imageSmoothingQuality='high';
const box=(x,y,a,d,c)=>{ctx.fillStyle=c;ctx.fillRect(x,y,a,d)}
function frame(x,y,a,d,c,l=2){ctx.strokeStyle=c;ctx.lineWidth=l;ctx.strokeRect(x,y,a,d)}
function path(s,c,l=0){let p=new Path2D(s);if(l){ctx.strokeStyle=c;ctx.lineWidth=l;ctx.stroke(p)}else{ctx.fillStyle=c;ctx.fill(p)}}
function circle(x,y,r,c){ctx.beginPath();ctx.arc(x,y,r,0,7);ctx.fillStyle=c;ctx.fill()}
function fade(x,y,a,d,from,to,across=false){let g=ctx.createLinearGradient(x,y,x+(across?a:0),y+(across?0:d));g.addColorStop(0,from);g.addColorStop(1,to);box(x,y,a,d,g)}
function txt(z,x,y,size,col=N,font=M,weight=500,align='center',mw=950,sp=0,it=false){
 if(z===undefined||z===null||z==='')return;z=String(z);ctx.save();ctx.translate(x,y);ctx.fillStyle=col;ctx.textBaseline='alphabetic';ctx.textAlign=align;
 function set(q){ctx.font=(it?'italic ':'')+weight+' '+q+'px "'+font+'"';ctx.letterSpacing=(sp*q/size)+'px'}
 set(size);let bound=ctx.measureText(z).width,ratio=Math.min(1,mw/(bound||1));if(ratio<.67)warnings.push(z);let q=size*ratio;set(q);
 const m=ctx.measureText(z),off=(m.actualBoundingBoxAscent-m.actualBoundingBoxDescent)/2;
 ctx.fillText(z,0,off,mw);ctx.restore()
}
const cap=(z,x,y,size=24,col=N,align='center',mw=920,s=4)=>txt(String(z||'').toUpperCase(),x,y,size,col,b===2?U:M,600,align,mw,s)
const ser=(z,x,y,size,col=N,align='center',mw=950,it=false)=>txt(z,x,y,size,col,it?J:L,400,align,mw,0,it)
const soft=(z,y,size,it=false,mw=870,col=H,x=w/2)=>txt(z,x,y,size,col,F,400,'center',mw,-size*.035,it)
function img(key,x,y,a,d,xf=.5,yf=.5,zoom=1){
 let im=images[key];if(!im)throw Error('Missing image '+key)
 let sc=Math.max(a/im.width,d/im.height)*zoom,sw=a/sc,sh=d/sc;
 ctx.drawImage(im,Math.max(0,(im.width-sw)*xf),Math.max(0,(im.height-sh)*yf),sw,sh,x,y,a,d)
}
function photo(i,x,y,a,d,xf=.5,yf=.5,z=1){(t.defaults??=[])[i]={x:xf,y:yf,z};let p=pics[i]||{};img(p.src||t.pics[i],x,y,a,d,p.x??xf,p.y??yf,p.z??z)}
function signature(x,y,a){
 ctx.save();ctx.shadowColor='#050b19a6';ctx.shadowBlur=8;ctx.shadowOffsetY=2;ctx.drawImage(images.whiteSignature,x,y,a,a*614/997);ctx.restore()
}
function shade(x,y,r,c='#091323a3'){
 const g=ctx.createRadialGradient(x,y,0,x,y,r);g.addColorStop(0,c);g.addColorStop(1,'#0a101d00');box(0,0,w,h,g)
}
function logo(x,y,a,dk=true){ctx.save();if(!dk)ctx.globalCompositeOperation='multiply';ctx.drawImage(images[dk?'night':'light'],x,y,a,a);ctx.restore()}
function badge(x,y,a){ctx.drawImage(images.badge,x-a*.636,y-a*.533,a*1.272,a*1.066)}
function firm(y,col=W,x=540,mw=962,q=27){txt(state.firm||TEAM_FIRM,x,y,q,col,M,600,'center',mw,2)}
function salesFoot(dk=true,y=1160){let co=dk?W:N;box(0,y,1080,1350-y,dk?N:W);logo(60,y+10,164,dk);box(264,y+48,2,92,G);txt(v.Agent||'Guiding you home.',313,y+65,29,co,M,500,'left',id==='estate'?392:665);txt(state.firm||TEAM_FIRM,313,y+121,30,co,M,600,'left',710,1)}
const pick=state.logo||pmDefaults[id]||'Original',blue=pick==='Blue',gold=pick==='Gold',whiteInk=pick==='White',darkPage=whiteInk||gold;
const cream=darkPage?(gold?'#152235':'#263b51'):'#FCFAF6',ink=darkPage?'#fcfaf5':'#202e40',bronze=darkPage?'#e8d2a4':pick==='Original'?'#93733F':'#876837',spruce='#283747',mist='#e8e4dc';
const markInk=blue?N:gold?G:W,markKey=blue?'pmBlue':gold?'pmGold':'pmWhite';
function pmMark(x,y,width,onPhoto=false){
 // Whitney's McBride PM lockup (house M + McBride Property Management), 2026-12-14. Fills the old 355-wide footprint, centered on it vertically.
 let original=pick==='Original',key=original?(onPhoto||darkPage?'pmLockWhite':'pmLockBlue'):'pmLock'+(blue?'Blue':gold?'Gold':'White')
 if(onPhoto&&!state.imprint&&(blue||gold)){
   const r=y+width*.14
   let g=ctx.createLinearGradient(0,0,w*.14,r+width*.67)
   let c=blue?'#fffdf7':'#060e1d'
   g.addColorStop(0,c+'fe');g.addColorStop(.38,c+(blue?'cc':'b8'));g.addColorStop(1,c+'00')
   box(0,0,w,h,g)
 }
 let sc=width/355;ctx.save();ctx.translate(x,y);ctx.scale(sc,sc)
 if(onPhoto&&!blue){ctx.shadowBlur=5;ctx.shadowColor='#0612246e';ctx.shadowOffsetY=1}
 ctx.drawImage(images[key],0,-10,355,355*444/1711)
 ctx.restore()
}
function house(x,y,span,c,thick=2){
 ctx.save();ctx.translate(x,y);ctx.scale(span/600,span/600);ctx.lineJoin='round';ctx.lineCap='round'
 path('M4 215H596 M38 215V116 M562 215V116 M17 116H583L514 52H362 M238 52H86L17 116 M37 123H562 M202 114L300 22L398 114 M214 114L300 35L386 114 M69 110L114 63H223 M377 63H486L531 110 M49 215V124 M551 215V124 M202 124V215 M214 124V215 M386 124V215 M398 124V215 M272 215V146Q300 111 328 146V215 M280 215V151H320V215 M315 182H311 M270 150H330 M262 215H338 M252 224H348 M240 234H360 M124 51V22H148V51 M120 22H152V13H120Z',c,thick)
 for(let i of [90,158,442,510]){
  ctx.save();ctx.translate(i,0)
  path('M-16 145H16V193H-16Z M-21 196H21 M0 145V193 M-16 161H16 M-16 177H16 M-24 145V193 M24 145V193',c,thick);ctx.restore()
 }
 ctx.strokeStyle=c;ctx.lineWidth=thick;ctx.beginPath();ctx.arc(300,85,14,0,7);ctx.stroke();path('M286 85H314 M300 71V99 M227 108H373',c,thick)
 ctx.restore()
}
function baseLine(y=1270,app=false){pmLine(y,ink,w/2,w-140,28,app?'Apply only at mcbride-pm.com/rentals':undefined)}
function pmLine(y,col=ink,x=540,mw=958,size=28,def='706.339.2874    /    mcbride-pm.com'){
 txt(state.firm||def,x,y,size,col,M,600,'center',mw,.7)
}
function ending(text,app=false){
 box(65,1153,950,2,G);pmMark(64,1212,319)
 const cx=719
 if(state.firm&&app){txt(text,cx,1204,30,ink,M,500,'center',585,-.45);txt('Apply only at mcbride-pm.com/rentals',cx,1250,25,ink,M,600,'center',590,.5);pmLine(1310,ink,540,946,25);return}
 txt(text,cx,1225,31,ink,M,500,'center',585,-.45)
 pmLine(1286,ink,cx,600,25,app?'Apply only at mcbride-pm.com/rentals':'706.339.2874    /    mcbride-pm.com')
}
function serial(num,x,y){ser(String(num).padStart(2,'0'),x,y,55,bronze,'left',90,true)}
function sky(yMax,amount='c7'){fade(0,0,w,yMax,'#101f30'+amount,'#17202c00')}
function ground(top,bottom=h,amount='eb'){fade(0,top,w,bottom-top,'#09121b00','#091522'+amount);if(bottom<h)box(0,bottom,w,h-bottom,'#091522'+amount)}
function pmSheet(){box(0,0,w,h,cream)}
function renterFoot(y){
 box(63,y,954,2,'#e1c98d')
 txt(v.Inquiry,63,y+61,33,W,M,500,'left',666,-.3)
 txt('706.339.2874',1017,y+61,31,W,M,600,'right',265,1)
 txt('Apply only at mcbride-pm.com/rentals',540,y+110,25,W,M,600,'center',951,.7)
 if(state.firm)pmLine(y+150,W,540,951,25)
}
function check(clr=S,g=46,op=.27){box(0,0,w,h,C);ctx.save();ctx.globalAlpha=op;for(let i=0;i<w;i+=g*2)box(i,0,g,h,clr);for(let i=0;i<h;i+=g*2)box(0,i,w,g,clr);ctx.restore()}
function stripe(clr,bg=C,sz=44){box(0,0,w,h,bg);for(let i=0;i<w;i+=sz*2)box(i,0,sz,h,clr)}
function scallop(x,y,a,d,r,c){box(x,y,a,d,c);for(let [m,n] of [[a,0],[d,1]]){let count=Math.round(m/(2*r));for(let i=0;i<count;i++){let p=m*(i+.5)/count;for(let j=0;j<2;j++)circle(n?x+a*j:x+p,n?y+p:y+d*j,m/(2*count)+.6,c)}}}
function bow(x,y,z,col){ctx.save();ctx.translate(x,y);ctx.scale(z,z);ctx.lineJoin='round';ctx.lineCap='round';for(let k of [1,-1]){ctx.save();ctx.scale(k,1);path('M2 -4 C20 -12 66 -60 81 -40 C104 -6 56 5 8 3 C45 -3 76 -22 81 -40 M5 3 C18 18 11 50 46 68 L40 53 L56 57 C21 39 32 18 6 2',col,3.4);ctx.restore()}circle(0,0,8,col);ctx.restore()}
function sprigs(){
 // Hand-drawn vine stripes in the shop's sage and blush, in place of the generated floral image (no AI imagery).
 box(0,0,w,h,C);ctx.save();ctx.lineCap='round';const gap=150;let col=0
 for(let x=-30;x<w+gap;x+=gap){col++
  ctx.strokeStyle='#a3bb9c';ctx.lineWidth=3;ctx.beginPath()
  for(let y=-40;y<=h+40;y+=8){let xx=x+Math.sin((y+col*70)/46)*9;y===-40?ctx.moveTo(xx,y):ctx.lineTo(xx,y)}ctx.stroke()
  for(let y=(col%2)*60;y<h+80;y+=120){let xx=x+Math.sin((y+col*70)/46)*9,side=Math.round(y/120)%2?1:-1
   for(const s of [1,-1]){ctx.save();ctx.translate(xx,y+30);ctx.rotate(s*.9);ctx.fillStyle='#93b08b';ctx.beginPath();ctx.ellipse(0,-15,6,15,0,0,7);ctx.fill();ctx.restore()}
   ctx.save();ctx.translate(xx+side*24,y-12);for(let k=0;k<5;k++){ctx.rotate(1.2566);ctx.fillStyle='#ebbfbf';ctx.beginPath();ctx.ellipse(0,-9,6,9,0,0,7);ctx.fill()}circle(0,0,4.5,'#c98a90');ctx.restore()
  }
 }
 for(let x=gap/2-30,k=0;x<w+gap;x+=gap,k++)for(let y=30+(k%2)*45;y<h;y+=90)circle(x,y,3,'#b9cadb')
 ctx.restore()
}
function floral(){sprigs()}
const ccLine=(y,col=H)=>cap(shop+'   •   EVANS, GA',w/2,y,24,col,'center',w-160,4)
const clip=(x,y,a,d,fn)=>{ctx.save();ctx.beginPath();ctx.rect(x,y,a,d);ctx.clip();fn();ctx.restore()}
const cutout=i=>pics[i]?.src?pics[i].cut:['noah','latoya','emma'].includes(t.pics[i])
if(id==='logoOnly'){pmMark(18,8,355);return warnings}
if(!state.imprint)box(0,0,w,h,b===2?C:W);
if(t.format==='Merch'){
 let ob=images.objects,k={hood:0,bag:1,box:2,journalpm:3,pmhood:0,pmtote:1}[id],u=ob.width/2
 if(!state.imprint)ctx.drawImage(ob,(k%2)*u+1,Math.floor(k/2)*u+1,u-2,u-2,w*.0,0,w,h)
 if(id==='hood'){cap(v['Top line'],750,575,38,Y,'center',780,8);ser(v['Main line'],750,748,143,I,'center',930,true);box(691,891,118,3,Y);cap(v.Location,750,962,23,Y)}
 if(id==='bag'){ctx.save();ctx.globalCompositeOperation='multiply';cap(v.Signature,750,731,29,N,'center',745,6);ser(v['Line 1'],750,894,216,N,'center',765);ser(v['Line 2'],750,1072,160,N,'center',790,true);cap(v.Location,750,1260,27,N);ctx.restore()}
 if(id==='pmhood'||id==='pmtote'||id==='journalpm'){
  const reverse=blue&&id!=='pmtote'||whiteInk&&id==='pmtote';
  const thread=reverse?(blue?'#edeada':'#152239'):null
  if(thread){
   ctx.save();ctx.shadowColor=thread;ctx.shadowBlur=6
   for(let i=0;i<10;i++){
    ctx.save();ctx.translate(Math.cos(i*.628)*3,Math.sin(i*.628)*3)
    if(id==='pmhood')pmMark(393,630,714)
    if(id==='pmtote')pmMark(525,1147,450)
    if(id==='journalpm')ctx.drawImage(images.pmBlue,655,346,116,140)
    ctx.restore()
   }ctx.restore()
  }
  if(id==='pmhood'){
    pmMark(393,630,714)
    box(671,854,158,3,G);cap(v.Location,750,939,33,I,'center',660,6)
  }
  if(id==='pmtote'){
    house(523,654,454,N,3.2);ser(v.Line,750,935,138,N,'center',778,true)
    cap(v.Location,750,1068,28,N,'center',714,6)
    pmMark(525,1147,450)
  }
  if(id==='journalpm'){
   ctx.drawImage(images[pick==='Original'?'pmGold':markKey],655,346,116,140)
   ser(v.Title,713,705,117,I,'center',693,true);box(647,845,133,3,G)
   txt(v.Personalization,713,953,36,I,M,500,'center',627,.75)
   cap(v.Name,713,1207,29,Y,'center',661,5);cap(v.Division,713,1266,19,Y,'center',668,4)
  }
 }
 if(id==='box'){ctx.save();ctx.globalCompositeOperation='multiply';badge(873,830,345);txt(v.Line,873,1082,39,H,F,400,'center',600,0,true);ctx.restore()}
 return warnings
}
if(t.format==='Photo'){photo(0,0,0,w,h,.5,b===2?0:.5);return warnings}
switch(id){
case 'estate':
 const wash='#232e40'
 box(0,0,w,h,'#fcfaf6');photo(0,0,142,1080,799,.54,.5);box(0,0,w,143,wash);fade(0,142,w,293,wash,'#232e4000')
 cap(v.Location,540,73,25,'#f3e5c6','center',809,7);ser(v.Status,540,216,193,W,'center',977,true)
 box(0,927,1080,423,'#fcfaf6');box(491,958,98,3,G)
 ser(v.Price,540,1031,98,K,'center',941);cap(v.Facts,540,1124,23,K,'center',933,3)
 box(58,1170,964,2,G);logo(59,1179,154,false)
 txt(v.Inquiry,260,1228,35,K,M,500,'left',756,-.6);txt(state.firm||v.Agent+'    /    '+TEAM_FIRM_SHORT,262,1290,29,K,M,600,'left',752,1);break
case 'launch':
 box(0,0,w,h,N);logo(58,20,189);cap(v.Location,1013,104,27,W,'right',698,5);txt(v.Status.toUpperCase(),48,301,153,W,M,800,'left',978,-7)
 photo(0,0,446,1080,617);box(0,427,1080,8,G);box(0,947,1080,403,N);photo(1,750,834,269,281);frame(748,832,273,285,W,6)
 txt(v.Inquiry,57,1013,42,W,M,600,'left',641,-1);cap(v.Facts,59,1105,22,Y,'left',642,2);box(60,1169,957,2,G);txt(v.Agent,60,1220,26,W,M,500,'left',636);txt(v.Price,1015,1251,53,W,M,700,'right',295,-1);firm(1280,W,375,632,27);break
case 'signature':
 photo(0,0,0,1080,1350);fade(0,0,w,455,'#080d19b8','#05052300');fade(0,715,w,635,'#04052b00','#080f1afa');signature(61,57,177);cap(v.Location,1017,91,23,W,'right',681);
 txt(v.Status.toUpperCase(),43,949,335,W,M,800,'left',980,-15);txt(v.Inquiry,59,1133,54,W,M,500,'left',963,-1);box(63,1207,958,3,G);txt(v.Agent,65,1274,26,W,M,500,'left',267);firm(1274,W,689,652);break
case 'debut':
 box(0,0,w,h,W);logo(56,0,182,false);cap(v.Kicker,1014,88,24,N,'right',680,5);txt('WELCOME',51,301,187,N,M,800,'left',978,-10)
 if(cutout(0))photo(0,105,334,870,1088,.5,0);else photo(0,158,408,764,786,.5,.21)
 box(0,1064,1080,286,N);txt(v.Name,540,1149,85,W,M,700,'center',959,-3);cap(v.Role+'   /   '+v.Location,540,1231,22,Y,'center',949,3);firm(1298,W);break
case 'wishlist':
 box(0,0,w,h,'#e6ebf1');photo(0,0,0,w,719,.5,.28);scallop(85,604,910,651,22,C);bow(540,692,.92,'#637a94');soft(v.Title,847,122,true,814);txt(v.Message,540,994,43,H,F,400);txt(v['Line 1'],540,1081,32,H,U,500,'center',817);txt(v['Line 2'],540,1136,32,H,U,500,'center',817);badge(540,1249,122);break
case 'deed':
 box(0,0,w,h,N);cap(v.Location,540,81,23,Y,'center',900,6)
 ser(v.Status,540,241,225,W,'center',925);photo(0,58,414,964,562);box(58,399,964,4,G);
 frame(735,804,259,264,W,13);photo(1,739,808,251,256);ser(v.Inquiry,60,1055,65,W,'left',621);salesFoot(true);break
case 'join':
 box(0,0,w,h,N);cap('THE McBRIDE TEAM',540,91,25,Y,'center',900,8);ser(v.Headline,540,287,271,W,'center',1005,true)
 if(cutout(0)){photo(0,130,302,820,1025,.5,0)}else{photo(0,240,445,600,742,.5,.18);frame(228,433,624,766,G)}
 fade(0,746,w,565,'#06064400',N);fade(0,941,w,389,'#06064400',N)
 txt(v['First name']+' '+v['Last name'],540,1029,106,W,L,400,'center',955);
 cap(v.Role+'     /     '+v.Location,540,1135,22,Y,'center',960,3);logo(57,1176,156);firm(1252,W,641,742);break
case 'tour':
 photo(0,0,0,1080,760);shade(120,80,390);signature(62,51,173);box(0,704,1080,646,W)
 photo(1,732,626,295,426);frame(725,619,309,440,W,15);cap(v.Status,55,792,26,N,'left',595,6);ser(v.Day,53,915,161,N,'left',640,true);txt(v.Date+'   /   '+v.Time,60,1048,35,N,M,600,'left',625);
 box(55,1107,967,2,G);ser(v.Inquiry,55,1187,67,N,'left',690);cap(v.Location,1022,1187,21,N,'right',253,2);txt(v.Agent,55,1280,25,N,M,500,'left',283);firm(1280,N,678,687);break
case 'edition':
 photo(0,0,0,648,843);photo(1,663,0,417,843);box(76,762,928,163,W);ser(v.Status,540,852,128,N,'center',842,true);cap(v.Location+'    /    '+v.Price,540,981,24,N);
 ser(v.Inquiry,540,1065,72);cap(v.Facts,540,1135,21,N);salesFoot(false,1170);break
case 'key':
 photo(0,0,0,1080,808);fade(0,0,1080,462,'#111823dc','#05063400');cap(v.Location,540,89,25,W);ser(v.Status,540,247,255,W,'center',864,true)
 box(0,784,1080,566,'#fcfaf6');box(58,689,293,392,'#fcfaf6');photo(1,68,699,273,372,.5,.09)
 cap(v.Role,396,859,22,K,'left',601,3);ser(v.Agent,390,949,96,K,'left',638);txt(v.Inquiry,395,1054,35,K,M,500,'left',625,-.6)
 box(60,1132,960,2,G);logo(61,1154,174,false);firm(1246,K,652,725,29);break
case 'portrait':
 box(0,0,w,h,I);box(0,0,470,1160,N);logo(64,47,203);cap(v.Series,70,358,24,Y,'left',360,4);photo(0,487,55,553,1038,.5,.1)
 ser(v['First name'],53,567,125,W,'left',390);ser(v['Last name'],53,705,128,W,'left',390,true);box(66,850,88,3,G);cap(v.Role,66,934,20,W,'left',345,2);txt(v.Location,66,998,26,W,O,400,'left',353);firm(1251,N);break
case 'pending':
 photo(0,0,0,w,h);fade(0,443,w,907,'#17192000','#090f19f7');shade(129,100,371,'#061124b3');signature(62,56,185)
 cap(v.Location,63,832,27,W,'left',850);ser(v.Status,58,961,145,W,'left',967,true)
 txt(v.Inquiry,66,1097,44,W,M,500,'left',949,-.4);box(65,1184,950,2,G);txt(v.Agent,65,1258,28,W,M,500,'left',285);firm(1258,W,700,633,28);break
case 'record':
 cap('The McBride Team    /    '+v.Period+'  '+v.Year,540,100,24,N);box(60,163,960,2,N)
 let tmp=typeof document==='undefined'?makeCanvas(1080,600):document.createElement('canvas');tmp.width=1080;tmp.height=600
 let o=tmp.getContext('2d');t.defaults=t.pics.map(()=>({x:.5,y:.16,z:1}));o.font='800 770px Montserrat';o.textAlign='center';o.fillText(v.Number,540,565,1000);o.globalCompositeOperation='source-in'
 let layer=typeof document==='undefined'?makeCanvas(1080,600):document.createElement('canvas');layer.width=1080;layer.height=600;let l=layer.getContext('2d')
 for(let i=0;i<6;i++){let p=pics[i]||{},im=images[p.src||t.pics[i]],sc=Math.max(360/im.width,300/im.height)*(p.z||1),sw=360/sc,sh=300/sc;l.drawImage(im,(im.width-sw)*(p.x??.5),(im.height-sh)*(p.y??.16),sw,sh,360*(i%3),Math.floor(i/3)*300,360,300)}
 o.drawImage(layer,0,0);ctx.drawImage(tmp,0,181,1080,600);ser(v.Milestone,540,866,146,N,'center',950,true);txt(v.Caption,540,1021,35,N,M,500);box(60,1126,960,2,G);salesFoot(false);break
case 'journal':
 cap(v.Area,55,68,22,N,'left',441);cap(v.Issue,1025,68,22,N,'right',441);box(55,114,970,3,N);ser('The McBride Report',540,211,125,N,'center',973);box(55,302,970,2,N)
 photo(0,55,331,970,367);ser(v.Headline,540,796,99,N,'center',956,true);box(55,878,970,2,G);box(540,910,2,123,G)
 for(let j=1;j<=2;j++){let x=j===1?294:785;txt(v['Metric '+j],x,949,65,N,M,500,'center',430);cap(v['Label '+j],x,1027,20,N,'center',435,2)}
 txt(v.Source,540,1117,25,N,O,400);salesFoot();break
case 'cheers':
 box(0,0,w,h,N);photo(0,536,0,544,917,.48,.2);cap(v.Kicker,61,105,24,Y,'left',418);ser(v.Headline,53,351,126,W,'left',441,true);box(60,525,100,4,G);cap(v.Location,60,630,24,W,'left',431);
 box(40,804,1000,365,W);ser(v.Amount,540,945,180);cap(v.Agent,540,1104,25,N);logo(65,1178,157);firm(1254,W,640,735);break
case 'hire':
 box(0,0,w,h,N);cap(v.Kicker,56,95,27,W,'left',890);txt(v.Number,530,394,475,W,M,800,'center',985,-22);ser(v.Unit,80,731,167,Y,'left',385,true);if(cutout(0))photo(0,414,354,690,863,.5,0);else photo(0,561,613,480,543,.5,.2)
 txt(v.Question,60,939,45,W,M,700,'left',478);txt(v.Answer,60,1011,30,W,M,500,'left',472);cap(v.CTA,60,1115,21,Y,'left',461,2);salesFoot(false);break
case 'price':
 photo(0,0,0,w,744);box(0,744,w,606,N);photo(1,727,639,292,385);frame(725,637,296,389,W,6);cap(v.Status,60,831,24,Y,'left',600);ser(v.Price,55,957,149,W,'left',640);txt(v.Inquiry+'   /   '+v.Location,61,1083,36,W,M,500,'left',960);cap(v.Facts,60,1147,22,Y,'left',950);salesFoot(true,1170);break
case 'birthday':
 box(0,0,w,h,I);ctx.save();ctx.beginPath();ctx.ellipse(540,515,332,409,0,0,7);ctx.clip();photo(0,208,106,664,818,.5,.2);ctx.restore();ctx.beginPath();ctx.ellipse(540,515,348,425,0,0,7);ctx.strokeStyle=G;ctx.lineWidth=3;ctx.stroke()
 box(90,813,900,190,I);cap(v.Headline,540,881,28,N);ser(v.Name,540,1014,172,N,'center',950,true);txt(v.Message,540,1136,31,N,M,500);salesFoot(false,1175);break
case 'walk':
 photo(0,0,0,w,h,.55);fade(0,591,w,580,'#080f1900','#080f19ae');fade(0,1170,w,750,'#080f19ae','#080f19e8');shade(172,282,443,'#0a111bb3');signature(102,267,200)
 cap(v.Status,107,993,31,W,'left',780,5);ser(v.Location,98,1103,114,W,'left',820,true)
 txt(v.Price,104,1209,53,W,M,600,'left',800);cap(v.Facts,106,1292,23,W,'left',790,3)
 box(106,1354,772,2,G);txt(v.Inquiry,106,1421,41,W,M,500,'left',810,-.5)
 txt(state.firm||v.Agent+'    /    '+TEAM_FIRM_SHORT,108,1500,30,W,M,600,'left',821,1);break
case 'minute':
 photo(1,0,0,w,h);box(0,0,w,h,'#060644bc');cap(v.Series,505,340,31,Y,'center',801);ser(v.Topic,506,516,134,W,'center',829);ser(v.Focus,505,677,155,W,'center',829,true)
 photo(0,143,799,795,994,.5,0);box(0,1355,1080,565,N);logo(103,1366,157);txt(v.Host,303,1415,37,W,M,600,'left',595);firm(1487,W,601,612,25);break
case 'wide':
 photo(0,0,0,w,h);fade(0,0,w,1080,'#08111fec','#05072e00',true);fade(0,397,w,683,'#0a0b1100','#080f18df');shade(806,700,728,'#090f1c55');signature(101,78,232);
 cap(b?v.Location:v.Price,101,468,43,Y,'left',1000,6);ser(v.Headline,88,656,239,W,'left',1510,true);if(!b){txt(v.Inquiry,102,842,48,W,M,500,'left',1610);box(103,921,1329,2,G);txt(v.Agent,104,985,35,W,M,500,'left',413);txt(state.firm||TEAM_FIRM,555,985,36,W,M,600,'left',1250,2)}else cap('McBride Property Management',101,934,37,W,'left',1300);break
case 'post':
 box(0,0,w,h,N);photo(0,779,0,1021,1200);logo(65,42,224)
 if(!b){photo(1,1275,809,454,326);frame(1275,809,454,326,W,8);cap(v.Location,69,388,30,Y,'left',627);ser(v.Status,58,532,157,W,'left',643,true);ser(v.Inquiry,60,717,64,W,'left',649);txt(v.Price,66,842,55,W,M,500,'left',630);cap(v.Facts,67,924,25,Y,'left',600,2);txt(v.Agent,67,1032,32,W,M,500,'left',632);firm(1115,W,388,657,32)}
 else{cap('Property Management',71,351,30,Y,'left',629);ser(v.Title,60,543,118,W,'left',657);ser(v.Focus,60,687,118,W,'left',657,true);txt(v.CTA,68,882,33,W,M,500,'left',643);box(70,972,630,2,G);txt('706.339.2874    /    mcbride-pm.com',69,1058,32,W,M,500,'left',640)}break
case 'yard':
 box(0,0,w,h,N);logo(800,36,800);box(96,811,2208,7,G);cap(v.Status,1200,1060,305,W,'center',2163,18);box(0,1292,2400,508,W);txt(v.Agent,1200,1402,97,N,M,500,'center',2115);firm(1560,N,1200,2210,101);cap(v.Site,1200,1716,58,N,'center',2170,10);break
case 'lease':
 pmSheet();photo(0,0,143,1080,730,.5,.48);box(0,0,1080,144,spruce);fade(0,143,1080,284,spruce,'#28374700')
 cap(v.Location,540,69,25,'#f2e2bb','center',850,6);ser(v.Label,540,204,200,W,'center',949,true)
 box(485,912,110,3,G);ser(v.Rent,429,1004,127,ink,'center',421);cap('per month',660,1018,24,ink,'left',253,3.3)
 cap(v.Details,540,1104,25,ink,'center',935,3.5)
 ending(v.Inquiry,true);break
case 'board':
 pmSheet();cap('Available rentals',65,70,23,ink,'left',504,4);cap(v.Edition,1015,70,21,bronze,'right',409,3)
 box(65,116,950,2,G);ser('The Rent Board',540,216,144,ink,'center',956)
 for(let i=1;i<=3;i++){
   let y=343+(i-1)*268
   photo(i-1,65,y,366,203,.5,.49);ser(v['Home '+i],474,y+36,67,ink,'left',530)
   txt(v['Features '+i],477,y+114,30,ink,M,500,'left',530)
   txt(v['Rent '+i]+' / mo',477,y+177,35,ink,M,600,'left',531)
   if(i<3)box(65,y+234,950,2,'#d9d3c8')
 }
 ending(v.Inquiry,true);break
case 'inspection':
 pmSheet();photo(0,0,0,1080,584,.52,.54);sky(360);fade(0,155,w,429,'#09121b00','#091522d9')
 cap(v.Series,60,77,23,W,'left',708,5);cap(v.Issue,1017,77,25,W,'right',214)
 ser(v.Lead,58,348,99,W,'left',953);ser(v.Focus,56,470,127,W,'left',958,true)
 for(let i=1;i<4;i++){
   let y=687+158*(i-1);serial(i,69,y);box(171,y-34,2,68,G)
   txt(v['Point '+i],211,y,40,ink,O,500,'left',794)
 }
 ending(v.CTA);break
case 'leased':
 photo(0,0,0,w,h,.51,.5);sky(466);ground(573,1350,'f3')
 pmMark(62,60,361,true);cap(v.Location,62,818,26,W,'left',909,5)
 ser(v.Status,54,962,209,W,'left',949,true);txt(v.Inquiry,65,1118,42,W,M,500,'left',959,-.6)
 box(64,1191,952,2,Y);txt(v.CTA,65,1255,29,W,M,600,'left',484)
 txt('706.339.2874',1013,1255,29,W,M,600,'right',390,1.1)
 if(state.firm)pmLine(1310,W,540,945,25);break
case 'audit':
 pmSheet();cap(v.Kicker,540,76,23,bronze,'center',929,4.5)
 ser(v.Topic,540,207,112,ink);ser(v.Focus,540,341,135,ink,'center',968,true)
 photo(0,65,475,950,430,.52,.5)
 for(let j=0;j<3;j++){
   let x=218+322*j
   ser('0'+(j+1),x,983,56,bronze,'center',190,true);txt(v['Step '+(j+1)],x,1064,29,ink,M,500,'center',295,-.25)
   if(j<2)box(x+162,954,2,142,'#d9d3c8')
 }
 ending(v.CTA);break
case 'move':
 pmSheet();cap(v.Kicker,66,72,25,bronze,'left',932);ser(v.Title,56,206,137,ink,'left',965,true)
 photo(0,66,352,948,288,.49,.62);
 for(let i=0;i<4;i++){
   let y=719+110*i;frame(78,y-18,36,36,bronze,2.5)
   txt(v['Task '+(i+1)],154,y,39,ink,O,500,'left',863)
   if(i!==3)box(154,y+55,850,1,'#d6cec2')
 }
 ending(v.CTA);break
case 'instant':
 photo(0,0,0,w,h,.55,.52);sky(465,'c1');ground(518,h,'f7')
 pmMark(64,64,355,true)
 cap(v.Label+'    /    '+v.Location,65,799,25,W,'left',936,4)
 ser(v.Rent,54,952,191,W,'left',552);txt('/ month',630,998,39,W,M,500,'left',237)
 txt(v.Details,63,1103,34,W,M,500,'left',943,1);renterFoot(1175);break
case 'own':
 photo(0,0,0,w,h,.49,.5);sky(412,'b9');ground(455,h,'f7')
 pmMark(60,62,367,true);cap(v.Kicker,65,745,25,Y,'left',931,4)
 ser(v['Line 1'],55,873,125,W,'left',960);ser(v['Line 2'],53,1013,134,W,'left',969,true)
 box(65,1122,950,2,Y);txt(v.CTA,65,1199,37,W,M,500,'left',958,-.4)
 txt(state.firm||'706.339.2874    /    mcbride-pm.com',65,1277,29,W,M,600,'left',951,1);break
case 'numbers':
 pmSheet();cap(v.Kicker,63,68,24,ink,'left',610);cap(v.Area,1017,68,22,bronze,'right',345)
 box(65,115,950,2,G)
 ser(v.Number,57,327,363,ink,'left',390);ser(v.Unit,485,385,115,ink,'left',523,true)
 photo(0,65,558,950,347,.52,.52)
 txt(v.Description,66,989,38,ink,M,500,'left',947,-.66)
 cap(v.Attribution,68,1073,21,bronze,'left',951,2.4);ending(v.CTA);break
case 'note':
 pmSheet();cap(v.Series,62,80,22,bronze,'left',936,4)
 ser(v.Title,56,221,147,ink,'left',969,true)
 txt(v.Lead,65,378,37,ink,M,500,'left',942,-.75)
 for(let j=1;j<=2;j++){
  let x=j===1?65:553
  photo(j-1,x,459,462,440,j===1?.56:.5,.47,j===1?2.15:1)
  serial(j,x,983);txt(v['Detail '+j],x,1069,32,ink,M,500,'left',466,-.55)
 }
 ending(v.CTA);break
case 'notice':
 pmSheet();pmMark(354,80,372);box(64,235,952,2,G);cap(v.Series,540,329,26,bronze,'center',917,5)
 ser(v.Title,540,494,165,ink,'center',965,true);ser(v.Date,540,700,138,ink,'center',929)
 box(483,840,114,3,G);txt(v.Detail,540,954,47,ink,M,500,'center',951,-1)
 txt(v.Action,540,1052,32,ink,O,500,'center',932);box(65,1160,951,2,G)
 pmLine(1251,ink,540,951,31);break
case 'rstory':
 photo(0,0,0,w,h,.51,.46);sky(693,'a6');ground(500,h,'f6')
 pmMark(105,262,399,true);cap(v.Label,104,933,29,Y,'left',799)
 ser(v.Location,98,1052,131,W,'left',816,true);txt(v.Rent+' / month',105,1183,49,W,M,600,'left',795,-.55)
 cap(v.Details,106,1269,24,W,'left',797,3);box(105,1334,795,2,Y)
 txt(v.Inquiry,105,1404,39,W,M,500,'left',790,-.75)
 txt('Apply only at mcbride-pm.com/rentals',105,1480,30,W,M,600,'left',786,1.2)
 if(state.firm)txt(state.firm,105,1543,26,W,M,600,'left',802);break
case 'pwide':
 photo(0,0,0,w,h,.52,.45);fade(0,0,w,h,'#0b1723db','#08111a06',true);ground(374,h,'cb')
 pmMark(97,86,526,true);cap(v.Location,102,500,35,Y,'left',1320,7)
 ser(v.Headline,85,710,267,W,'left',1720,true)
 box(103,912,1065,3,Y);txt(state.firm||v.Series,105,988,36,W,M,500,'left',1607,1.5);break
case 'pcard':
 pmSheet();photo(0,899,0,901,1200,.53,.51)
 pmMark(77,94,503);cap(v.Kicker,79,352,31,bronze,'left',752,4)
 ser(v.Title,68,503,118,ink,'left',748);ser(v.Focus,69,670,134,ink,'left',751,true)
 txt(v.CTA,76,860,39,ink,M,500,'left',746,-.2)
 box(76,966,741,3,G);txt(state.firm||'706.339.2874    /    mcbride-pm.com',79,1057,33,ink,M,600,'left',751,.65);break
case 'soon':
 pmSheet();pmMark(350,63,380)
 ser(v.Label,540,264,171,ink,'center',959,true)
 photo(0,58,411,964,619,.52,.5);frame(76,429,928,583,'#fcfaf6d0',2)
 cap(v.Location,63,1100,30,ink,'left',395,4)
 txt(v.Rent+' / mo    •    '+v.Details,1019,1100,30,ink,M,500,'right',546)
 box(58,1159,964,2,G)
 txt(v.Inquiry,540,1216,36,ink,M,500,'center',955,-.4);baseLine(1290,true);break
case 'inside':
 photo(0,0,0,w,h,.51,.52);sky(515,'ac');ground(604,h,'f3')
 pmMark(60,61,387,true)
 cap(v.Kicker,64,852,24,Y,'left',931,5);ser(v.Title,52,974,162,W,'left',956,true)
 txt(v.Feature,65,1112,40,W,M,500,'left',957,-.5)
 box(65,1174,950,2,Y);if(!state.firm){txt(v.Inquiry,65,1250,32,W,M,600,'left',610)
 txt('706.339.2874',1016,1250,30,W,M,600,'right',362);txt('Apply only at mcbride-pm.com/rentals',540,1310,24,W,M,600,'center',950,.7)}else{txt(v.Inquiry,540,1228,32,W,M,600,'center',930);pmLine(1290,W)}
 break
case 'tourpm':
 pmSheet();pmMark(319,260,442);cap(v.Location,540,432,29,bronze,'center',845,5)
 ser(v.Title,540,575,166,ink,'center',910,true)
 photo(0,0,736,1080,520,.5,.51);txt(v.Schedule,540,1347,44,ink,M,600,'center',854,-.6)
 txt(v.Rent+' / month     •     '+v.Details,540,1427,33,ink,M,500,'center',880)
 box(472,1491,136,3,G);txt(v.Inquiry,540,1550,38,ink,M,500,'center',865);baseLine(1628,true);break
case 'services':
 pmSheet();photo(0,0,0,1080,534,.54,.5);fade(0,0,w,534,'#11182535','#060f1bcf')
 cap(v.Series,62,239,23,Y,'left',924,5);ser(v.Title,58,375,147,W,'left',960,true)
 for(let j=0;j<3;j++){
 let yy=622+185*j
 serial(j+1,64,yy);ser(v[['First','Second','Third'][j]],189,yy,67,ink,'left',780)
 txt(v[['One','Two','Three'][j]],191,yy+79,34,ink,O,500,'left',817)
 if(j<2)box(65,yy+133,948,1,G)
 }
 ending(v.CTA);break
case 'estimate':
 pmSheet();frame(35,35,1010,1280,G,2);pmMark(321,101,438)
 cap(v.Series,540,294,23,bronze,'center',856,5)
 ser(v.Title,540,444,142,ink,'center',878);ser(v.Focus,540,611,176,ink,'center',909,true)
 house(280,774,520,bronze,2.6)
 txt(v.Action,540,1060,32,ink,M,500,'center',904,-.5)
 txt(v.CTA,540,1130,35,ink,M,600,'center',876)
 box(486,1190,108,2,G);baseLine(1246);break
case 'pollpm':
 photo(0,0,0,w,h,.51,.49);sky(1304,'eb');ground(730,h,'fa')
 pmMark(93,260,415,true)
 cap(v.Series,97,467,25,Y,'left',860,4)
 ser(v.Title,87,592,135,W,'left',891);ser(v.Focus,86,738,132,W,'left',902,true)
 txt(v.Prompt,97,1410,45,W,M,500,'left',881,-.6)
 txt(v.CTA,97,1495,37,W,M,600,'left',871);box(98,1558,856,2,Y)
 txt(state.firm||'706.339.2874    /    mcbride-pm.com',97,1618,30,W,M,600,'left',872,1);break
case 'welcomehome':
 pmSheet();frame(57,57,w-114,h-114,G,3);frame(72,72,w-144,h-144,G,1)
 house(673,127,454,bronze,2.65)
 ser(v.Title,900,468,213,ink,'center',1540,true)
 txt(v.Greeting,900,666,56,ink,M,500,'center',1490,-1)
 txt(v.Message,900,759,40,ink,M,500,'center',1492,-.7)
 ser(v.Signoff,900,862,57,ink,'center',1504,true)
 box(151,954,1498,2,G);pmMark(154,998,398);pmLine(1045,ink,1142,999,34);break
case 'keysready':
 pmSheet();frame(43,43,814,1414,G,2)
 pmMark(240,194,420);ser(v.Title,450,473,172,ink,'center',734,true)
 cap(v.Intro,450,661,25,bronze,'center',750,3.65)
 for(let j=0;j<3;j++){
  let y=802+118*j;frame(125,y-21,40,40,bronze,2.6);txt(v[['One','Two','Three'][j]],205,y,42,ink,M,500,'left',587,-.7)
 }
 box(118,1152,664,2,G);txt(v.CTA,450,1245,40,ink,M,500,'center',703)
 if(state.firm)pmLine(1348,ink,450,720,32);else{txt('706.339.2874',450,1330,45,ink,M,600,'center',735,2);txt('mcbride-pm.com',450,1391,31,ink,M,500,'center',740)}break
case 'referral':
 photo(0,0,0,w,h,.47,.5);fade(0,0,w,h,'#0b1625fb','#0925400b',true);ground(521,h,'ec')
 pmMark(112,98,515,true);cap(v.Kicker,116,330,32,Y,'left',1144,5)
 ser(v.Title,104,487,148,W,'left',1450);ser(v.Focus,106,644,150,W,'left',1515,true);ser(v.End,106,795,150,W,'left',1504,true)
 box(116,935,1568,2,Y);txt(v.CTA+'   '+v.Contact,116,1006,40,W,M,500,'left',1544,-.7)
 txt(state.firm||'706.339.2874    /    mcbride-pm.com',116,1092,32,W,M,600,'left',1543,1);break
case 'letsign':
 pmSheet();frame(65,65,2270,1670,G,7);pmMark(709,178,982)
 ser(v.Title,1200,781,613,ink,'center',2115)
 box(227,1171,1946,6,G)
 txt(v.Phone,1200,1346,209,ink,M,600,'center',2020,2)
 txt(state.firm||v.Web,1200,1587,89,ink,M,600,'center',2080,3);break
case 'glide':
 check('#83a282',38,.38);scallop(91,91,898,1168,22,C);cap(v.Kicker,540,172,23,H);ctx.save();ctx.beginPath();ctx.ellipse(540,573,323,335,0,0,7);ctx.clip();photo(0,217,238,646,670);ctx.restore();ctx.beginPath();ctx.ellipse(540,573,334,346,0,0,7);ctx.strokeStyle=S;ctx.lineWidth=2.8;ctx.stroke();badge(822,818,148)
 soft(v.Product,993,103,false,822);soft(v.Accent,1095,85,true,760,H);txt(v.Note,540,1201,32,H,U,600,'center',805);break
case 'registry':
 floral();scallop(152,191,776,968,26,C);frame(161,199,758,951,S,2);badge(540,323,157);cap(v.Kicker,540,491,23,H);soft(v['Line 1'],626,104,false,682);soft(v['Line 2'],740,106,true,686);txt(v.Description,540,875,32,H,U,500,'center',690);txt(v['Second line'],540,925,32,H,U,500,'center',683);cap(v.CTA,540,1060,24,H,'center',672,3);break
case 'wear':
 photo(0,0,0,w,h,.47,1);fade(0,732,1080,618,'#151b1800','#111b1bd4');frame(37,37,1006,1276,C,3);badge(932,146,139);cap(v.Kicker,540,932,26,C);soft(v.Title,1087,148,true,941,C);txt(v.Subtitle,540,1221,34,C,U,600,'center',866);break
case 'gift':
 box(0,0,w,h,'#f6e5df');stripe('#f8e7e3','#fdf4ea',37);box(58,58,964,1234,C);frame(71,71,938,1208,'#ce9b99',2);bow(540,175,.92,R);soft(v.Title,332,116,false,854,R);txt(v.Caption,540,455,39,R,F,400,'center',852,0,true)
 for(let i=0;i<3;i++){let x=108+295*i;ctx.save();ctx.beginPath();ctx.roundRect(x,557,271,415,[135,135,0,0]);ctx.clip();photo(i,x,557,271,415,.5,.6);ctx.restore();txt(v['Item '+(i+1)],x+135,1039,27,H,U,700,'center',261)}
 badge(540,1184,132);break
case 'nursery':
 photo(0,0,0,w,h,.57,.48);box(67,60,946,304,C);cap(v.Series,540,113,21,H);soft(v.Title,209,84,false,806);soft(v.Accent,305,77,true,812);box(0,1155,w,195,C);badge(152,1252,135);txt(v.Note,622,1250,35,H,F,400,'center',758);break
case 'gather':
 stripe('#dce6ed',C,35);scallop(109,110,862,1130,24,C);frame(121,123,838,1104,B,3);bow(540,277,1.45,'#67819d');cap(v.Kicker,540,463,25,H);soft(v.Title,605,137,false,776);soft(v.Accent,732,91,true,735);txt(v.Date,540,886,45,H,F,400,'center',734);txt(v.Time,540,957,36,H,F,400,'center',765,0,true);txt(v.Place,540,1053,30,H,U,600,'center',773);badge(540,1190,132);break
case 'toy':
 box(0,0,w,h,'#edeee2');photo(0,95,85,890,922);frame(79,69,922,954,S,3);badge(929,943,158);cap(v.Kicker,540,1085,21,H);soft(v.Title,1180,102,true);txt(v.Note,540,1290,31,H,U,600,'center',948);break
case 'doors':
 photo(0,0,0,w,898,.5,.36);scallop(0,867,1080,510,30,C);soft(v.Title,984,111,true);txt(v.Hours,540,1122,42,H,F,400);txt(v.Address,540,1206,31,H,U,600);ccLine(1290);break
case 'pair':
 floral();box(110, 90,860,1170,W);frame(126,106,828,1138,'#c49891',2);cap(v.Kicker,540,202,24,R);photo(0,242,271,596,626,.5,.4);soft(v.Title,977,105,true,801,R);txt(v.Note,540,1097,32,H,U,600,'center',784);ccLine(1182);break
case 'sale':
 check('#d16c7d',35,.21);box( 90,90,900,1170,C);frame(107,107,866,1136,R,3);badge(540,246,163);cap(v.Kicker,540,433,25,R);soft(v.Title,599,144,true,819,R);soft(v.Offer,801,151,false,820,R);txt(v.Details,540,939,41,H,F,400);cap(v.Dates,540,1050,27,H);txt(v.Terms,540,1165,27,H,U,500,'center',819);break
case 'swatch':
 check('#8fa381',36,.35);photo(0,65,0,950,h,.5,.48);scallop(129,969,803,554,23,C);badge(534,987,139);soft(v.Title,1173,100,false,750,H,531);soft(v.Accent,1296,99,true,752,H,531);txt(v.Prompt,531,1431,33,H,U,600,'center',735);break
case 'toywide':
 photo(0,956,0,964,h);stripeHalf();badge(495,208,209);cap(v.Label,495,421,36,H);soft(v.Title,596,143,false,827,H,495);soft(v.Accent,768,145,true,845,H,495);cap(shop,493,974,28,H);break
case 'thank':
 floral();scallop(199,137,1402,926,39,C);frame(217,157,1366,885,S,3);badge(900,293,198);soft(v.Title,501,152,false,1255);soft(v.Accent,681,158,true,1255);txt(v.Line,900,843,50,H,U,600,'center',1273);txt(v.Signoff,900,945,50,H,F,400,'center',1242,0,true);break
case 'tag':
 check('#90a980',40,.35);scallop(78,100,744,1300,24,C);circle(450,161,26,'#dedccd');bow(450,354,1.6,'#748daa');soft(v.Title,567,114,false,672);soft(v.Accent,712,132,true,679);for(let i=0;i<2;i++){txt(i?v.From:v.To,145,924+i*147,39,H,F,400,'left',165,0,true);box(321,948+i*147,416,2,S)}badge(450,1264,180);break
}
function stripeHalf(){scallop(0,0,978,h,33,C)}
return warnings
}
