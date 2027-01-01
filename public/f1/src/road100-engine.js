// The bare engines of the open cars of the 100% series (road100-fine-21.js, road100-fine-22.js): a V8 with finned covers, a blower driven by a
// wide belt, a scoop on top and pipes down both sides, all of it plated as on the castings. From photographs; no scans, no third-party meshes, no marks.
import {mix} from './road100-trim.js?v=1';

const DARK=[.004,.005,.007];
// A bar of rounded section, w wide and h high, leaning by a about its own length: it runs from d0 to d1 with its middle at (x, y).
export const slab=(t,[x,y],a,[w,h],[d0,d1],[c,m],{e=5,seg=14,round=.012}={})=>{const {face,z,K,pick}=t,n=pick(seg*2,seg,8,6),ca=Math.cos(a),sa=Math.sin(a);
 const ring=(d,k)=>K(n,0,1).map(q=>{const b=q*2*Math.PI,p=v=>Math.sign(v)*Math.abs(v)**(2/e),u=p(Math.cos(b))*(w/2-k),v=p(Math.sin(b))*(h/2-k);return z([x+u*ca-v*sa,y+u*sa+v*ca,d]);});
 const rows=[ring(d0,round),ring(d0+round,0),ring(d1-round,0),ring(d1,round)],o=z([x,y,d0]),cap=(r,f)=>{t.face([r,r.map(()=>[o[0],o[1],r[0][2]])],c,m,[0,0,f]);};
 // (each quarter of the bar faces its own way)
 for(let q=0;q<4;q++){const i0=Math.round(n*q/4),i1=Math.round(n*(q+1)/4),b=(q+.5)/4*2*Math.PI,u=Math.cos(b),v=Math.sin(b);if(i1>i0)face(rows.map(r=>r.slice(i0,i1+1)),c,m,[u*ca-v*sa,u*sa+v*ca,0]);}
 cap(rows[0],-1);cap(rows[3],1);};

// A coil spring round a damper, from a to b ([x, y, d] both).
export const coil=(t,a,b,r,{turns=8,c=t.bright}={})=>{const {rod,K,pick,ctx}=t,n=pick(10,7,1,1);rod([a,b],r*.42,...c,pick(8,6,5,4));if(!ctx.close){rod([a.map((v,i)=>mix(v,b[i],.18)),a.map((v,i)=>mix(v,b[i],.82))],r*.86,...c,5);return;}
 rod(K(turns*n,0,1).map(q=>{const s=mix(.16,.84,q),w=q*turns*2*Math.PI;return [mix(a[0],b[0],s)+r*Math.cos(w),mix(a[1],b[1],s),mix(a[2],b[2],s)+r*Math.sin(w)];}),r*.20,...c,pick(5,4,4,4));};

// The engine. d: its front, y: the crank, k: its size; blower; scoop: 'barrel' (a drum on its side), 'holes' (a wide mouth with four throats),
// 'mouth' (one slot) or none; pipes: 'swept' (down, back and up again), 'gather' (four into a cone below); belt: its colour; covers, block: colours.
export function v8(t,{d,y,k=1,blower=true,scoop='holes',pipes='swept',covers,block,ribs=6,tilt=.80,high=.130}){
 const {ctx,rod,drum,form,face,bright,z,ink,coal,satin,gloss,pick,K,lin,kit}=t,{hi,close,far,twin}=ctx,L=.620*k,Y=v=>y+v*k,D=v=>d+v*k,X=v=>v*k,B=block?[lin(block),gloss]:bright,V=covers?[lin(covers),gloss]:bright,dark=[DARK,kit.grille],at=(x,v,q)=>[X(x),Y(v),D(q)];
 // the block, the sump, the case of the gearbox
 form(0,[[D(.010),X(.250),Y(-.060),Y(.260)],[D(.030),X(.300),Y(-.080),Y(.280)],[D(.590),X(.300),Y(-.080),Y(.280)],[D(.610),X(.250),Y(-.060),Y(.260)]],...B,{e:6,seg:18});
 form(0,[[D(.050),X(.190),Y(-.190),Y(-.060)],[D(.080),X(.230),Y(-.215),Y(-.060)],[D(.540),X(.230),Y(-.215),Y(-.060)],[D(.570),X(.190),Y(-.190),Y(-.060)]],...bright,{e:5,seg:14});
 if(!far)drum(at(0,.02,.620),'z',[[X(.180),-.01],[X(.180),X(.05)],[X(.120),X(.17)],[X(.095),X(.42)],[.0005,X(.43)]],...B,pick(20,12,8,5));
 // the heads and the finned covers over the valves
 twin(()=>{slab(t,[X(.215),Y(.235)],-tilt,[X(.190),X(.120)],[D(.020),D(.600)],B,{seg:12});
  slab(t,[X(.277),Y(.302)],-tilt,[X(.178),X(.082)],[D(.000),D(.620)],V,{seg:16,e:4,round:.018});
  if(close){const n=t.pick(5,3,0,0);for(let j=0;j<n;j++){const u=(j-(n-1)/2)*(.120/(n-1)),q=.352,p=[X(.277+u*Math.cos(tilt)+.042*Math.sin(tilt)),Y(.302-u*Math.sin(tilt)+.042*Math.cos(tilt))];void q;rod([[...p,D(.040)],[...p,D(.580)]],X(.0055),...V,4);}
   for(let j=0;j<4;j++){const e=.095+j*.143,p=[X(.277+.105*Math.sin(tilt)*.42),Y(.302+.105*Math.cos(tilt)*.42)];rod([[...p,D(e)],[p[0]+X(.022)*Math.sin(tilt),p[1]+X(.022)*Math.cos(tilt),D(e)]],X(.013),...bright,7);}}
  // the pipes
  const n=hi?4:2;
  if(pipes)for(let j=0;j<n;j++){const e=.075+j*(hi?.150:.40);
   if(pipes==='swept')rod([[.270,.175,e],[.345,.105,e+.010],[.415,.060,e+.050],[.475,.070,e+.120],[.520,.130,e+.180],[.545,.215,e+.215]].map(p=>at(...p)),X(hi?.036:.050),...bright,pick(12,8,6,4));
   else rod([[.270,.175,e],[.330,.150,e+.004],[.350,.060,mix(e,.300,.30)],[.345,-.080,mix(e,.300,.72)]].map(p=>at(...p)),X(hi?.030:.045),...bright,pick(12,8,5,4));
   if(close&&pipes==='swept')drum(at(.546,.222,e+.217),'y',[[X(.036),-.002],[X(.029),.002],[X(.027),-.030],[.0005,-.031]],...dark,10);}
  if(pipes==='gather'&&!far)rod([at(.345,-.060,.300),at(.340,-.150,.320),at(.320,-.205,.430)],X(.044),...bright,pick(12,8,5,4));});
 // the drive at the front: a damper, the pumps, the belt between its two wheels
 if(!far){drum(at(0,.010,0),'z',[[.0005,X(-.062)],[X(.030),X(-.062)],[X(.034),X(-.040)],[X(.088),X(-.038)],[X(.094),X(-.026)],[X(.094),X(-.004)],[.0005,X(.004)]],...bright,pick(26,16,9,5));
  if(hi)for(const s of [-1,1])drum(at(s*.115,.150,.010),'z',[[.0005,X(-.050)],[X(.046),X(-.044)],[X(.052),X(-.030)],[X(.052),X(.010)]],...bright,pick(18,11,7,4));}
 let top=.300;
 form(0,[[D(.060),X(.200),Y(.240),Y(.360)],[D(.080),X(.250),Y(.230),Y(.375)],[D(.540),X(.250),Y(.230),Y(.375)],[D(.560),X(.200),Y(.240),Y(.360)]],...bright,{e:4,seg:16});
 if(blower){const y0=.375,y1=.575,w=.270;top=y1;
  form(0,[[D(.030),X(w-.050),Y(y0+.010),Y(y1-.020)],[D(.050),X(w),Y(y0-.005),Y(y1)],[D(.590),X(w),Y(y0-.005),Y(y1)],[D(.610),X(w-.050),Y(y0+.010),Y(y1-.020)]],...bright,{e:3.4,seg:22});
  if(hi)for(let j=0;j<(close?ribs:3);j++){const e=mix(.100,.540,j/((close?ribs:3)-1)),b=K(pick(12,8,5,4),-1.15,1.15).map(q=>{const s=v=>Math.sign(v)*Math.abs(v)**(2/3.4);return at(s(Math.sin(q))*(w/2+.004),(y0+y1)/2+s(Math.cos(q))*((y1-y0)/2+.005),e);});rod(b,X(.0100),...bright,pick(6,5,4,4));}
  if(!far)drum(at(0,.475,.030),'z',[[.0005,X(-.105)],[X(.026),X(-.105)],[X(.030),X(-.090)],[X(.076),X(-.088)],[X(.080),X(-.076)],[X(.080),X(-.014)],[.0005,X(.010)]],...bright,pick(26,16,9,5));
  if(close)for(let j=0;j<7;j++){const a=j*2*Math.PI/7;drum(at(.050*Math.cos(a),.475+.050*Math.sin(a),-.060),'z',[[X(.0125),-.003],[X(.0105),.0005],[.0005,.0010]],...dark,7);}
  // (the belt: a wide band round both wheels, its two runs straight)
  if(hi){const r0=.098,r1=.084,n=pick(12,8,4,3),path=[...K(n,Math.PI,2*Math.PI).map(a=>[r0*Math.cos(a),.010+r0*Math.sin(a)]),...K(n,0,Math.PI).map(a=>[r1*Math.cos(a),.475+r1*Math.sin(a)])];path.push(path[0]);const c=[ink,satin];
   const row=(o,q)=>path.map(([u,v],i)=>{const a=path[i?i-1:path.length-2],b=path[i<path.length-1?i+1:1],l=Math.hypot(b[0]-a[0],b[1]-a[1])||1;return z(at(u+(b[1]-a[1])/l*o,v-(b[0]-a[0])/l*o,q));});
   const m=Math.floor(path.length/4);for(let q=0;q<path.length-1;q+=m){const e=Math.min(path.length-1,q+m),[u,v]=path[Math.min(path.length-1,q+(m>>1))],cut=r=>r.slice(q,e+1),N=[u,v-(v>.24?.475:.01),0];face([cut(row(.008,-.064)),cut(row(.008,.014))],...c,N);}
   face([row(0,-.064),row(.008,-.064)],...c,[0,0,-1]);}
 }
 // what the engine breathes through
 const s0=top+(blower?.050:.120);
 if(scoop){form(0,[[D(.120),X(.170),Y(top-.02),Y(s0+.02)],[D(.140),X(.190),Y(top-.02),Y(s0+.02)],[D(.480),X(.190),Y(top-.02),Y(s0+.02)],[D(.500),X(.170),Y(top-.02),Y(s0+.02)]],...bright,{e:5,seg:14});
  if(close)twin(()=>{for(const e of [.200,.400])drum(at(.110,top+.022,e),'x',[[X(.026),-.01],[X(.026),X(.030)],[X(.018),X(.036)],[.0005,X(.036)]],...bright,9);});}
 if(scoop==='barrel'){const c=s0+high/2,h=high/2;form(0,[[D(.000),X(.196),Y(c-h*.92),Y(c+h*.92)],[D(.014),X(.216),Y(c-h),Y(c+h)],[D(.500),X(.216),Y(c-h),Y(c+h)],[D(.540),X(.190),Y(c-h*.86),Y(c+h*.86)],[D(.555),X(.110),Y(c-h*.5),Y(c+h*.5)]],...bright,{e:2.6,seg:26});
  if(hi)form(0,[[D(-.004),X(.158),Y(c-h*.70),Y(c+h*.70)],[D(.010),X(.150),Y(c-h*.66),Y(c+h*.66)]],...dark,{e:2.4,seg:18});if(close){for(const v of [-.35,0,.35])rod([at(-.070,c+h*v,-.006),at(.070,c+h*v,-.006)],X(.0050),...bright,4);}}
 else if(scoop==='holes'){form(0,[[D(-.060),X(.350),Y(s0+.050),Y(s0+.140)],[D(-.045),X(.372),Y(s0+.040),Y(s0+.150)],[D(.120),X(.350),Y(s0+.010),Y(s0+.135)],[D(.330),X(.260),Y(s0-.005),Y(s0+.090)],[D(.520),X(.200),Y(s0-.005),Y(s0+.040)]],...bright,{e:4.2,seg:26});
  if(hi)for(const u of [-.120,-.040,.040,.120])drum(at(u,s0+.095,-.062),'z',[[X(.036),X(.010)],[X(.036),X(-.006)],[X(.029),X(-.006)],[X(.027),X(.004)]],...bright,pick(14,10,6,4));
  if(hi)for(const u of [-.120,-.040,.040,.120])drum(at(u,s0+.095,-.062),'z',[[X(.028),X(-.001)],[.0005,X(.0005)]],...dark,pick(12,9,6,4));}
 else if(scoop==='mouth'){form(0,[[D(-.030),X(.226),Y(s0+.050),Y(s0+.170)],[D(-.012),X(.250),Y(s0+.040),Y(s0+.182)],[D(.120),X(.246),Y(s0+.010),Y(s0+.165)],[D(.400),X(.220),Y(s0-.005),Y(s0+.080)],[D(.460),X(.170),Y(s0-.005),Y(s0+.030)]],...bright,{e:4.6,seg:24});
  if(hi)form(0,[[D(-.0335),X(.176),Y(s0+.080),Y(s0+.142)],[D(-.010),X(.170),Y(s0+.084),Y(s0+.138)]],...dark,{e:5,seg:14});if(close)rod([at(-.080,s0+.111,-.036),at(.080,s0+.111,-.036)],X(.0055),...bright,4);}
 void coal;
}
