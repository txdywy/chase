// A parcel van on a hot rod's frame, one of the 2011 Red Line Club releases and a casting of 1971 come back: a tall box with
// an oval port in each flank, a roof that reaches forward over an open front like the peak of a cap, a plated eight in full
// view under the box, brass barrels beside the seats. The whole body tips up about its tail over the seats and the engine.
// In the form of road11f.js, from photographs of the casting and the drawings on its card; no scans, third-party meshes or badges.
import {clubTools} from './roadclub.js?v=5';
import {range,undress,facing,rounded,holed} from './road21forms.js?v=1';
import {parts26} from './road26f.js?v=3';
const unit=t=>Math.min(1,Math.max(0,t)),smooth=t=>unit(t)**2*(3-2*unit(t)),mix=(a,b,t)=>a+(b-a)*t;
const along=l=>d=>{let i=0;while(i<l.length-2&&l[i+1][0]<d)i++;const [a,b]=[l[i],l[i+1]];return mix(a[1],b[1],unit((d-a[0])/(b[0]-a[0])));};

// Distances run back from the lamps. Axles; the cowl, the front edge of the peak, the ridge, where the box begins and ends;
// the floor of the box and the foot of the tub; the pin [height, distance].
const A=.345,Z=A+2.450,COWL=.500,PEAK=.640,RIDGE=1.390,BOX=1.720,END=2.990,DECK=.910,FOOT=.350,PIN=[.900,2.960];
const PLAN=along([[COWL,.462],[1.000,.512],[RIDGE,.548],[BOX,.560],[END,.560]]);
// The upper edge of the flanks: down the peak in a shallow curve, almost level along the box.
const EAVE=along([[PEAK,1.392],[.800,1.500],[.980,1.592],[1.180,1.668],[RIDGE,1.722],[BOX,1.706],[END,1.644]]);
// The edge of the opening: under the peak, back to the port, down and forward along the top of the tub.
const UNDER=along([[PEAK,1.368],[.800,1.440],[1.030,1.530]]),POST=along([[.930,1.140],[1.170,1.270],[1.530,1.030]]);
const RAIL=along([[COWL,.905],[.555,.900],[.600,.790],[1.000,.775],[1.140,.930],[BOX,.930]]);
const sideX=(d,y)=>PLAN(d)*(1-.055*unit((.80-y)/.45)**1.5)-.012*unit((y-DECK)/.8);

export const SHAPES11N={
 ttotaller:{
  // (the skin of the shared body is dropped again in features11n: every panel of this one is its own)
  front:A,length:3.330,crown:0,fairing:.10,crisp:.010,ownDoors:true,thin:true,fan:8,columns:3,eye:.20,
  shoulder:[.030,.025],sill:.350,flare:[0,.5,.6],sidewall:[0,0],
  arches:[[.05,.2,0,1],[.05,.2,0,1]],
  body:[[0,.780,.770,.400],[COWL,.900,.890,.440],[1.70,.930,.920,.540],[3.330,.910,.900,.540]],
  nose:[[.34,.01],[.60,0],[.78,.004]],tail:[[.34,.01],[.60,0],[.91,.004]],sweep:[.010,.010],
  cabin:{open:{foot:[.600,.80],top:[.640,.90,1.35],bow:0,bare:true},a:.560,b:.720,c:2.500,d:2.900,base:.460,roof:.460,door:1.600,quarter:2.40,frit:.5},
  seat:1.250,trimming:['#141517','#222428'],cuts:[[0,.5,1],[0,1]],
  hem:(d,open)=>Math.max(open,.350),floor:()=>.350,
 },
};
export const WHEELS11N={
 // five plated wedges over a dark well
 ttotaller:{count:5,width:.0320,lip:.022,twist:0,caliper:'#1c1d20',dish:.022,polished:true,hub:true,taper:[.55,1.0,1.75,2.55],cap:'#1c1d20'},
};

export function features11n(kit){
 const {C,GLASS,LIGHT,LENS,CHROME,METAL,glass,steel,enamel,grille,tint,grid}=kit;
 const {shop,spin,turned}=clubTools(kit),{hoop,tag}=parts26(kit);
 const satin=C(.42,.1,.35),gloss=C(.16,.05,.89),hide=C(.55,.03,.05),plain=C(.62,.02,.05),plated=C(.13,.92,.50),gilt=C(.17,.94,.45);
 const deep=[.004,.005,.007],ink=[.010,.011,.012],coal=[.022,.023,.026],dark=[.024,.025,.028],scarlet=[.62,.014,.012],bright=[[.78,.78,.79],plated],brass=[[.78,.46,.085],gilt],chrome=[steel,CHROME];
 return {
 ttotaller(ctx){
  const {g,G,hero,close,hi,paint,PAINT,dz,twin}=ctx,{rod,drum}=shop(ctx),face=facing(g,grid),P=[paint,PAINT],shut=tint(paint,.13);
  undress(g);
  const F=[0,0,-1],O=[1,0,0],B=[0,0,1],U=[0,1,0],D=[0,-1,0],z=p=>[p[0],p[1],dz(p[2])],pick=(a,b,c,d)=>hero?a:close?b:hi?c:d;
  const K=(n,a,b)=>range(n,t=>mix(a,b,t));
  const form=(x,rows,c,m,{e=4,seg=16}={})=>g.loft(rows.map(([d,w,b,t])=>({x,z:dz(d),w,bot:b,top:t,e})),{seg:hero?seg:close?10:hi?6:5,sub:1,c,m});
  const cup=(p,ax,rows,c,m,n=pick(26,16,9,6))=>drum(p,ax,rows,c,m,n);
  // A smooth tube through points [x, y, d, r].
  const limb=(pts,c,m,n=pick(12,8,6,4),k=pick(4,3,1,1),loop=false)=>{
   const l=pts.length-1,cat=(i,t)=>{const [p,q,r,s]=[pts[Math.max(0,i-1)],pts[i],pts[i+1],pts[Math.min(l,i+2)]];return q.map((_,j)=>.5*(2*q[j]+(r[j]-p[j])*t+(2*p[j]-5*q[j]+4*r[j]-s[j])*t*t+(3*q[j]-p[j]-3*r[j]+s[j])*t**3));};
   const run=[...Array.from({length:l*k},(_,i)=>cat(Math.floor(i/k),i%k/k)),pts[l]];
   // (a pipe that goes straight up and down keeps one thickness and is drawn without a twist)
   if(loop)return void g.tube(run.map(z),pts[0][3],pts[0][3],{sides:n,c,m,up:[1,0,0]});
   grid(g,run.map((p,i)=>{const a=run[Math.max(0,i-1)],b=run[Math.min(run.length-1,i+1)],at=turned(z(p),[b[0]-a[0],b[1]-a[1],b[2]-a[2]]);return range(n,t=>at(Math.max(.0005,p[3]),0,t*2*Math.PI));}),c,m,false);
  };

  // ==== the frame and the axles ====
  twin(()=>{
   grid(g,[[.16,.420],[.50,.400],[1.60,.380],[2.20,.390],[2.60,.480],[2.960,.560]].map(([d,y])=>[[0,-.045],[0,.045],[.056,.045],[.056,-.045],[0,-.045]].map(([x,v])=>z([.270+x,y+v,d]))),coal,gloss,false);
   // a brass barrel with two bands, its cap, the strap it hangs by
   cup([.705,.318,1.375],'z',hi?[[.0005,-.226],[.060,-.224],[.118,-.212],[.142,-.190],[.146,-.150],[.158,-.146],[.158,-.112],[.148,-.108],[.151,0],[.148,.108],[.158,.112],[.158,.146],[.146,.150],[.142,.190],[.118,.212],[.060,.224],[.0005,.226]]:[[.0005,-.226],[.120,-.212],[.150,-.17],[.150,.17],[.120,.212],[.0005,.226]],...brass,pick(34,20,10,6));
   if(hi){cup([.705,.466,1.375],'y',[[.034,-.006],[.034,.018],[.026,.026],[.0005,.028]],...brass,pick(16,10,7,5));for(const d of [1.246,1.504])rod([[.320,.380,d],[.560,.300,d]],.016,...chrome,pick(8,6,4,4));}
   // a coil over a damper at the front, a stay to the beam
   if(hi){rod([[.330,.640,A+.10],[.470,G.rF+.02,A]],.018,...chrome,pick(8,6,4,4));if(close)for(let j=0;j<8;j++){const t=.12+j*.095;cup([mix(.330,.470,t),mix(.640,G.rF+.02,t),mix(A+.10,A,t)],'y',[[.030,-.007],[.038,0],[.030,.007]],coal,gloss,10);}
    rod([[.440,G.rF-.02,A+.02],[.330,.360,.95]],.016,...chrome,pick(8,6,4,4));}
  });
  rod([[-.700,G.rF,A],[-.44,G.rF-.01,A],[-.24,.300,A],[.24,.300,A],[.44,G.rF-.01,A],[.700,G.rF,A]],.027,...chrome,pick(10,7,5,4));
  rod([[-.66,G.rR,Z],[.66,G.rR,Z]],.048,coal,gloss,pick(12,8,5,4));
  cup([0,G.rR,Z],'z',[[.0005,-.170],[.060,-.170],[.080,-.110],[.150,-.070],[.150,.060],[.110,.110],[.0005,.125]],...chrome);
  if(hi)rod([[0,.420,2.34],[0,.380,Z-.15]],.034,coal,gloss,pick(10,8,5,4));
  for(const [d,y] of [[.180,.42],[1.66,.38],[2.94,.555]])rod([[-.300,y,d],[.300,y,d]],.028,coal,satin,pick(8,6,4,4));

  // ==== the face: a brass housing between two great lamps ====
  form(0,[[.075,.300,.420,.690],[.095,.340,.400,.710],[.215,.340,.400,.710],[.235,.300,.420,.690]],...brass,{e:4,seg:22});
  if(hi){face([.440,.670].map(y=>[-.125,.125].map(x=>z([x,y,.072]))),deep,grille,F);
   for(let i=0;i<pick(9,7,4,1);i++){const x=mix(-.112,.112,i/pick(8,6,3,1));rod([[x,.436,.068],[x,.674,.068]],.0065,...brass,pick(6,5,4,4));}
   for(const y of [.436,.674])rod([[-.135,y,.066],[.135,y,.066]],.013,...brass,pick(8,6,4,4));}
  cup([0,.700,.155],'y',[[.052,0],[.052,.030],[.040,.044],[.024,.050],[.024,.066],[.0005,.070]],...brass,pick(20,12,7,5));
  twin(()=>{const o=[.275,.610,.120];rod([[.150,.560,.165],[.275,.560,.160]],.030,...brass,pick(8,6,4,4));
   if(hi)for(const y of [.470,.655])rod([[.160,y,.155],[.205,y,.150]],.024,...brass,pick(10,7,5,4));
   cup(o,'z',hi?[[.092,-.072],[.106,-.066],[.110,-.052],[.106,-.036],[.096,-.030],[.092,.020],[.070,.066],[.040,.090],[.0005,.098]]:[[.104,-.06],[.090,.02],[.0005,.090]],...brass,pick(34,20,10,6));
   cup(o,'z',[[.0005,-.104],[.040,-.100],[.074,-.088],[.093,-.069]],[.80,.82,.84],LENS,pick(34,20,10,6));
   // the short linkage from the housing to the cowl
   if(hi){rod([[.120,.640,.230],[.150,.700,.500]],.020,...chrome,pick(8,6,4,4));rod([[.210,.480,.220],[.240,.470,.505]],.017,coal,gloss,pick(8,6,4,4));}});
  form(0,[[.250,.240,.430,.640],[.275,.280,.410,.670],[.420,.280,.410,.670],[.470,.240,.430,.640]],coal,gloss,{e:5});
  if(hi)for(const d of [.300,.345,.390])form(0,[[d,.300,.395,.685],[d+.016,.300,.395,.685]],...chrome,{e:5});

  // ==== the engine: a plated eight under the box, a cover of folded pipes on each flank, four tubes that run back over the tyre ====
  form(0,[[1.745,.420,.340,.820],[1.770,.480,.320,.850],[2.300,.480,.320,.850],[2.330,.420,.340,.820]],coal,gloss,{e:6,seg:18});
  if(hi)cup([0,.560,1.745],'z',[[.0005,-.022],[.100,-.022],[.130,-.014],[.130,0]],...chrome);
  if(hi){cup([0,.850,2.040],'y',[[.150,0],[.158,.006],[.158,.012],[.146,.016],[.146,.036],[.158,.040],[.158,.046],[.140,.052],[.030,.052],[.026,.058],[.0005,.058]],...chrome,pick(36,22,12,8));
   cup([0,.850,1.830],'y',[[.052,0],[.052,.022],[.040,.036],[.0005,.038]],...brass,pick(20,12,7,5));}
  form(0,[[2.330,.240,.340,.640],[2.420,.220,.340,.600],[2.560,.150,.340,.500]],...chrome,{e:4});
  twin(()=>{
   const slab=(d0,d1,y0,y1,x0,x1,r,c,m)=>{const o=(k,x)=>{const p=rounded([d0+k,d1-k,y0+k,y1-k],Math.max(.004,r-k),pick(4,3,1,1));return [...p,p[0]].map(([d,y])=>z([x,y,d]));};
    face((close?[[0,x0],[0,x1-.014],[.004,x1-.004],[.014,x1]]:[[0,x0],[0,x1-.008],[.012,x1]]).map(([k,x])=>o(k,x)),c,m,O);const q=o(close?.014:.012,x1),e=z([x1,(y0+y1)/2,(d0+d1)/2]);face([q,q.map(()=>e)],c,m,O);};
   slab(1.760,2.315,.355,.800,.200,.405,.030,...chrome);
   // the ribbed cover above the ports
   slab(1.740,2.335,.790,.888,.200,.520,.022,...chrome);
   if(hi)for(let j=0;j<pick(4,4,2,1);j++)rod([[.523,.806+j*pick(.021,.021,.05,.1),1.760],[.523,.806+j*pick(.021,.021,.05,.1),2.315]],.0080,...chrome,pick(8,6,4,4));
   // ports: four tall loops
   const m=pick(4,4,3,2);for(let j=0;j<m;j++){const d=mix(1.830,2.235,j/Math.max(1,m-1)),w=.030;
    limb([[.400,.770,d-w,.017],[.450,.740,d-w,.019],[.466,.640,d-w,.019],[.466,.480,d-w,.019],[.462,.425,d-w*.6,.019],[.462,.410,d,.019],[.462,.425,d+w*.6,.019],[.466,.480,d+w,.019],[.466,.640,d+w,.019],[.450,.740,d+w,.019],[.400,.770,d+w,.017]].map(p=>[...p.slice(0,3),.019]),...chrome,pick(10,7,5,4),pick(3,2,1,1),true);}
   // the sump rail and the collector that climbs behind it to the tubes
   limb([[.430,.372,1.760,.026],[.440,.362,1.90,.030],[.440,.362,2.180,.032],[.452,.385,2.300,.033],[.490,.520,2.370,.033],[.545,.720,2.400,.033],[.585,.805,2.450,.032],[.600,.820,2.560,.030]],...chrome,pick(16,10,6,4),pick(5,3,2,1));
   for(let j=0;j<4;j++){const x=.585+j*.053,y=.838-j*.006,e=3.330-j*.030;
    if(!hi&&j%2)continue;
    limb([[.500,.850,1.900+j*.10,.018],[.545+j*.020,.856,1.980+j*.10,.021],[x-.010,.850,2.140+j*.085,.022],[x,y,2.420+j*.03,.022],[x,y,2.900,.022],[x,y,e,.022]],...chrome,pick(14,9,6,4),pick(5,3,2,1));
    if(hi)cup([x,y,e],'z',[[.022,-.004],[.0235,.003],[.017,.003],[.0005,-.050]],...chrome,pick(14,9,6,4));}
   if(hi)for(const d of [2.70,3.12])rod([[.300,.640+(d>3?-.05:0),Math.min(d,2.94)],[.500,.800,d],[.770,.796,d]],.0110,...chrome,pick(7,5,4,4));
  });

  // ==== inside: floor, a pair of buckets, the wheel, what stands behind the cowl ====
  face([.53,1.00,1.40,1.70].map(d=>[-1,0,1].map(s=>z([s*(PLAN(d)-.050),.440,d]))),ink,plain,U);
  {const seat=(x,d,y,w)=>{form(x,[[d-.24,w*.86,y,y+.110],[d-.21,w,y-.01,y+.140],[d+.15,w,y-.01,y+.105],[d+.18,w*.9,y,y+.085]],dark,hide,{e:4.5,seg:18});
    const lean=(d,y)=>d+.14*unit((y-.50)/.60);
    face([[0,.080],[.012,.030],[.028,.006],[.050,0]].map(([o,l])=>{const p=rounded([-w/2+o,w/2-o,y+.05+o,y+.640-o],.075,pick(5,3,2,1));return [...p,p[0]].map(([u,v])=>z([x+u,v,lean(d+.115+l,v)]));}),dark,hide,F);
    face([0,.35,.7,1].map(t=>[-1,-.4,.4,1].map(k=>{const v=mix(y+.09,y+.60,t);return z([x+k*(w/2-.050),v,lean(d+.115+.012*(1-k*k),v)]);})),dark,hide,F);
    face([0,1].map(t=>[-1,1].map(k=>{const v=mix(y+.06,y+.63,t);return z([x+k*(w/2-.01),v,lean(d+.200,v)]);})),dark,hide,B);
    const n=6;if(close)for(let k=1;k<n;k++){const q=x-w/2+k*w/n;rod([[q,y+.134,d-.19],[q,y+.122,d+.08],[q,y+.180,lean(d+.112,y+.18)],[q,y+.560,lean(d+.112,y+.56)]],.0055,[.050,.051,.056],hide,4);}};
   for(const x of [-.255,.255])seat(x,1.250,.470,.400);}
  {const o=[-.255,.985,.850],ax=[0,.50,.87],at=turned(z(o),ax),v=g.n,R=.155;
   spin(g,(r,_,a)=>at(R+.012*Math.cos(r*2*Math.PI),.012*Math.sin(r*2*Math.PI),a),range(pick(6,5,4,4),t=>[t,0]),pick(28,18,9,6),ink,gloss);
   if(hi)for(let k=0;k<3;k++){const a=k*2*Math.PI/3+Math.PI/2;g.tube([at(.018,-.012,a),at(R,0,a)],.008,.008,{sides:5,c:steel,m:METAL,up:[0,1,0]});}
   for(let i=v;i<g.n;i++){const k=i*17;g.v[k+13]=o[0];g.v[k+14]=o[1];g.v[k+15]=dz(o[2]);g.v[k+16]=3;}
   rod([[-.255,.980,.838],[-.255,.520,.560]],.016,...chrome,pick(8,6,4,4));}
  form(0,[[.560,.780,.560,.760],[.575,.820,.545,.775],[.640,.820,.545,.770],[.660,.760,.560,.750]],ink,satin,{e:6});
  if(close)for(const x of [-.330,-.180,.02,.14])cup([x,.680,.664],'z',[[.0005,.006],[.030,.006],[.034,.010],[.040,-.004]],...chrome,14);
  if(hi)rod([[0,.440,1.02],[0,.700,.930]],.010,...chrome,6);if(hi)cup([0,.700,.930],'y',[[.0005,.028],[.020,.020],[.026,0],[.0005,-.026]],...brass,10);

  const mark=g.n;
  // ==== everything from here on tips up ====
  const wall=(d,y,l=0)=>z([sideX(d,y)+l,y,d]),R=pick(6,4,2,1);
  const bead=(pts,r=.0085,l=.002,c=P)=>rod(pts.map(([d,y])=>[sideX(d,y)+l,y,d]),r,...c,pick(7,5,4,4));
  const fill=(l,s=.06)=>l.flatMap((p,i)=>{if(!i)return [p];const a=l[i-1],n=Math.max(1,Math.ceil(Math.hypot(p[0]-a[0],p[1]-a[1])/(close?s:s*4)));return range(n,t=>[mix(a[0],p[0],t),mix(a[1],p[1],t)]).slice(1);});
  // the oval port
  const W=[1.452,1.638,1.130,1.476],PANEL=[1.372,BOX,1.080,1.530];
  twin(()=>{
   // ---- the flank: the tub, the post with its port, the valance of the peak, the box ----
   const ds=[COWL,.555,.600,...K(pick(6,4,2,1),.70,1.000),...K(pick(3,2,1,1),1.05,1.140),...K(pick(5,3,2,1),1.24,BOX)];
   face(ds.map(d=>K(pick(8,5,3,2),0,1).map(t=>wall(d,mix(FOOT,RAIL(d),t)))),...P,O);
   face(K(pick(5,3,2,1),RAIL(BOX),PANEL[2]).map(y=>K(pick(5,3,2,1),0,1).map(t=>wall(mix(POST(Math.max(.930,y)),BOX,t),y))),...P,O);
   face(K(pick(8,6,4,2),PANEL[2],PANEL[3]).map(y=>K(2,0,1).map(t=>wall(mix(POST(y),PANEL[0],t),y))),...P,O);
   const at=(u,v,l=0)=>wall(u,v,l),q=.0925;
   if(hi){face(holed(at,PANEL,W,q,R*2),...P,O);const loop=(o,l)=>{const p=rounded([W[0]-o,W[1]+o,W[2]-o,W[3]+o],q+o,R*2);return [...p,p[0]].map(([u,v])=>at(u,v,l));};
    if(close)face([[.030,.0005],[.026,.009],[.010,.013],[0,.004]].map(([o,l])=>loop(o,l)),...P,O);face([loop(0,.004),loop(0,-.026)],...P,U);}
   else face([PANEL[2],PANEL[3]].map(y=>[PANEL[0],BOX].map(d=>at(d,y))),...P,O);
   face(K(5,W[0]-.01,W[1]+.01).map(u=>K(7,W[2]-.01,W[3]+.01).map(v=>at(u,v,hi?-.020:.006))),glass,GLASS,O);
   face(K(pick(10,7,4,2),1.030,BOX).map(d=>[0,.5,1].map(t=>wall(d,mix(PANEL[3],EAVE(d),t)))),...P,O);
   face(K(pick(9,6,3,2),PEAK,1.030).map(d=>[0,.5,1].map(t=>wall(d,mix(UNDER(d),EAVE(d),t)))),...P,O);
   face(K(pick(14,9,5,2),BOX,END-.012).map(d=>K(pick(8,5,3,1),0,1).map(t=>wall(d,mix(DECK,EAVE(d),t)))),...P,O);
   // the corner at the tail
   face(K(pick(3,2,1,1),0,1).map(t=>{const a=t*Math.PI/2;return K(pick(8,5,3,1),0,1).map(s=>{const y=mix(DECK,EAVE(END),s),x=sideX(END,y);return z([x-.012*(1-Math.cos(a)),y,END-.012+.012*Math.sin(a)]);});}),...P,[1,0,1]);
   if(!hi)return;
   // ---- lining, a finger's breadth in ----
   const lin=[[.060,.052,.046],plain],IN=-.026;
   face(ds.map(d=>K(3,0,1).map(t=>wall(d,mix(FOOT,RAIL(d),t),IN))),ink,plain,[-1,0,0]);
   face(K(5,.93,1.53).map(y=>[0,1].map(t=>wall(mix(POST(y),W[0]-.004,t),y,IN))),...lin,[-1,0,0]);
   for(const [a,b] of [[.93,W[2]],[W[3],1.60]])face([a,b].map(y=>[W[0]-.004,BOX].map(d=>wall(d,y,IN))),...lin,[-1,0,0]);
   face([W[2],W[3]].map(y=>[W[1],BOX].map(d=>wall(d,y,IN))),...lin,[-1,0,0]);face(K(4,1.030,BOX).map(d=>[1.525,EAVE(d)-.004].map(y=>wall(d,y,IN))),...lin,[-1,0,0]);
   face(K(6,PEAK,1.20).map(d=>[0,1].map(t=>wall(d,mix(d>1.03?1.53:UNDER(d),EAVE(d)-.004,t),IN))),...lin,[-1,0,0]);
   // ---- a rolled edge right round the opening, mouldings, two raised panels on the tub, a frame on the box ----
   const rim=[...K(8,PEAK,1.030).map(d=>[d,UNDER(d)]),[1.270,1.170],[1.140,.930],[1.000,.775],[.600,.790],[.555,.900],[COWL,.905]];
   face(fill(rim).map(([d,y])=>[IN,0].map(l=>wall(d,y,l))),...P,[0,0,-1]);
   bead(fill(rim),.0105,-.004);
   for(const l of [[[1.140,.930],[END-.006,.930]],[[BOX,.36],[BOX,EAVE(BOX)-.01]],[[1.030,1.530],[1.350,1.560],[BOX,1.560]]])bead(fill(l));
   bead(fill(K(14,PEAK,END-.004).map(d=>[d,EAVE(d)-.004])),.0110,.000);
   const frame=(box,r,w=.0075)=>{const p=rounded(box,r,R);bead(fill([...p,p[0]]),w);};
   frame([1.785,END-.055,.985,1.590],.012,.0100);
   for(const b of [[.640,.885,.500,.735],[.925,1.105,.500,.735],[1.180,1.660,.500,.875]])frame(b,.018);
   if(close){const p=rounded([1.815,END-.085,1.015,1.560],.030,4);bead(fill([...p,p[0]]),.0045);}
   bead(fill([[COWL+.01,FOOT+.004],[BOX,FOOT+.004]]),.0100,-.002);
   // hinges and a handle on the doors in the tail
   for(const y of [1.060,1.330,1.560])rod([[.500,y,END+.004],[.415,y,END+.006]],.0090,...brass,pick(7,5,4,4));
   // tail lamps on the corners of the box
   cup([.470,.975,END],'z',[[.040,-.002],[.042,.012],[.034,.020]],...brass,pick(20,12,7,5));cup([.470,.975,END],'z',[[.034,.016],[.020,.026],[.0005,.030]],scarlet,LIGHT,pick(20,12,7,5));
  });
  // ---- the roof: one sheet from the edge of the peak over the ridge to the tail, a shallow crown across ----
  {const ds=[...K(pick(9,6,3,2),PEAK,RIDGE),...K(pick(8,5,3,1),RIDGE,END).slice(1)],xs=K(pick(14,8,4,2),-1,1),rise=d=>mix(.030,.052,smooth((d-PEAK)/.6)),top=(d,s,l=0)=>z([s*(sideX(d,EAVE(d))+l*.3),EAVE(d)+rise(d)*(1-Math.abs(s)**2.4)+l,d]);
   // (the ridge is a fold: each side of it keeps its own light)
   const cut=ds.indexOf(RIDGE);for(const part of [ds.slice(0,cut+1),ds.slice(cut)])face(part.map(d=>xs.map(s=>top(d,s))),...P,U);
   if(hi){face(ds.filter(d=>d<1.75).map(d=>xs.map(s=>top(d,s*.95,-.020))),[.060,.052,.046],plain,D);
    face([0,-.020].map(l=>xs.map(s=>top(PEAK,s*(l?.95:1),l))),...P,F);
    rod(xs.map(s=>{const p=top(PEAK,s);return [p[0],p[1]-.006,PEAK];}),.0110,...P,pick(7,5,4,4));
    rod(xs.map(s=>{const p=top(RIDGE,s);return [p[0],p[1]-.002,RIDGE];}),.0080,...P,pick(7,5,4,4));}
   // the tail: a plain panel with a pair of doors in it
   const back=(s,t,l=0)=>{const y1=EAVE(END)+rise(END)*(1-Math.abs(s)**2.4),y=mix(DECK,y1,t);return z([s*(sideX(END,Math.min(y,EAVE(END)))-.012),y,END+l]);};
   face(K(pick(6,4,2,1),0,1).map(t=>xs.map(s=>back(s,t))),...P,B);
   if(hi){const by=(x,y)=>[x,y,END+.002];for(const s of [-1,1]){rod([by(s*.012,.950),by(s*.012,1.600),by(s*.440,1.600),by(s*.440,.950),by(s*.012,.950)],.0075,...P,pick(6,5,4,4));
     if(close)rod([[s*.060,1.020,END+.002],[s*.060,1.540,END+.002],[s*.390,1.540,END+.002],[s*.390,1.020,END+.002],[s*.060,1.020,END+.002]],.0055,...P,6);}
    rod([[0,.945,END+.001],[0,1.605,END+.001]],.0050,shut,satin,4);rod([[.040,1.200,END+.012],[.040,1.300,END+.012]],.0085,...brass,pick(7,5,4,4));}
  }
  // ---- the floor of the box, the back of the tub, the bulkhead behind the seats with a light in it ----
  face([BOX-.01,END-.004].map(d=>[-1,0,1].map(s=>z([s*(sideX(d,DECK)-.002),DECK,d]))),ink,satin,D);
  face([FOOT,.60,DECK].map(y=>[-1,0,1].map(s=>z([s*(sideX(BOX,y)-.002),y,BOX]))),ink,satin,B);
  {const at=(u,v,l=0)=>z([u,v,1.690-l]),box=[-.532,.532,.44,1.690],w=[-.300,.300,1.180,1.480];
   if(hi){face(holed(at,box,w,.05,R),dark,hide,F);const loop=l=>{const p=rounded(w,.05,R);return [...p,p[0]].map(([u,v])=>at(u,v,l));};face([loop(0),loop(-.02)],...chrome,U);if(close)rod(loop(.002).map(p=>[p[0],p[1],p[2]-dz(0)]),.0075,...chrome,6);}
   else face([box[2],box[3]].map(v=>[box[0],box[1]].map(u=>at(u,v))),dark,hide,F);
   face(K(8,-.31,.31).map(u=>K(4,1.17,1.49).map(v=>at(u,v,hi?-.012:.006))),glass,GLASS,F);}
  if(hi)face([1.12,1.56].map(y=>[-.36,.36].map(x=>z([x,y,1.714]))),ink,plain,F);
  // ---- the cowl: a bowed panel with a rolled top ----
  {const xs=K(pick(14,9,5,2),-1,1),bow=s=>.030*(1-s*s),cy=[...K(pick(6,4,2,1),FOOT,.905)],at=(s,y,l=0)=>z([s*sideX(COWL,y),y+.022*(1-s*s)*unit((y-.6)/.3),COWL-bow(s)*smooth((y-FOOT)/.2)-l]);
   face(cy.map(y=>xs.map(s=>at(s,y))),...P,F);if(hi)face(cy.map(y=>xs.map(s=>at(s*.95,y,-.026))),ink,plain,B);
   if(hi){rod(xs.map(s=>{const p=at(s,.905,-.010);return [p[0],p[1],p[2]-dz(0)];}),.0170,...P,pick(9,6,4,4));
    const p=rounded([-.72,.72,.70,.86],.02,R);if(close)rod([...p,p[0]].map(([s,y])=>{const q=at(s,y,.001);return [q[0],q[1],q[2]-dz(0)];}),.0065,...P,6);}
   face([COWL,BOX].map(d=>[-1,0,1].map(s=>z([s*(sideX(d,FOOT)-.004),FOOT+.004,d]))),ink,satin,D);}
  if(hero)tag(ctx,1.050,dz(END+.006),1,'TEA 71',[.012,.012,.013],[.90,.74,.36],.230,.072);
  ctx.frame=[mark,g.n];
  if(hi)for(const k of [0,1]){const R=k?G.rR:G.rF;hoop(ctx,k,[[R-.012,.0010],[R-.014,.0060],[R-.034,.0060],[R-.036,.0010]],[.72,.016,.020],enamel);}
 },
 };
}

export function openers11n(){
 return {
 // The body tips up about a pin under its tail.
 ttotaller({g,G,frame:[a,b]}){for(let i=a;i<b;i++){const o=i*17;g.v[o+13]=0;g.v[o+14]=PIN[0];g.v[o+15]=G.z0+PIN[1];g.v[o+16]=7.5;}},
 };
}

// What this file adds to the garage (roadload.js fetches it when one of its cars is wanted).
export const pack={shapes:SHAPES11N,wheels:WHEELS11N,features:features11n,openers:openers11n};
