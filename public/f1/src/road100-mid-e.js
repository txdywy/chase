// Actual 2002 100% collector subjects, including real lift-body Firebird.
import {clubTools} from './roadclub.js?v=5';
import {shapes as donors,wheels as donorWheels,features as donorFeatures,openers as donorOpen} from './road100-99-d.js?v=1';
const B=(x,w)=>Math.exp(-((x/w)**2)),mix=(a,b,t)=>a+(b-a)*t;
const P=o=>({fairing:.056,crisp:.010,clearance:.028,ownDoors:true,fan:25,columns:15,shoulder:[.09,.068],sill:.17,well:.58,flare:[0,.55,.65],cuts:[[0,.035,.085,.15,.24,.34,.45,.55,.65,.75,.85,.93,1],[0,.12,.25,.40,.55,.70,.86,1]],...o});
const cab=(a,b,c,d,base,roof,door,quarter,extra={})=>({a,b,c,d,base,roof,door,quarter,crown:.035,round:.052,trim:.015,margin:[.91,.78],blend:.19,chrome:true,pull:[.13,.05,-.04,-.07],...extra});
const n=[[.17,.12],[.27,.035],[.43,0],[.62,.019],[.80,.043]],t=[[.18,.09],[.31,.024],[.51,0],[.80,.030]];
const sedan32=P({front:.33,length:3.86,sill:.275,eye:.20,thin:false,fan:16,columns:13,well:d=>d<1.42?.18:.47,arches:[[.01,-.27,0,1],[.39,.012,0,1]],shoulder:[.050,.051],
 body:[[0,.93,.85,.19],[.08,1.02,.93,.23],[.24,1.08,.98,.27],[.33,1.10,1.00,.29],[.57,1.12,1.04,.34],[.84,1.13,1.07,.41],[1.12,1.055,1.03,.50],[1.38,1.22,1.16,.66],[1.62,1.38,1.34,.72],[1.88,1.43,1.40,.73],[2.19,1.43,1.40,.74],[2.48,1.42,1.39,.74],[2.77,1.41,1.38,.76],[3.04,1.39,1.36,.82],[3.25,1.33,1.30,.84],[3.52,1.18,1.16,.80],[3.73,.79,.80,.65],[3.86,.69,.70,.56]],
 nose:[[.28,.07],[.40,.015],[.62,0],[.80,.035]],tail:[[.28,.10],[.39,.027],[.58,0],[.70,.025]],sweep:[.07,.08],
 roof:[[1.36,1.23],[1.43,1.42],[1.51,1.70],[1.64,1.90],[1.80,1.94],[2.20,1.94],[2.59,1.93],[2.95,1.92],[3.27,1.89],[3.42,1.71],[3.50,1.35]],
 cabin:cab(1.36,1.64,3.31,3.51,.65,.57,2.34,3.30,{flat:true,header:.19,round:.035,margin:[.82,.68],chrome:true,solo:true,closed:true,pillarless:false,drop:.16}),seat:2.02,trimming:['#1a1b1c','#242426'],
 sideWidth(d,y,{w,t}){return w-.026*t*t+.016*B(d-3.23,.43)*B(y-.56,.22);},floor:()=>.275});
const fire=P({front:.75,length:5.06,sill:.13,eye:.19,shoulder:[.087,.065],thin:false,fan:22,columns:14,
 body:[[0,.39,.44,.80],[.085,.46,.54,.89],[.28,.54,.63,.96],[.57,.61,.69,.99],[.75,.655,.72,1.00],[1.10,.72,.76,.985],[1.44,.77,.79,.95],[1.77,.81,.82,.93],[2.09,.86,.85,.92],[2.43,.89,.87,.93],[2.74,.90,.90,.95],[3.12,.91,.95,.98],[3.50,.93,.98,1.00],[3.90,.94,1.02,1.01],[4.24,.91,1.02,1.00],[4.59,.88,.96,.97],[4.87,.82,.89,.94],[5.06,.77,.83,.92]],
 nose:[[.13,.12],[.21,.045],[.32,0],[.46,.015],[.55,.045]],tail:[[.15,.08],[.28,.025],[.51,0],[.75,.020]],sweep:[.19,.055],
 roof:[[1.94,.84],[2.10,.93],[2.30,1.07],[2.52,1.22],[2.74,1.29],[3.00,1.31],[3.24,1.28],[3.45,1.22],[3.69,1.12],[3.92,1.02],[4.10,.95]],
 cabin:cab(1.91,2.57,3.32,4.13,.66,.49,3.17,3.42,{round:.071,margin:[.81,.66],header:.14,pillarless:true,solo:true,drop:.12,chrome:false,low:.15}),seat:2.98,central:true,trimming:['#232426','#292a2b'],
 crown:-.25,arches:[[.295,.01,0,1],[.41,.015,0,1]],sideWidth(d,y,{w,t}){return w-.039*t*t+.018*B(d-3.90,.54)*B(y-.73,.19);},floor:()=>.15});
const challenger=P({front:.91,length:4.94,sill:.18,eye:.18,shoulder:[.098,.077],body:[
 [0,.65,.72,.83],[.08,.76,.83,.92],[.29,.87,.91,.963],[.57,.928,.956,.977],[.91,.947,.98,.981],[1.28,.950,.960,.968],[1.62,.952,.945,.943],[1.96,.953,.932,.931],[2.31,.957,.935,.937],[2.68,.960,.956,.947],[3.03,.966,.981,.972],[3.38,.973,1.018,.987],[3.73,.967,1.035,.993],[4.08,.939,1.013,.977],[4.42,.904,.987,.943],[4.70,.847,.933,.89],[4.94,.80,.875,.84]],
 nose:n,tail:t,sweep:[.11,.085],roof:[[1.81,.95],[2.00,1.10],[2.20,1.30],[2.43,1.43],[2.70,1.47],[2.98,1.46],[3.25,1.40],[3.53,1.27],[3.80,1.12],[4.03,1.02]],
 cabin:cab(1.80,2.42,3.21,4.05,.76,.585,3.18,3.51,{paint:'#202022',cap:'#202022',matt:true,pillarless:true,round:.052,header:.078,drop:.23}),seat:2.70,trimming:['#202022','#262728'],
 sideWidth(d,y,{w,t}){return w-.038*t*t-.023*B(d-2.54,.65)*B(y-.52,.20)+.020*B(d-3.73,.62)*B(y-.72,.20);}});
const shelby=P({front:.94,length:4.71,sill:.17,eye:.18,shoulder:[.095,.074],body:[
 [0,.60,.70,.77],[.08,.72,.82,.88],[.28,.83,.90,.95],[.60,.91,.95,.965],[.94,.935,.969,.967],[1.31,.943,.957,.953],[1.67,.944,.937,.93],[2.03,.946,.93,.922],[2.37,.952,.943,.936],[2.75,.958,.972,.95],[3.11,.963,.997,.967],[3.46,.960,1.02,.975],[3.69,.942,1.04,.977],[4.02,.90,1.01,.946],[4.40,.84,.965,.894],[4.71,.77,.928,.84]],
 nose:n,tail:t,sweep:[.14,.085],roof:[[1.71,.94],[1.89,1.11],[2.08,1.34],[2.32,1.43],[2.59,1.45],[2.87,1.41],[3.13,1.33],[3.42,1.20],[3.68,1.08],[3.97,.99]],
 cabin:cab(1.70,2.31,3.10,4.01,.75,.56,2.96,3.16,{pillarless:true,round:.052,header:.078,drop:.21}),seat:2.53,trimming:['#222324','#272829'],
 sideWidth(d,y,{w,t}){return w-.036*t*t-.022*B(d-2.46,.65)*B(y-.50,.22)+.013*B(d-3.68,.62)*B(y-.72,.18);}});
export const shapes={
 '100-54517':sedan32,
 // Same 75mm 1956 210 and 63mm Cobra physical tools; existing tested mesh
 // and actual same-direction hood geometry reused, with exact distinct stock colours.
 '100-54531':{...donors['100-29705'],trimming:['#202020','#202020']},
 '100-54533':fire,'100-54535':challenger,'100-54537':shelby,
 '100-54538':{...donors['100-cobra-54656'],trimming:['#1a1a1c','#252629']}
};
const wh=(count,width,extra={})=>({count,width,lip:.023,twist:0,dish:.018,polished:true,bright:true,cap:'#d9d8d4',...extra});
export const wheels={'100-54517':wh(5,.034,{dish:.040,front:wh(10,.009,{holes:[.087,.009,1],dish:.014})}),'100-54531':{...donorWheels['100-29705']},'100-54533':wh(12,.009,{dish:.036,front:wh(3,.029,{holes:[.025,.007,1],dish:.004})}),'100-54535':wh(5,.033),'100-54537':wh(5,.028,{dish:.024}),'100-54538':{...donorWheels['100-cobra-54656']}};
function raceDriver(c,kit,cx,seat,wy,wd,colour='#222427',roll=false){
 const {g,dz,close,hero}=c,{C,CHROME,METAL,lin,range}=kit,{box,rod}=clubTools(kit).shop(c),steel=lin('#d7d7d4'),black=lin('#161719'),fabric=lin(colour),mat=C(.64,.04,.31);
 box(0,.23,seat,.84,.065,1.24,black,C(.47,.08,.44));
 g.loft([[seat-.24,.22,.33,.45],[seat-.14,.28,.33,.46],[seat+.10,.28,.33,.46],[seat+.19,.23,.35,.55],[seat+.25,.21,.48,.84],[seat+.32,.18,.56,.90]].map(([d,w,b,t])=>({z:dz(d),x:cx,w,bot:b,top:t,e:3.2})),{seg:close?19:11,sub:1,c:fabric,m:mat});
 if(roll){g.tube(range(close?25:12,t=>{const a=t*Math.PI;return [cx+.25*Math.cos(a),.71+.48*Math.sin(a),dz(seat+.29)];}),.025,.025,{sides:close?9:5,c:steel,m:CHROME,up:[0,0,1]});rod([[cx-.20,.72,seat+.28],[cx-.26,.37,seat+.50]],.018,steel,CHROME,6);}
 rod([[cx,.43,wd-.22],[cx,wy,wd]],.016,steel,METAL,8);const start=g.n;
 g.tube(range(hero?30:22,t=>{let a=t*2*Math.PI;return [cx+.117*Math.cos(a),wy+.117*Math.sin(a),dz(wd+.033*Math.sin(a))];}),.013,.013,{sides:7,c:black,m:mat,up:[0,0,1]});for(let j=0;j<3;j++){const a=j*2*Math.PI/3;rod([[cx,wy,wd],[cx+.11*Math.cos(a),wy+.11*Math.sin(a),wd+.03*Math.sin(a)]],.008,steel,METAL,7);}
 for(let j=start;j<g.n;j++){let i=j*17;g.v[i+13]=cx;g.v[i+14]=wy;g.v[i+15]=dz(wd);g.v[i+16]=3;}
}
function fireChassis(c,kit){
 const {g,G,S,hi,close,hero}=c,{C,CHROME,METAL,lin,pair}=kit,{box,rod,drum}=clubTools(kit).shop(c),steel=lin('#d6d6d3'),dark=lin('#161719'),mat=C(.48,.04,.35),ax=S.front+G.WB,d=1.44;
 // Thin front axle, one centre black wheelie strut, fixed chromed V8 and individual headers.
 pair(g,()=>{rod([[.27,.22,.15],[.33,.23,1.0],[.42,.26,2.3],[.42,.32,ax],[.31,.31,G.L-.13]],.030,dark,METAL,close?9:5);rod([[.15,G.rF,S.front],[G.trackF/2-.05,G.rF,S.front]],.025,steel,CHROME,8);rod([[.15,G.rR,ax],[G.trackR/2-.14,G.rR,ax]],.045,steel,METAL,8);for(let j=0;j<4;j++)rod([[.25,.57,d-.22+j*.14],[.37,.46,d-.14+j*.14],[.55,.27,d-.08+j*.14],[.84,.25,d+.08+j*.14]],.018,steel,CHROME,close?8:hi?7:4);});
 box(0,.45,d,.46,.26,.65,steel,METAL);pair(g,()=>{box(.24,.65,d,.20,.13,.60,steel,CHROME);for(let j=0;j<6;j++)rod([[.17+j*.024,.72,d-.25],[.17+j*.024,.72,d+.25]],.006,steel,CHROME,close?8:5);});
 box(0,.78,d,.27,.12,.45,steel,CHROME);box(0,.865,d,.24,.09,.29,steel,CHROME);
 const bd=2.12,by=.91;box(0,by,bd,.23,.14,.19,steel,CHROME);box(0,by+.048,bd-.102,.18,.032,.022,dark,mat);
 rod([[0,.26,ax+.15],[0,.20,G.L+.10],[0,.13,G.L+.22]],.027,dark,METAL,close?10:5);drum([0,.13,G.L+.20],'x',[[.048,-.025],[.048,.025],[.001,.025]],dark,mat,close?16:8);
 if(close)raceDriver(c,kit,0,S.seat,.71,S.seat-.35);
}
export function features(kit,{physical29362=false}={}){
 const {C,CHROME,METAL,LENS,LIGHT,lin,tint,grid,range,grille,seal}=kit,{shop}=clubTools(kit);
 const chrome=lin('#dededb'),black=lin('#151719'),red=lin('#be2726'),cream=lin('#f1eee4'),amber=lin('#dc9227'),mat=C(.43,.04,.38),dFeatures=donorFeatures(kit);
 const line=(c,f,p,w=.013,col=chrome,M=CHROME,l=.024)=>c.line(f,p,w,col,M,l,true);
 const tube=(c,f,p,r=.013,col=chrome,M=CHROME,l=.033)=>c.g.tube(p.map(([x,y])=>f(x,y,l)),r,r,{sides:c.close?8:c.hi?6:4,c:col,m:M,up:[0,1,0]});
 const bar=(c,f,w,y,bend=0,r=.032)=>tube(c,f,range(c.close?24:c.hi?16:8,t=>{const x=mix(-w,w,t);return [x,y+bend*(x/w)**2];}),r);
 const plate=(c,f,a,b,y0,y1,col=black,M=grille,l=.027)=>grid(c.g,range(c.close?14:c.hi?10:5,t=>{const x=mix(a,b,t);return [f(x,y0,l),f(x,y1,l)];}),col,M,true);
 const lamp=(c,x,y,r)=>{const p=c.front(x,y,.020);shop(c).lamp([p[0],p[1],p[2]-c.G.z0],[.06,0,-1],r,{ring:chrome,c:cream,out:.022,bucket:.02});};
 const tail=(c,x0,x1,y0,y1)=>c.twin(()=>c.blob(c.stern,[[x0,y0,y1],[x1,y0+.009,y1-.01]],red,LIGHT,.026,{n:c.close?12:5,across:2,r0:.007,r1:.007,rim:[.008,chrome,CHROME,.007]}));
 const seams=(c,d,e,y=.93)=>{if(!c.far)c.twin(()=>{line(c,c.side,[[d,y],[d,.33],[e,.33],[e,y]],.004,tint(c.paint,.23),seal,.010);line(c,c.side,[[e-.23,y-.05],[e-.08,y-.05]],.008,chrome,CHROME,.019);});};
 const grilleFace=(c,w,y0,y1,n=3)=>{plate(c,c.front,-w,w,y0,y1,black,grille,.026);for(let j=0;j<n;j++)tube(c,c.front,range(c.close?18:c.hi?12:6,t=>[mix(-w,w,t),mix(y0+.018,y1-.018,j/Math.max(1,n-1))]),.007,chrome,CHROME,.048);};
 return {
 '100-54517'(c){const {g,dz,G,close,hi,twin}=c,{rod,box,drum}=shop(c);
  // Actual narrow red radiator, closed long hood and exposed front suspension.
  plate(c,c.front,-.16,.16,.40,.84,chrome,CHROME,.031);for(let j=0;j<(close?10:hi?9:5);j++){let x=-.14+j*.28/(close?9:hi?8:4);tube(c,c.front,[[x,.41],[x,.82]],.006,black,mat,.042);}
  twin(()=>{rod([[.17,.285,.14],[.18,.29,1.16],[.44,.29,1.55],[.64,.29,3.52]],.032,red,mat,close?8:hi?6:4);
    rod([[.13,G.rF,.33],[.60,G.rF,.33]],.025,chrome,CHROME,close?9:5);
    for(let j=0;j<4;j++)rod([[.29,.46,.78+j*.14],[.37,.39,.85+j*.14],[.60,.29,.98+j*.14],[.70,.31,2.33+j*.04]],.018,chrome,CHROME,close?8:hi?7:4);
    c.blob(c.stern,[[.47,.52,.63],[.57,.52,.63]],red,LIGHT,.021,{n:8,across:2,r0:.010,r1:.010});});
  seams(c,1.39,2.49,1.28);if(c.screen){const roof=(t,u)=>{const p=c.screen(1,t,u);p[1]+=.009;return p;};grid(g,range(close?22:hi?14:6,t=>range(close?12:hi?8:4,u=>roof(.08+.80*t,-.83+1.66*u))),black,mat,true);}bar(c,c.rear,.47,.36,.02,.026);
  if(close)raceDriver(c,kit,-.27,c.S.seat,1.18,c.S.seat-.38,'#1a1b1c',true);
 },
 '100-54531'(c){dFeatures['100-29705'](c);},
 '100-54533'(c){const {g,dz,twin,close,hi}=c,{box}=shop(c);
  // Deep bucket-shaped genuine black spoiler with tall curved sides. No fake road lights.
  const side=range(close?22:10,t=>{let d=mix(4.10,5.08,t),y=1.01+.54*Math.sin(t*Math.PI*.66);return [d,y];});
  twin(()=>{grid(g,side.map(([d,y])=>[[.78,1.00,dz(d)],[.82,y,dz(d)],[.79,y+.014,dz(d)]]),black,mat,true);});
  grid(g,range(close?22:10,t=>{let d=mix(4.12,5.04,t),y=1.10+.21*t;return [[-.79,y,dz(d)],[0,y-.035,dz(d)],[.79,y,dz(d)]];}),black,mat,true);
  box(0,1.19,5.04,1.60,.43,.07,black,mat);box(0,.79,5.055,1.45,.16,.05,cream,mat);
  for(const x of [-.15,.15])g.loft([[4.98,.21,.84,.98],[5.04,.23,.85,1.01],[5.09,.22,.85,1.00]].map(([d,w,b,t])=>({z:dz(d),x,w,bot:b,top:t,e:3.8})),{seg:close?12:7,sub:1,c:chrome,m:CHROME});
  if(hi)for(const s of [-1,1])clubTools(kit).letters(g,(u,y,l)=>[s*(.823+l),y,dz(4.77-s*u)],'PONTIAC',0,1.31,.44,.075,cream,mat,{pen:.12});
  // Plate/sides are outside the shell, hood graphics only, tiny original yellow marker.
  twin(()=>{line(c,c.prow,[[.53,.34],[.72,.34]],.008,lin('#ead139'),mat,.017);});
  c.frame=g.i.length;
  if(!c.hero)fireChassis(c,kit);
 },
 '100-54535'(c){const {g,dz,twin,close,hi,bonnet}=c;
  plate(c,c.front,-.82,.82,.36,.62,chrome,CHROME,.028);grilleFace(c,.58,.38,.60,3);twin(()=>{lamp(c,.67,.56,.074);lamp(c,.79,.57,.065);});bar(c,c.front,.83,.28,.021,.043);bar(c,c.rear,.83,.27,.018,.038);plate(c,c.rear,-.65,.65,.42,.69,black,grille,.026);tail(c,.60,.78,.45,.66);seams(c,1.82,3.23,.92);
  const start=g.i.length,y=bonnet(1.02,0)[1];g.loft([[.72,.29,y+.004,y+.058],[.84,.38,y+.006,y+.091],[1.17,.36,y+.003,y+.064],[1.37,.29,y+.003,y+.012]].map(([d,w,b,t])=>({z:dz(d),w,bot:b,top:t,e:3.8})),{seg:close?15:8,sub:1,c:black,m:mat});c.tail=[start,g.i.length];
 },
 '100-54537'(c){const {g,dz,twin,close,hi,bonnet}=c;
  if(physical29362){grilleFace(c,.57,.37,.55,3);for(let j=0;j<(hi?17:9);j++){let n=hi?17:9,x=-.53+1.06*j/(n-1);tube(c,c.front,[[x,.39],[x,.535]],.007,chrome,CHROME,.045);}twin(()=>{lamp(c,.20,.47,.075);const p=c.front(.70,.55,.025);shop(c).lamp([p[0],p[1],p[2]-c.G.z0],[.06,0,-1],.071,{ring:c.paint,c:black,out:.017,bucket:.02});});}else{plate(c,c.front,-.78,.78,.36,.62,chrome,CHROME,.032);grilleFace(c,.63,.37,.59,3);twin(()=>{lamp(c,.53,.50,.076);lamp(c,.70,.57,.070);});}bar(c,c.front,.81,.29,.021,.036);bar(c,c.rear,.80,.28,.018,.036);
  tail(c,.21,.77,.51,.63);g.lathe([0,.57,dz(4.71+.03)],[[.055,0],[.055,.018],[.001,.020]],{axis:'z',segs:close?20:10,c:chrome,m:CHROME});
  twin(()=>{c.blob(c.side,[[3.00,.47,.64],[3.17,.44,.63],[3.34,.46,.61]],black,grille,.018,{n:close?12:6,across:2,r0:.012,r1:.012});c.blob(c.side,[[3.06,.84,.99],[3.20,.83,.99],[3.35,.85,.96]],c.paint,c.PAINT,.022,{n:close?10:5,across:2,r0:.011,r1:.011});});seams(c,1.73,2.95,.91);
  const start=g.i.length;
  twin(()=>{g.loft([[.52,.14,bonnet(.52,.27)[1]+.003,bonnet(.52,.27)[1]+.043],[.77,.20,bonnet(.77,.27)[1]+.003,bonnet(.77,.27)[1]+.070],[1.27,.17,bonnet(1.27,.27)[1]+.003,bonnet(1.27,.27)[1]+.043]].map(([d,w,b,t])=>({z:dz(d),x:.27,w,bot:b,top:t,e:4.0})),{seg:close?13:8,sub:1,c:c.paint,m:c.PAINT});});
  c.tail=[start,g.i.length];
 },
 '100-54538'(c){dFeatures['100-cobra-54656'](c);}
 };
}
export function openers(kit,more){
 const {C,CHROME,METAL,lin,pair,tint}=kit,{lid,carve}=more,{shop}=clubTools(kit),open=donorOpen(kit,more);
 const donor=(name,c,p)=>{const key=c.key;c.key=name;try{open[name](c,p);}finally{c.key=key;}};
 const hood=(c,parts)=>{const {g,bonnet}=c,{box,rod,drum}=shop(c),metal=lin('#c8c9c8'),dark=lin('#1d2020'),d=c.key==='100-54535'?1.77:1.64,w=c.key==='100-54535'?.67:.64;
  lid(c,parts,{outline:[[0,.14],[w*.61,.14],[w*.89,.26],[w,.49],[w,d-.12],[w*.89,d],[0,d]],hinge:[7,0,.94,d],floor:.34,narrow:w*.88,depth:.046,carry:(_,t)=>t>=c.tail[0]&&t<c.tail[1]});
  const top=Math.min(...[.54,.73,.91,1.17,1.38].flatMap(z=>[0,.18,.31].map(x=>bonnet(z,x)[1])))-.07;
  box(0,top-.23,.95,.45,.23,.64,lin('#b73723'),METAL);pair(g,()=>{box(.24,top-.10,.95,.20,.10,.55,metal,CHROME);for(let j=0;j<5;j++)rod([[.17+j*.025,top-.049,.70],[.17+j*.025,top-.049,1.20]],.005,metal,CHROME,5);});
  drum([0,top-.08,.96],'y',[[.15,0],[.15,.023],[.14,.039],[.001,.039]],metal,CHROME,18);
  const ry=Math.min(...[.23,.27,.31].flatMap(z=>[0,.24,.33].map(x=>bonnet(z,x)[1])))-.06;box(0,ry-.105,.27,.68,.21,.067,dark,C(.62));
 };
 return {
 '100-54531':(c,p)=>donor('100-29705',c,p),
 '100-54533'(c,parts){const {S,G,paint}=c,hinge=[7,0,.34,S.length-.18];carve(c,[{pick:([x,y,d],t)=>t<parts.cabin&&Math.abs(x)<.54&&Math.abs(y-S.floor(d))<.035&&d>.07&&d<G.L-.07},{pick:(p,t)=>t<parts.cabin,hinge,back:r=>r[12]>.84?[.010,tint(paint,.55),C(.40,.06,.58)]:null},{pick:(p,t)=>t>=parts.cabin&&t<parts.interior,hinge},{pick:(p,t)=>t>=parts.features&&t<(c.frame??Infinity),hinge}],kit);fireChassis(c,kit);},
 '100-54535':hood,'100-54537':hood,'100-54538':(c,p)=>donor('100-cobra-54656',c,p)};
}
export const pack={shapes,wheels,features,openers};
