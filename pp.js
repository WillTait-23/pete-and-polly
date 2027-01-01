/* Pete and Polly: one set of drawings for the films, the game and the books.
   Every drawing takes a canvas-style pen, so PP.svgPen() can turn the same picture into a sharp print. */
(function(G){
const TAU=Math.PI*2,C={O:'#ff5d52',Od:'#d93a3a',H:'#fff6e6',Hd:'#e4cfae',C:'#4b3f86',Cd:'#33296b',N:'#3aa0ff',Nd:'#1f74cf',S:'#ffd23f',Sd:'#e0a800',ink:'#2a1f4f',cheek:'rgba(255,255,255,.28)',rib:'#ffd23f',drop:'#6fd3ff',bub:'rgba(255,255,255,.55)'};
let INK=false,LW=7;
const lerp=(a,b,t)=>a+(b-a)*t,clamp=(x,a=0,b=1)=>Math.max(a,Math.min(b,x)),ease=t=>{t=clamp(t);return t*t*(3-2*t)},back=t=>{t=clamp(t);const s=1.7;t-=1;return t*t*((s+1)*t+s)+1};
function paint(c,f,sh,lw){ if(INK){c.fillStyle='#fff';c.fill();c.strokeStyle='#111';c.lineWidth=lw||LW;c.lineJoin='round';c.stroke()} else {c.fillStyle=f;c.fill()} }
function circ(c,x,y,r,f,lw){r=Math.max(0,r);c.beginPath();c.arc(x,y,r,0,TAU);paint(c,f,0,lw)}
function ell(c,x,y,a,b,f,rot=0,lw){c.beginPath();c.ellipse(x,y,a,b,rot,0,TAU);paint(c,f,0,lw)}
/* a ball with a soft edge and a shine: each kind of atom keeps its own colour everywhere */
function ball(c,x,y,r,k,o={}){r=Math.max(0,r);const f=C[k],d=C[k+'d'];
  if(INK){circ(c,x,y,r,'#fff',o.lw);return}
  circ(c,x,y,r,d);c.save();c.beginPath();c.arc(x,y,r,0,TAU);c.clip();circ(c,x-r*.10,y-r*.12,r*.97,f);ell(c,x-r*.5,y-r*.62,r*.24,r*.12,'rgba(255,255,255,.5)',-.68);c.restore()}
function line(c,pts,w,col){c.beginPath();c.moveTo(...pts[0]);if(pts.length==3)c.quadraticCurveTo(...pts[1],...pts[2]);else for(const p of pts.slice(1))c.lineTo(...p);c.lineCap='round';c.lineJoin='round';
  if(INK){c.strokeStyle='#111';c.lineWidth=w+9;c.stroke();c.strokeStyle='#fff';c.lineWidth=Math.max(2,w-4);c.stroke()}else{c.strokeStyle=col;c.lineWidth=w;c.stroke()}}
function face(c,o,R,dark){ // eyes, brows, cheeks, mouth
  const [lx,ly]=o.look||[0,0],b=o.blink||0,m=clamp(o.mouth||0),sm=o.smile==null?.8:o.smile,br=o.brow||0,sc=R/100,ink=INK?'#111':C.ink;c.save();c.scale(sc,sc);c.translate(lx*9,ly*7);
  for(const s of[-1,1]){const ex=s*33,ey=-20;
    if(!INK)ell(c,s*62,20,15,9,C.cheek);
    if(b>.75||o.happy){c.beginPath();c.moveTo(ex-20,ey+4);c.quadraticCurveTo(ex,ey+(o.happy?-20:16),ex+20,ey+4);c.strokeStyle=ink;if(!INK&&dark)c.strokeStyle='#fff';c.lineWidth=7;c.lineCap='round';c.stroke()}
    else{const eh=29*(1-b)*(o.wide?1.15:1);ell(c,ex,ey,23*(o.wide?1.12:1),eh,'#fff',0,5);ell(c,ex+lx*9,ey+ly*9,11.5,Math.min(13,eh*.8),ink,0,1);if(INK){c.fillStyle='#111';c.fill()}ell(c,ex+lx*9+4,ey+ly*9-5,4.2,4.2,'#fff',0,.1)}
    c.beginPath();c.moveTo(ex-18,ey-37-br*12+s*(o.cross||0)*-9);c.lineTo(ex+18,ey-37-br*12+s*(o.cross||0)*9);c.strokeStyle=INK?'#111':dark?'#8f83d6':C.Od;c.lineWidth=8;c.lineCap='round';c.stroke()}
  const w=30+sm*8-m*6,y=27;
  if(m<.08){c.beginPath();c.moveTo(-w*.8,y-sm*3);c.quadraticCurveTo(0,y+sm*24,w*.8,y-sm*3);c.strokeStyle=INK?'#111':dark?'#fff':C.ink;c.lineWidth=7;c.lineCap='round';c.stroke()}
  else{c.beginPath();c.moveTo(-w,y-4);c.quadraticCurveTo(0,y+sm*4,w,y-4);c.bezierCurveTo(w,y+18+m*36,-w,y+18+m*36,-w,y-4);c.closePath();
    if(INK){c.fillStyle='#fff';c.fill();c.strokeStyle='#111';c.lineWidth=6;c.stroke()}else{c.fillStyle='#3a1030';c.fill();c.save();c.clip();ell(c,0,y+22+m*26,w*.62,17,'#ff8fa0');c.fillStyle='#fff';c.fillRect(-w*.62,y-8,w*1.24,8+m*5);c.restore()}}
  c.restore()}
function hand(c,x,y,f){circ(c,x,y,15,f,6)}
function arm(c,sx,sy,a,col,h){if(!a)return;const ex=sx+a[0],ey=sy+a[1],mx=(sx+ex)/2+(a[2]||0),my=(sy+ey)/2+(a[3]==null?16:a[3]);line(c,[[sx,sy],[mx,my],[ex,ey]],13,col);hand(c,ex,ey,h)}
function begin(c,o){c.save();c.translate(o.x||0,o.y||0);const s=o.s||1;c.scale(s*(o.flip?-1:1),s);c.rotate(o.rot||0);const q=o.sq||0;c.scale(1+q,1-q)}
/* PETE. Water: one oxygen, and two hydrogens for boots, 104.5 degrees apart as they really are. */
function pete(c,o={}){begin(c,o);const A=52.25*Math.PI/180,w=o.walk||0,bx=Math.sin(A)*118,by=Math.cos(A)*118;
  if(o.shadow)ell(c,0,by+50,120,13,'rgba(30,15,70,.16)');
  for(const s of[-1,1]){const k=w?Math.max(0,Math.sin(w+(s>0?Math.PI:0)))*16:0;ball(c,s*bx,by-k,47,'H')}
  if(!o.noHands){arm(c,-80,12,o.armL||[-46,34],C.Od,C.O);arm(c,80,12,o.armR||[46,34],C.Od,C.O)}
  // wet quiff
  c.beginPath();c.moveTo(-26,-88);c.bezierCurveTo(-34,-128,10,-118,14,-150);c.bezierCurveTo(44,-124,40,-98,24,-86);c.closePath();paint(c,C.drop);
  ball(c,0,0,100,'O');face(c,o,100);
  if(o.drip!=null){const t=o.drip%1;c.save();c.globalAlpha=1-t;const X=118,Y=-20+t*t*150;c.beginPath();c.moveTo(X,Y-17);c.bezierCurveTo(X+15,Y+3,X+9,Y+14,X,Y+14);c.bezierCurveTo(X-9,Y+14,X-15,Y+3,X,Y-17);paint(c,C.drop);c.restore()}
  c.restore()}
/* POLLY. Carbon dioxide: one carbon, an oxygen each side in a dead straight line, and a double bond for each ribbon. */
function polly(c,o={}){begin(c,o);if(o.shadow)ell(c,0,150,90,10,'rgba(30,15,70,.13)');
  const sw=o.swing||0;
  for(const s of[-1,1]){c.save();c.rotate(s*sw*.05);ball(c,s*152,0,64,'O');for(const d of[-17,17]){c.beginPath();c.rect(s>0?80:-104,d-9,24,18);paint(c,C.rib,0,5)}c.restore()}
  if(!o.noHands){arm(c,-66,56,o.armL||[-52,22],C.Cd,C.C);arm(c,66,56,o.armR||[52,22],C.Cd,C.C)}
  ball(c,0,0,94,'C');face(c,o,94,true);
  const t=o.t||0;[[-30,-112,13],[2,-128,18],[34,-110,11]].forEach(([x,y,r],i)=>{const yy=y+Math.sin(t*2.4+i*2)*5;c.beginPath();c.arc(x,yy,r,0,TAU);if(INK)paint(c,'#fff',0,5);else{c.fillStyle='rgba(190,238,255,.65)';c.fill();c.strokeStyle='#fff';c.lineWidth=3;c.stroke();ell(c,x-r*.35,yy-r*.35,r*.25,r*.25,'#fff')}});
  c.restore()}
/* the crowd: small molecules, simple faces. atoms: [kind,x,y,r] back to front; face sits on the first */
const MOL={
 water:{n:'Water',f:'H2O',a:[['H',-36,28,19],['H',36,28,19],['O',0,0,39]],face:2},
 co2:{n:'Carbon dioxide',f:'CO2',a:[['O',-54,0,26],['O',54,0,26],['C',0,0,37]],face:2,dark:1},
 oxygen:{n:'Oxygen',f:'O2',a:[['O',29,0,37],['O',-29,0,37]],face:1},
 hydrogen:{n:'Hydrogen',f:'H2',a:[['H',20,0,26],['H',-20,0,26]],face:1},
 nitrogen:{n:'Nitrogen',f:'N2',a:[['N',28,0,36],['N',-28,0,36]],face:1},
 methane:{n:'Methane',f:'CH4',a:[['H',-38,-30,20],['H',38,-30,20],['H',-38,32,20],['H',38,32,20],['C',0,0,40]],face:4,dark:1},
 ammonia:{n:'Ammonia',f:'NH3',a:[['H',-40,26,20],['H',40,26,20],['H',0,46,20],['N',0,0,39]],face:3},
 ozone:{n:'Ozone',f:'O3',a:[['O',-50,30,32],['O',50,30,32],['O',0,0,35]],face:2},
 hsulf:{n:'Hydrogen sulfide',f:'H2S',a:[['H',-40,28,20],['H',40,28,20],['S',0,0,44]],face:2}};
function mini(c,k,o={}){const M=MOL[k];begin(c,o);const lw=o.lw||5;M.a.forEach(([e,x,y,r])=>ball(c,x,y,r,e,{lw}));if(o.face!==0){const [,x,y,r]=M.a[M.face],d=M.dark&&!INK,i=INK?'#111':d?'#fff':C.ink;const q=r/38;
   for(const s of[-1,1]){if(o.sleep){c.beginPath();c.moveTo(x+s*12*q-6*q,y-5*q);c.lineTo(x+s*12*q+6*q,y-5*q);c.strokeStyle=i;c.lineWidth=3.4*q;c.lineCap='round';c.stroke()}else{c.beginPath();c.ellipse(x+s*12*q,y-6*q,4.6*q,6.2*q,0,0,TAU);c.fillStyle=i;c.fill()}}
   c.beginPath();if(o.mouth){c.ellipse(x,y+10*q,6*q,(3+6*o.mouth)*q,0,0,TAU);c.fillStyle=i;c.fill()}else{c.moveTo(x-9*q,y+7*q);c.quadraticCurveTo(x,y+(16)*q,x+9*q,y+7*q);c.strokeStyle=i;c.lineWidth=3.6*q;c.lineCap='round';c.stroke()}}
  c.restore()}
function bubble(c,x,y,r,a=1){r=Math.max(0,r);c.save();c.globalAlpha*=a;c.beginPath();c.arc(x,y,r,0,TAU);if(INK)paint(c,'#fff',0,5);else{c.fillStyle='rgba(235,250,255,.42)';c.fill();c.strokeStyle='rgba(255,255,255,.9)';c.lineWidth=Math.max(2,r*.06);c.stroke();ell(c,x-r*.42,y-r*.45,r*.2,r*.11,'rgba(255,255,255,.95)',-.7)}c.restore()}
/* a pen that writes SVG instead of pixels */
function svgPen(){const out=[],st=[];let m=[1,0,0,1,0,0],p='',S={fillStyle:'#000',strokeStyle:'#000',lineWidth:1,globalAlpha:1,lineCap:'butt',lineJoin:'miter'},clip='',n=0;const id='k'+Math.random().toString(36).slice(2,8);
 const mul=(a,b)=>[a[0]*b[0]+a[2]*b[1],a[1]*b[0]+a[3]*b[1],a[0]*b[2]+a[2]*b[3],a[1]*b[2]+a[3]*b[3],a[0]*b[4]+a[2]*b[5]+a[4],a[1]*b[4]+a[3]*b[5]+a[5]];
 const f=x=>(+x.toFixed(2)),P=(x,y)=>f(m[0]*x+m[2]*y+m[4])+' '+f(m[1]*x+m[3]*y+m[5]);
 const arcP=(x,y,a,b,r,s,e)=>{const N=8;let d='';const full=Math.abs(e-s)>=TAU-1e-6;for(let i=0;i<N;i++){const t0=s+(e-s)*i/N,t1=s+(e-s)*(i+1)/N,k=4/3*Math.tan((t1-t0)/4),q=(u,v)=>[x+u*a*Math.cos(r)-v*b*Math.sin(r),y+u*a*Math.sin(r)+v*b*Math.cos(r)],c0=Math.cos(t0),s0=Math.sin(t0),c1=Math.cos(t1),s1=Math.sin(t1);if(!i)d+=(p&&!p.endsWith('Z')&&!full?'L':'M')+P(...q(c0,s0));d+='C'+P(...q(c0-k*s0,s0+k*c0))+' '+P(...q(c1+k*s1,s1-k*c1))+' '+P(...q(c1,s1))}p+=d+(full?'Z':'')};
 const al=()=>S.globalAlpha<1?` opacity="${f(S.globalAlpha)}"`:'',cl=()=>clip?` clip-path="url(#${clip})"`:'';
 const o={save(){st.push([m.slice(),{...S},clip])},restore(){const z=st.pop();if(z){m=z[0];S=z[1];clip=z[2]}},translate(x,y){m=mul(m,[1,0,0,1,x,y])},scale(x,y){m=mul(m,[x,0,0,y==null?x:y,0,0])},rotate(a){m=mul(m,[Math.cos(a),Math.sin(a),-Math.sin(a),Math.cos(a),0,0])},
 beginPath(){p=''},moveTo(x,y){p+='M'+P(x,y)},lineTo(x,y){p+='L'+P(x,y)},quadraticCurveTo(a,b,x,y){p+='Q'+P(a,b)+' '+P(x,y)},bezierCurveTo(a,b,c,d,x,y){p+='C'+P(a,b)+' '+P(c,d)+' '+P(x,y)},closePath(){p+='Z'},arc(x,y,r,s,e){arcP(x,y,r,r,0,s,e)},ellipse(x,y,a,b,r,s,e){arcP(x,y,a,b,r,s,e)},rect(x,y,w,h){p+='M'+P(x,y)+'L'+P(x+w,y)+'L'+P(x+w,y+h)+'L'+P(x,y+h)+'Z'},
 fill(){out.push(`<path d="${p}" fill="${S.fillStyle}"${al()}${cl()}/>`)},stroke(){const k=Math.sqrt(Math.abs(m[0]*m[3]-m[1]*m[2]));out.push(`<path d="${p}" fill="none" stroke="${S.strokeStyle}" stroke-width="${f(S.lineWidth*k)}" stroke-linecap="${S.lineCap}" stroke-linejoin="${S.lineJoin}"${al()}${cl()}/>`)},fillRect(x,y,w,h){const q=p;p='';o.rect(x,y,w,h);o.fill();p=q},
 clip(){const k=id+(n++);out.push(`<clipPath id="${k}"><path d="${p}"${cl()}/></clipPath>`);clip=k},svg(vb,ex=''){return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${vb}" ${ex}>${out.join('')}</svg>`},inner(){return out.join('')}};
 for(const k of Object.keys(S))Object.defineProperty(o,k,{get:()=>S[k],set:v=>{S[k]=v}});return o}
G.PP={C,MOL,pete,polly,mini,bubble,ball,circ,ell,line,svgPen,lerp,clamp,ease,back,TAU,ink(v,lw){INK=!!v;LW=lw||7}};
})(typeof window!=='undefined'?window:globalThis);
