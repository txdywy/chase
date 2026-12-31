// The hi-boys of 1932 of the 100% series: a roadster without wings on its rails, a blown engine in the open between the cowl and a grille shell that
// stands alone. Drawn from curves of their own (road100-prewar.js) after photographs of the castings; no scans, no third-party meshes, no marks.
import {donorPack} from './road100-donor.js?v=2';
import {prewar} from './road100-prewar.js?v=2';
import {v8} from './road100-engine.js?v=1';
import {five,mix} from './road100-trim.js?v=1';

const none={crest:[[0,.5],[6,.5]],mid:[[0,.6],[6,.6]],out:[[0,.7],[6,.7]],low:[.4,.4,.4],arch:[],pieces:[],flat:[9,0]};

// ==== the roadster of 1932 ====
const A=.460,Z=A+2.610,WELL=[1.900,2.640,.300,.110];
const hiboy=(name,{frame,bars,trim,rim='#1a1b1d',stripes,checks,cream})=>prewar(name,{
 axles:[A,Z],ends:[1.300,3.640],length:3.790,lean:{at:.40,over:.6,by:.030,p:1.2,run:.30},
 top:[[1.300,1.030],[1.500,1.052],[1.800,1.082],[2.000,1.092],[2.500,1.112],[2.700,1.122],[2.860,1.118],[3.050,1.078],[3.250,.990],[3.430,.850],[3.560,.690],[3.640,.500]],
 belt:[[1.300,.930],[1.800,.978],[2.200,.998],[2.600,1.004],[2.850,.978],[3.050,.916],[3.250,.810],[3.430,.665],[3.560,.525],[3.640,.420]],
 wide:[[1.300,.455],[1.450,.478],[1.700,.526],[2.000,.570],[2.400,.598],[2.800,.596],[3.100,.578],[3.400,.552],[3.640,.520]],
 power:[[1.300,3.0],[1.800,3.4],[2.500,3.8],[3.000,3.8],[3.640,3.6]],
 foot:[[1.300,.425],[2.600,.405],[3.000,.410],[3.400,.395],[3.640,.360]],swell:.016,tuck:.026,
 cut:[[Z,.352,.412]],wing:none,smooth:true,
 screen:{foot:1.760,head:1.985,y:1.340,half:[1.000,.940],vee:.040,split:true,thick:.0095},well:WELL,
 grille:{kind:'none'},pipes:false,beam:[[.78,.78,.79],[4,.13,.92,.5]],
 lamps:{kind:'bowl',at:[.330,.600,.430],r:.062,bar:.520},
 door:[1.700,2.330],hinge:2.330,sill:.480,rake:.02,boot:[2.840,3.470,.300],bead:true,
 seats:{d:2.470,h:1.040,y:.690,wheel:1.040,w:1.000,trim,rim},floor:.440,tail:{at:[]},
 more:t=>{const {ctx,kit,rod,drum,form,face,bright,chrome,z,flat,hood,P,K,lin,satin,coal,ink,plain,hide,pick,flank}=t,{hi,close,far,twin,g,dz,hero}=ctx,F=frame?[lin(frame),kit.C(.32,.05,.30)]:P,silver=[[.60,.61,.62],kit.C(.24,.60,.50)];
  v8(t,{d:.610,y:.560,k:.93,scoop:'barrel',pipes:'gather',high:.150});
  // the shell of the grille: broad shoulders, a foot that narrows, a dark core behind upright bars
  {const n=pick(26,16,9,5),W=y=>mix(.158,.222,Math.min(1,Math.max(0,(y-.430)/.42)))*(y>.940?Math.sqrt(Math.max(0,1-((y-.940)/.128)**2.8)):1),ys=[...K(n,.412,.940),...K(n,.940,1.066).slice(1)],
    shell=(o,d,q=0)=>ys.map(y=>z([Math.max(0,W(y)+o),y+(y>.94?o*((y-.94)/.126):0)+q,d]));
   twin(()=>{face([shell(-.030,.372),shell(-.010,.352),shell(.012,.352),shell(.022,.366),shell(.024,.450),shell(.010,.492)],...P,[1,.3,-.2]);
    face([shell(.010,.492),ys.map(y=>z([0,y,.492]))],...coal?[coal,satin]:P,[0,0,1]);
    face([shell(-.028,.374),ys.map(y=>z([0,y,.374]))],...(hi?(bars?[lin(bars).map(v=>v*.45),satin]:[[.02,.021,.024],kit.grille]):bright),[0,0,-1]);
    const m=pick(8,6,4,0);for(let j=0;j<m;j++){const x=(j+.35)*(.190/m),q=ys.filter(y=>W(y)-.030>x+.002&&y>.424);if(q.length>1)rod([[x,q[0],.364],[x,(q[0]+q.at(-1))/2,.360],[x,q.at(-1)-.004,.364]],.0062,...(bars?[lin(bars),satin]:bright),pick(6,5,4,4));}
    // (a bright bead round the opening)
    if(hi)rod(ys.map(y=>[Math.max(0,W(y)-.024),y-(y>.94?.022*((y-.94)/.126):0),.360]),.0070,...(cream?P:bright),pick(6,5,4,4));});}
  if(!far)drum([0,.760,.560],'z',[[.0005,-.020],[.030,-.020],[.034,.005],[.034,.040]],...bright,pick(14,9,6,4));
  // the rails: they kick up over the rear axle, a silver bar across each end
  twin(()=>{const q=[[.300,.395,.100],[.300,.420,.180],[.302,.412,.460],[.320,.400,.900],[.400,.372,1.400],[.470,.360,1.900],[.490,.362,2.560],[.450,.420,2.840],[.420,.500,3.070],[.420,.480,3.340],[.420,.430,3.600],[.420,.420,3.745]];
   g.tube(q.map(p=>z(p)),.030,.048,{sides:pick(12,8,5,4),c:F[0],m:F[1]});
   if(hi)g.tube([[1.330],[1.700],[2.200],[2.700]].map(([d])=>{const p=flank(d,.412);return [p[0]-.012,.385,p[2]];}),.018,.030,{sides:pick(8,6,4,4),c:F[0],m:F[1]});
   // a hairpin from the axle to the rail, a damper, the arm of the brake drum
   rod([[.560,.250,A],[.440,.300,1.260]],.0125,...silver,pick(8,6,4,4));if(hi){rod([[.560,.330,A],[.440,.300,1.260]],.0125,...silver,pick(8,6,4,4));rod([[.450,.250,A+.02],[.340,.480,A+.10]],.022,...bright,pick(10,7,5,4));}
   drum([.560,.284,A],'x',[[.0005,.10],[.080,.095],[.110,.080],[.116,.040],[.100,.010],[.0005,.004]],...bright,pick(22,14,8,5));
   drum([.560,.384,Z],'x',[[.0005,.06],[.120,.055],[.132,.030],[.120,-.010],[.0005,-.014]],...bright,pick(22,14,8,5));
   if(hi)rod([[.330,.330,2.000],[.340,.300,2.700],[.320,.270,3.300],[.320,.300,3.700]],.030,...silver,pick(10,7,5,4));
   // a small lamp in each corner of the tail
   if(hi)drum([.452,.560,3.610],'z',[[.0005,-.06],[.030,-.05],[.034,.004],[.026,.016],[.0005,.022]],[.62,.014,.012],kit.LIGHT,pick(16,10,6,4));});
  rod([[-.330,.410,.055],[.330,.410,.055]],.024,...silver,pick(12,8,5,4));rod([[-.460,.420,3.745],[.460,.420,3.745]],.026,...silver,pick(12,8,5,4));
  twin(()=>rod([[.310,.400,.150],[.330,.410,.055]],.026,...F,pick(9,6,4,4)));
  if(hi){rod([[-.300,.290,A-.050],[0,.330,A-.060],[.300,.290,A-.050]],.018,...bright,pick(8,6,4,4));form(0,[[3.560,.720,.430,.500],[3.690,.740,.440,.520],[3.701,.690,.458,.504]],...(cream?silver:P),{e:6,seg:16});}
  // the padded edge of the cockpit
  if(hi){const [w0,w1,k]=WELL,e=[...K(pick(18,11,6,3),2.060,w1-.090).map(d=>[d,k-.02]),...K(pick(16,10,5,3),0,1).map(q=>[w1-.070+.072*Math.sin(q*Math.PI/2),mix(k,1,q**1.4)])],c=lin(trim[0]);void w0;
   twin(()=>{g.tube(e.map(([d,q])=>hood(d,q,.012)),.034,.034,{sides:pick(10,7,5,4),c,m:hide,scale:e.map(([d])=>mix(.45,1,Math.min(1,(d-2.06)/.25)))});
    if(close)for(let j=3;j<e.length;j+=1){const [d,q]=e[j],p=flat(hood(d,q,.046));drum(p,'y',[[.0075,-.004],[.006,.002],[.0005,.003]],c.map(v=>v*.55),hide,5);}});}
  // two broad stripes in the cloth of the bench
  if(hi&&stripes)for(const x of stripes)for(const [y0,y1,d0,d1] of [[.735,.712,2.070,2.350],[.755,1.046,2.390,2.402]])rod([[x,y0,d0],[x,y1,d1]],.030,lin('#c3262a'),hide,6);
  // a chequered bulkhead behind the engine
  if(close&&checks){const n=hero?12:8,s=.86/n,[a,b]=checks.map(c=>lin(c));for(let i=0;i<n;i++)for(let j=0;j<Math.ceil(.52/s);j++){const x=-.43+i*s,y=.455+j*s;if(y+s>.955)continue;face([0,1].map(v=>[0,1].map(u=>z([x+u*s,y+v*s,1.284+.03*Math.max(0,(y-.4)/.6)]))),(i+j)%2?a:b,plain,[0,0,-1]);}}
  // louvres low in the flank ahead of the wheel
  if(close)twin(()=>{for(let j=0;j<4;j++)rod(K(3,2.470-j*.004,2.590).map(d=>flat(flank(d,.560+j*.040,.002))),.0075,...P,5);});
  void chrome;void ink;void dz;}});

const wire={...five,count:5,width:.030,dish:.042,lip:.024,front:{...five,width:.024,dish:.012,lip:.016}},steelie={...five,count:5,width:.0560,holes:[.098,.0185,1.4],dish:.040,lip:.026,front:{...five,width:.0500,holes:[.090,.0150,1.4],dish:.012,lip:.018}};
const one=(key,o,wheel)=>({pack:hiboy('h'+o.n,o),car:'h'+o.n,wheel,cars:{[key]:{}}});
export const pack=donorPack([
 one('100-m3685',{n:0,frame:'#c3262a',bars:'#c3262a',trim:['#dfe0b4','#d6d7ac','#c9caa0'],rim:'#c3262a',stripes:[-.300,-.185,.185,.300],cream:true},wire),
 one('100-22330-hiboy',{n:1,trim:['#d08a2c','#c98428','#8f5c1c'],rim:'#c98428'},steelie),
 one('100-29786-hiboy',{n:2,frame:'#d8392a',trim:['#1c1d1f','#1a1b1d','#141517'],checks:['#efece2','#17181a']},steelie),
 one('100-29783-hiboy',{n:3,trim:['#1c1d1f','#1a1b1d','#141517']},steelie),
 one('100-54654-hiboy-black',{n:4,frame:'#1a1b1d',trim:['#e6edf2','#a02a34','#7c1f28'],checks:['#e9edf0','#17181a']},steelie),
]);
