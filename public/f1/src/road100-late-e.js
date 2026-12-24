// 2008 actual collectors castings. Same-tool variants retain tested shell
// proportions and motion. The stock Nomad and photo-recalibrated 52 Chevy use independent sections.
import {clubTools} from './roadclub.js?v=5';
import {shapes as e,wheels as ew,features as ef,openers as eo} from './road100-early-d.js?v=1';
import {shapes as l,wheels as lw,features as lf,openers as lo} from './road100-late-d.js?v=1';
import {shapes as n,wheels as nw,features as nf,openers as no} from './road100-99-d.js?v=1';
const B=(x,w)=>Math.exp(-((x/w)**2)),mix=(a,b,t)=>a+(b-a)*t;
const P=o=>({fairing:.061,crisp:.010,clearance:.028,ownDoors:true,fan:25,columns:15,shoulder:[.095,.080],sill:.15,well:.58,flare:[0,.55,.65],cuts:[[0,.035,.085,.15,.24,.34,.45,.55,.65,.75,.85,.93,1],[0,.12,.25,.40,.55,.70,.86,1]],...o});
const cab=(a,b,c,d,base,roof,door,quarter,extra={})=>({a,b,c,d,base,roof,door,quarter,crown:.035,round:.055,trim:.016,margin:[.91,.80],blend:.20,chrome:true,pull:[.13,.05,-.04,-.07],...extra});
const nose=[[.17,.10],[.27,.032],[.43,0],[.62,.019],[.80,.04]],tail=[[.18,.11],[.31,.024],[.51,0],[.80,.037]];
const custom=P({front:.98,length:4.98,sill:.13,eye:.18,shoulder:[.123,.092],arches:[[.327,.006,0,1],[.265,-.035,0,1]],body:[
 [0,.69,.74,.78],[.07,.76,.86,.90],[.25,.84,.93,.96],[.59,.904,.96,.98],[.98,.93,.971,.982],[1.29,.936,.951,.958],[1.58,.94,.938,.93],[1.86,.944,.931,.923],[2.20,.945,.930,.925],[2.55,.946,.937,.932],[2.92,.946,.96,.953],[3.24,.94,.983,.974],[3.55,.918,1.00,.985],[3.82,.91,1.01,.982],[4.12,.889,.989,.955],[4.44,.854,.935,.917],[4.74,.802,.879,.868],[4.98,.72,.817,.798]],
 nose,tail,sweep:[.16,.13],roof:[[1.62,.94],[1.79,1.13],[1.99,1.31],[2.21,1.43],[2.48,1.445],[2.78,1.444],[3.05,1.405],[3.29,1.31],[3.54,1.19],[3.78,1.00]],
 cabin:cab(1.60,2.20,3.13,3.83,.743,.565,3.02,3.34,{cap:'#f3f0e9',paint:'#f3f0e9',header:.099,round:.079,margin:[.87,.68],drop:.29}),seat:2.55,trimming:['#f1eee4','#d7d2ca',true],
 sideWidth(d,y,{w,t}){return w-.032*t*t+.034*B(d-3.88,.78)*B(y-.64,.25)+.025*B(d-.98,.65)*B(y-.60,.21);},shoulderAt:d=>[.103+.037*B(d-.98,.75)+.044*B(d-3.83,.79),.084+.028*B(d-.98,.75)+.033*B(d-3.83,.79)]});
const nomad=P({front:1.0,length:4.93,sill:.17,eye:.19,shoulder:[.082,.066],body:[
 [0,.70,.79,.82],[.09,.79,.88,.92],[.25,.87,.93,.965],[.61,.91,.953,.982],[1.00,.937,.965,.98],[1.35,.95,.95,.955],[1.74,.951,.947,.945],[2.12,.951,.946,.945],[2.54,.951,.949,.951],[2.95,.949,.965,.957],[3.32,.942,.99,.967],[3.67,.935,1.022,.976],[4.02,.921,1.048,.971],[4.34,.895,1.070,.957],[4.59,.868,1.116,.950],[4.78,.835,1.180,.932],[4.93,.79,1.13,.865]],
 nose:[[.17,.08],[.27,.016],[.43,0],[.67,.012],[.83,.032]],tail:[[.18,.08],[.32,.025],[.51,0],[.80,.035]],sweep:[.10,.095],
 roof:[[1.62,.95],[1.79,1.14],[1.96,1.37],[2.15,1.54],[2.40,1.58],[2.78,1.58],[3.18,1.575],[3.57,1.565],[3.95,1.546],[4.24,1.505],[4.43,1.34],[4.62,.999]],
 cabin:cab(1.60,2.16,4.24,4.63,.768,.627,2.84,4.42,{cap:'#f1eee8',paint:'#f1eee8',header:.072,flat:true,margin:[.89,.75],round:.044,drop:.16}),seat:2.47,trimming:['#f0ece1','#8dbbd0',true],
 shoulderAt:d=>[.082-.031*B(d-4.79,.45),.066-.024*B(d-4.79,.45)],sideWidth(d,y,{w,t}){return w-.031*t*t+.021*B(d-4.26,.63)*B(y-.74,.16);},bonnet(d,x,{yc,yh,f}){return mix(yc,yh,f*f)+.033*B(d-.85,.65)*B(x-.52,.115)+.034*B(d-4.51,.46)*B(x-.72,.13);}});
const boss={...e['100-24887'],trimming:['#202022','#252526']};
const cam={...l['100-m3699'],trimming:['#202022','#252526']};
const red210={...n['100-29705'],trimming:['#94303b','#762431']};
export const shapes={'100-m3689':boss,'100-m3690':custom,'100-m3264-camaro':cam,'100-m3264-boss':{...boss},'100-m3696-210':red210,'100-m3696-nomad':nomad};
const wh=(count,width,ext={})=>({count,width,lip:.022,twist:0,dish:.019,polished:true,bright:true,cap:'#d8d8d4',...ext});
const bossWh=wh(5,.032,{dish:.026});
export const wheels={'100-m3689':bossWh,'100-m3690':wh(5,.032,{dish:.025,wall:[.014,.058]}),'100-m3264-camaro':wh(16,.009,{dish:.052,front:wh(8,.014,{dish:.014})}),'100-m3264-boss':{...bossWh},'100-m3696-210':{...nw['100-29705']},'100-m3696-nomad':wh(18,.009,{dish:.016,wall:[.012,.040]})};
function rollBar(c,kit){
 const {g,dz,close,hi}=c,{C,lin,range}=kit,{rod}=clubTools(kit).shop(c),red=lin('#c83123'),mat=C(.35,.03,.57),d=2.74;
 // Fixed red roll cage in the exact OTD interior. Tucked below roof, no
 // unsupported exposed section or additional opening mechanism.
 if(hi){g.tube(range(close?30:14,t=>{const a=t*Math.PI;return [.42*Math.cos(a),.62+.60*Math.sin(a),dz(d)];}),.024,.024,{sides:close?9:6,c:red,m:mat,up:[0,0,1]});
 c.twin(()=>rod([[.39,.63,d],[.39,.82,d+.14],[.33,1.11,d+.49]],.022,red,mat,close?9:5));}
}
function cabinDetails(c,kit,physical){
 const {g,dz,S,close,hi,bonnet}=c,{C,lin,CHROME,METAL,grid,range}=kit,{box,rod}=clubTools(kit).shop(c),chrome=lin('#dad9d2'),light=lin(physical?'#222326':'#e8e4d8'),mat=C(.55,.04,.45);
 if(hi){
  // Actual stock wagon's rear bench and separate long load platform.
  const y=.60;box(0,y,3.40,1.07,.13,.39,light,mat);box(0,y+.23,3.59,1.08,.35,.10,light,mat);box(0,.51,4.06,1.20,.065,.78,lin(physical?'#242628':'#6a9eb1'),mat);
  const d0=2.88,d1=3.82;
  c.twin(()=>{for(const d of [d0,d1]){const lo=bonnet(d,S.cabin.base)[1]-.015,top=c.rail(d)[1]-.027;grid(g,range(close?8:4,t=>{const d2=d-.019+.038*t;return [lo,top].map(y=>{const p=c.pane(d2,y);p[0]+=.008;return p;});}),chrome,METAL,true);}});
  for(let j=0;j<7;j++){const x=(j-3)*.181;g.tube(range(close?14:7,t=>{const y=.59+.34*t;return c.stern(x,y,.031);}),.012,.012,{sides:close?8:5,c:chrome,m:CHROME,up:[0,1,0]});}
  // Tailgate boundary is fitted to the same curved end surface as its ribs.
  c.line(c.stern,[[-.69,.56],[-.69,.94],[.69,.94],[.69,.56],[-.69,.56]],.006,lin('#375860'),mat,.011,true);
 }
}
export function features(kit,opts={}){
 const {C,CHROME,METAL,LENS,LIGHT,lin,tint,grid,range,grille,seal}=kit,{shop}=clubTools(kit);
 const steel=lin('#deddd8'),black=lin('#151619'),red=lin('#b72b25'),cream=lin('#eee9dc'),gold=lin('#b7a270'),mat=C(.43,.03,.38);
 const E=ef(kit,{physicalBossFace:true}),L=lf(kit,{stockSlickLettering:false,physicalCamaroFace:true}),N=nf(kit);
 const line=(c,f,p,w=.013,col=steel,M=CHROME,l=.020)=>c.line(f,p,w,col,M,l,true);
 const tube=(c,f,p,r=.013,col=steel,M=CHROME,l=.027)=>c.g.tube(p.map(([x,y])=>f(x,y,l)),r,r,{sides:c.close?8:c.hi?6:4,c:col,m:M,up:[0,1,0]});
 const bar=(c,f,w,y,bend=0,r=.035)=>tube(c,f,range(c.close?22:c.hi?14:7,t=>{const x=mix(-w,w,t);return [x,y+bend*(x/w)**2];}),r);
 const plate=(c,f,a,b,y0,y1,col=black,M=grille,l=.022)=>grid(c.g,range(c.close?16:c.hi?11:5,t=>{const x=mix(a,b,t);return [f(x,y0,l),f(x,y1,l)];}),col,M,true);
 const lamp=(c,x,y,r)=>{const p=c.front(x,y,.019);shop(c).lamp([p[0],p[1],p[2]-c.G.z0],[.075,0,-1],r,{ring:steel,c:cream,out:.025,bucket:.019});};
 const tail=(c,x0,x1,y0,y1)=>c.twin(()=>c.blob(c.stern,[[x0,y0,y1],[x1,y0+.009,y1-.008]],red,LIGHT,.028,{n:c.close?12:5,across:2,r0:.008,r1:.008,rim:[.008,steel,CHROME,.006]}));
 const seams=(c,d,e,y=.92)=>{if(!c.far)c.twin(()=>{line(c,c.side,[[d,y],[d,.33],[e,.33],[e,y]],.004,tint(c.paint,.23),seal,.008);line(c,c.side,[[e-.25,y-.05],[e-.08,y-.05]],.009,steel,CHROME,.016);});};
 return {
 '100-m3689':E['100-24887'],
 '100-m3264-boss':E['100-24887'],
 '100-m3264-camaro'(c){L['100-m3699'](c);rollBar(c,kit);},
 '100-m3696-210':N['100-29705'],
 '100-m3690'(c){const {g,dz,twin,close,hi,far}=c;
  // 1952 custom cast: rounded fenders, two layered chrome grille bars, bumper
  // guards, small rear lamps, three separate molded chrome flank vents.
  plate(c,c.front,-.59,.59,.38,.63,steel,CHROME,.031);
  const count=close?12:hi?10:6;for(let j=0;j<count;j++){const x=mix(-.51,.51,j/(count-1));for(let row=0;row<2;row++){
   const y=.43+row*.091,w=close?.039:.045;
   plate(c,c.front,x-w,x+w,y,y+.057,black,grille,.043);
   if(hi)tube(c,c.front,[[x-w,y],[x-w,y+.057],[x+w,y+.057],[x+w,y]],.006,steel,CHROME,.052);
  }}
  twin(()=>{const p=c.front(.73,.69,.022);shop(c).lamp([p[0],p[1],p[2]-c.G.z0],[.065,0,-1],.079,{ring:steel,c:lin('#45484a'),out:.017,bucket:.021});
   c.blob(c.stern,[[.70,.53,.66],[.754,.55,.65]],red,LIGHT,.029,{n:hi?10:5,across:2,r0:.010,r1:.014,rim:[.008,steel,CHROME,.006]});
   const {rod}=shop(c);rod([[.39,.20,4.68],[.39,.18,4.99],[.39,.18,5.04]],.037,steel,CHROME,close?10:hi?7:5);
  });
  bar(c,c.front,.80,.27,.014,.043);bar(c,c.front,.82,.355,.008,.027);bar(c,c.rear,.79,.29,.018,.041);
  const start=g.i.length;g.tube(range(close?23:hi?14:7,t=>{const d=mix(.18,1.56,t);return [0,c.bonnet(d,0)[1]+.009,dz(d)];}),.009,.009,{sides:close?7:5,c:steel,m:CHROME,up:[0,1,0]});c.tail=[start,g.i.length];
  seams(c,1.62,3.04,.88);
  if(!far)twin(()=>{line(c,c.side,[[.41,.76],[1.48,.77],[2.05,.77],[3.18,.76],[3.56,.71],[4.73,.69]],.013,steel,METAL,.013);
   for(let j=0;j<3;j++){const d=3.21+j*.075;line(c,c.side,[[d,.28+j*.035],[d+.23,.28+j*.035]],.012,steel,CHROME,.016);}
  });
 },
 '100-m3696-nomad'(c){const {twin,close,hi,far}=c;
  // Distinct '57 finned wagon, wide gold grille and narrow chrome spears,
  // convex rear split lenses and vertical tailgate trim (not a custom drag car).
  plate(c,c.front,-.68,.68,.44,.68,steel,CHROME,.030);plate(c,c.front,-.61,.61,.47,.65,opts.physicalNomad?steel:gold,METAL,.041);
  const cols=close?16:hi?10:5;for(let j=0;j<cols;j++){const x=mix(-.57,.57,j/(cols-1));tube(c,c.front,[[x,.475],[x,.645]],.004,black,grille,.052);}
  for(let j=0;j<3;j++)tube(c,c.front,range(close?22:hi?14:7,t=>[mix(-.60,.60,t),.48+j*.074]),.007,steel,CHROME,.050);
  twin(()=>{lamp(c,.747,.72,.091);
   c.blob(c.stern,[[.752,.57,.99],[.815,.58,1.015]],steel,CHROME,.031,{n:hi?14:6,across:2,r0:.008,r1:.008});
   c.blob(c.stern,[[.76,.60,.69],[.80,.606,.68]],red,LIGHT,.045,{n:hi?12:5,across:2,r0:.011,r1:.011,rim:[.010,steel,CHROME,.006]});
   tube(c,c.front,[[.49,.30],[.49,.42],[.49,.48]],.026,steel,CHROME,.046);
   tube(c,c.stern,[[.32,.25],[.32,.43],[.32,.47]],.042,steel,CHROME,.060);
   plate(c,c.stern,.11,.66,.295,.35,black,grille,.033);
  });
  bar(c,c.front,.84,.31,.018,.044);bar(c,c.front,.82,.425,.018,.028);bar(c,c.rear,.86,.30,.027,.044);bar(c,c.rear,.84,.42,.021,.031);
  tube(c,c.front,[[-.10,.75],[0,.72],[.10,.75]],.008,gold,METAL,.023);
  seams(c,1.65,2.86,.93);
  if(!far)twin(()=>{line(c,c.side,[[.29,.83],[1.35,.84],[2.62,.84],[3.06,.80],[4.71,.82]],.014,steel,CHROME,.018);
   // Cast rear-quarter triangular ribbed insert, separate from paint.
   const a=3.16,b=4.76,q=d=>Math.max(0,Math.min(1,(d-a)/(b-a))),lo=d=>.80-.105*q(d),up=d=>.80+.140*q(d);
   grid(c.g,range(close?24:hi?14:7,t=>{const d=mix(a,b,t);return [c.side(d,lo(d),.012),c.side(d,up(d),.012)];}),steel,METAL,true);
   for(let j=0;j<(close?12:6);j++){const d=mix(3.22,4.64,j/(close?11:5));line(c,c.side,[[d,lo(d)+.006],[d,up(d)-.006]],.0035,steel,CHROME,.018);}
  });
  cabinDetails(c,kit,opts.physicalNomad);
 }
 };
}
export function openers(kit,more){
 const E=eo(kit,more),L=lo(kit,more),N=no(kit,more),wrap=(f,key)=>(c,p)=>{const k=c.key;c.key=key;try{f(c,p);}finally{c.key=k;}};
 const {C,CHROME,METAL,lin,pair}=kit,{lid}=more,{shop}=clubTools(kit);
 const nomadHood=(c,p)=>{const {g,bonnet}=c,{box,rod,drum}=shop(c),steel=lin('#cbcac7'),black=lin('#202124'),w=.67,d=1.60;
  lid(c,p,{outline:[[0,.11],[w*.61,.11],[w*.88,.25],[w,.48],[w,d-.10],[w*.85,d],[0,d]],hinge:[7,0,bonnet(d,0)[1],d],floor:.32,narrow:w*.86,depth:.045});
  const top=Math.min(...[.54,.73,.91,1.17,1.39].flatMap(z=>[0,.18,.31].map(x=>bonnet(z,x)[1])))-.07;
  box(0,top-.23,.95,.44,.23,.65,lin('#aa4832'),METAL);pair(g,()=>{box(.24,top-.10,.95,.20,.10,.55,steel,CHROME);for(let j=0;j<5;j++)rod([[.17+j*.025,top-.049,.70],[.17+j*.025,top-.049,1.20]],.005,steel,CHROME,5);});
  drum([0,top-.08,.96],'y',[[.15,0],[.15,.023],[.14,.039],[.001,.039]],steel,CHROME,18);const ry=Math.min(...[.23,.27,.31].flatMap(z=>[0,.24,.33].map(x=>bonnet(z,x)[1])))-.06;box(0,ry-.105,.27,.68,.21,.067,black,C(.62));
 };
 return {'100-m3696-nomad':nomadHood,'100-m3689':E['100-24887'],'100-m3264-boss':E['100-24887'],'100-m3264-camaro':wrap(L['100-m3699'],'100-m3699'),'100-m3696-210':wrap(N['100-29705'],'100-29705'),
 '100-m3690'(c,p){const {g,bonnet}=c,{box,rod,drum}=shop(c),steel=lin('#cbcac7'),black=lin('#202124'),w=.66,d=1.59;
  lid(c,p,{outline:[[0,.11],[w*.61,.11],[w*.88,.25],[w,.48],[w,d-.10],[w*.85,d],[0,d]],hinge:[7,0,.92,d],floor:.32,narrow:w*.86,depth:.045,carry:(_,t)=>t>=c.tail[0]&&t<c.tail[1]});
  const top=Math.min(...[.54,.73,.91,1.17,1.39].flatMap(z=>[0,.18,.31].map(x=>bonnet(z,x)[1])))-.07;
  box(0,top-.23,.95,.44,.23,.65,lin('#aa4832'),METAL);
  pair(g,()=>{box(.24,top-.10,.95,.20,.10,.55,steel,CHROME);for(let j=0;j<5;j++)rod([[.17+j*.025,top-.049,.70],[.17+j*.025,top-.049,1.20]],.005,steel,CHROME,5);});
  drum([0,top-.08,.96],'y',[[.15,0],[.15,.023],[.14,.039],[.001,.039]],steel,CHROME,18);
  const ry=Math.min(...[.23,.27,.31].flatMap(z=>[0,.24,.33].map(x=>bonnet(z,x)[1])))-.06;box(0,ry-.105,.27,.68,.21,.067,black,C(.62));
 }
 };
}
export const pack={shapes,wheels,features,openers};
