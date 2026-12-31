// The fuel altereds of the 100% series: two stubby Italian coupes without a roof and a bucket of 1923 under a wing, each behind a bare frame that
// carries a blown engine. Drawn from curves of their own (road100-prewar.js) after photographs of the castings; no scans, no third-party meshes, no marks.
import {donorPack} from './road100-donor.js?v=2';
import {prewar} from './road100-prewar.js?v=2';
import {v8,coil} from './road100-engine.js?v=1';
import {five,mix} from './road100-trim.js?v=1';

const none={crest:[[0,.5],[6,.5]],mid:[[0,.6],[6,.6]],out:[[0,.7],[6,.7]],low:[.4,.4,.4],arch:[],pieces:[],flat:[9,0]};
const spoked={...five,count:12,width:.0085,lip:.016,dish:.010,taper:[1.6,1,1,1.3]},small={...five,width:.034,dish:.070,lip:.024},seat={h:.980,y:.560,wheel:.930,side:0,w:.44};
// What stands between the front wheels of all three: a tube for an axle, hubs, rods back to the body, dampers up to the frame.
const chassis=(t,{A,Z,rF,rR,x=.560,end,coils,back=.620,silver,rail=[.260,.200]})=>{const {ctx,rod,drum,form,bright,pick}=t,{hi,close,far,twin}=ctx,F=t.frame;
 rod([[-x,rF,A],[x,rF,A]],.026,...bright,pick(12,8,5,4));if(hi)rod([[-x+.05,rF-.075,A-.060],[0,rF-.050,A-.085],[x-.05,rF-.075,A-.060]],.016,...bright,pick(9,6,4,4));
 twin(()=>{drum([x,rF,A],'x',[[.0005,-.020],[.052,-.016],[.052,.004],[.040,.010],[.040,.120],[.0005,.125]],...bright,pick(18,12,7,4));if(hi)rod([[x,rF+.09,A-.01],[x,rF-.10,A+.01]],.030,...F,pick(9,6,5,4));
  // two rods a side from the axle to the cowl
  for(const o of [-.045,.040])if(hi||o<0)rod([[x-.055,rF+o,A+.03],[back,.300+o*.8,end]],.0135,...bright,pick(9,6,4,4));
  if(coils&&!far)coil(t,[x-.110,rF+.030,A+.010],coils,.038,{turns:8});
  // the rails: a lower and an upper one with webs between them, in one casting
  const [y1,y0]=[.470,.300],d0=A+.060,d1=end+.050,[x0]=rail;rod([[x0,y1-.05,d0],[x0,y1,d0+.20],[x0+.030,y1,d1]],.026,...F,pick(9,7,5,4));rod([[x0,y0+.010,d0],[x0,y0,d0+.20],[x0+.030,y0,d1]],.026,...F,pick(9,7,5,4));
  if(hi)for(let j=0;j<5;j++){const a=mix(d0,d1-.02,j/5),b=mix(d0,d1-.02,(j+1)/5);rod([[x0+.005,j%2?y1:y0,a],[x0+.010,j%2?y0:y1,b]],.018,...F,pick(8,6,4,4));}
  // the drum and the case of the rear axle
  drum([rail[1]+.180,rR,Z],'x',[[.0005,-.02],[.060,-.02],[.060,.090],[.130,.095],[.142,.115],[.142,.140],[.0005,.142]],...bright,pick(22,14,8,5));});
 for(const d of [A+.070,end-.10])rod([[-rail[0],.380,d],[rail[0],.380,d]],.030,...F,pick(8,6,4,4));
 rod([[-.40,rR,Z],[.40,rR,Z]],.055,...(silver||F),pick(12,8,5,4));if(hi)form(0,[[Z-.150,.200,rR-.10,rR+.10],[Z-.120,.260,rR-.13,rR+.13],[Z+.100,.260,rR-.13,rR+.13],[Z+.130,.200,rR-.10,rR+.10]],...(silver||F),{e:2.4,seg:16});void close;};
// The driver's place: a black bucket in the middle, belts across it.
const bucket=(t,q,y0,h)=>{const {ctx,form,rod,ink,kit,pick,lin}=t,m=kit.C(.66,.03,.04),c=lin('#232426');if(ctx.far)return;form(0,[[q-.380,.300,y0,y0+.100],[q-.350,.360,y0-.01,y0+.125],[q-.020,.360,y0-.01,y0+.095],[q,.320,y0,y0+.070]],c,m,{e:4,seg:18});
 form(0,[[q-.070,.300,y0+.04,h-.06],[q-.045,.340,y0+.03,h],[q+.050,.340,y0+.03,h+.01],[q+.075,.290,y0+.05,h-.05]],c,m,{e:3.4,seg:18});if(ctx.close)for(const s of [-1,1])rod([[s*.060,h+.004,q-.02],[s*.075,h-.08,q-.080],[s*.050,y0+.200,q-.076]],.011,lin('#8f2a26'),m,5);void ink;void pick;};

// ==== the two with the body of a small coupe of 1937, its roof left off: a cockpit under a bent sheet, a tail that rolls down between the slicks ====
const A=.400,Z=A+2.370,WELL=[1.930,2.520,.440,.150];
const topo=(name,{frame,wall,tank})=>prewar(name,{
 axles:[A,Z],ends:[1.440,3.190],length:3.200,lean:{at:.40,over:.6,by:.012,p:1.2,run:.30},
 top:[[1.440,1.000],[1.500,1.022],[1.700,1.050],[1.900,1.082],[2.150,1.108],[2.450,1.090],[2.650,1.030],[2.850,.920],[3.020,.780],[3.130,.640],[3.190,.500]],
 belt:[[1.440,.880],[1.700,.920],[2.100,.945],[2.450,.905],[2.700,.810],[2.900,.690],[3.050,.580],[3.190,.420]],
 wide:[[1.440,.500],[1.500,.512],[1.750,.538],[2.050,.555],[2.300,.545],[2.480,.510],[2.650,.480],[2.900,.462],[3.080,.430],[3.190,.360]],
 power:[[1.440,3.6],[1.700,2.9],[2.200,2.6],[2.700,2.5],[3.190,2.4]],foot:[[1.440,.330],[2.250,.330],[2.420,.350],[2.560,.420],[2.800,.440],[3.000,.420],[3.190,.340]],swell:.020,tuck:.020,
 wing:none,smooth:true,handle:false,hinged:false,bead:false,
 screen:{foot:1.900,head:2.020,y:1.235,half:[.720,.660],bow:.300,thick:.0050},well:WELL,
 grille:{kind:'none'},pipes:false,beam:[[.78,.78,.79],[4,.13,.92,.5]],door:[1.700,2.360],hinge:2.360,sill:.420,
 seats:{d:2.360,...seat,trim:['#1d1e20','#1b1c1e','#141517']},floor:.380,tail:{at:[]},
 more:t=>{const {ctx,kit,rod,drum,form,face,bright,z,P,K,lin,satin,coal,ink,plain,pick,TOP,hood,flat,flank}=t,{hi,close,far,twin,hero}=ctx;t.frame=[lin(frame),kit.C(.34,frame==='#1a1b1d'?.08:.55,.40)];
  chassis(t,{A,Z,rF:.300,rR:.390,end:1.440,coils:[.225,.745,A+.110]});
  v8(t,{d:.760,y:.560,k:.93,scoop:'holes',pipes:'swept',covers:null});
  bucket(t,2.360,.470,.930);
  // the bulkhead, in a colour of its own, with round and square stickers that say nothing
  if(!far){const n=pick(12,8,4,2),Y=K(pick(10,7,4,2),.335,.990),X=y=>Math.max(.02,y<=.88?.492:.492*Math.max(0,1-((y-.88)/.115)**3.2)**(1/3.2));void n;twin(()=>face(Y.map(y=>[0,.5,1].map(u=>z([X(y)*u,y,1.432+.012*Math.max(0,(y-.4)/.6)]))),lin(wall),satin,[0,0,-1]));
   if(close)twin(()=>{drum([.360,.800,1.440],'z',[[.052,-.004],[.050,-.014],[.0005,-.0145]],lin(tank==='egg'?'#17181a':'#c9d322'),plain,18);if(hero)drum([.360,.800,1.440],'z',[[.038,-.0142],[.034,-.0158],[.0005,-.016]],lin(tank==='egg'?'#e8e6dc':'#1b1c1e'),plain,16);
    for(const [y,h,c] of [[.690,.032,tank==='egg'?'#e8e6dc':'#c9d322'],[.625,.022,'#d7502a']])face([y-h/2,y+h/2].map(v=>[.300,.440].map(x=>z([x,v,1.424]))),lin(c),plain,[0,0,-1]);});}
  // the frame of a radiator that is not there, a bright cap over its top edge
  {const R=tank==='egg'?P:bright,d=A+.150;twin(()=>{rod([[0,.335,d-.060],[.150,.335,d-.060],[.155,.360,d-.055],[.160,.700,d+.010],[.140,.725,d+.015],[0,.728,d+.015]],.020,...R,pick(9,7,5,4));if(hi)rod([[0,.352,d-.072],[.132,.352,d-.072],[.138,.695,d-.004],[0,.708,d-.002]],.0070,...bright,5);});
   if(tank==='cap'&&hi)form(0,[[d-.030,.300,.690,.725],[d-.010,.330,.680,.760],[d+.060,.330,.690,.800],[d+.180,.220,.720,.800],[d+.200,.180,.740,.790]],...bright,{e:4,seg:18});
   if(tank==='egg'){drum([0,.960,d-.020],'z',[[.0005,-.190],[.030,-.180],[.066,-.130],[.086,-.050],[.088,.010],[.072,.090],[.040,.140],[.020,.160],[.020,.260]],...bright,pick(28,18,10,6));twin(()=>rod([[.150,.720,d+.005],[.060,.890,d+.020]],.0110,...bright,pick(7,5,4,4)));}}
  // the hoop, a ring half way up it, the strut behind
  {const q=2.470,top=1.520,c=[coal,satin];twin(()=>{rod([[.300,TOP(q)-.25,q],[.292,1.150,q+.006],[.270,1.330,q+.012],[.200,1.460,q+.018],[.100,1.508,q+.020],[0,top,q+.020]],.021,...c,pick(10,8,5,4));if(!far)rod([[.284,1.250,q+.010],[.220,1.262,q+.110],[.110,1.268,q+.158],[0,1.270,q+.170]],.017,...c,pick(9,7,4,4));});rod([[0,top,q+.020],[0,1.440,q+.100],[0,1.270,q+.172],[0,TOP(q+.27)-.02,q+.270]],.019,...c,pick(9,7,5,4));}
  // a raised ring on the tail and the pack of the parachute on it: a blunt pyramid
  if(hi){const d0=2.830,at=(a,r,l)=>{const d=d0+r*1.12*Math.cos(a),k=1-(2/Math.PI)*Math.asin(Math.min(1,Math.abs(r*Math.sin(a))/.462));void k;const x=r*Math.sin(a);let q=1;for(let i=0;i<14;i++){const p=hood(d,q)[0];q+=(p-Math.abs(x))*1.1;q=Math.min(1,Math.max(.2,q));}const p=hood(d,q,l);return [x<0?-p[0]:p[0],p[1],p[2]];};
   rod(K(pick(30,20,10,6),0,2*Math.PI).map(a=>flat(at(a,.215,.004))),.0130,...P,pick(7,5,4,4));if(close)rod(K(26,0,2*Math.PI).map(a=>flat(at(a,.140,.003))),.0060,...P,5);
   const c=at(0,0,0),y=c[1],M=tank==='egg'?[ink,satin]:[[.55,.56,.57],kit.C(.34,.55,.40)],sq=(h,l)=>[[-h,-h],[h,-h],[h,h],[-h,h]].map(([u,v])=>z([u,y+l-v*.72,d0+v*1.02]));const r0=sq(.092,-.02),r1=sq(.088,.030),r2=sq(.030,.092);
   for(let j=0;j<4;j++){const i=(j+1)%4,N=[[0,.6,-1],[1,.4,0],[0,.8,1],[-1,.4,0]][j];face([[r0[j],r0[i]],[r1[j],r1[i]]],...M,N);face([[r1[j],r1[i]],[r2[j],r2[i]]],...M,N);}face([[r2[0],r2[1]],[r2[3],r2[2]]],...M,[0,1,.3]);}
  form(0,[[3.060,.620,.300,.420],[3.080,.660,.290,.430],[3.200,.640,.300,.420],[3.215,.600,.310,.410]],...t.frame,{e:6,seg:14});void flank;void mix;void ink;}},{shape:{central:true}});

// ==== the bucket of 1923 under its wing: flat sides, a grey board round the driver, a low box behind, a wing on a tripod of black tube ====
const WA=.360,WZ=WA+2.720;
const winged=prewar('wing23',{
 axles:[WA,WZ],ends:[1.560,3.520],length:3.680,lean:{at:.40,over:.6,by:.004,p:1,run:.30},
 top:[[1.560,.930],[1.640,.965],[1.800,.970],[2.300,.985],[2.640,1.030],[2.730,1.030],[2.765,.985],[2.790,.860],[2.815,.812],[2.900,.800],[3.200,.752],[3.460,.700],[3.520,.670]],
 belt:[[1.560,.890],[1.800,.945],[2.300,.960],[2.640,1.005],[2.730,1.005],[2.765,.960],[2.790,.835],[2.815,.788],[2.900,.776],[3.200,.728],[3.460,.676],[3.520,.650]],
 wide:[[1.560,.455],[1.640,.480],[1.900,.515],[2.300,.535],[2.700,.545],[2.770,.500],[2.810,.440],[2.950,.425],[3.520,.400]],
 power:[[1.560,5],[2.000,8],[2.700,8],[2.800,7],[3.520,7]],foot:[[1.560,.330],[2.400,.330],[2.620,.360],[2.740,.480],[2.900,.500],[3.300,.470],[3.520,.440]],swell:.012,tuck:.050,
 wing:none,smooth:true,handle:false,hinged:false,bead:false,screen:{foot:1.700,head:1.760,y:1.05,half:[.8,.8],none:true},well:[1.760,2.650,.085,.060],
 grille:{kind:'none'},pipes:false,beam:[[.78,.78,.79],[4,.13,.92,.5]],door:[1.700,2.360],hinge:2.360,sill:.400,seats:{d:2.420,...seat,wheel:1.010,trim:['#1d1e20','#8f9091','#141517']},floor:.380,tail:{at:[]},
 more:t=>{const {ctx,kit,rod,drum,form,face,bright,z,P,K,lin,satin,gloss,coal,ink,plain,pick}=t,{hi,close,far,twin,g}=ctx,silver=[[.66,.67,.68],kit.C(.24,.70,.45)],tube=[coal,satin];t.frame=[lin('#1a1b1d'),kit.C(.34,.08,.40)];
  chassis(t,{A:WA,Z:WZ,rF:.300,rR:.395,x:.570,end:1.560,coils:[.330,.620,WA+.120]});
  v8(t,{d:.800,y:.560,k:.93,scoop:'mouth',pipes:'swept'});bucket(t,2.420,.470,.960);
  // the grey board that closes the tub, open in the middle for the driver
  if(hi){const y=.800,a=1.770,b=2.700,c=[lin('#9b9c9d'),satin],W=d=>mix(.500,.525,(d-a)/(b-a));face([a,1.900].map(d=>[-1,1].map(s=>z([s*W(d),y,d]))),...c,[0,1,0]);face([2.560,b].map(d=>[-1,1].map(s=>z([s*W(d),y,d]))),...c,[0,1,0]);twin(()=>face([1.900,2.560].map(d=>[.260,W(d)].map(x=>z([x,y,d]))),...c,[0,1,0]));
   if(close)rod([[-.260,y,1.900],[.260,y,1.900],[.260,y,2.560],[-.260,y,2.560],[-.260,y,1.900]],.012,...tube,6);}
  // the hoop of a grille with nothing in it, the bright can of fuel in front of it
  twin(()=>{rod([[.165,.440,WA+.150],[.168,.780,WA+.170],[.150,.835,WA+.174],[.080,.862,WA+.176],[0,.872,WA+.176]],.034,...P,pick(10,8,5,4));if(hi)rod([[.165,.440,WA+.150],[.260,.460,WA+.120]],.020,...bright,pick(8,6,4,4));});
  drum([0,.640,WA+.02],'z',[[.0005,-.195],[.050,-.190],[.080,-.170],[.088,-.150],[.088,-.120],[.080,-.110],[.080,.090],[.088,.100],[.088,.140],[.0005,.150]],...bright,pick(26,16,9,5));if(close)drum([0,.640,WA+.02],'z',[[.052,-.1905],[.048,-.1965],[.0005,-.197]],lin('#c3262a'),gloss,18);
  form(0,[[WA-.060,.380,.360,.440],[WA-.040,.440,.340,.460],[WA+.260,.440,.340,.460],[WA+.280,.400,.350,.450]],...t.frame,{e:5,seg:16});
  // the tubes that carry the wing, the cage between them, the bright strut to the tail
  twin(()=>{rod([[.400,.780,1.860],[.360,1.200,2.150],[.320,1.555,2.420]],.024,...tube,pick(10,8,5,4));rod([[.330,.780,2.640],[.325,1.200,2.600],[.320,1.570,2.560]],.024,...tube,pick(10,8,5,4));if(!far)rod([[.360,1.180,2.150],[.326,1.150,2.600]],.017,...tube,pick(8,6,4,4));
   rod([[.290,.790,2.580],[.280,1.180,2.580],[.200,1.330,2.580],[.100,1.375,2.580],[0,1.385,2.580]],.022,...tube,pick(10,8,5,4));});
  rod([[0,1.560,2.850],[0,1.200,2.960],[0,.775,3.080]],.024,...bright,pick(10,8,5,4));
  // the wing: a thin plate that rises to the back, a round lip along either edge, tall plates at its ends
  {const w=.565,y=d=>1.560+.10*(d-2.280),pf=[[2.280,-.006],[2.320,.018],[2.500,.030],[2.750,.022],[2.920,.004]],n=pick(9,6,3,2);face(pf.map(([d,l])=>K(n,-1,1).map(s=>z([s*w,y(d)+l,d]))),...silver,[0,1,0]);face(pf.map(([d,l])=>K(n,-1,1).map(s=>z([s*w,y(d)-.012-l*.2,d]))),...silver,[0,-1,0]);
   for(const [d,r] of [[2.276,.024],[2.925,.020]])rod([[-w,y(d),d],[w,y(d),d]],r,...bright,pick(12,8,5,4));
   const e=[[2.240,1.590],[2.300,1.650],[2.700,1.690],[2.940,1.700],[2.985,1.660],[2.985,1.560],[2.930,1.500],[2.500,1.465],[2.300,1.480],[2.235,1.540]],m=[2.60,1.580],white=lin('#f0efe9');twin(()=>{for(const [x,N,c] of [[w+.014,1,[white,gloss]],[w-.004,-1,silver]])face([[...e,e[0]].map(([d,v])=>z([x,v,d])),[...e,e[0]].map(()=>z([x,m[1],m[0]]))],...c,[N,0,0]);
    if(hi)rod([...e,e[0]].map(([d,v])=>[w+.005,v,d]),.0115,...bright,pick(6,5,4,4));
    // (round and square stickers in the colours of the casting, no names)
    if(close)for(const [d,v,r,c] of [[2.330,1.560,.038,'#c3262a'],[2.440,1.600,.030,'#1f5fb0'],[2.540,1.545,.034,'#e2b021'],[2.650,1.610,.036,'#c3262a'],[2.760,1.560,.030,'#2e7d45'],[2.870,1.620,.032,'#17181a'],[2.880,1.550,.024,'#d7632a'],[2.660,1.530,.020,'#1f5fb0']])drum([w+.014,v,d],'x',[[r,0],[r*.96,.0025],[.0005,.003]],lin(c),plain,12);});
   // a red badge in the middle of the plate
   if(hi){const d0=2.600,q=K(24,0,2*Math.PI),f=(k,l)=>q.map((a,i)=>{const r=k*(1+(k>.13?.05*(i%2):0)),d=d0+r*.86*Math.cos(a),x=r*1.35*Math.sin(a);return z([x,y(d)+.030+l,d]);});face([f(.150,.0015),f(.0005,.0020)],lin('#c9302b'),plain,[0,1,0]);face([f(.098,.0030),f(.0005,.0034)],lin('#f0efe9'),plain,[0,1,0]);face([[-.110,2.585],[.110,2.585]].map(([x])=>[2.580,2.615].map(d=>z([x,y(d)+.036,d]))),lin('#27408f'),plain,[0,1,0]);}}
  // the pack of the parachute behind the tail, the two small wheels that keep the nose down
  form(0,[[3.450,.270,.520,.840],[3.470,.310,.490,.870],[3.620,.310,.480,.860],[3.645,.260,.510,.820]],lin('#1c1d1f'),satin,{e:4,seg:18});if(hi){rod([[0,.875,3.470],[0,.868,3.620],[0,.660,3.652],[0,.480,3.625]],.014,ink,plain,6);}
  twin(()=>{rod([[.300,.400,WZ],[.210,.280,3.400],[.190,.150,3.640]],.018,...tube,pick(8,6,4,4));rod([[.300,.340,WZ-.2],[.210,.200,3.400],[.190,.150,3.640]],.014,...tube,pick(8,6,4,4));drum([.190,.090,3.640],'x',[[.0005,-.030],[.080,-.028],[.090,-.018],[.090,.018],[.080,.028],[.0005,.030]],...bright,pick(18,12,7,5));});
  if(hi)rod([[-.300,.430,3.560],[.300,.430,3.560]],.026,...tube,8);void g;void ink;}},{shape:{central:true}});
const gold={tone:'#a98330',cap:'#b18b36',bright:false};

const one=(car,pack,key,wheel)=>({pack,car,wheel,cars:{[key]:{}}});
export const pack=donorPack([
 one('rat37',topo('rat37',{frame:'#9b9c9c',wall:'#7d6c36',tank:'cap'}),'100-57341',{...small,front:spoked}),
 one('wing23',winged,'100-53571-winged-express',{...small,...gold,holes:undefined,front:{...five,...gold,count:5,holes:[.100,.024,1.3],width:.05,dish:.010,lip:.020}}),
 one('hell37',topo('hell37',{frame:'#1a1b1d',wall:'#8b8c8c',tank:'egg'}),'100-53571-pure-hell',{...small,front:spoked}),
]);
