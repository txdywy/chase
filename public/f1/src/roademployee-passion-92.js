// The staff's silver sled of 1992 on a shell of its own: a tall round bonnet over a square mouth full of teeth, lamps sunk into the wings, a chopped
// roof with one long thin window a side that runs out to a point, hind wings that start with a step behind the door and fall in one long line to a
// low tail, covered hind wheels, a plated pipe along each sill. From photographs of three issues of the casting. No scans, no marks.
import {tailor,shell} from './road100-tailor.js?v=2';
import {fit} from './road100-sport.js?v=2';
import {arcs} from './roadrlc-kit.js?v=2';
import {five,mix,unit,smooth,bump} from './road100-trim.js?v=1';
import {backlight} from './roadchevelle.js?v=2';
import {lin} from './mesh.js?v=5';
const key='employee-1992-purple-passion-silver',L=5.04,F=.915,WB=2.91,Z=F+WB,LID=1.430,EDGE=d=>mix(.330,.590,smooth((d+.02)/1.35));
// (the side window: distance, foot, head)
const GLASS=[[1.760,.890,.944],[1.830,.890,1.022],[1.900,.890,1.078],[2.000,.890,1.106],[2.300,.891,1.124],[2.600,.890,1.126],[2.850,.888,1.112],[3.080,.885,1.076],[3.280,.881,1.020],[3.440,.877,.952],[3.530,.875,.900]];
const along=(rows,d,k=1)=>{for(let j=1;j<rows.length;j++)if(d<=rows[j][0]){const a=rows[j-1],b=rows[j];return mix(a[k],b[k],unit((d-a[0])/(b[0]-a[0])));}return rows.at(-1)[k];};
const CREST=[[2.6,.735],[3.0,.770],[3.5,.752],[4.0,.706],[4.5,.632],[5.04,.500]],HEM=[[0,.240],[.25,.205],[.5,.190],[3.9,.190],[4.4,.220],[4.8,.275],[5.04,.330]];
// (only the front opening has the shoulder give way to it: the hind one lies under a cover)
const shape={...fit({...shell,eliteCompactLOD:true,ownArchTrim:true,ownDoors:true,front:F,length:L,sill:.19,well:.56,shoulder:[.180,.140],fairing:.092,crisp:.011,clearance:.025,arches:[[.360,.004,0,1],[.010,-.300,0,1]],sidewall:[.002,.002],eye:.10,
 shoulderAt(d){const e=1-smooth(d/.50),b=smooth((d-.95)/.6)*(1-smooth((d-2.9)/.7)),r=smooth((d-3.2)/.8);return [.180-.030*e-.085*b+.060*r,.140-.020*e-.068*b+.040*r];},
 body:[[0,.640,.610,.700],[.04,.712,.664,.772],[.09,.776,.706,.828],[.15,.830,.734,.868],[.24,.872,.760,.902],[.38,.904,.784,.930],[.60,.928,.808,.950],[.915,.944,.830,.962],[1.25,.956,.846,.966],[1.55,.962,.858,.964],[2.10,.958,.864,.960],[2.70,.954,.866,.962],[3.10,.958,.858,.968],[3.45,.954,.840,.976],[3.80,.926,.812,.976],[4.10,.872,.778,.966],[4.38,.800,.734,.944],[4.62,.724,.680,.904],[4.80,.660,.628,.856],[4.93,.600,.576,.800],[L,.520,.510,.720]],
 nose:[[.200,.110],[.300,.045],[.400,.010],[.500,0],[.600,.008],[.680,.030],[.760,.070],[.810,.100]],tail:[[.180,.150],[.260,.076],[.340,.024],[.420,0],[.500,.020],[.560,.054],[.620,.100]],sweep:[.190,.180],
 roof:[[1.490,.955],[1.580,1.012],[1.680,1.082],[1.790,1.148],[1.880,1.186],[2.000,1.216],[2.200,1.240],[2.450,1.250],[2.720,1.246],[2.980,1.224],[3.220,1.182],[3.440,1.122],[3.640,1.054],[3.800,.996],[3.900,.955]],pull:.060,
 cabin:{a:1.460,b:1.850,c:3.240,d:3.830,base:.775,roof:.600,door:2.780,quarter:3.530,slant:true,crown:.040,round:.110,blend:.28,margin:[.900,.700],trim:.012,header:.070,pillarless:true,outline:GLASS,frit:.93,glassTint:'#a4b0ac',low:.035,periodSeat:true},seat:2.43,trimming:['#b73534','#a62a2c',true],columns:12,
 bonnet(d,x,{yc,yh,f}){ // a full round lid that stands proud between two hollows and draws in to a soft point at the nose
  const on=smooth((d-.05)/.22)*(1-smooth((d-LID)/.10)),e=x-EDGE(d),p=2+3.5*smooth((d-3.1)/.6)*(1-smooth((d-4.0)/.8));
  return yc+(yh-yc)*Math.abs(f)**p+on*(.012*(1-smooth((e+.120)/.140))-.016*bump(e-.034,.090)+.010*bump(x,.05)*(1-smooth((d-.5)/.6)));
 },
 sideWidth(d,y,{w,t,top,axles}){
  const [f]=axles,q=Math.hypot(d-f[0],Math.max(0,y-f[1]))-f[1],o=.012*smooth((.070-q)/.050)*smooth((top-.010-y)/.09);
  // the front wing's line falls across the door; the hind wing starts with a step behind it, with two soft folds along it to the tail
  const line=mix(.790,.520,smooth((d-.20)/2.45)),fall=.020*smooth((line+.050-y)/.110)*(1-smooth((d-2.20)/.55))*smooth((d-.12)/.30);
  const crest=along(CREST,d),on=smooth((d-2.74-.20*Math.max(0,.58-y)-.90*Math.max(0,y-.58))/.36),hip=.034*on*smooth((crest+.020-y)/.105)*(1-.5*smooth((d-4.4)/.6));
  return w-.026+fall+hip-.010*on*bump(y-crest+.150,.028)*(1-smooth((d-4.6)/.35))+.004*Math.sin(Math.PI*Math.min(1,t*1.15))-.058*t**3+o;
 },
 hem:(d,o)=>Math.max(o,along(HEM,d)),floor:d=>along(HEM,d)+.004},[.343,.343])(WB),arches:[[.360,.004,0,1],[.355,.012,0,1]]};
const wheel={...five,count:5,holes:[.121,.042,1.03],width:.028,lip:.020,dish:.025,hub:true,bright:true,polished:true,cap:'#c7c8c5',tone:'#c2c5c4',wall:[.002,.040]};

export const pack=tailor(key,{shape,wheel,parts:t=>{
 const {ctx,g,G,dz,hi,close,hero,far,prow,stern,side,bonnet,screen,pane,rail,twin,grid,range,line,rod,disc,beam,blob,joint,paint,PAINT,clear,LENS,LIGHT,satin,ruby,deep,shut}=t,bright=[t.kit.steel,t.kit.CHROME],n=hero?20:close?14:hi?8:4;
 // Keep the period broad white-wall appearance even in the far race LOD.
 if(far)twin(()=>{for(const [x,z,r,w,flag] of [[G.trackF/2,G.zf,G.rF,G.wF,2],[G.trackR/2,G.zr,G.rR,G.wR,1]])g.lathe([x,r,z],[[.2325,w/2+.005],[.1925,w/2+.005]],{segs:12,c:lin('#e8e4d6'),m:satin,e:[x,r,z,flag]});});
 twin(()=>{
  // the mouth: square, dark, in a bright lip, with a row of teeth from above and one from below that meet in points
  blob(prow,[[-.02,.330,.592],[.500,.332,.588],[.590,.348,.570],[.620,.376,.540]],deep,satin,.004,{n,across:hi?6:3,r0:0,r1:.030,rim:[.012,...bright,.016]});
  if(hi)for(let j=0;j<(close?8:5);j++){const w=close?.070:.112,x=w*(j+.5),k=1-.10*smooth((x-.42)/.18);for(const [a,b] of [[.584*k,.462],[.338/k**.2,.462]])
    blob(prow,[[x-w*.46,Math.min(a,mix(a,b,.30)),Math.max(a,mix(a,b,.30))],[x-w*.20,Math.min(a,mix(a,b,.78)),Math.max(a,mix(a,b,.78))],[x,Math.min(a,b),Math.max(a,b)],[x+w*.20,Math.min(a,mix(a,b,.78)),Math.max(a,mix(a,b,.78))],[x+w*.46,Math.min(a,mix(a,b,.30)),Math.max(a,mix(a,b,.30))]],...bright,.040,{n:close?6:4,across:close?4:2,r0:0,r1:0});}
  else blob(prow,[[-.02,.380,.550],[.560,.384,.546],[.600,.420,.520]],...bright,.020,{n:3,across:2,r0:0,r1:.010});
  // the lamps, sunk into the wings in rings of the body's colour
  disc(prow,.716,.650,.004,!hi?[[.074,.0005,.010,clear,LENS]]:[[.108,.092,.002,paint,PAINT],[.092,.078,.026,paint,PAINT],[.078,.070,.016,...bright],[.070,.030,.004,clear,LENS],[.030,.0005,.012,clear,LENS]]);
  // the tail: a slim lamp in the point of each hind wing
  blob(stern,[[.560,.392,.420],[.580,.382,.436],[.664,.384,.436],[.684,.394,.420]],ruby,LIGHT,.012,{n:close?8:4,across:3,r0:.014,r1:.014,rim:!hi?null:[.007,...bright,.014]});
  // the pipe along the sill, three slanted bars ahead of the cover of the hind wheel
  if(hi){rod([[.800,.205,1.330],[.905,.192,1.420],[.925,.188,1.520],[.930,.186,3.030],[.945,.186,3.130]],.034,...bright,close?12:7);}
  else {const x=side(2.2,.24,0)[0]+.006;grid(g,[[.158,-.010],[.206,.004],[.226,-.010]].map(([y,l])=>[1.400,3.100].map(d=>[x+l,y,dz(d)])),...bright,false);}
  if(hi)for(const [d,y] of [[2.930,.470],[2.985,.392],[3.040,.314]])blob((u,v,l)=>side(u+(v-y)*.45,v,l),[[d-.052,y-.008,y+.008],[d-.034,y-.018,y+.018],[d+.034,y-.018,y+.018],[d+.052,y-.008,y+.008]],...bright,.020,{n:close?8:4,across:3,r0:.010,r1:.010});
  // (the cover over the hind wheel: a skin that goes on from the flank down to a level edge)
  {const cy=G.rR+.012,R=.372,m=close?28:hi?18:10,k=close?8:hi?6:4;grid(g,range(m,u=>{const q=-Math.cos(Math.PI*u),d=Z+R*q,y=Math.max(.222,cy+R*Math.sqrt(Math.max(0,1-q*q)));return range(k,v=>side(d,mix(.216,y,v),.0012));}),paint,PAINT,true);}
  // (the rolled edge of the front opening)
  if(!far)grid(g,range(close?30:14,u=>{const a=Math.PI*u;return [[0,0],[.009,.010],[.027,.003]].map(([r,l])=>side(F-Math.cos(a)*(.360+r),G.rF+.004+Math.sin(a)*(.360+r),l));}),paint,PAINT,false);
  // the door, the seam of the cover, the lids
  if(hi){joint(side,[[1.640,.860],[1.560,.790],[1.530,.660],[1.530,.250],[1.560,.212],[2.730,.212],[2.766,.250],[2.770,.640],[2.780,.866]],.0050);line(side,arcs([[3.250,.200],[3.260,.420],[3.330,.500],[3.560,.528],[3.900,.526],[4.120,.470],[4.200,.370],[4.215,.215]],close?4:2),.0040,shut,t.kit.seal,.004);}
  // the long window: a thin bright line round it, the seam of the door across it
  if(!far){const P=(d,y,l)=>{const q=pane(d,Math.min(y,rail(d)[1]-.004));return [q[0]+l,q[1],q[2]];},lo=d=>along(GLASS,d,1),up=d=>along(GLASS,d,2),a=GLASS[0][0]+.006,b=GLASS.at(-1)[0]-.010,m=close?14:hi?8:5,up_=range(m,v=>{const d=mix(a,b,v);return [d,up(d)+.004];}),low=range(close?5:3,v=>{const d=mix(b,a,v);return [d,lo(d)-.003];});
   line(P,[...up_,...low,up_[0]],hi?.0080:.014,...bright,.007);if(hi)line(P,[[2.785,lo(2.785)],[2.760,up(2.760)]],.0080,...bright,.008);}
 });
 // the bumpers: a deep blade ahead that turns round the corners, a low one behind
 beam(prow,.860,[[.176,-.004],[.182,.060],[.206,.100],[.250,.108],[.290,.092],[.306,.050],[.310,-.004]],u=>[.020*smooth((u-.55)/.30),-.060*smooth((u-.62)/.24),mix(1,.40,smooth((u-.70)/.16))],bright);
 beam(stern,.750,[[.196,-.004],[.204,.050],[.236,.078],[.276,.070],[.296,.040],[.300,-.004]],u=>[.016*smooth((u-.52)/.24),-.046*smooth((u-.55)/.2),mix(1,.40,smooth((u-.58)/.17))],bright);
 if(hi){joint(bonnet,[[.150,0],[.156,.140],[.190,.270],...range(close?8:4,v=>{const d=mix(.300,LID-.03,v);return [d,EDGE(d)+.012];}),[LID,.540],[LID+.004,0]],.0050);joint(bonnet,[[4.020,0],[4.030,.440],[4.080,.480],[4.560,.430],[4.720,.330],[4.770,0]],.0044);}
 if(close)g.tube([...range(8,v=>{const p=screen(0,mix(.02,.97,v),.945);return [p[0]+.002,p[1]+.005,p[2]];}),...range(8,v=>{const p=screen(0,.985,mix(.93,0,v));return [p[0],p[1]+.006,p[2]];})],.0080,.0064,{sides:hero?6:4,c:bright[0],m:bright[1]});
 ctx.kit=t.kit;backlight(ctx,{t0:.16,t1:.84,u0:.70,u1:.76,r:.14,apron:4,rise:.008,c:bright[0],m:bright[1]});

}});
