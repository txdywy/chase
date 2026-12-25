// The Cement Mixer, one of the 2010 Red Line Club releases: the lorry of road12d.js with a great yellow drum on it, laid back on a
// mustard frame, a ribbed housing behind the cab and a chute at the tail. From photographs of the casting and the drawings on
// its card; no scans, third-party meshes or badges. (The casting copies no real lorry: its size and figures are estimates.)
import {SHAPES12D,WHEELS12D,features12d,openers12d} from './road12d.js?v=2';
const mix=(a,b,t)=>a+(b-a)*t,Q=Math.PI/2;

export const SHAPES10G={mixer:{...SHAPES12D.dumper}};
export const WHEELS10G={mixer:WHEELS12D.dumper};

// The drum: the middle of its front face [distance, height], the lean of its axis, and [along the axis, radius] of its skin.
const FACE=[2.560,1.585],LEAN=.200,CO=Math.cos(LEAN),SI=Math.sin(LEAN);
const SKIN=[[0,.0005],[0,.360],[.012,.392],[.045,.420],[.970,.700],[1.050,.722],[1.130,.728],[1.240,.727],[1.330,.716],[2.620,.462],[2.665,.446],[2.690,.415],[2.700,.352],[3.010,.345],[3.020,.330],[3.010,.312],[2.780,.300]];

export function features10g(kit){
 const {C,LENS,METAL,GLASS,grid}=kit,dull=C(.45,.4,.20);
 // ---- everything the lorry carries ----
 const load=(ctx,{face,crate,form,rod,drum,z,K,pick,range,letters,bright,gloss,satin,mould,ink,coal,deep,R,PIN,P})=>{
  const {g,hero,close,hi,twin}=ctx,Y=[[.86,.56,.010],mould],shade=[R[0].map(v=>v*.45),satin],O=[1,0,0],U=[0,1,0],F=[0,0,-1],B=[0,0,1],D=[0,-1,0];
  // the housing behind the cab: a tall chest whose flanks slope back in steps, grooves across its shoulders, a tank on its lap
  form(0,[[1.720,1.62,1.200,1.700],[1.740,1.70,1.200,1.745],[2.100,1.70,1.200,1.745],[2.200,1.64,1.200,1.640],[2.480,1.40,1.200,1.400],[2.520,1.34,1.200,1.300]],...R,{e:9,seg:22});
  if(hi)for(let i=0;i<pick(6,6,3,1);i++){const y=1.360+i*pick(.056,.056,.11,.2);twin(()=>rod([[.835,y,1.780],[.845,y,1.900],[.835,y,2.060]],.0140,...R,pick(7,5,4,4)));}
  if(hi)for(let i=0;i<pick(5,4,2,1);i++){const d=1.800+i*pick(.070,.090,.16,.3);rod([[-.70,1.752,d],[0,1.758,d],[.70,1.752,d]],.0150,...R,pick(7,5,4,4));}
  twin(()=>{crate([.560,.880,1.210,1.330,2.420,3.020],...R);if(hi)drum([.720,1.335,2.780],'y',[[.050,-.004],[.050,.014],[.036,.022],[.0005,.022]],...bright,pick(18,12,7,5));
   if(close)for(const d of [2.480,2.960])drum([.720,1.332,d],'y',[[.018,-.004],[.016,.010],[.0005,.012]],...bright,10);
   // the water tank's gauge, a hose down to the pump
   if(hi)rod([[.852,1.560,2.140],[.870,1.500,2.260],[.820,1.330,2.360]],.018,ink,satin,pick(8,6,4,4));});
  // bright-edged pressings on the skirt: four open hoops that hang from its shoulder
  if(hi)twin(()=>{for(let j=0;j<4;j++){const d=2.480+j*.245,w=.090;rod([[1.004,1.000,d-w],[1.006,.640,d-w],[1.006,.600,d-w+.030],[1.006,.600,d+w-.030],[1.006,.640,d+w],[1.004,1.000,d+w]],.0110,...P,pick(7,5,4,4));}});
  // the drive: a motor low between the rails, its shaft and chain wheel up to the face of the drum
  crate([-.300,.300,.900,1.180,2.560,3.060],coal,gloss,.030);if(hi)for(let i=0;i<pick(7,5,3,1);i++)crate([-.312,.312,.930,1.150,2.620+i*pick(.062,.09,.16,.3),2.644+i*pick(.062,.09,.16,.3)],coal,gloss,.004);
  drum([0,FACE[1]-.02,FACE[0]-.120],'z',[[.0005,-.05],[.150,-.05],[.170,-.03],[.170,.05],[.120,.08],[.120,.150]],...bright,pick(26,18,10,6));
  drum([0,1.050,3.240],'z',[[.0005,-.16],[.110,-.16],[.120,-.14],[.120,.16],[.0005,.17]],...bright,pick(20,14,8,5));
  if(hi)twin(()=>{rod([[.120,1.040,3.10],[.200,1.02,3.40],[.160,1.00,4.40]],.024,ink,satin,pick(8,6,4,4));rod([[.300,1.110,4.10],[.300,1.110,5.30]],.030,...bright,pick(10,7,5,4));});
  face([2.5,4.0,5.2].map(d=>[-1,0,1].map(s=>z([s*.40,.930,d]))),ink,satin,U);

  ctx.from=g.n;
  // ==== from here on it tips: the drum ====
  const at=(s,r,a)=>{const c=r*Math.cos(a);return z([r*Math.sin(a),FACE[1]+s*SI+c*CO,FACE[0]+s*CO-c*SI]);},n=pick(56,34,18,10);
  const skin=hi?SKIN:SKIN.filter((_,i)=>[0,1,3,5,7,9,10,12,13,16].includes(i)),turn=(rows,c,m,k=n,flip=false)=>grid(g,rows.map(([s,r])=>range(k,t=>at(s,r,t*2*Math.PI))),c,m,flip);
  turn(skin,...Y,n,true);turn([[2.780,.300],[2.760,.0005]],deep,satin,pick(28,18,10,6),true);
  if(hi){turn([[1.176,.7285],[1.178,.7325],[1.188,.7325],[1.190,.7285]],ink,satin,n,true);
   // rings: bolts round the front face, a steel track for the rollers, a lip round the mouth
   turn([[2.800,.352],[2.802,.380],[2.880,.380],[2.882,.350]],[.30,.31,.33],dull,n,true);
   if(close)for(let i=0;i<14;i++){const a=i*Math.PI/7,p=at(-.004,.330,a);drum([p[0],p[1],p[2]-ctx.dz(0)],'z',[[.0005,-.014],[.018,-.012],[.018,.006]],...bright,8);}
   // three fins that wind round inside the mouth
   for(let j=0;j<3;j++)grid(g,range(pick(10,7,4,2),t=>[.080,.302].map(r=>at(2.790+.200*t,r,j*2.094+t*1.5))),...Y,false),grid(g,range(pick(10,7,4,2),t=>[.080,.302].map(r=>at(2.794+.200*t,r,j*2.094+t*1.5))),...Y,true);}
  // words round the skin, one to a side, reading up towards the crown
  if(hi)for(const s of [-1,1]){const r0=(x)=>mix(.716,.462,(x-1.330)/1.290),f=(u,v,l)=>{const x=1.620-v,r=r0(x)+.003+l;return at(x,r,s*(Q*.92)-s*u/r*1);};
   letters(g,(u,v,l)=>f(s>0?-u:u,v,l),'STIR WELL',0,0,.980,.150,[.020,.018,.016],gloss,{lift:.004,pen:.20,gap:1.35});
   const b=(u,w)=>f(u,w-.250,.002);grid(g,range(pick(12,8,5,2),t=>[-.022,.022].map(w=>b(mix(-.48,.48,t),w))),[.80,.05,.012],gloss,s>0);}

  // ==== the cradle: two beams, rollers, a tall frame round the mouth, a hopper over it, the chute ====
  twin(()=>{
   crate([.500,.640,1.224,1.330,3.560,6.140],...R);crate([.640,.900,1.224,1.300,4.640,5.560],...R);if(hi)rod([[.77,1.310,4.700],[.77,1.310,5.500]],.032,...R,pick(9,7,5,4));
   const post=y=>mix(5.980,5.640,(y-1.224)/1.216);
   face([1.224,1.60,2.05,2.44].map(y=>[[.50,-.03],[.50,.20]].map(([x,o])=>z([x+.10*(1-(y-1.224)/1.2),y,post(y)+o]))),...R,O);
   for(const [o,nn] of [[-.03,F],[.20,B]])face([1.224,1.60,2.05,2.44].map(y=>[.300-.02*(y>2.2?1:0),.50+.10*(1-(y-1.224)/1.2)].map(x=>z([x,y,post(y)+o]))),...R,nn);
   if(hi)face([1.224,1.60,2.05,2.44].map(y=>[-.03,.20].map(o=>z([.300-.02*(y>2.2?1:0),y,post(y)+o]))),...shade,[-1,0,0]);
   if(hi){rod([[.560,1.330,5.200],[.480,1.720,5.480]],.030,...R,pick(8,6,4,4));for(const s of [2.841]){const p=at(s,.440,2.30);drum([p[0],p[1],p[2]-ctx.dz(0)],'z',[[.0005,-.055],[.060,-.050],[.064,-.030],[.064,.030],[.060,.050],[.0005,.055]],...bright,pick(18,12,8,5));rod([[p[0],p[1],p[2]-ctx.dz(0)],[.500,1.380,5.420]],.026,ink,gloss,pick(8,6,4,4));}}
  });
  // (its head, a plate across with rounded shoulders; the hopper: a scoop that opens upward into the mouth)
  {const m=pick(12,8,5,3),arch=(r,y)=>K(m,-1,1).map(t=>[Math.sin(t*Q)*r,y+Math.cos(t*Q)*r*.32]);
   for(const [d,nn] of [[5.612,F],[5.842,B]])face([arch(.500,2.440),arch(.500,2.440).map(([x])=>[x,2.360])].map(l=>l.map(([x,y])=>z([x,y,d]))),...R,nn);
   face([5.612,5.842].map(d=>arch(.500,2.440).map(([x,y])=>z([x,y,d]))),...R,U);if(hi)face([5.612,5.842].map(d=>[-1,1].map(s=>z([s*.480,2.360,d]))),...shade,D);
   if(hi)drum([0,2.605,5.727],'y',[[.110,-.03],[.110,.030],[.080,.040],[.074,.010],[.0005,.006]],...R,pick(20,14,8,5));
   const ring=[[.345,5.800],[.400,5.800],[.400,5.905],[.345,5.905]].map(([r,d])=>range(n,t=>z([r*Math.sin(t*2*Math.PI),2.095+r*Math.cos(t*2*Math.PI),d])));face(ring,...R,B);
   if(hi)drum([0,2.095,5.830],'z',[[.0005,0],[.346,0]],deep,satin,pick(28,18,10,6));}
  // the chute: a trough that falls away behind, on a pivot
  {const tr=pick(12,8,5,3),row=(t,l)=>K(tr,-1,1).map(k=>{const d=mix(5.880,6.420,t),w=mix(.210,.150,t);return z([w*Math.sin(k*Q)*(1+l),mix(2.020,1.720,t)-w*Math.cos(k*Q)*.9*(1+l),d]);});
   face(K(3,0,1).map(t=>row(t,0)),...shade,U);face(K(3,0,1).map(t=>row(t,.10)),...R,D);
   for(const s of [-1,1])rod([[s*.220,2.020,5.880],[s*.160,1.720,6.420]],.018,...R,pick(8,6,4,4));if(hi)rod(K(tr,-1,1).map(k=>[.160*Math.sin(k*Q),1.720-.145*Math.cos(k*Q),6.420]),.018,...R,pick(8,6,4,4));
   crate([-.090,.090,1.260,1.560,5.960,6.120],...R);if(hi)rod([[0,1.560,6.040],[0,1.720,6.080]],.045,...bright,pick(12,8,6,4));}
  void PIN;void hero;void LENS;void METAL;void GLASS;
 };
 return {mixer:features12d(kit,{frame:[.50,.265,.022],plate:'STIR 1',load}).dumper};
}

export function openers10g(){
 return {
 // The drum in its cradle tips up about a pin at the tail.
 mixer:openers12d().dumper,
 };
}

// What this file adds to the garage (roadload.js fetches it when one of its cars is wanted).
export const pack={shapes:SHAPES10G,wheels:WHEELS10G,features:features10g,openers:openers10g};
