// Elite 64 HNJ58 Porsche 928 Safari #28. Real elevated 928 front engine
// fastback with orange paint, gold rally wheels, six separate auxiliary lamps.
// Original fixed display casting; no unverified pop-up or hood articulation.
import{tailor,shell,lipOver}from'./road100-tailor.js?v=1';
import{fit,wipers}from'./road100-sport.js?v=1';
import{five,mix,unit,smooth,bump}from'./road100-trim.js?v=1';
import{parts26}from'./road26f.js?v=3';
const key='elite-hnj58',L=4.48,F=.94,WB=2.50,Z=F+WB;
const hatchHole=[.096,.908,.761];
const shape=fit({...shell,elitePrecisionLOD:true,fan:27,front:F,length:L,sill:.36,arches:[[.391,.012,0,1],[.391,.012,0,1]],ownDoors:true,shoulder:[.13,.078],fairing:.11,crisp:.012,
 body:[[0,.757,.777,.697],[.055,.79,.800,.766],[.18,.83,.846,.814],[.40,.88,.895,.86],[.65,.923,.938,.901],[.94,.950,.969,.927],[1.14,.965,.976,.934],[1.40,.979,.985,.913],[1.65,.995,.991,.872],[1.95,1.008,1.004,.857],[2.26,1.014,1.008,.864],[2.53,1.014,1.015,.886],[2.82,1.021,1.037,.926],[3.12,1.024,1.05,.953],[3.44,1.02,1.052,.958],[3.72,.998,1.025,.940],[3.96,.962,.982,.903],[4.21,.925,.944,.849],[4.40,.877,.903,.771],[4.48,.838,.865,.691]],
 nose:[[.34,.033],[.42,.012],[.53,.014],[.64,.021],[.75,.018],[.80,.028]],tail:[[.35,.044],[.45,.029],[.56,.01],[.72,.014],[.83,.031],[.89,.045]],sweep:[.14,.11],
 roof:[[1.40,1.0],[1.55,1.057],[1.75,1.183],[1.98,1.35],[2.17,1.46],[2.40,1.494],[2.62,1.492],[2.88,1.455],[3.14,1.377],[3.41,1.28],[3.67,1.172],[3.91,1.057],[4.08,.96]],
 cabin:{a:1.40,b:2.24,c:2.823,d:4.09,base:.735,roof:.633,door:2.851,quarter:3.84,drop:.07,crown:.046,round:.145,blend:.21,margin:[.94,.89],trim:.013,header:.032,frit:.95,low:.10,closed:true,hatchHole,dripEnd:3.72,separateGlazing:{inset:.019,lip:.005},
 sideProfile:[[1.788,1.037,1.037],[1.886,1.046,1.137],[2.103,1.056,1.318],[2.239,1.06,1.382],[2.479,1.064,1.395],[2.609,1.066,1.36],[2.779,1.077,1.172],[2.851,1.084,1.205],[2.933,1.094,1.331],[3.115,1.092,1.307],[3.442,1.077,1.199],[3.776,1.057,1.087],[3.84,1.058,1.058]]},seat:2.43,trimming:['#222225','#333438',true],columns:15,
 bonnet(d,x,{yc,yh,f}){return yc+(yh-yc)*smooth(f)+.014*bump(x-.61,.13)*smooth(d/.25)*(1-smooth((d-1.30)/.3));},
 sideWidth(d,y,{w,t,top,axles}){return w-.022*unit((y-.78)/.31)**1.3-.035*smooth((.53-y)/.21)+.025*bump(d-F,.54)+.025*bump(d-Z,.54)-.005*t+lipOver(axles,d,y,top,.020);},
 hem:(d,o)=>Math.max(o,.38),floor:()=>.365,eye:.08},[.367,.367])(WB);
const wheels={...five,count:5,width:.036,taper:[1.28,.86,.90,1.16],tone:'#d39a41',cap:'#b78d45',capRadius:.053,lip:.020,dish:.039,bright:false,polished:false,unpolished:true,lug:.011,caliper:'#35362f',hub:true};
export const pack=tailor(key,{shape,wheel:wheels,parts:t=>{
 const {g,G,dz,pick,hi,close,hero,far,prow,stern,side,bonnet,twin,grid,range,line,lights,mouth,crate,beam,joint,trim,handle,rod,drum,blob,disc,box,paint,PAINT,ink,clear,LENS,LIGHT,chrome,gloss,satin,ruby,C}=t,black=[ink,satin],body=[paint,PAINT],tint=t.tint(paint,.65);
 // OEM 928 oval folded lamp pods under the hood; the fixed rally lamps are separate.
 twin(()=>{blob((d,x,l)=>bonnet(d,x,l),[[.12,.60,.72],[.22,.55,.79],[.37,.55,.78],[.48,.61,.73]],[.205,.154,.085],LENS,.008,{n:hi?18:7,across:3,r0:.024,r1:.024,rim:hi?[.004,...black,.008]:null});
 if(hi)line(bonnet,[[.12,.66],[.22,.55],[.4,.56],[.48,.66]],.004,tint,satin,.012);
 if(close){
  line(prow,[[.572,.611],[.572,.70]],.008,paint,PAINT,.026);
  line(prow,[[.707,.616],[.707,.698]],.007,paint,PAINT,.026);
  rod([[.143,.857,.151],[.143,.789,.164]],.021,...black,8);
  rod([[.294,.575,-.084],[.294,.51,-.098]],.027,...black,8);
  for(const d of [F+.384,Z+.387]){
   grid(g,range(4,u=>[[.23,.106],[.32,.069],[.51,.022]].map(([y,h])=>[.676+.23*u,y,dz(d+h)])),...black,false);
  }
 }
 blob(prow,[[.426,.605,.706],[.745,.605,.701],[.813,.622,.686]],clear,LENS,.014,{n:hi?12:5,across:3,r0:.011,r1:.011,rim:hi?[.004,...black,.008]:null});if(hi)blob(prow,[[.718,.609,.703],[.788,.622,.691]],t.kit.amber,LENS,.020,{n:7,r0:.010,r1:.010});
 });
 mouth(prow,[[-.012,.48,.588],[.36,.48,.59],[.52,.50,.566]],.003,black,.012);
 // Front black safari hoop, two lower lamps and quartet across bonnet.
 rod([[-.78,.45,.10],[-.61,.42,-.10],[-.37,.55,-.15],[.37,.55,-.15],[.61,.42,-.10],[.78,.45,.10]],.045,...black,hi?10:6);
 const lamp=(x,y,d,r)=>{drum([x,y,d],'z',[[r*.90,.074],[r,.047],[r,-.039],[r*.93,-.059]],...black,hi?26:11);drum([x,y,d],'z',[[r*.91,-.06],[r*.81,-.064],[.0005,-.075]],[.82,.85,.83],LENS,hi?26:12);if(hi){drum([x,y,d],'z',[[r*.91,-.064],[r*.86,-.074]],...chrome,close?24:13);for(let j=-3;j<=3;j++)rod([[x+j*r*.19,y-r*.68,d-.075],[x+j*r*.19,y+r*.68,d-.075]],.0026,[.62,.66,.68],LENS,4);}};
 for(const s of [-1,1]){lamp(s*.138,.986,.145,.135);lamp(s*.386,.944,.162,.112);lamp(s*.296,.709,-.065,.135);}
 rod([[-.475,.835,.238],[-.398,.851,.192],[.398,.851,.192],[.475,.835,.238]],.027,...black,hi?8:5);
 // Skid plate, wheelarch mud flaps and independent black sill guard.
 beam(prow,.77,[[.365,-.006],[.39,.055],[.44,.075],[.48,.015]],()=>[0,0,1],black);
 twin(()=>{for(const d of [F+.36,Z+.36]){if(hi)g.plateX(.835,[[dz(d),.36],[dz(d+.13),.33],[dz(d+.15),.61],[dz(d),.66]],.04,ink,satin);}
 if(hi){line(side,[[1.69,.978],[1.665,.604],[1.73,.492],[2.712,.492],[2.805,.605],[2.878,1.004]],.003,tint,satin,.005);handle(2.645,.958,body);rod([[.75,1.02,1.73],[.89,1.065,1.73]],.017,...black,7);g.loft([[1.655,.045],[1.694,.15],[1.783,.156],[1.799,.113]].map(([d,w])=>({x:.884,z:dz(d),w,bot:1.034,top:1.126,e:2.25})),{seg:10,sub:1,c:paint,m:PAINT});}});
 if(!close)lights({front:[1.52,2.15],back:[2.98,3.86],belt:1.02,post:[[2.63,2.66,.016]],w:.014,drop:.034,c:black,pillar:.013});
 // Twin roof bulges and open rear luggage tray. Follow the actual hatch rim.
 if(hi)twin(()=>g.loft([[2.51,.044,1.49,1.515],[2.57,.132,1.486,1.568],[2.73,.142,1.452,1.56],[2.79,.068,1.44,1.48]].map(([d,w,bot,top])=>({x:.322,z:dz(d),w,bot,top,e:2.6})),{seg:12,sub:2,c:paint,m:PAINT}));
 const [a,b,w]=hatchHole,n=pick(22,12,6,3),at=(u,v)=>t.ctx.screen(2,mix(a,b,u),w*v);
 twin(()=>{
  const floor=p=>[p[0],Math.min(p[1]-.007,1.009),p[2]];
  const wall=p=>[p,floor(p)];
  grid(g,range(n,u=>range(n,v=>floor(at(u,v)))),...black,false);
  grid(g,range(n,u=>wall(at(u,1))),...body,true);
  grid(g,range(n,v=>wall(at(1,v))),...body,false);
  // The forward edge is a short header, leaving a sightline into the cabin.
  grid(g,range(n,v=>{
   const p=at(0,v);
   return [p,[p[0],p[1]-.044,p[2]-.009]];
  }),...body,true);
  grid(g,range(n,v=>{
   const p=t.ctx.screen(2,1,v);
   return [p,bonnet(p[2]-G.z0,p[0],.002)];
  }),...body,true);
 });

 // A fixed fifth wheel, face up. Running tread below stays on the rotating axles.
 const spare=[0,1.112,3.462],gold=[.66,.343,.055],seg=pick(42,26,16,10);
 drum(spare,'y',[[.208,-.104],[.32,-.104],[.351,-.073],[.351,.073],[.326,.102],[.207,.104]],ink,satin,seg);
 drum(spare,'y',[[.224,.081],[.221,.107],[.195,.109],[.184,.077],[.183,.038]],gold,gloss,seg);
 drum(spare,'y',[[.187,.03],[.001,.03]],ink,satin,seg);
 drum(spare,'y',[[.054,.026],[.054,.095],[.001,.097]],gold,gloss,seg);
 for(let j=0;j<5;j++){
  const angle=j*2*Math.PI/5;
  rod([.038,.193].map(r=>[r*Math.cos(angle),1.186,3.462+r*Math.sin(angle)]),.023,gold,gloss,hi?7:4);
 }
 if(close)for(let j=0;j<seg;j++){
  const angle=j*2*Math.PI/seg;
  rod([-.077,0,.077].map(h=>[.35*Math.cos(angle+Math.abs(h)*.58),1.122+h,3.462+.35*Math.sin(angle+Math.abs(h)*.58)]),.014,ink,satin,5);
 }
 twin(()=>{blob(stern,[[.438,.69,.823],[.510,.672,.842],[.70,.674,.831],[.754,.696,.814]],ruby,LIGHT,.013,{n:hi?16:7,across:3,r0:.012,r1:.014,rim:hi?[.004,...black,.008]:null});if(hi){for(let j=0;j<4;j++){const x=.49+j*.066;line(stern,[[x,.714],[x-.008,.798]],.018,[.97,.39,.23],LENS,.025);}}});
 rod([[-.594,.39,4.44],[-.51,.523,4.49],[-.43,.55,4.49],[.43,.55,4.49],[.51,.523,4.49],[.594,.39,4.44]],.038,...black,hi?9:5);
 beam(stern,.76,[[.36,-.006],[.38,.043],[.43,.052],[.49,.035],[.51,.002]],()=>[0,0,1],black);
 if(hi){box(0,.343,2.25,1.13,.042,1.84,ink,satin);for(const [d,r]of [[F,G.rF],[Z,G.rR]]){rod([[-.64,r,d],[.64,r,d]],.039,ink,satin,9);twin(()=>{rod([[.31,.42,d-.12],[.55,r+.02,d],[.31,.42,d+.14]],.028,ink,satin,7);});}if(close)wipers(t,...black);}
 if(close){const{turning,block}=parts26(t.kit);for(const k of [0,1])for(const s of [-1,1])turning(t.ctx,k,s,()=>{const r=k?G.rR:G.rF,z=k?G.zr:G.zf,X=s*(k?G.trackR:G.trackF)/2,N=hero?30:16,w=k?G.wR:G.wF;for(let j=0;j<N;j++)for(const q of [-1,1]){const a=j*2*Math.PI/N+(q>0?Math.PI/N:0);block(g,(u,v,h)=>{let b=a+u/r;return [X+q*w*.24+v,Math.max(0,r+(r-.01+h)*Math.cos(b)),z+(r-.01+h)*Math.sin(b)];},hero?.062:.103,w*.46,.020);}});}
}});
