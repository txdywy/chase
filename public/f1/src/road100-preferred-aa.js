// 48 mm Red Baron and 80 mm collectible Twin Mill have separate physical profiles.
// Four verified reuse castings retain the original proven tools and independent paint.
import {clubTools} from './roadclub.js?v=5';
import {parts26} from './road26f.js?v=3';
import {pack as MA} from './road100-mid-a.js?v=1';
import {pack as X} from './road100-preferred-x.js?v=1';
import {pack as W} from './road100-preferred-w.js?v=1';
import {pack as EF} from './road100-early-f.js?v=1';
const mix=(a,b,t)=>a+(b-a)*t,B=(x,w)=>Math.exp(-((x/w)**2));const P=o=>({fairing:.046,crisp:.009,clearance:.022,ownDoors:true,fan:29,columns:15,sill:.13,well:.55,flare:[0,.52,.66],shoulder:[.092,.060],cuts:[[0,.035,.075,.14,.23,.32,.42,.52,.63,.74,.85,.94,1],[0,.10,.22,.38,.54,.70,.84,.94,1]],...o});const cab=(a,b,c,d,base,roof,door,quarter,m={})=>({a,b,c,d,base,roof,door,quarter,crown:.026,round:.031,trim:.014,margin:[.89,.77],blend:.17,chrome:true,pull:[.07,.025,-.02,-.04],...m});
const baron=P({front:.50,length:3.28,eye:.24,central:true,sill:.18,well:d=>d<1.46?.13:.46,shoulder:[.04,.035],body:[[0,.28,.32,.18],[.11,.30,.33,.22],[.29,.32,.35,.24],[.50,.33,.36,.29],[.78,.36,.39,.30],[1.04,.40,.43,.33],[1.28,.46,.48,.39],[1.48,.57,.62,.51],[1.75,.68,.74,.68],[2.04,.74,.79,.79],[2.32,.75,.80,.84],[2.55,.77,.81,.90],[2.75,.77,.81,.91],[2.98,.72,.77,.83],[3.18,.59,.65,.72],[3.28,.53,.59,.64]],nose:[[.15,.024],[.27,.008],[.42,0],[.58,.013]],tail:[[.16,.08],[.30,.03],[.49,0],[.68,.025]],sweep:[.001,.10],cabin:{...cab(1.66,1.81,2.72,2.72,.51,.40,2.27,2.72),open:{foot:[1.66,.48],top:[1.81,.40,1.02],bow:.025,bare:true,plain:true}},seat:2.20,trimming:['#242426','#292a2a',true],lid:{start:1.70,end:2.74,half:d=>.45,open:.32,c:'#242426',m:[.48,.04,.42]},floor:()=>.18,sideWidth(d,y,{w,t}){return w-.025*t*t;}});
const mill=P({front:.77,length:4.91,eye:.23,sill:.13,well:d=>Math.min(.54,.19+d*.53),shoulder:[.16,.11],body:[[0,.20,.27,.32],[.10,.28,.36,.47],[.28,.37,.45,.61],[.50,.44,.57,.80],[.77,.48,.69,.96],[1.06,.49,.70,.975],[1.34,.49,.63,.91],[1.61,.49,.53,.79],[1.88,.50,.53,.78],[2.16,.54,.63,.86],[2.45,.61,.71,.94],[2.77,.67,.77,.97],[3.09,.70,.80,.98],[3.43,.72,.86,1.0],[3.93,.73,.92,1.0],[4.27,.70,.88,.98],[4.63,.61,.78,.94],[4.91,.50,.66,.84]],nose:[[.11,.11],[.22,.04],[.40,0],[.63,.035]],tail:[[.15,.13],[.32,.045],[.53,0],[.72,.015]],sweep:[.34,.13],roof:[[2.51,.73],[2.72,.90],[2.94,1.04],[3.16,1.12],[3.43,1.13],[3.69,1.10],[3.96,1.02],[4.15,.91],[4.37,.82]],cabin:cab(2.48,3.05,3.91,4.39,.58,.49,3.61,4.10,{round:.085,pillarless:true,slant:true,taper:.49,margin:[.89,.67],chrome:true,cap:null}),seat:3.39,trimming:['#ef7824','#d4d4cd',true],sideWidth(d,y,{w,t}){return w-.049*t*t-.043*B(d-1.85,.55)*B(y-.36,.15);},bonnet(d,x,{yc,yh,f}){return mix(yc,yh,f*f)+.073*B(d-.76,.54)*B(x-.33,.17);}});
for(const o of [baron,mill])o.body=o.body.map(([d,y,h,w])=>[d,y,h,w*(o===baron?.95:1.00)]);
const keys=['100-53815-red-baron','100-53815-twin-mill','100-53820-blown-ford','100-53820-camaro','100-53825-0032','100-53825-ala-kart'];
const blown=MA.shapes['hundred-54512'],rs=W.shapes['100-57345'];
export const shapes=Object.fromEntries(keys.map((k,i)=>[k,[baron,mill,{...blown,cabin:{...blown.cabin,paint:'#60217b',cap:'#60217b'}},X.shapes['100-57351'],{...rs,trimming:['#87593d','#5e3d27',true]},EF.shapes['100-17632-ala']][i]]));
const rr={count:5,width:.028,lip:.022,twist:0,dish:.025,polished:true,bright:true,cap:'#d5d5d0',tone:'#cdceca',hub:true};
export const wheels=Object.fromEntries(keys.map((k,i)=>[k,[{...rr,count:8,width:.018,dish:.039,front:{...rr,count:8,dish:.015}}, {...rr,count:12,width:.011,dish:.015,wall:[.012,.06],tone:'#efeee6',cap:'#efeee6',bright:false},MA.wheels['hundred-54512'],X.wheels['100-57351'],W.wheels['100-57345'],EF.wheels['100-17632-ala']][i]]));
const alias=(f,k)=>(c,...a)=>{const old=c.key;c.key=k;try{return f(c,...a);}finally{c.key=old;}};
export function features(kit){const{C,CHROME,METAL,LENS,LIGHT,lin,grid,range,grille,seal}=kit,{shop}=clubTools(kit),{hoop}=parts26(kit),chrome=lin('#d8d8d2'),black=lin('#17181b'),white=lin('#eeebe2'),red=lin('#b72125'),mat=C(.42,.025,.45);
 const lamp=(c,f,x,y,r,col=white,M=LENS)=>{const p=f(x,y,.020);shop(c).lamp([p[0],p[1],p[2]-c.G.z0],[0,0,f===c.prow?-1:1],r,{c:col,m:M,ring:chrome,out:.009,bucket:.012});};
 const baronF=c=>{const{g,hi,twin,dz,G,paint,PAINT}=c,{rod,box,drum}=shop(c);
  twin(()=>{rod([[.16,.24,.17],[.20,.24,1.10],[.39,.26,1.68]],.045,chrome,CHROME,hi?8:5);rod([[.14,G.rF,.50],[.55,G.rF,.50],[.60,G.rF,.50]],.026,chrome,CHROME,hi?8:5);for(let j=0;j<4;j++)rod([[.24,.86,.83+j*.13],[.39,.69,.90+j*.13],[.52,.46,1.04+j*.13]],.030,chrome,CHROME,hi?10:5);});
  box(0,.60,.97,.47,.39,.71,chrome,METAL);twin(()=>box(.25,.87,.97,.24,.17,.67,chrome,CHROME));box(0,1.03,.97,.42,.18,.56,chrome,CHROME);box(0,1.16,.97,.30,.13,.39,chrome,CHROME);
  // German helmet is the highly polished real canopy, a separate lathed piece, not a painted roof.
  g.lathe([0,1.01,dz(2.20)],[[.52,0],[.52,.045],[.47,.085],[.40,.16],[.33,.30],[.21,.40],[.105,.45],[.060,.47],[.041,.54],[.041,.61],[.001,.72]],{axis:'y',segs:c.close?48:hi?24:12,c:chrome,m:CHROME});
  g.loft([[1.99,.25,.68,.77],[2.15,.32,.68,.92],[2.36,.32,.68,.92],[2.50,.23,.69,.83]].map(([d,w,b,t])=>({z:dz(d),w,bot:b,top:t,e:3.3})),{seg:hi?16:8,sub:1,c:black,m:C(.68,.04,.30)});const pivot=g.n;rod(range(hi?28:16,t=>[.115*Math.cos(t*Math.PI*2),.95+.115*Math.sin(t*Math.PI*2),1.81]),.011,black,mat,hi?8:5);for(let k=pivot*17;k<g.v.length;k+=17){g.v[k+13]=0;g.v[k+14]=.95;g.v[k+15]=dz(1.81);g.v[k+16]=3;}
  box(0,.58,.13,.30,.38,.14,paint,PAINT);drum([0,.48,.16],'z',[[.08,-.035],[.105,0],[.08,.045]],chrome,CHROME,hi?12:6);
  twin(()=>{shop(c).lamp([.38,.56,.23],[0,0,-1],.052,{ring:chrome,c:white,m:LENS,bucket:.012});lamp(c,c.stern,.47,.59,.038,red,LIGHT);});
 };
 const millF=c=>{const{g,hi,twin,dz,prow,stern,G}=c,{box,rod,drum}=shop(c);twin(()=>{
  const x=.49,d=1.83;box(x,.53,d,.40,.34,.75,chrome,METAL);for(const t of [-1,1]){box(x+t*.145,.78,d,.17,.18,.73,chrome,CHROME);if(hi)for(let j=0;j<5;j++)rod([[x+t*.15-.06,.88,d-.27+j*.125],[x+t*.15+.06,.88,d-.27+j*.125]],.008,black,mat,6);}
  g.loft([[d-.26,.26,.86,.98],[d-.20,.33,.87,1.01],[d+.12,.32,.87,1.01],[d+.22,.24,.87,.96]].map(([d,w,bot,top])=>({z:dz(d),x,w,bot,top,e:3.7})),{seg:c.close?18:hi?12:6,sub:1,c:chrome,m:CHROME});g.loft([[d-.17,.20,1.00,1.105],[d-.12,.25,1.00,1.11],[d+.13,.24,1.00,1.10],[d+.18,.18,1.00,1.075]].map(([d,w,bot,top])=>({z:dz(d),x,w,bot,top,e:4})),{seg:c.close?18:hi?10:6,sub:1,c:chrome,m:CHROME});drum([x,1.05,d-.19],'z',[[.079,-.025],[.079,0],[.066,0],[.066,.035]],chrome,CHROME,hi?18:8);drum([x,1.05,d-.19],'z',[[.061,-.03],[.001,-.031]],black,grille,hi?16:6);
  for(let j=0;j<4;j++)rod([[x+.18,.71,d-.23+j*.15],[.76,.59,d-.18+j*.15],[.84,.40,d+.02+j*.15]],.030,chrome,CHROME,hi?9:5);
  g.loft([[1.75,.055,.32,.40],[1.94,.078,.31,.44],[2.53,.08,.32,.44],[2.75,.05,.33,.40]].map(([d,w,bot,top])=>({z:dz(d),x:.86,w,bot,top,e:3.0})),{seg:hi?16:8,sub:1,c:chrome,m:CHROME});
  lamp(c,prow,.27,.33,.050);lamp(c,stern,.61,.57,.052,red,LIGHT);
  });if(hi)for(const k of [0,1]){const r=k?G.rR:G.rF;hoop(c,k,[[r-.028,.001],[r-.031,.004],[r-.041,.004],[r-.044,.001]],red,C(.45,.03,.35));}
 };
 const f=[baronF,millF,alias(MA.features(kit)['hundred-54512'],'hundred-54512'),alias(X.features(kit)['100-57351'],'100-57351'),alias(W.features(kit,{roadsterSeat:'#895a3c'})['100-57345'],'100-57345'),alias(EF.features(kit)['100-17632-ala'],'100-17632-ala')];return Object.fromEntries(keys.map((k,i)=>[k,f[i]]));}
export function openers(kit,more){return {'100-53820-camaro':alias(X.openers(kit,more)['100-57351'],'100-57351'),'100-53825-0032':alias(W.openers(kit,more)['100-57345'],'100-57345')};}
export const pack={shapes,wheels,features,openers};
