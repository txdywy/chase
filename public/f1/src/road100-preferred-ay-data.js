// Exact 2001 100% six-wheel 1938 Ford cabover box and separate flatbed physical editions.
// Length noted by HCN is the cab mold, not the entire truck assembly.
import {idCoat} from './roadid-tools.js?v=1';
import {flames} from './road100-ink-data.js?v=1';
const G='https://www.hwcgarage.com/en/vehicle/',H='https://hwcollectorsnews.com/',S='https://southtexasdiecast.com/hwguide/images/hwset/';
export const CARS=[
{ id:2490,key:'100-29213-coe-box',sku:'29213',physicalSku:'29213',physicalEdition:'2001-29213-coe-yellow-moon-box',short:'1938 Ford COE Mooneyes Box',name:'1938 Ford COE Mooneyes Box · 100%',collection:'HOT WHEELS 100% / 2001 / 29213',series:'100% 限定',hundredReleaseYear:2001,code:'AY1',make:'Ford · Mooneyes',year:1938,estimated:true,paint:'#e6bc20',trim:'#202123',wheel:'#d9d9d4',castingLengthMm:57,dims:{length:9.17,width:2.32,height:2.86,wheelbase:5.60,trackF:1.76,trackR:1.76},tyres:{front:'255/70 R19.5',rear:'255/70 R19.5',rimF:19.5,rimR:19.5},sources:[['实物照片',G+'38-ford-coe-truck-2001-jaune-29213'],['原铸模及配色',H+'38-ford-cabover-w-box-57mm-2001/'],['原包装',S+'29213.jpg']]},
{ id:2502,key:'100-29361-coe-flatbed',sku:'29361',physicalSku:'29361',physicalEdition:'2001-29361-coe-white-flatbed',short:'1938 Ford COE Designer Dreamz Flatbed',name:'1938 Ford COE Designer Dreamz Flatbed · 100%',collection:'HOT WHEELS 100% / 2001 / 29361',series:'100% 限定',hundredReleaseYear:2001,code:'AY2',make:'Ford',year:1938,estimated:true,paint:'#f3f2ec',trim:'#c8c8c5',wheel:'#d9d9d4',castingLengthMm:55,dims:{length:9.23,width:2.20,height:2.72,wheelbase:5.60,trackF:1.76,trackR:1.76},tyres:{front:'255/70 R19.5',rear:'255/70 R19.5',rimF:19.5,rimR:19.5},open:{name:['抬升平板','收起平板'],view:2,angle:.29,shot:{a:-Math.PI/2+.32,R:15.8,h:5.1,y:1.80,z:.4}},sources:[['实物照片',G+'38-ford-coe-truck-2001-blanc-29361'],['原铸模及实际可动平板',H+'38-ford-cabover-with-flatbed-55mm-1997/'],['原包装',S+'29361.jpg']]}
].map(c=>({...c,engine:'Ford flathead V8 · 模拟估算',layout:'前置后驱（双后桥）',drive:'RWD',gearbox:'4 速模拟变速箱',gears:4,shift:.36,ps:165,kw:121,nm:415,kg:c.id===2490?4300:3800,zero100:c.id===2490?28.25:26.2,vmax:c.id===2490?123:130,rpm:{torque:[1800,1800],power:[3400,3400]},ratios:{gears:[4.1,2.4,1.46,1.0],final:c.id===2490?4.95:4.8},est:{lat:.62,brake:.69,down:0,downAt:250,redline:4300,front:.43},dimensionNote:'目录57/55mm为Cabover铸模长度，整车厢/平板长度与比例根据实物照片估算，动力为游戏估算，双实际后轴的中心用于模拟轴距。'}));
export const PAINT=Object.fromEntries(CARS.map(c=>[c.key,{id:c.id,number:'HW100-'+c.id,atlas:{half:c.dims.length*.57,y:Math.min(1.12,1.55/c.dims.height),side:c.dims.width*.34},finishes:[{name:c.short+' · 实体原版',ink:c.paint,paint:c.paint,coat:idCoat('enamel'),art:1},{name:c.short+' · 原色净漆（模拟）',ink:c.paint,paint:c.paint,coat:idCoat('enamel')},{name:c.short+' · 石墨（模拟）',ink:'#292c30',paint:'#292c30',coat:idCoat('metalflake')}]}]));
const K='#1a1b1e',W='#f6f2e8',R='#bd2427',B='#1a86d2';
function oval(a,z,d,y,rx,ry,col,tilt=.24){a.fill(col,...Array.from({length:38},(_,j)=>{let t=j*2*Math.PI/38;return[z(d+rx*Math.cos(t)+tilt*ry*Math.sin(t)),y+ry*Math.sin(t)];}));}
function eyes(a,z,d,y,s=1){for(const q of [-1,1]){const x=d+q*.19*s;oval(a,z,x,y,.175*s,.26*s,K);oval(a,z,x,y,.145*s,.225*s,W);oval(a,z,x-.028*s,y-.025*s,.073*s,.12*s,K);a.disc(W,z(x-.045*s),y+.028*s,.020*s);}}
export const ART={
 '100-29213-coe-box':[a=>{const c=CARS[0],z=d=>d-.62-c.dims.wheelbase/2,f=(col,...p)=>a.fill(col,...p.map(q=>q.map((v,i)=>i%2?v:z(v)))),l=(col,w,...p)=>a.line(col,w,...p.map(q=>q.map((v,i)=>i%2?v:z(v))));a.both(()=>{
  // the box: a name with a pair of eyes and a short list beside it, a black band with a red line over the ribs
  f(K,[2.24,1.345],[2.24,1.470],[8.70,1.470],[8.70,1.345]);l(R,.030,[2.24,1.490],[8.70,1.490]);
  a.word('MOONEYES',z(4.16),2.240,.390,K,{slant:1,squash:.76});a.word('10820 S. NORWALK BLVD',z(4.18),1.945,.110,K,{squash:.90});a.word('SANTA FE SPRINGS, CA 90670',z(4.18),1.810,.105,K,{squash:.86});eyes(a,z,5.84,2.150,1.12);
  for(const [j,t] of ['MOON DISCS','MOON TANKS','WHEELS','ACCESSORIES'].entries())a.word(t,z(6.98),2.420-j*.165,.108,K,{squash:.86});
  // the cab: a grey panel over the door down to the wing, under a black band that sweeps up from the nose
  f('#a9abac',[.20,1.225],[.42,1.235],[.62,1.225],[.84,1.155],[1.04,1.035],[1.22,.895],[1.40,.780],[1.60,.705],[2.10,.660],[2.10,1.52],[.80,1.52],[.50,1.500,.32,1.400,.20,1.225]);
  f(K,[.12,1.20],[.24,1.42,.44,1.590,.80,1.620],[2.10,1.620],[2.10,1.480],[.86,1.480],[.52,1.470,.34,1.380,.20,1.20]);l(R,.030,[.10,1.215],[.22,1.440,.42,1.610,.80,1.640],[2.10,1.640]);});}],
 '100-29361-coe-flatbed':[a=>{const c=CARS[1],z=d=>d-.62-c.dims.wheelbase/2,F=[[0,B],[.30,'#2a63c4'],[.60,'#6a35a4'],[1,'#8c1f92']];a.both(()=>{
  // tongues of flame that leave the blue nose and turn purple towards their tips; a small one over the window
  flames(a,z,{from:.120,lo:1.235,hi:1.790,root:[.62,.74,.66],paint:F,edge:'#7f4db4',w:.008,rows:[[1.300,.050,1.94,1.330],[1.480,.056,2.02,1.560],[1.690,.050,1.96,1.800]]});
  flames(a,z,{from:.920,lo:2.360,hi:2.440,root:[1.06,1.02],paint:F,edge:'#7f4db4',w:.006,rows:[[2.395,.024,1.84,2.425],[2.450,.022,1.66,2.500]]});});}]
};
