// 2008 exact physical 40th Anniversary castings; independent source-specific finishing.
import {clubTools} from './roadclub.js?v=5';
import {shapes as oldVW,wheels as oldVWheels,openers as oldOpen} from './road100-mid-b.js?v=1';
const B=(x,w)=>Math.exp(-((x/w)**2)),mix=(a,b,t)=>a+(b-a)*t;
const P=o=>({fairing:.061,crisp:.010,clearance:.028,ownDoors:true,fan:25,columns:15,shoulder:[.09,.068],sill:.17,well:.58,flare:[0,.55,.65],cuts:[[0,.035,.085,.15,.24,.34,.45,.55,.65,.75,.85,.93,1],[0,.12,.25,.40,.55,.70,.86,1]],...o});
const cab=(a,b,c,d,base,roof,door,quarter,extra={})=>({a,b,c,d,base,roof,door,quarter,crown:.035,round:.055,trim:.016,margin:[.91,.80],blend:.20,chrome:true,pull:[.13,.05,-.04,-.07],...extra});
const n=[[.17,.12],[.27,.035],[.43,0],[.62,.019],[.80,.043]],t=[[.18,.09],[.31,.024],[.51,0],[.80,.030]];
const vw=oldVW['hundred-54515'];
const ranchero=P({front:.89,length:5.05,sill:.18,eye:.18,shoulder:[.08,.06],body:[
 [0,.75,.80,.83],[.08,.84,.89,.93],[.28,.92,.95,.98],[.64,.96,.98,.99],[.89,.974,.981,.99],[1.27,.976,.96,.98],[1.62,.98,.95,.965],[1.98,.98,.95,.95],[2.30,.98,.96,.95],[2.65,.98,.98,.955],[2.98,.98,.99,.966],[3.34,.98,1.025,.989],[3.74,.98,1.05,1.00],[4.09,.98,1.075,.989],[4.50,.95,1.08,.97],[4.84,.89,1.02,.92],[5.05,.85,.96,.86]],
 nose:n,tail:t,sweep:[.12,.085],roof:[[1.55,.96],[1.72,1.13],[1.89,1.32],[2.10,1.43],[2.30,1.46],[2.59,1.44],[2.75,1.39],[2.84,1.00]],
 cabin:cab(1.54,2.10,2.62,2.88,.768,.628,2.49,2.77,{flat:true,header:.145,round:.04,cap:'#f1eee9',margin:[.86,.74]}),seat:2.34,trimming:['#222324','#191b1b'],
 lid:{start:.82,end:1.15,half:()=>.142,open:.48},
 arches:[[.337,.015,0,1],[.425,.02,0,1]],
 sideWidth(d,y,{w,t}){return w-.035*t*t+.025*B(d-3.74,.65)*B(y-.60,.19);}});
const hiBoy=P({front:.36,length:3.73,sill:.32,eye:.20,thin:true,fan:14,columns:12,well:d=>d<1.52?.14:.43,arches:[[.009,-.27,0,1],[.46,.015,0,1]],shoulder:[.053,.049],
 body:[[0,.66,.57,.20],[.07,.78,.66,.25],[.20,.88,.73,.27],[.36,.60,.55,.25],[.62,.40,.39,.21],[.91,.38,.38,.22],[1.22,.42,.42,.28],[1.47,.75,.65,.43],[1.73,.97,.90,.58],[1.96,1.01,.96,.67],[2.22,1.01,.98,.71],[2.51,1.02,1.01,.72],[2.77,1.02,1.02,.71],[2.97,.99,.98,.68],[3.27,.88,.86,.61],[3.51,.69,.68,.51],[3.73,.56,.54,.42]],
 nose:[[.34,.07],[.43,.019],[.62,0],[.73,.012]],tail:[[.34,.08],[.45,.02],[.56,0]],sweep:[.07,.07],
 cabin:{...cab(1.62,1.75,2.99,2.99,.56,.52,2.52,2.99),open:{foot:[1.62,.56],top:[1.75,.52,1.47],bow:.012,bare:true,plain:true},solo:true},
 lid:{start:1.65,end:2.99,half:d=>d<1.47?.07+.045*Math.min(1,d):d<1.65?.115+.40*(d-1.47)/.18:.515*Math.sqrt(Math.max(.13,1-(Math.max(0,d-2.80)/.20)**2)),open:.36},
 trimming:['#f2debd','#d72d23'],seat:2.39,floor:()=>.32,
 sideWidth(d,y,{w,t}){return w-.03*t*t+.015*B(d-2.97,.48)*B(y-.61,.15);}});
const gtx=P({front:1.00,length:5.22,sill:.17,eye:.19,shoulder:[.09,.074],body:[
 [0,.70,.76,.83],[.10,.80,.86,.93],[.28,.89,.93,.971],[.66,.94,.96,.980],[1.00,.951,.97,.981],[1.36,.955,.962,.97],[1.75,.961,.951,.958],[2.12,.963,.95,.945],[2.52,.967,.958,.944],[2.89,.97,.969,.956],[3.29,.972,.992,.977],[3.67,.968,1.01,.982],[4.04,.949,1.01,.978],[4.43,.922,.982,.955],[4.82,.86,.934,.903],[5.22,.804,.86,.84]],
 nose:n,tail:t,sweep:[.09,.08],roof:[[1.81,.96],[2.02,1.15],[2.23,1.35],[2.46,1.43],[2.78,1.45],[3.10,1.44],[3.35,1.38],[3.59,1.25],[3.84,1.10],[4.06,.99]],
 cabin:cab(1.80,2.46,3.23,4.12,.78,.61,3.24,3.52,{flat:true,cap:'#202022',paint:'#202022',own:false,pillarless:true,round:.055,header:.07}),seat:2.79,trimming:['#202022','#242526'],
 sideWidth(d,y,{w,t}){return w-.039*t*t-.023*B(d-2.53,.70)*B(y-.53,.19);}});
const cad=P({front:1.15,length:5.82,sill:.16,eye:.18,shoulder:[.079,.060],arches:[[.36,.01,0,1],[.34,.012,0,1]],
 body:[[0,.77,.83,.88],[.10,.84,.91,.95],[.33,.93,.966,1.002],[.74,.967,.985,1.015],[1.15,.977,.989,1.01],[1.54,.983,.978,.994],[1.90,.981,.979,.988],[2.29,.981,.981,.982],[2.77,.980,.989,.982],[3.21,.979,1.01,.989],[3.62,.971,1.035,1.003],[4.10,.960,1.083,1.017],[4.43,.938,1.12,1.016],[4.79,.910,1.12,1.002],[5.18,.869,1.11,.969],[5.49,.829,1.05,.923],[5.82,.78,.92,.86]],
 nose:n,tail:t,sweep:[.12,.08],roof:[[1.89,.99],[2.08,1.17],[2.29,1.39],[2.51,1.49],[2.73,1.52],[3.06,1.52],[3.40,1.50],[3.69,1.41],[3.96,1.24],[4.19,1.07]],
 cabin:cab(1.87,2.48,3.57,4.23,.79,.646,3.28,3.83,{pillarless:true,round:.045,header:.069,flat:true,margin:[.91,.85]}),seat:2.80,trimming:['#efede3','#d7d5cb'],
 sideWidth(d,y,{w,t}){return w-.032*t*t+.015*B(y-.84,.07);}});
const cam=P({front:.83,length:4.60,sill:.18,eye:.19,shoulder:[.105,.080],arches:[[.337,.01,0,1],[.45,.018,0,1]],body:[
 [0,.68,.73,.76],[.09,.78,.84,.89],[.32,.87,.91,.95],[.61,.918,.95,.967],[.83,.937,.963,.966],[1.16,.945,.95,.948],[1.48,.947,.93,.929],[1.81,.950,.92,.918],[2.15,.953,.935,.929],[2.48,.956,.951,.951],[2.83,.963,.98,.970],[3.14,.966,1.018,.987],[3.50,.955,1.04,.988],[3.84,.922,1.02,.96],[4.21,.855,.972,.902],[4.60,.785,.92,.84]],
 nose:n,tail:t,sweep:[.10,.085],roof:[[1.62,.925],[1.79,1.10],[1.97,1.28],[2.15,1.36],[2.44,1.39],[2.73,1.37],[2.99,1.30],[3.21,1.18],[3.48,1.04]],
 cabin:cab(1.60,2.15,2.91,3.52,.73,.572,2.78,3.02,{round:.043,pillarless:true,header:.08,drop:.18}),seat:2.40,trimming:['#202022','#252627'],lid:{start:.78,end:1.19,half:()=>.158,open:.48},
 sideWidth(d,y,{w,t}){return w-.043*t*t+.028*B(d-3.50,.60)*B(y-.56,.18);}});
export const shapes={'100-m1682':{...vw,body:vw.body.map(([d,y,h,w])=>[d,y,h+.17*Math.exp(-(((d-1.96)/1.13)**4)),w]),cabin:{...vw.cabin,header:.145,margin:[.80,.65],drop:.27,quarter:2.96,trim:.014,round:.10},trimming:['#f0e5c9','#d6c9ab',true]},'100-m3684':ranchero,'100-m3685':hiBoy,'100-m3686':gtx,'100-m3687':cad,'100-m3699':cam};
const wheel=(c,w,p={})=>({count:c,width:w,lip:.023,twist:0,dish:.016,polished:true,bright:true,cap:'#dedbd6',...p});
export const wheels={'100-m1682':{...oldVWheels['hundred-54515'],count:5,holes:[.085,.022,1.0],dish:.019},'100-m3684':wheel(5,.034,{dish:.042,front:wheel(5,.027,{dish:.012})}),'100-m3685':wheel(5,.041,{dish:.048,front:wheel(5,.020,{dish:.009})}),'100-m3686':wheel(5,.029),'100-m3687':wheel(16,.008,{lace:true,wall:[.003,.067]}),'100-m3699':wheel(5,.035,{dish:.042,front:wheel(5,.024,{dish:.012})})};
const fixedBlower=(c,kit,d)=>{const {C,CHROME,METAL,lin,grille}=kit,{box,rod}=clubTools(kit).shop(c),chrome=lin('#dededb'),black=lin('#151719'),y=c.bonnet(d,.17)[1];box(0,y-.04,d,.23,.15,.29,chrome,METAL);box(0,y+.07,d,.25,.08,.29,chrome,CHROME);c.g.loft([[d-.16,.22,y+.095,y+.133],[d-.11,.26,y+.094,y+.160],[d+.06,.26,y+.093,y+.16],[d+.13,.22,y+.095,y+.132]].map(([d,w,b,t])=>({z:c.dz(d),w,bot:b,top:t,e:4.0})),{seg:c.close?14:8,sub:1,c:chrome,m:CHROME});box(0,y+.125,d-.157,.19,.043,.017,black,grille);if(c.hi)for(let j=0;j<4;j++)rod([[-.085+j*.057,y+.162,d-.13],[-.085+j*.057,y+.162,d+.10]],.006,chrome,CHROME,5);};
export function features(kit,{stockSlickLettering=true,physicalCamaroFace=false,reggieHiBoy=false,collectorGTX=false,gtxDarkScoop=false,physicalRockHiBoy=false,physicalHiBoyStyle=null}={}){
 const {C,CHROME,METAL,LENS,LIGHT,lin,tint,grid,range,grille,seal}=kit,{shop}=clubTools(kit);
 const chrome=lin('#dededb'),black=lin('#151719'),red=lin('#bf2625'),amber=lin('#e59529'),ice=lin('#f1eee4'),mat=C(.44,.04,.38);
 const line=(c,f,p,w=.013,col=chrome,M=CHROME,l=.024)=>c.line(f,p,w,col,M,l,true);
 const tube=(c,f,p,r=.013,col=chrome,M=CHROME,l=.033)=>c.g.tube(p.map(([x,y])=>f(x,y,l)),r,r,{sides:c.close?8:c.hi?6:4,c:col,m:M,up:[0,1,0]});
 const bar=(c,f,w,y,bend=0,r=.032,col=chrome)=>tube(c,f,range(c.close?24:c.hi?16:8,t=>{const x=mix(-w,w,t);return [x,y+bend*(x/w)**2];}),r,col,col===chrome?CHROME:mat);
 const plate=(c,f,a,b,y0,y1,col=black,M=grille,l=.027)=>grid(c.g,range(c.close?14:c.hi?10:5,t=>{const x=mix(a,b,t);return [f(x,y0,l),f(x,y1,l)];}),col,M,true);
 const lamp=(c,f,x,y,r,col=ice,dir=-1)=>{const p=f(x,y,.019);shop(c).lamp([p[0],p[1],p[2]-c.G.z0],[.06,0,dir],r,{ring:chrome,c:col,m:dir===1?LIGHT:LENS,out:.022,bucket:.020});};
 const lamps=(c,y,x=.70,r=.075,double=false)=>c.twin(()=>{lamp(c,c.front,x,y,r);if(double)lamp(c,c.front,x-.18,y,r*.88);});
 const grill=(c,w,y0,y1,count=3)=>{plate(c,c.front,-w,w,y0,y1);for(let j=0;j<count;j++)bar(c,c.front,w,mix(y0+.018,y1-.018,j/Math.max(1,count-1)),.012,.006);};
 const tail=(c,x0,x1,y0,y1)=>c.twin(()=>c.blob(c.stern,[[x0,y0,y1],[x1,y0+.009,y1-.01]],red,LIGHT,.026,{n:c.close?12:5,across:2,r0:.007,r1:.007,rim:[.008,chrome,CHROME,.007]}));
 const seams=(c,d,e,y=.93)=>{if(!c.far)c.twin(()=>{line(c,c.side,[[d,y],[d,.33],[e,.33],[e,y]],.004,tint(c.paint,.25),seal,.010);line(c,c.side,[[e-.23,y-.05],[e-.08,y-.05]],.008,chrome,CHROME,.019);});};
 const fin=(c,rows,col=c.paint,M=c.PAINT)=>c.g.loft(rows.map(([d,x,w,b,v])=>({z:c.dz(d),x,w,bot:b,top:v,e:3.5})),{seg:c.close?16:8,sub:1,c:col,m:M});
 const skirt=(c,r0,lift)=>{const {g,side,G,S,axles,paint,PAINT}=c,a=axles[1][0],r=G.rR,R=S.arches[1][0],lo=d=>Math.abs(d-a)<r0?Math.max(S.sill,r+lift+Math.sqrt(r0*r0-(d-a)**2)):S.sill;
 const ds=[...range(c.close?30:c.hi?18:7,t=>a-R*Math.cos(t*Math.PI)),a-r0-.001,a-r0+.001,a+r0-.001,a+r0+.001].sort((a,b)=>a-b);
 grid(g,ds.map(d=>{let y=r+S.arches[1][1]+Math.sqrt(Math.max(0,R*R-(d-a)**2));return [side(d,lo(d),.015),side(d,Math.max(lo(d)+.002,y+.019),.015)];}),paint,PAINT,true);};

 return {
 '100-m1682'(c){const {g,bonnet,stern,twin,hi,close}=c,{lamp:light,rod}=shop(c);
  // Actual Beetle glazing is inset into a rounded pressed roof. Project only
  // on the original pane (never beyond its front/rear metal edge).
  if(c.pane&&c.rail&&c.screen){twin(()=>{
   const ds=range(close?30:hi?18:9,t=>mix(1.16,2.96,t)),low=d=>bonnet(d,c.S.cabin.base)[1]-.023,top=d=>c.rail(d)[1]-.006;
   const opening=d=>{const e=d<2.14?Math.max(0,1-((d-1.65)/.52)**2):Math.max(0,1-((d-2.55)/.43)**2);const mid=d<2.14?1.37:1.35,h=.18*Math.sqrt(e);return [mid-h,mid+h];};
   for(const upper of [false,true])grid(g,ds.map(d=>{const lo=low(d),up=Math.max(lo+.001,top(d)),[a,b]=opening(d),l=upper?Math.max(lo,Math.min(up-.001,b)):lo,r=upper?up:Math.min(up,Math.max(lo+.001,a));return range(close?4:hi?2:1,t=>{const p=c.pane(d,mix(l,r,t));p[0]+=.013;return p;});}),c.paint,c.PAINT,true);
   // Keep the outer pillar generated by the native cabin. The front/rear
   // opaque strip stays strictly inside the existing pane to avoid spikes.
   for(const [k,lo,up,edge] of [[0,.12,.79,.798],[2,.29,.79,.647]]){
    for(const [t0,t1] of [[0,lo],[up,1]])grid(g,range(close?12:hi?6:3,t=>range(close?14:hi?7:3,u=>{const q=c.screen(k,mix(t0,t1,t),u*edge);return [q[0],q[1]+.003,q[2]+(k===0?-.006:.006)];})),c.paint,c.PAINT,false);
   }
  });}

  twin(()=>{const p=bonnet(.37,.57,.021);light([p[0],p[1],p[2]-c.G.z0],[.16,.42,-.9],.106,{ring:chrome,c:ice,m:LENS,bucket:.014,out:.014});const q=bonnet(.17,.37,.015);light([q[0],q[1],q[2]-c.G.z0],[.12,.3,-.9],.035,{ring:chrome,c:amber,m:LENS,bucket:.007});const r=stern(.47,.45,.022);light([r[0],r[1],r[2]-c.G.z0],[.18,.12,1],.063,{ring:chrome,c:red,m:LIGHT,out:.008,bucket:.013});line(c,c.side,[[1.36,.77],[2.77,.77]],.008,chrome,CHROME,.012);});
  // No front bumper on this physical edition; one extended fixed central tailpipe.
  rod([[0,.20,3.78],[0,.19,4.15]],.036,chrome,CHROME,hi?12:6);
  if(hi)for(let j=0;j<9;j++)line(c,bonnet,[[3.24,-.275+j*.069],[3.40,-.275+j*.069]],.004,black,mat,.013);
  seams(c,1.38,2.65,.81);
 },
 '100-m3684'(c){const {g,dz,close,hi,twin}=c,{box,rod}=shop(c);
  plate(c,c.front,-.83,.83,.34,.64,chrome,CHROME,.035);plate(c,c.front,-.62,.62,.39,.59,black,grille,.055);for(let j=0;j<(close?4:3);j++)tube(c,c.front,range(close?20:hi?12:6,t=>[mix(-.61,.61,t),.414+j*(.155/(close?3:2))]),.009,chrome,CHROME,.074);lamps(c,.70,.72,.085);bar(c,c.front,.83,.28,.023,.047);bar(c,c.rear,.81,.28,.022,.048);
  twin(()=>{c.blob(c.front,[[.66,.45,.50],[.78,.45,.50]],amber,LENS,.040,{n:8,across:2,r0:.005,r1:.005});lamp(c,c.stern,.74,.76,.081,red,1);
   fin(c,[[3.09,.83,.033,.99,1.02],[3.63,.87,.043,1.03,1.085],[4.21,.88,.047,1.055,1.14],[4.75,.84,.032,1.035,1.15],[5.04,.78,.016,.98,1.10]]);
   rod([[.71,.24,1.20],[.84,.22,1.41],[.96,.22,1.49]],.052,chrome,CHROME,close?10:6);
   line(c,c.side,[[.38,.77],[2.64,.77],[3.87,.58],[4.97,.58]],.012,chrome,CHROME,.015);
  });
  // Fixed white tonneau, distinct from the moving hood.
  g.loft([[2.88,.80,1.00,1.04],[3.05,.84,1.00,1.05],[4.55,.84,1.00,1.05],[4.85,.73,.96,1.01]].map(([d,w,b,v])=>({z:dz(d),w:w*2,bot:b,top:v,e:4.5})),{seg:close?20:10,sub:1,c:ice,m:mat});
  if(!c.hero)fixedBlower(c,kit,.99);seams(c,1.56,2.64,.94);
 },
 '100-m3685'(c){const {g,dz,twin,hi,close,hero}=c,{rod,box,drum}=shop(c),frame=lin(physicalHiBoyStyle?.frame??(reggieHiBoy?'#7f1525':'#b52323')),cream=lin(physicalHiBoyStyle?.seat??(physicalRockHiBoy?'#171719':reggieHiBoy?'#d6983d':'#f2debd'));
  // Open red frame, real exposed chrome block and upright radiator.
  box(0,.57,.98,.43,.30,.65,chrome,METAL);box(0,.82,.99,.33,.23,.53,chrome,CHROME);
  if(reggieHiBoy||physicalRockHiBoy||physicalHiBoyStyle){box(0,.955,.99,.24,.10,.38,chrome,CHROME);g.loft([[.76,.25,1.00,1.08],[.82,.30,1.00,1.115],[1.14,.30,1.00,1.115],[1.20,.25,1.00,1.08]].map(([d,w,bot,top])=>({z:dz(d),w,bot,top,e:4})),{seg:hi?12:6,sub:1,c:chrome,m:CHROME});}else drum([0,1.00,1.01],'y',[[.145,0],[.145,.035],[.135,.055],[.001,.055]],chrome,CHROME,close?24:hi?24:8);
  plate(c,c.front,-.17,.17,.43,.76,frame,mat,.030);tube(c,c.front,[[-.18,.43],[-.19,.74],[0,.82],[.19,.74],[.18,.43],[-.18,.43]],.02,chrome,CHROME,.04);
  for(let j=0;j<(close?9:hi?7:4);j++){const x=-.145+j*.29/(close?8:hi?6:3);tube(c,c.front,[[x,.44],[x,.75]],.007,chrome,CHROME,.045);}
  twin(()=>{rod([[.16,.31,.21],[.20,.31,1.33],[.44,.29,1.62],[.62,.29,2.23],[.65,.29,3.20],[.53,.31,3.38]],.041,frame,mat,close?9:hi?7:4);
   box(.25,.77,.99,.19,.15,.55,chrome,CHROME);
   if(hi&&(reggieHiBoy||physicalRockHiBoy||physicalHiBoyStyle))for(let j=0;j<5;j++){const d=.79+j*.08;rod([[.29,.807,d],[.34,.805,d],[.35,.770,d]],.012,chrome,CHROME,8);}
   if(hi)for(let j=0;j<6;j++){const d=.69+j*.08;rod([[.22,.86,d],[.30,.93,d],[.36,.90,d]],.009,chrome,CHROME,close?8:8);drum([.24,.935,d],'y',[[.018,0],[.018,.015],[.002,.015]],black,mat,close?12:8);}
   for(let j=0;j<4;j++)rod([[.32,.80,.70+j*.14],[.41,.59,.76+j*.14],[.55,.39,.88+j*.14],[.61,.37,2.42+j*.025]],.022,chrome,CHROME,close?8:hi?7:3);
   rod([[.16,.37,.26],[.61,.39,.38]],.019,chrome,CHROME,close?8:4);lamp(c,c.front,.23,.60,.047);
  });
  // The physical cream bench has red vertical inset stripes.
  g.loft([[2.02,.80,.55,.70],[2.19,.86,.55,.77],[2.43,.84,.56,.75]].map(([d,w,b,v])=>({z:dz(d),w,bot:b,top:v,e:3.4})),{seg:close?19:hi?14:6,sub:1,c:cream,m:C(.62,.04,.35)});
  g.loft([[2.45,.82,.65,.93],[2.53,.89,.67,1.11],[2.64,.85,.70,1.16],[2.72,.76,.72,1.13]].map(([d,w,b,v])=>({z:dz(d),w,bot:b,top:v,e:3.4})),{seg:close?19:hi?14:6,sub:1,c:cream,m:C(.62,.04,.35)});
  if(physicalHiBoyStyle?.center){const red=lin(physicalHiBoyStyle.insert);g.loft([[2.08,.57,.66,.72],[2.19,.62,.71,.79],[2.40,.60,.71,.78]].map(([d,w,b,t])=>({z:dz(d),w,bot:b,top:t,e:3.4})),{seg:hi?15:8,sub:1,c:red,m:C(.62,.04,.35)});g.loft([[2.43,.57,.73,.94],[2.52,.62,.76,1.12],[2.63,.58,.83,1.17]].map(([d,w,b,t])=>({z:dz(d),w,bot:b,top:t,e:3.4})),{seg:hi?15:8,sub:1,c:red,m:C(.62,.04,.35)});}else
  for(let j=0;j<4;j++)g.box(-.30+j*.20,.88,dz(2.445),reggieHiBoy?.018:.070,.36,.025,physicalHiBoyStyle?lin(physicalHiBoyStyle.insert):physicalRockHiBoy?lin('#303030'):reggieHiBoy?lin('#b87825'):frame,mat);
  if(close){const x=-.26,y=1.02,d=1.88,s=g.n;g.tube(range(hero?30:22,t=>{const a=t*2*Math.PI;return [x+.13*Math.cos(a),y+.13*Math.sin(a),dz(d+.03*Math.sin(a))];}),.014,.014,{sides:7,c:frame,m:mat,up:[0,0,1]});for(let j=0;j<3;j++){let a=j*2*Math.PI/3;rod([[x,y,d],[x+.125*Math.cos(a),y+.125*Math.sin(a),d+.03*Math.sin(a)]],.009,chrome,CHROME,7);}for(let j=s;j<g.n;j++){const k=j*17;g.v[k+13]=x;g.v[k+14]=y;g.v[k+15]=dz(d);g.v[k+16]=3;}}
  bar(c,c.rear,.40,.36,.012,.036);tail(c,.23,.36,.47,.56);
 },
 '100-m3686'(c){const {g,G,dz,twin,hi,close}=c;
  if(collectorGTX){
   plate(c,c.prow,-.80,.80,.35,.65,chrome,CHROME,.021);plate(c,c.prow,-.77,.77,.385,.62,black,grille,.031);for(let j=0;j<(hi?6:3);j++)bar(c,c.prow,.43,mix(.40,.60,j/(hi?5:2)),.006,.006);
   twin(()=>{lamp(c,c.prow,.685,.506,.084);lamp(c,c.prow,.50,.506,.077);});
   plate(c,c.stern,-.82,.82,.38,.67,chrome,CHROME,.023);plate(c,c.stern,-.61,.61,.48,.55,black,grille,.030);for(const y of [.48,.555])bar(c,c.stern,.60,y,0,.007);tail(c,.67,.79,.44,.64);
   bar(c,c.front,.83,.27,.021,.043);bar(c,c.rear,.83,.28,.020,.039);
  }else{plate(c,c.front,-.80,.80,.35,.65,chrome,CHROME,.032);grill(c,.58,.39,.60,3);twin(()=>{c.blob(c.front,[[.63,.45,.63],[.81,.46,.62]],ice,LENS,.041,{n:close?12:6,across:3,r0:.008,r1:.008,rim:[.007,chrome,CHROME,.007]});});bar(c,c.front,.83,.27,.021,.043);bar(c,c.rear,.83,.28,.020,.039);plate(c,c.rear,-.66,.66,.42,.68,black,grille,.030);tail(c,.67,.79,.44,.66);}
  // Actual narrow dual dark hood vents and black rocker; no guessed hinge.
  if(!collectorGTX||gtxDarkScoop)twin(()=>{c.blob(c.bonnet,[[.88,.23,.37],[1.19,.23,.37]],black,grille,.012,{n:close?14:6,across:2,r0:.009,r1:.009});});
  seams(c,1.82,3.25,.92);
  // Red tyre rings, not whitewall imitation; each circle is rigidly flagged to its axle.
  if(!collectorGTX)twin(()=>{for(const [x,z,r,w,inches,flag] of [[G.trackF/2,G.zf,G.rF,G.wF,c.spec.tyres.rimF,2],[G.trackR/2,G.zr,G.rR,G.wR,c.spec.tyres.rimR,1]]){
   const rr=inches*.0127;g.lathe([x,r,z],[[rr+.039,w/2+.015],[rr+.023,w/2+.015]],{segs:close?44:hi?24:12,c:lin('#b62925'),m:mat,e:[x,r,z,flag]});
  }});
 },
 '100-m3687'(c){const {g,dz,twin,close,hi}=c,{box}=shop(c);
  plate(c,c.front,-.85,.85,.34,.65,chrome,CHROME,.030);plate(c,c.front,-.61,.61,.40,.59,black,grille,.052);for(let j=0;j<3;j++)tube(c,c.front,range(close?18:hi?12:6,t=>[mix(-.59,.59,t),.423+j*.073]),.010,chrome,CHROME,.070);lamps(c,.72,.76,.081,true);bar(c,c.front,.89,.29,.025,.058);plate(c,c.rear,-.76,.76,.32,.66,chrome,CHROME,.035);plate(c,c.rear,-.66,.66,.42,.61,black,grille,.054);bar(c,c.rear,.86,.27,.020,.059);tube(c,c.rear,range(close?19:hi?12:6,t=>[mix(-.69,.69,t),.39]),.020,chrome,CHROME,.067);
  twin(()=>{skirt(c,.255,-.08);fin(c,[[4.06,.89,.032,1.075,1.11],[4.48,.92,.041,1.095,1.165],[5.00,.89,.044,1.095,1.205],[5.44,.82,.026,1.075,1.225],[5.80,.77,.008,1.06,1.24]]);
   for(let j=0;j<2;j++){const p=c.rear(.69+j*.10,.85,.026);g.lathe(p,[[.042,0],[.049,.04],[.035,.085],[.001,.105]],{axis:'z',segs:close?16:8,c:red,m:LIGHT});}
   line(c,c.side,[[.23,.83],[3.47,.90],[4.40,.97],[5.52,.99]],.012,chrome,CHROME,.016);
  });seams(c,1.90,3.29,.95);box(0,.45,5.82,.28,.11,.044,black,mat);
 },
 '100-m3699'(c){const {g,dz,twin,close,hi}=c,{rod,box,drum}=shop(c);
  const hardware=()=>{rod([[.68,.23,1.43],[.79,.23,1.61],[.90,.24,1.68]],.035,chrome,CHROME,close?9:5);
   rod([[.28,.23,4.18],[.29,.20,4.61],[.26,.12,4.94]],.025,chrome,CHROME,close?9:5);
   drum([.26,.12,4.94],'x',[[.052,-.025],[.052,.025],[.001,.025]],black,mat,close?14:8);
  };
  if(physicalCamaroFace){
   // Blue Motown car: black grille in painted body, separate silver bezels,
   // three dark lenses in chrome housings, high curved chrome rear bumper.
   plate(c,c.front,-.72,.72,.39,.64,black,grille,.030);
   for(let j=0;j<(hi?5:3);j++)bar(c,c.front,.58,mix(.415,.60,j/(hi?4:2)),.008,.005,black);
   lamps(c,.53,.70,.081);bar(c,c.front,.80,.30,.024,.034);
   bar(c,c.rear,.81,.40,.022,.040);
   twin(()=>{for(let j=0;j<3;j++){const x=.39+j*.114;c.blob(c.stern,[[x,.59,.695],[x+.081,.59,.695]],lin('#431d1d'),LIGHT,.038,{n:hi?10:5,across:2,r0:.007,r1:.007,rim:[.010,chrome,CHROME,.011]});}
    tube(c,c.stern,[[.28,.31],[.28,.47],[.28,.52]],.032,chrome,CHROME,.060);
   });
   // Body-coloured rear spoiler lip laid against physical deck edge.
   const d=4.55;g.tube(range(close?22:hi?14:7,t=>{const x=mix(-.76,.76,t);return [x,.968+.026*(1-(x/.76)**2),dz(d-.020*(x/.76)**2)];}),.027,.027,{sides:close?8:5,c:c.paint,m:c.PAINT,up:[0,1,0]});
  }else{plate(c,c.front,-.78,.78,.36,.63,chrome,CHROME,.027);grill(c,.63,.39,.60,3);lamps(c,.52,.72,.078);bar(c,c.front,.80,.26,.024,.038);bar(c,c.rear,.80,.29,.023,.038);
   twin(()=>{for(let j=0;j<3;j++)c.blob(c.stern,[[.43+j*.105,.48,.56],[.50+j*.105,.48,.56]],red,LIGHT,.031,{n:5,across:2,r0:.006,r1:.006});hardware();});}
  if(physicalCamaroFace)twin(hardware);rod([[-.26,.12,4.94],[.26,.12,4.94]],.019,chrome,CHROME,close?9:5);
  if(!c.hero)fixedBlower(c,kit,.99);seams(c,1.64,2.87,.91);
  // Stock slick lettering stays on each tyre and rotates with that wheel. Use the
  // existing licensed artwork atlas only for body; tyre lettering done in actual mesh.
  if(hi&&stockSlickLettering){const letters=clubTools(kit).letters,{G}=c;for(const [x,z,r,w,flag] of [[G.trackF/2,G.zf,G.rF,G.wF,2],[G.trackR/2,G.zr,G.rR,G.wR,1]])for(const s of [-1,1]){
   const at=g.n,y=r+r*.79,xx=s*(x+w/2+.008),surface=(u,v,l)=>[xx+s*l,y+v,z-s*u];
   letters(g,surface,'GOODYEAR',0,0,Math.min(.27,r*.76),.044,ice,mat,{pen:.14});for(let j=at;j<g.n;j++){const k=j*17;g.v[k+13]=s*x;g.v[k+14]=r;g.v[k+15]=z;g.v[k+16]=flag;}
  }}
 }
 };
}
export function openers(kit,more){
 const {C,CHROME,METAL,lin,pair}=kit,{lid}=more,{shop}=clubTools(kit),vwOpen=oldOpen(kit,more)['hundred-54515'];
 const front=(c,parts,nose)=>{const {g,bonnet}=c,{box,rod,drum}=shop(c),w=c.key==='100-m3699'?.63:.67,d=c.key==='100-m3699'?1.59:c.key==='100-m3684'?1.52:1.82;
  lid(c,parts,{outline:[[0,.11],[w*.65,.11],[w*.91,.24],[w,.53],[w,d-.10],[w*.88,d],[0,d]],hinge:nose?[7,0,.73,.13]:[7,0,.95,d],floor:.32,narrow:w*.87,depth:.046});
  const top=Math.min(...[.54,.73,.91,1.19,1.38].flatMap(d=>[0,.18,.31].map(x=>bonnet(d,x)[1])))-.08;
  box(0,top-.23,.95,.45,.23,.65,lin('#57595a'),METAL);pair(g,()=>{box(.24,top-.105,.95,.19,.10,.56,lin('#c8c8c7'),CHROME);for(let j=0;j<5;j++)rod([[.17+j*.025,top-.052,.70],[.17+j*.025,top-.052,1.2]],.005,lin('#c8c8c7'),CHROME,5);});
  if(nose)fixedBlower(c,kit,.99);else drum([0,top-.08,.96],'y',[[.15,0],[.15,.023],[.14,.039],[.001,.039]],lin('#c8c8c7'),CHROME,18);
  const ry=Math.min(...[.23,.27,.31].flatMap(d=>[0,.24,.33].map(x=>bonnet(d,x)[1])))-.06;box(0,ry-.105,.27,.68,.21,.067,lin('#202223'),C(.62));
 };
 return {'100-m1682':vwOpen,'100-m3684':(c,p)=>front(c,p,true),'100-m3687':(c,p)=>front(c,p,false),'100-m3699':(c,p)=>front(c,p,true)};
}
export const pack={shapes,wheels,features,openers};
