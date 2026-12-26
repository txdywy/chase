import {clubTools} from './roadclub.js?v=5';
const k='100-29703-chi-town',B=(x,r)=>Math.exp(-((x/r)**2)),P=o=>({fairing:.042,crisp:.008,clearance:.033,ownDoors:true,fan:28,columns:15,shoulder:[.085,.061],sill:.23,well:.54,flare:[0,.52,.65],cuts:[[0,.035,.085,.15,.24,.34,.45,.55,.65,.75,.85,.93,1],[0,.12,.25,.40,.55,.70,.86,1]],...o});
const S=P({front:.65,length:4.96,body:[[0,.68,.71,.80],[.08,.73,.76,.89],[.28,.75,.80,.94],[.65,.775,.82,.965],[1.0,.785,.825,.965],[1.33,.79,.83,.958],[1.65,.82,.86,.945],[1.94,.84,.87,.943],[2.27,.855,.88,.95],[2.62,.876,.90,.96],[2.96,.897,.925,.97],[3.36,.91,.94,.985],[3.80,.91,.96,.988],[4.14,.91,.96,.98],[4.46,.90,.94,.97],[4.79,.865,.91,.93],[4.96,.82,.87,.87]],
 nose:[[.23,.08],[.32,.029],[.53,0],[.69,.023],[.77,.03]],tail:[[.23,.055],[.37,.012],[.60,0],[.83,.025]],sweep:[.11,.065],arches:[[.30,.018,0,1],[.42,.016,0,1]],
 roof:[[1.73,.86],[1.91,1.07],[2.10,1.23],[2.29,1.31],[2.52,1.34],[2.85,1.34],[3.09,1.30],[3.39,1.20],[3.65,1.03],[3.83,.94]],
 cabin:{a:1.70,b:2.26,c:3.06,d:3.86,base:.81,roof:.61,door:3.23,quarter:3.59,crown:.026,round:.057,margin:[.87,.72],chrome:true,pillarless:true,header:.11,drop:.14,solo:true},seat:2.64,central:true,trimming:['#222426','#313237',true],
 shoulderAt:d=>[.080+.060*B(d-3.80,.54),.055+.036*B(d-3.80,.58)],
 sideWidth(d,y,{w,t}){return w-.037*t*t+.019*B(d-3.8,.67)*B(y-.74,.13)-.019*B(d-2.28,.52)*B(y-.49,.18);}});
export const shapes={[k]:S};const wh={count:12,width:.010,lip:.023,twist:0,dish:.033,bright:true,polished:true,cap:'#d8d8d3',tone:'#d8d8d1',hub:true};
export const wheels={[k]:{...wh,front:{...wh,count:8,width:.016,dish:.008}}};
export function features(kit){const {C,CHROME,METAL,LENS,LIGHT,lin,grid,range,grille}=kit,{shop,letters}=clubTools(kit),metal=lin('#d9d9d2'),dark=lin('#202123'),white=lin('#f5f3e6'),orange=lin('#c98732'),red=lin('#bf242d'),mat=C(.44,.04,.55);
 return {[k]:c=>{const {g,hi,twin,prow,stern,dz,bonnet,screen}=c,{box,rod}=shop(c);
 const panel=(f,a,b,y0,y1,co,m,l=.02,rev=true)=>grid(g,range(hi?18:8,t=>{const x=a+(b-a)*t;return[f(x,y0,l),f(x,y1,l)]}),co,m,rev);
 panel(prow,-.86,.86,.39,.67,metal,CHROME,.015);
 twin(()=>{panel(prow,.07,.79,.45,.62,dark,grille,.025);for(const x of [.60,.74]){const p=prow(x,.541,.029);shop(c).lamp([p[0],p[1],p[2]-c.G.z0],[0,0,-1],.056,{ring:metal,c:white,m:LENS,out:.005,bucket:.012});}
  for(const y of [.46,.50,.55,.60])c.line(prow,[[.09,y],[.46,y]],.004,metal,METAL,.032,true);
  panel(stern,.18,.87,.46,.63,dark,grille,.019,false);for(let j=0;j<(hi?10:5);j++){const x=.22+.60*j/(hi?9:4);panel(stern,x-.022,x+.022,.485,.599,j>4?orange:white,LENS,.026,false);}
  for(let j=0;j<5;j++)rod([[.59,.37,1.37+j*.10],[.78,.28,1.50+j*.10],[.94,.29,1.60+j*.10]],.025,metal,CHROME,hi?9:5);
 });
 c.line(prow,[[-.86,.32],[0,.30],[.86,.32]],.038,metal,CHROME,.022,false);c.line(stern,[[-.87,.32],[0,.29],[.87,.32]],.034,metal,CHROME,.021,false);
 // Integrated raised red tail spoiler matching the loose model.
 g.loft([[4.68,.80,.004],[4.71,.83,.055],[4.78,.84,.135],[4.83,.81,.12]].map(([d,w,h])=>({z:dz(d),w,bot:bonnet(d,0)[1]-.015,top:bonnet(d,0)[1]+h,e:5.0})),{seg:hi?20:10,sub:1,c:red,m:mat});
 // Chromed injector scoop near the foot of the windshield.
 const y=bonnet(1.56,0)[1];g.loft([[1.39,.105,.030],[1.47,.13,.115],[1.61,.13,.105],[1.69,.09,.035]].map(([d,w,h])=>({z:dz(d),w,bot:y-.012,top:y+h,e:5.0})),{seg:hi?15:8,sub:1,c:metal,m:CHROME});box(0,y+.04,1.40,.16,.037,.018,dark,grille);
 if(hi)letters(g,(x,y,l)=>prow(-x,y,l+.028),'RISLONE',0,.31,.35,.056,red,mat,{pen:.18,flip:true});
 if(c.close){
  const seat=C(.74,.04,.25),bucket=lin('#222427'),floor=lin('#161719'),s=c.S.seat;
  box(0,.25,s,.84,.065,1.16,floor,C(.47,.08,.44));
  g.loft([[s-.25,.19,.34,.45],[s-.15,.26,.34,.46],[s+.10,.26,.34,.46],[s+.19,.24,.35,.57],[s+.25,.21,.48,.87],[s+.33,.19,.57,.92]].map(([d,w,b,t])=>({z:dz(d),w,bot:b,top:t,e:3.2})),{seg:c.hero?22:14,sub:1,c:bucket,m:seat});
  const wy=.75,wd=s-.37,start=g.n;
  rod([[0,.43,wd-.23],[0,wy,wd]],.016,metal,METAL,8);
  g.tube(range(c.hero?32:22,t=>{let q=t*Math.PI*2;return [.123*Math.cos(q),wy+.123*Math.sin(q),dz(wd+.02*Math.sin(q))];}),.013,.013,{sides:8,c:dark,m:mat,up:[0,0,1]});
  for(let j=0;j<3;j++){let q=j*Math.PI*2/3;rod([[0,wy,wd],[.118*Math.cos(q),wy+.118*Math.sin(q),wd+.02*Math.sin(q)]],.008,metal,METAL,7);}
  for(let j=start*17;j<g.v.length;j+=17){g.v[j+13]=0;g.v[j+14]=wy;g.v[j+15]=dz(wd);g.v[j+16]=3;}
 }
 if(hi&&screen){const at=(x,h,l)=>{const p=screen(2,.40+h,-x);p[1]+=.005+l;p[2]+=.006+l;return p;};letters(g,at,'RISLONE',0,.12,.42,.065,red,mat,{pen:.20});}
 }};}
export function openers(){return {};}
export const pack={shapes,wheels,features,openers};
