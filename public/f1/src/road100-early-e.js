// 1998 100% physical sets, independently registered members. Preserve
// tooling proportions for the five demonstrably shared moulds; new C1 shape.
import {clubTools} from './roadclub.js?v=5';
import {shapes as e,wheels as ew,features as ef,openers as eo} from './road100-early-c.js?v=1';
import {shapes as l,wheels as lw,features as lf,openers as lo} from './road100-late-a.js?v=1';
import {shapes as n,wheels as nw,features as nf,openers as no} from './road100-99-d.js?v=1';
const B=(x,w)=>Math.exp(-((x/w)**2)),mix=(a,b,t)=>a+(b-a)*t;
const P=o=>({fairing:.058,crisp:.010,clearance:.032,ownDoors:true,fan:25,columns:15,shoulder:[.126,.095],sill:.15,well:.54,flare:[0,.55,.65],cuts:[[0,.035,.085,.15,.24,.34,.45,.55,.65,.75,.85,.93,1],[0,.12,.25,.40,.55,.70,.86,1]],...o});
const c1=P({front:.93,length:4.23,sill:.155,eye:.18,body:[
 [0,.45,.55,.52],[.06,.51,.63,.65],[.20,.59,.72,.77],[.43,.66,.78,.86],[.69,.70,.83,.894],[.93,.73,.85,.900],[1.22,.749,.82,.878],[1.49,.758,.785,.838],[1.72,.753,.766,.806],[1.95,.748,.755,.800],[2.20,.747,.76,.797],[2.45,.749,.773,.813],[2.70,.748,.810,.849],[2.94,.745,.852,.879],[3.17,.73,.890,.899],[3.42,.72,.921,.904],[3.69,.70,.938,.887],[3.94,.66,.916,.845],[4.13,.58,.862,.768],[4.23,.53,.799,.688]],
 nose:[[.18,.085],[.28,.027],[.43,0],[.61,.027]],tail:[[.20,.09],[.31,.025],[.51,0],[.70,.045]],sweep:[.22,.125],
 cabin:{a:1.64,b:1.97,c:3.03,d:3.03,base:.652,roof:.56,door:2.48,quarter:3.03,crown:.029,round:.071,trim:.016,margin:[.91,.76],chrome:true,open:{foot:[1.64,.65],top:[1.97,.590,1.22],bow:.28,bare:true,plain:true}},
 lid:{open:.34,start:1.78,end:3.02,half:d=>.597*Math.sqrt(Math.max(.12,1-(Math.max(0,d-2.80)/.22)**2)),c:'#742126',m:[.5,.04,.33]},seat:2.49,trimming:['#c3242d','#f2eddf'],
 shoulderAt:d=>[.09+.084*B(d-.93,.65)+.064*B(d-3.42,.72),.071+.062*B(d-.93,.65)+.051*B(d-3.42,.71)],
 sideWidth(d,y,{w,t}){return w-.036*t*t-.048*B(d-2.14,.69)*B(y-.46,.21);},bonnet(d,x,{yc,yh,f}){return mix(yc,yh,f*f)+.012*B(d-.89,.58)*B(x,.25)+.026*B(d-3.75,.45)*B(x-.69,.09);}});
const c82={...e['100-corvette-c3-23401-yellow'],trimming:['#202022','#252626']};
const c67={...l['hundred-j2818'],trimming:['#55565a','#434447',true]};
const c98={...e['100-corvette-c5-22056-silver'],trimming:['#c6242b','#98212a',true]};
// Refit the same 71mm roadster tooling from the exact orange loose profile:
// upright narrow hood, deep isolated fender shoulders and rounded rear tub.
const f34={...n['100-26787'],trimming:['#dabe91','#c5a475'],
 body:[[0,.88,.47,.39],[.12,1.03,.61,.62],[.35,1.15,.69,.81],[.63,1.17,.74,.884],[.92,1.16,.72,.85],[1.25,1.12,.705,.77],[1.60,1.075,.76,.74],[1.91,1.05,.83,.74],[2.25,1.045,.88,.76],[2.60,1.046,.92,.80],[2.95,1.046,.94,.84],[3.25,1.024,.915,.881],[3.47,.984,.864,.892],[3.75,.926,.775,.887],[4.05,.831,.664,.840],[4.30,.665,.53,.72],[4.51,.52,.42,.57]],
 shoulderAt:d=>[.085+.12*B(d-.63,.56)+.15*B(d-3.47,.62),.062+.093*B(d-.63,.58)+.12*B(d-3.47,.61)],
 bonnet(d,x,{yc,yh,t,f}){const q=Math.max(0,Math.min(1,(Math.abs(x)-.37)/.43));const k=q*q*(3-2*q);return d<1.65?mix(yc,yh,k):mix(yc,yh,f*f);},
 sideWidth(d,y,{w,t}){return w-.036*t*t-.075*B(d-2.10,.73)*B(y-.45,.18);}
};
const orig47=e['100-ford-23399-lime'];const f47={...orig47,trimming:['#eeeae2','#55217a',true],
 body:orig47.body.map(([d,y,h,w])=>[d,y+.10*B(d-1.00,.67),h+.035*B(d-.82,.57),w]),
 sideWidth(d,y,p){return orig47.sideWidth(d,y,p)+.013*(B(d-.82,.58)+B(d-3.90,.57))*B(y-.55,.21);}};

export const shapes={'100-19028-c53':c1,'100-19028-c82':c82,'100-20440-c67':c67,'100-20440-c98':c98,'100-19033-f34':f34,'100-19033-f47':f47};
const wh=(count,width,extra={})=>({count,width,lip:.022,twist:0,dish:.019,polished:true,bright:true,cap:'#d8d8d4',...extra});
export const wheels={'100-19028-c53':wh(18,.008,{dish:.019}),'100-19028-c82':{...ew['100-corvette-c3-23401-yellow']},'100-20440-c67':wh(5,.027,{holes:[.118,.034,1.0],dish:.018}),'100-20440-c98':wh(5,.033,{dish:.012}),'100-19033-f34':wh(5,.032,{dish:.025,tone:'#c6a66a',cap:'#e0c18b',bright:false,polished:true}),'100-19033-f47':{...ew['100-ford-23399-lime']}};
const alias=(f,key)=>(c,p)=>{const k=c.key;c.key=key;try{return f(c,p);}finally{c.key=k;}};
function cockpit(c,kit,palette){
 const {g,dz,hi,close,screen,S}=c,{C,CHROME,METAL,lin,range}=kit,{box,rod}=clubTools(kit).shop(c),red=lin(palette?.[0]??'#c3242d'),cream=lin(palette?.[1]??'#f2eddf'),dark=lin(palette?.[2]??'#742126'),steel=lin('#deddd8'),soft=C(.57,.03,.29);
 const d=2.45;box(0,.35,d,.99,.08,1.11,dark,soft);
 c.twin(()=>{const x=.30;g.loft([[d-.27,.35,.38,.48],[d-.13,.44,.39,.52],[d+.11,.43,.39,.51],[d+.20,.35,.40,.47]].map(([d,w,b,t])=>({z:dz(d),x,w,bot:b,top:t,e:3.3})),{seg:close?18:9,sub:1,c:red,m:soft});
  g.loft([[d+.075,.38,.47,.69],[d+.18,.43,.46,.92],[d+.25,.39,.46,.93],[d+.32,.34,.49,.88]].map(([d,w,b,t])=>({z:dz(d),x,w,bot:b,top:t,e:3.6})),{seg:close?19:9,sub:1,c:red,m:soft});
  if(hi)for(let j=-2;j<=2;j++)rod([[x+j*.067,.519,d-.1],[x+j*.067,.51,d+.07]],.005,dark,soft,6);
 });
 // White horizontal molded dashboard and red padded cowl.
 box(0,.745,1.93,1.17,.13,.19,red,soft);box(0,.684,2.04,1.10,.088,.030,cream,soft);
 if(hi)for(let j=0;j<5;j++)g.lathe([-.12+j*.065,.696,dz(2.061)],[[.021,0],[.021,.006],[.016,.010],[.001,.010]],{axis:'z',segs:close?14:7,c:steel,m:CHROME});
 const wx=-.30,wy=.82,wd=2.12;rod([[wx,.60,wd-.13],[wx,wy,wd]],.015,steel,METAL,7);const start=g.n;
 g.tube(range(close?32:18,t=>{const a=t*2*Math.PI;return [wx+.12*Math.cos(a),wy+.12*Math.sin(a),dz(wd+.033*Math.sin(a))];}),.013,.013,{sides:close?8:5,c:cream,m:soft,up:[0,0,1]});for(let j=0;j<3;j++){const a=j*2*Math.PI/3;rod([[wx,wy,wd],[wx+.113*Math.cos(a),wy+.113*Math.sin(a),wd+.031*Math.sin(a)]],.009,steel,CHROME,7);}
 for(let j=start;j<g.n;j++){const k=j*17;g.v[k+13]=wx;g.v[k+14]=wy;g.v[k+15]=dz(wd);g.v[k+16]=3;}
 if(screen)c.twin(()=>{const f=(t,u)=>screen(0,t,u);g.tube(range(close?26:12,t=>f(1,t)),.016,.016,{sides:close?9:5,c:steel,m:CHROME,up:[0,1,0]});g.tube(range(close?11:5,t=>f(t,1)),.017,.017,{sides:close?8:5,c:steel,m:CHROME,up:[1,0,0]});g.tube(range(close?26:12,t=>f(0,t)),.012,.012,{sides:close?8:5,c:steel,m:CHROME,up:[0,1,0]});});
}
export function features(kit,opts={}){
 const {C,CHROME,METAL,GLASS,glass,LENS,LIGHT,lin,tint,grid,range,grille,seal}=kit,{shop}=clubTools(kit),steel=lin('#deddd8'),black=lin('#151719'),red=lin('#ba2327'),white=lin('#f4f0e8'),mat=C(.44,.04,.38);
 const E=ef(kit,{c5Seat:['#c6242b','#91222a'],fordSeat:['#eeeae2','#55217a']}),N=nf(kit,{boardColor:'#222124'}),L=lf(kit,{physicalBlueC2:true,physicalC2Badge:opts.c2Badge!==false});
 const tube=(c,f,pts,r=.013,col=steel,M=CHROME,l=.024)=>c.g.tube(pts.map(([x,y])=>f(x,y,l)),r,r,{sides:c.close?8:c.hi?6:4,c:col,m:M,up:[0,1,0]});
 const bar=(c,f,w,y,bend=0,r=.032)=>tube(c,f,range(c.close?22:c.hi?14:7,t=>{const x=mix(-w,w,t);return [x,y+bend*(x/w)**2];}),r);
 const plate=(c,f,a,b,y0,y1,col=black,M=grille,l=.027)=>grid(c.g,range(c.close?14:c.hi?10:5,t=>{const x=mix(a,b,t);return [f(x,y0,l),f(x,y1,l)];}),col,M,true);
 const seams=(c,d,e,y=.76)=>{if(!c.far)c.twin(()=>{c.line(c.side,[[d,y],[d,.33],[e,.33],[e,y]],.004,tint(c.paint,.24),seal,.008,true);c.line(c.side,[[e-.22,y-.043],[e-.07,y-.043]],.009,steel,CHROME,.016,true);});};
 const badge=(c,d)=>{const {g,dz}=c,yy=c.bonnet(d,0)[1]+.010;g.lathe([0,yy,dz(d)],[[.05,0],[.05,.006],[.001,.009]],{axis:'y',segs:c.hi?18:9,c:steel,m:CHROME});};
 const license=(c,label,y=.60)=>{const lime=c.key==='100-53543-stock';plate(c,c.stern,-.13,.13,y-.05,y+.05,lime?lin('#d7d61e'):black,mat,.027);if(c.hi)clubTools(kit).letters(c.g,(x,y,l)=>c.stern(x,y,l+.034),label,0,y,.22,.075,lime?black:white,mat,{pen:.16});};
 return {
 '100-19028-c53'(c){const {g,dz,twin,close,hi,bonnet}=c,{rod}=shop(c);
  // Egg-crate oval bright grille, real wire guards over teardrop headlamps.
  const outline=[[-.40,.36],[-.52,.38],[-.57,.45],[-.54,.53],[-.43,.583],[0,.596],[.43,.583],[.54,.53],[.57,.45],[.52,.38],[.40,.36],[0,.345],[-.40,.36]];
  grid(g,outline.map(([x,y])=>[c.front(0,.493,.026),c.front(x,y,.026)]),steel,CHROME,true);
  tube(c,c.front,outline,.017,steel,CHROME,.045);
  for(let j=0;j<(close?13:hi?9:5);j++){const n=close?12:hi?8:4,x=mix(-.48,.48,j/n),w=.047;for(let k=0;k<2;k++){const y=.395+k*.084;plate(c,c.front,x-w*.56,x+w*.56,y,y+.057,black,grille,.044);}}
  twin(()=>{const outline=range(close?26:14,t=>{const a=t*2*Math.PI;return [.65+.075*Math.cos(a),.68+.104*Math.sin(a)];});
   grid(g,outline.map(([x,y])=>[c.prow(.65,.68,.030),c.prow(x,y,.030)]),white,LENS,true);
   tube(c,c.prow,outline,.008,steel,CHROME,.042);
   for(let j=0;j<(hi?7:4);j++){const y=.596+j*.168/(hi?6:3),r=.070*Math.sqrt(Math.max(.1,1-((y-.68)/.104)**2));tube(c,c.prow,[[.65-r,y],[.65+r,y]],.009,steel,CHROME,.045);}
   const t=c.stern(.67,.755,.025);g.lathe(t,[[.045,0],[.045,.011],[.032,.020],[.001,.023]],{axis:'z',segs:hi?18:8,c:red,m:LIGHT});
   tube(c,c.front,[[.45,.27],[.64,.27],[.77,.34]],.028,steel,CHROME,.038);tube(c,c.stern,[[.42,.30],[.63,.31],[.75,.38]],.033,steel,CHROME,.040);
   rod([[.28,.20,4.07],[.28,.19,4.24]],.025,steel,CHROME,close?9:5);
  });bar(c,c.front,.49,.27,.016,.031);bar(c,c.rear,.48,.30,.021,.034);seams(c,1.66,2.63,.74);license(c,'1953');badge(c,.30);
  if(close){cockpit(c,kit,opts.c1Palette);const cut=[[.02,.18],[.47,.19],[.58,.36],[.59,1.38],[.55,1.57],[0,1.57]];twin(()=>c.line(c.bonnet,cut.map(([x,d])=>[d,x]),.004,tint(c.paint,.24),seal,.011,true));}
 },
 '100-19028-c82'(c){alias(E['100-corvette-c3-23401-yellow'],'100-corvette-c3-23401-yellow')(c);
  c.twin(()=>{plate(c,c.front,.09,.57,.22,.33,black,grille,.045);
   tube(c,c.front,[[.11,.22],[.54,.22]],.006,steel,METAL,.051);
   c.line(c.bonnet,[[.13,.22],[.34,.23],[.37,.60],[.15,.61],[.13,.22]],.004,tint(c.paint,.25),seal,.008,true);
  });license(c,'1982',.27);
  if(c.hi)clubTools(kit).letters(c.g,(x,y,l)=>c.stern(x,y,l+.027),'CORVETTE',0,.57,.49,.072,white,mat,{pen:.15});
 },
 '100-20440-c67'(c){L['hundred-j2818'](c);license(c,'1967',.39);},
 '100-20440-c98'(c){alias(E['100-corvette-c5-22056-silver'],'100-corvette-c5-22056-silver')(c);
  c.twin(()=>{plate(c,c.front,.19,.59,.245,.335,black,grille,.041);c.line(c.bonnet,[[.14,.19],[.34,.21],[.38,.62],[.16,.64],[.14,.19]],.004,tint(c.paint,.21),seal,.008,true);});
  plate(c,c.front,-.145,.145,.25,.36,lin('#b4b6b8'),METAL,.043);tube(c,c.front,[[-.15,.25],[-.15,.35],[.15,.35],[.15,.25],[-.15,.25]],.006,steel,CHROME,.050);license(c,'1998',.34);
 },
 '100-19033-f34':N['100-26787'],
 '100-19033-f47'(c){alias(E['100-ford-23399-lime'],'100-ford-23399-lime')(c);
  if(c.hi&&c.screen)c.twin(()=>{const p0=c.screen(0,.07,1),p1=c.screen(0,.65,1),p2=[p0[0]+.014,p0[1]+.006,p0[2]+.20];grid(c.g,range(c.close?8:4,t=>{const a=p0.map((x,j)=>mix(x,p2[j],t)),b=p1.map((x,j)=>mix(x,p2[j],t));return [a,b];}),glass,GLASS,true);c.g.tube([p0,p1,p2,p0],.008,.008,{sides:c.close?8:5,c:steel,m:CHROME,up:[0,1,0]});});
 }
 };
}
export function openers(kit,more){
 const E=eo(kit,more),L=lo(kit,more),{C,CHROME,METAL,lin,pair}=kit,{lid}=more,{shop}=clubTools(kit);
 return {
 '100-19028-c82':alias(E['100-corvette-c3-23401-yellow'],'100-corvette-c3-23401-yellow'),
 '100-20440-c67':L['hundred-j2818'],
 '100-20440-c98':alias(E['100-corvette-c5-22056-silver'],'100-corvette-c5-22056-silver'),
 '100-19033-f47':alias(E['100-ford-23399-lime'],'100-ford-23399-lime'),
 '100-19028-c53'(c,p){const {g,bonnet}=c,{box,rod,drum}=shop(c),steel=lin('#d4d3d0'),dark=lin('#202123'),w=.59,d=1.60;
  lid(c,p,{outline:[[0,.18],[w*.73,.18],[w,.36],[w*.99,1.38],[w*.92,1.53],[0,d]],hinge:[7,0,.38,.20],floor:.26,narrow:.51,depth:.047});
  // Visible period inline-six engine and chrome air cleaner, fixed under hood.
  const top=Math.min(...[.54,.73,.91,1.17,1.39].flatMap(z=>[0,.14,.24].map(x=>bonnet(z,x)[1])))-.065;
  box(0,top-.19,.94,.28,.24,.82,lin('#797b7a'),METAL);box(0,top-.03,.94,.27,.09,.70,steel,CHROME);
  for(let j=0;j<6;j++){rod([[.145,top-.02,.53+j*.139],[.31,top-.11,.57+j*.139],[.37,top-.15,.63+j*.139]],.013,steel,CHROME,7);}
  for(const d of [.69,.94,1.17])drum([-.14,top-.045,d],'y',[[.077,0],[.077,.036],[.001,.043]],steel,CHROME,16);
  const ry=Math.min(...[.27,.33,.38].flatMap(z=>[0,.20,.29].map(x=>bonnet(z,x)[1])))-.055;box(0,ry-.105,.33,.58,.21,.064,dark,C(.62));
 }
 };
}
export const pack={shapes,wheels,features,openers};
