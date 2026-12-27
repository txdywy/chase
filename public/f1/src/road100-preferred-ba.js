import {pack as LG} from './road100-fine-13.js?v=2';
import {pack as EF} from './road100-early-f.js?v=1';
import {pack as EA} from './road100-early-a.js?v=1';
import {pack as MA} from './road100-mid-a.js?v=1';
import {clubTools} from './roadclub.js?v=5';
const k=['100-29214-chevy','100-29217-merc51','100-29361-vern-luce','100-29784-coonrod'],d=['100-54551','100-17632-merc51','100-vern-luce-15798','hundred-54514'],P=[LG,EF,EA,MA];
export const shapes=Object.fromEntries(k.map((key,i)=>{const s=P[i].shapes[d[i]];return[key,{...s,trimming:i===1?['#f0eee4','#f5eee6',true]:['#202123','#29282b',true],...(i===2||i===3?{cabin:{...s.cabin,paint:null,cap:null}}:{})}];}));
const ch={count:10,width:.012,lip:.024,twist:0,dish:.008,cap:'#d9dad6',tone:'#d9d9d6',polished:true,bright:true,hub:true};
export const wheels=Object.fromEntries(k.map((key,i)=>[key,i===1?{...EF.wheels[d[i]],tone:'#deded7',cap:'#dad9d1',wall:[.007,.085]}:i===3?{...MA.wheels[d[i]],count:9,width:.012,dish:.032,front:{...ch,count:9,width:.012}}:i===2?{...EA.wheels[d[i]],count:10,width:.012,front:{...ch,count:10,width:.012}}:LG.wheels[d[i]]]));
const alias=(f,key)=>(c,...a)=>{const old=c.key;c.key=key;try{return f(c,...a)}finally{c.key=old;}};
export function features(kit){const lf=LG.features(kit,{physicalChevyPaint:true}),ef=EF.features(kit,{physicalMercPlate:'DADDY-O',physicalMerc51Tint:'#286038'}),ea=EA.features(kit),ma=MA.features(kit),{C,lin,grid,range}=kit,white=lin('#efeee8'),mat=C(.53,.03,.35);
const coonrod=c=>{alias(ma[d[3]],d[3])(c);const {g,hi,twin,screen,bonnet,dz}=c;
if(screen)twin(()=>grid(g,range(hi?14:7,t=>range(hi?10:5,u=>{const p=screen(1,.12+.76*t,u*.78);p[1]+=.013;return p;})),white,mat,true));
c.frame=g.i.length;
const y=bonnet(1.03,0)[1];g.loft([[.76,.10,0,.075],[.86,.17,.024,.125],[1.07,.17,.02,.13],[1.20,.112,0,.045]].map(([d,w,b,t])=>({z:dz(d),w,bot:y+b,top:y+t,e:4.2})),{seg:hi?18:8,sub:1,c:c.paint,m:c.PAINT});};
const hiro=c=>{alias(ef[d[1]],d[1])(c);const {twin,side,line,hi}=c,chrome=lin('#dfdfd7');twin(()=>{line(side,[[1.30,.37],[1.44,.47],[1.74,.61],[2.17,.61],[2.77,.57],[3.41,.51],[3.85,.39],[4.16,.31]],.028,chrome,kit.CHROME,.021,true);if(hi)line(side,[[1.32,.34],[1.48,.43],[1.76,.575],[2.18,.575],[2.78,.535],[3.42,.475],[3.85,.36],[4.16,.29]],.008,lin('#252625'),mat,.024,true);});};
return {[k[0]]:c=>{alias(lf[d[0]],d[0])(c);const ink=lin('#0f1012'),{g,G,paint}=c;for(let i=0;i<g.v.length;i+=17){const z=g.v[i+2]-G.z0;if(z>1.48&&z<2.64||Math.abs(g.v[i+11]-.065)>.001||Math.max(...ink.map((n,j)=>Math.abs(n-g.v[i+6+j])))>.0001)continue;for(let j=0;j<3;j++)g.v[i+6+j]=paint[j];g.v[i+11]=.045;}},[k[1]]:hiro,[k[2]]:alias(ea[d[2]],d[2]),[k[3]]:coonrod};}
export function openers(kit,more){const lg=LG.openers(kit,more),ma=MA.openers(kit,more);return {[k[0]]:alias(lg[d[0]],d[0]),[k[3]]:alias(ma[d[3]],d[3])};}
export const pack={shapes,wheels,features,openers};
