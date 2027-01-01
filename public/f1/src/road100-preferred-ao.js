import {pack as LA} from './road100-late-a.js?v=1';
import {pack as AD} from './road100-preferred-ad.js?v=1';
import {pack as MD} from './road100-mid-d.js?v=1';
import {pack as MA} from './road100-mid-a.js?v=2';
import {clubTools} from './roadclub.js?v=5';import {STRIDE} from './mesh.js?v=5';
const k=['100-29691-firebird','100-29692-firebird','100-29707-hearse-black','100-29707-hearse-white','100-29718-smoothster','100-29719-willys'];
const d=['hundred-j2819','hundred-j2819','100-20977-hearse','100-20977-hearse','100-54530','hundred-54514'],packs=[LA,LA,AD,AD,MD,MA];
const bump=(x,r)=>Math.exp(-((x/r)**2));
const trims=[['#f5f3ea','#dcd9ce',true],['#222224','#292929',true],['#f2ede6','#ddd9cc',true],['#f2ede6','#ddd9cc',true],['#d2b48b','#a67851',true],['#252527','#171719',true]];
export const shapes=Object.fromEntries(k.map((key,i)=>{const s=packs[i].shapes[d[i]],c=s.cabin;return[key,{...s,trimming:trims[i],...(i<2?{shoulder:[.125,.085],sill:.18,sideWidth(d,y,{w,t}){return w-.073*t*t+.041*bump(d-.92,.58)*bump(y-.67,.16)+.048*bump(d-3.68,.62)*bump(y-.75,.15)-.035*bump(d-2.22,.7)*bump(y-.61,.16)-.035*bump(d-1.54,.19)*bump(y-.70,.07);}}:{}),...(i===2||i===3?{cabin:{...c,paint:i===2?'#202023':'#f2f2eb',cap:i===2?'#202023':'#f2f2eb'}}:i===4?{roof:s.roof.map(([d,y])=>[d,1.16+(y-1.16)*.76]),cabin:{...c,paint:'#d5b58c',cap:'#d5b58c',crown:.025,round:.058,b:1.83,c:2.60}}:i===5?{cabin:{...c,paint:'#e84a1c',cap:'#e84a1c'}}:{})}];}));
const common={count:5,width:.033,lip:.022,twist:0,dish:.020,polished:true,bright:true,cap:'#deded9',tone:'#dad9d5',hub:true};
export const wheels=Object.fromEntries(k.map((key,i)=>[key,i<2?common:i<4?{...common,count:16,width:.009,lace:true,wall:[.006,.090],dish:.009}:i===4?{...common,count:6,width:.028,holes:[.078,.024],dish:.012}: {...MA.wheels[d[i]],count:12,width:.008,dish:.034,front:{...common,count:10,width:.009,dish:.012}}]));
const alias=(f,key)=>(c,...a)=>{const old=c.key;c.key=key;try{return f(c,...a);}finally{c.key=old;}};
export function features(kit,{physicalPonyBlue=false}={}){
 const {C,CHROME,METAL,GLASS,lin,grid,range}=kit,chrome=lin('#deded7'),white=lin('#f5f4e9'),black=lin('#202123'),m=C(.42,.03,.43),{shop,letters}=clubTools(kit);
 const f=(c,i)=>{const {g,hi,hero,dz,bonnet,paint,PAINT,stern,prow,side,twin,blob,line}=c,col=physicalPonyBlue?lin('#249de2'):i?lin('#95853c'):white;
 const {LENS,LIGHT,grille,seal}=kit,steel=lin('#bfc1bb'),dark=lin('#141719'),red=lin('#b62126'),amber=lin('#cf8238');
 // Paired inset grilles and circular headlamps integrated into the Pontiac nose.
 twin(()=>{
  blob(prow,[[.04,.44,.63],[.18,.45,.64],[.47,.45,.65],[.57,.46,.63]],dark,grille,.004,{n:hi?16:6,across:4,r0:.014,r1:.026,rim:[.011,black,m,.003]});
  const p=prow(.675,.554,.001);
  shop(c).lamp([p[0],p[1],p[2]-c.G.z0],[.20,0,-1],.073,{ring:dark,ringM:grille,c:white,m:LENS,out:.006,bucket:.010});
  if(hi)for(let j=1;j<5;j++)line(prow,[[.06,.45+j*.036],[.54,.45+j*.036]],.004,steel,METAL,.009,true);
  // Flush quarter-panel marker inserts with silver surrounds.
  for(const [d,y,color] of [[.22,.43,amber],[4.59,.47,red]])blob(side,[[d-.065,y-.018,y+.019],[d+.065,y-.018,y+.019]],color,LENS,.008,{n:7,across:2,r0:.006,r1:.006,rim:[.007,steel,CHROME,.009]});
  line(side,[[1.62,.75],[1.69,.34],[3.02,.34],[3.08,.78]],.004,dark,seal,.007,true);
  line(side,[[2.88,.76],[3.02,.76]],.010,steel,CHROME,.011,true);
  line(side,[[1.43,.70],[1.55,.74],[1.62,.74],[1.60,.66]],.006,dark,seal,.004,true);
  // The original two horizontal tail lamps are separate around the centre plate.
  blob(stern,[[.40,.54,.67],[.72,.54,.67],[.83,.55,.65]],dark,grille,.012,{n:hi?16:7,across:3,r0:.008,r1:.017});
  for(const y of [.565,.615])line(stern,[[.44,y],[.80,y]],.013,red,LIGHT,.019,true);
  line(stern,[[.08,.39],[.25,.34],[.76,.39],[.84,.45]],.026,steel,CHROME,.012,false);
 });
 // Actual raised molded shaker and low integrated tail spoiler, neither a floating wing nor a generic bumper.
 const scoop=[[.83,.112,.019],[.89,.149,.067],[1.04,.15,.080],[1.22,.129,.013]];
 g.loft(scoop.map(([d,w,h])=>({z:dz(d),w,bot:bonnet(d,0)[1]-.012,top:bonnet(d,0)[1]+h,e:4})),{seg:hi?18:8,sub:1,c:col,m});
 g.loft([[4.40,.73,.010],[4.56,.75,.073],[4.70,.74,.095],[4.78,.69,.044]].map(([d,w,h])=>({z:dz(d),w,bot:bonnet(d,0)[1]-.025,top:bonnet(d,0)[1]+h,e:5.0})),{seg:hi?16:8,sub:1,c:paint,m:PAINT});
 if(hi)letters(g,stern,'TRANS AM',0,.77,.51,.050,col,m,{lift:.015,pen:.18,flip:true});
 };
 const hf=[AD.features(kit,{physicalHearse:'#202023'})[d[2]],AD.features(kit,{physicalHearse:'#f2f2eb'})[d[3]]];
 const hearse=(c,i)=>{alias(hf[i-2],d[i])(c);const {g,twin,hi,pane,rail,side}=c,col=lin(i===2?'#3a983d':'#76706f');
 // Existing renderer's per-vertex transparent plastic color marker; no global changes.
 for(let j=0;j<g.v.length;j+=STRIDE)if(g.v[j+9]===GLASS[0]){g.v[j+6]=col[0];g.v[j+7]=col[1];g.v[j+8]=col[2];g.v[j+11]=.95;}
 if(hi&&pane){
  const at=(d,y,l=0,sign=1)=>{const p=pane(d,y);p[0]=(p[0]+.019+l)*sign;return p;};
  // Each side receives separately oriented lettering: no reflected/reversed typography.
  letters(g,(d,y,l)=>at(7.26-d,y,l,1),'PHANTOM COACHES',3.63,1.21,.64,.079,white,m,{pen:.20,gap:1.35,lift:.008});
  letters(g,(d,y,l)=>at(d,y,l,-1),'PHANTOM COACHES',3.63,1.21,.64,.079,white,m,{pen:.20,gap:1.35,lift:.008});
  twin(()=>{
   for(const y of [1.00,1.045,1.085])g.tube([[4.06,y],[5.42,y]].map(([d,v])=>at(d,v,.004)),.009,.009,{sides:8,c:chrome,m:CHROME,up:[0,1,0]});
   // Slim chrome vent divider and middle door-window pillars.
   for(const d of [2.38,3.28,4.00]){const y0=c.bonnet(d,c.S.cabin.base)[1]+.019,y1=rail(d)[1]-.038;
    if(y1>y0+.08)g.tube([[d,y0],[d,y1]].map(([z,y])=>at(z,y,.002)),.017,.017,{sides:8,c:chrome,m:CHROME,up:[0,1,0]});
   }
  });
 }
 // The cast Cadillac grille has horizontal bars across a tight crosshatch and an integral bright bumper.
 for(const y of [.47,.52,.57,.62,.665])c.line(c.prow,[[-.76,y],[.76,y]],.008,chrome,CHROME,.041,true);
 c.line(c.prow,[[-.87,.35],[-.65,.32],[-.25,.32],[0,.28],[.25,.32],[.65,.32],[.87,.35]],.040,chrome,CHROME,.027,false);
 c.line(c.stern,[[-.87,.33],[-.55,.30],[.55,.30],[.87,.33]],.039,chrome,CHROME,.027,false);
 };
 const mA=MA.features(kit);
 const smooth=c=>{const {g,hi,hero,twin,side,nose,stern,screen,line,blob}=c,{C,CHROME,LENS,LIGHT,seal}=kit,br=lin('#e3e2dc'),ink=lin('#252327'),red=lin('#b92830');
 // Smoothster chrome louvers follow the upper hood contour, not the exposed tyre opening.
 twin(()=>{
  for(let j=0;j<5;j++){const pts=range(hi?18:7,t=>{const d=.18+t*(.59+.12*(4-j)),y=c.B(d).yh-c.S.shoulderAt(d)[1]-.016-j*.026;return[d,y];});line(side,pts,.010,br,CHROME,.032,true);}
  blob(nose,[[.49,.49,.58],[.56,.48,.61],[.62,.49,.58]],lin('#f4efdf'),LENS,.009,{r0:.006,r1:.007,rim:[.006,br,CHROME,.007]});
  blob(stern,[[.63,.26,.34],[.68,.26,.39],[.73,.26,.34]],red,LIGHT,.012,{r0:.006,r1:.008});
  line(side,[[1.43,1.007],[2.63,.99],[3.00,.96]],.009,br,CHROME,.016,true);
  line(side,[[1.47,.97],[1.48,.30],[2.67,.30],[2.67,.97]],.004,ink,seal,.009,true);
  line(side,[[2.44,.94],[2.56,.94]],.009,br,CHROME,.012,true);
  if(screen){const at=(t,u)=>{const p=screen(2,t,u);p[1]+=.007;p[2]+=.008;return p;};grid(g,range(hi?10:5,t=>range(hi?8:4,u=>at(.42+.26*t,u*.40))),ink,C(.22,.01,.65),true);}
 });
 for(let j=0;j<(hi?8:5);j++){const t=j/(hi?7:4),y=.31+t*.38,w=.10+.26*t;twin(()=>line(nose,[[0,y],[w*.70,y+.014*t],[w,y+.032*t]],.011,br,CHROME,.019,true));}
 };
 const willys=c=>{alias(mA[d[5]],d[5])(c);const {g,hi,twin,pane,screen,dz,bonnet}=c,gold=lin('#d8b345'),ink=lin('#212123'),chrome=lin('#d5d5d2'),surface=C(.48,.04,.30);
 // Thin metallic gold surround only; rest of cabin retains the exact orange paint.
 if(pane)twin(()=>{for(const [a,b] of [[1.78,2.42],[2.49,2.71]]){const p=(d,y)=>{const z=pane(d,y);z[0]+=.016;return z;};g.tube([[a,1.23],[a+.02,1.45],[b-.02,1.45],[b,1.23],[a,1.23]].map(([d,y])=>p(d,y)),.012,.012,{sides:hi?9:5,c:gold,m:surface,up:[0,1,0]});}});
 if(screen)twin(()=>{const at=(t,u)=>{const p=screen(1,t,u);p[1]+=.008;return p;};grid(g,range(hi?14:7,t=>range(hi?10:5,u=>at(.21+.46*t,u*.68))),ink,surface,true);});
 // Intake visible above the hood (same physical blown engine); always fixed to chassis, never rides the front shell.
 c.frame=g.i.length;
 {const y=bonnet(1.12,0)[1];g.loft([[.88,.16,.005,.105],[.96,.19,.025,.145],[1.17,.18,.02,.10],[1.26,.14,0,.055]].map(([d,w,b,t])=>({z:dz(d),w,bot:y+b,top:y+t,e:5})),{seg:hi?14:7,sub:1,c:chrome,m:CHROME});}
 };
 return {[k[0]]:c=>f(c,0),[k[1]]:c=>f(c,1),[k[2]]:c=>hearse(c,2),[k[3]]:c=>hearse(c,3),[k[4]]:smooth,[k[5]]:willys};
}
export function openers(kit,more){const la=LA.openers(kit,more),ma=MA.openers(kit,more),{lid,tools}=more,{C,CHROME,METAL,lin,pair}=kit,black=lin('#202123'),steel=lin('#d6d6d3'),mat=C(.50,.05,.34);
 const hearse=(c,p)=>{lid(c,p,{outline:[[0,.11],[.56,.12],[.77,.40],[.80,1.38],[.69,1.65],[0,1.71]],hinge:[7,0,.96,1.71],floor:.32,narrow:.68,depth:.063});const{box,drum,rod}=tools(c);box(0,.52,.93,.49,.31,.76,black,METAL);pair(c.g,()=>{box(.24,.74,.93,.23,.13,.57,steel,CHROME);for(let j=0;j<4;j++)rod([[.25,.79,.70+j*.15],[.43,.64,.77+j*.15]],.019,steel,CHROME,8);});drum([0,.86,.92],'y',[[.15,-.04],[.17,-.03],[.17,.02],[.001,.036]],steel,CHROME,24);box(0,.46,.23,.74,.28,.11,black,mat);};
 return {[k[0]]:alias(la[d[0]],d[0]),[k[1]]:alias(la[d[1]],d[1]),[k[2]]:hearse,[k[3]]:hearse,[k[5]]:alias(ma[d[5]],d[5])};
}
export const pack={shapes,wheels,features,openers};
