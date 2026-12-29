// Elite 64 HGW12 green-cyan Defender 90 pickup. Photo-derived cabin, exact
// four-lamp roof rack, open short bed, inclined spare and separate roll cage.
// No make-believe opening doors or bonnet: Mattel describes fixed detail parts.
import {tailor,shell,lipOver} from './road100-tailor.js?v=1';
import {fit,wipers} from './road100-sport.js?v=1';
import {five,mix,unit,smooth,bump} from './road100-trim.js?v=1';
import {parts26} from './road26f.js?v=3';
import {lin} from './mesh.js?v=5';
const key='elite-hgw12',L=3.95,F=.81,WB=2.36,Z=F+WB,BED0=2.52,BED1=L,BW=.50;
const shape=fit({...shell,elitePrecisionLOD:true,front:F,length:L,sill:.49,clearance:.10,arches:[[.478,.02,0,1],[.478,.02,0,1]],rhd:true,ownDoors:true,fairing:.045,crisp:.015,shoulder:[.085,.065],
 body:[[0,1.253,1.235,0.76],[0.06,1.288,1.27,0.81],[0.18,1.321,1.303,0.856],[0.42,1.343,1.325,0.879],[0.81,1.345,1.327,0.894],[1.1,1.343,1.325,0.887],[1.43,1.338,1.32,0.872],[1.75,1.328,1.31,0.87],[2.15,1.328,1.31,0.874],[2.52,1.328,1.31,0.881],[2.88,1.338,1.32,0.894],[3.17,1.338,1.32,0.903],[3.47,1.328,1.31,0.896],[3.72,1.318,1.3,0.88],[3.89,1.298,1.28,0.87],[3.95,1.278,1.26,0.84]],
 nose:[[.48,.036],[.60,.021],[.76,.018],[.94,.018],[1.16,.022],[1.25,.02]],tail:[[.48,.022],[.60,.02],[.72,.012],[.91,.012],[1.15,.016],[1.28,.024]],sweep:[.055,.030],
 roof:[[1.38,1.32],[1.48,1.60],[1.59,1.87],[1.69,1.956],[1.82,1.972],[2.23,1.977],[2.37,1.97],[2.43,1.947],[2.48,1.70],[2.51,1.32]],
 cabin:{a:1.39,b:1.69,c:2.38,d:2.52,base:.77,roof:.705,door:1.836,quarter:2.284,singlePane:true,low:.22,drop:.13,flat:true,crown:.022,round:.06,blend:.12,margin:[.95,.94],trim:.015,header:.038,frit:1.02,cap:'#e2d4a6',separateGlazing:{inset:.022,lip:.008},
 sideProfile:[[1.48,1.405,1.405],[1.57,1.407,1.598],[1.735,1.409,1.827],[1.788,1.41,1.856],[2.217,1.41,1.854],[2.26,1.424,1.825],[2.278,1.49,1.78],[2.284,1.66,1.66],[2.4,1.66,1.66]]},seat:1.96,trimming:['#262a27','#383c37'],columns:13,
 lid:{openTail:true,open:.82,start:BED0,end:BED1,half:()=>BW,c:'#151a18',m:[.50,.03,.36]},
 bonnet(d,x,{yc,yh,f}){return yc+(yh-yc)*f**5+.035*(1-smooth((d-1.3)/.17))*(1-smooth((x-.55)/.22))*smooth(d/.28);},
 sideWidth(d,y,{w,t,top,axles}){return w-.027*unit((y-.82)/.44)**2-.014*smooth((.60-y)/.15)+.035*bump(d-F,.51)+.04*bump(d-Z,.51)+lipOver(axles,d,y,top,.025)-.003*t;},hem:(d,o)=>Math.max(o,.475),floor:()=>.48,eye:.08},[.425,.425])(WB);
const wheel={...five,count:8,width:.025,taper:[1.12,1,.98,1.1],lip:.024,dish:.034,tone:'#252728',lug:.012,cap:'#292b2a',capRadius:.068,bright:true,polished:false,unpolished:true,hub:true,caliper:'#212321'};
export const pack=tailor(key,{shape,wheel,parts:t=>{
 const {g,G,dz,hi,close,hero,far,prow,stern,side,bonnet,twin,grid,range,line,lights,mouth,crate,beam,joint,trim,handle,under,rod,drum,blob,disc,box,paint,PAINT,ink,clear,LENS,LIGHT,chrome,gloss,satin,ruby,eye,red,C}=t,black=[ink,satin],body=[paint,PAINT],cream=lin('#d1c798'),steel=lin('#7c807f'),redInk=lin('#b72828'),grey=lin('#252a28');
 // Squared black Defender grille, circular lamp housings, inset five narrow grille slots.
 mouth(prow,[[-.01,.785,1.19],[.38,.784,1.19],[.45,.815,1.17]],.0,black,.015);
 if(hi)crate(prow,.405,.80,1.176,6,7,{l:.028,w:.006,c:[[.105,.12,.114],satin]});
 twin(()=>{blob(prow,[[.48,.815,1.184],[.77,.815,1.184],[.82,.85,1.13]],ink,satin,.014,{n:hi?12:5,r0:.012,r1:.012});
 disc(prow,.634,1.035,.025,[[.133,.113,.006,...black],[.113,.093,.010,...chrome],[.093,.0005,.016,clear,LENS]]);
 if(hi){disc(prow,.742,.889,.033,[[.037,.028,.003,...black],[.028,.0005,.012,clear,LENS]]);disc(prow,.745,1.17,.013,[[.026,.0005,.008,t.kit.amber,LENS]]);}
 // black wheel arch surrounds hug actual arch, not a second painted oval.
 for(const d0 of [F,Z]){const r=.484,yc=.445;const strip=range(close?32:8,i=>{const a=mix(.045,Math.PI-.045,i);const d=d0-r*Math.sign(Math.cos(a))*Math.abs(Math.cos(a))**.68,y=yc+r*Math.sin(a)**.68;return [side(d0-.477*Math.cos(a),yc+.477*Math.sin(a),.011),side(d,y,.042),side(d-.065*Math.cos(a),y+.078*Math.sin(a),.063),side(d-.092*Math.cos(a),y+.14*Math.sin(a),.003)];});grid(g,strip,...black,false);}
 // front winch bar, bumper end, red towing eyes and two round spots.
 rod([[.80,.625,.01],[.62,.635,-.11],[.47,.636,-.16],[.46,.85,-.17],[.27,.87,-.19]],.044,...black,hi?9:5);
 rod([[.43,.71,-.17],[.18,.71,-.18],[0,.71,-.18]],.043,...black,hi?10:5);
 if(close){rod([[.31,.605,-.205],[.31,.68,-.215],[.22,.68,-.215],[.22,.605,-.205]],.022,redInk,gloss,8);drum([.242,.982,-.18],'z',[[.095,-.064],[.091,-.067],[.083,-.072],[.0005,-.073]],clear,LENS,close?20:11);}
 // bonnet side vents, external door hinges, black mirror housing.
 if(hi){for(let i=0;i<6;i++)blob((x,d,l)=>bonnet(d,x,l),[[.611,.50+i*.082,.546+i*.082],[.77,.50+i*.082,.546+i*.082]],ink,satin,.004,{n:5,r0:.005,r1:.005});}
 });
 beam(prow,.852,[[.53,.006],[.548,.07],[.60,.11],[.69,.10],[.72,.01]],u=>[.01*smooth((u-.7)/.15),-.01,1],black);
 // The cream cap is separate from green body; squared glass and door seams.
 if(!close)lights({front:[1.45,1.74],back:[2.35,2.47],belt:1.315,post:[[2.32,2.34,.011]],w:.012,drop:.050,c:black,pillar:.013});
 joint(side,[[1.46,1.29],[1.45,.75],[1.49,.58],[2.40,.58],[2.43,.68],[2.43,1.30]],.0035,t.tint(paint,.65));if(hi){handle(2.16,1.13,black);twin(()=>{for(const y of [.84,1.15])box(.877,y,1.48,.042,.044,.09,paint,PAINT);rod([[.79,1.36,1.57],[.928,1.40,1.56]],.026,...black,7);box(.931,1.486,1.58,.088,.198,.127,ink,satin);});}
 // Bed walls and real load floor: no solid painted block.
 twin(()=>{grid(g,range(hi?9:3,u=>{const d=mix(BED0,BED1,u);return [[BW-.015,.82,dz(d)],[BW-.015,1.245,dz(d)],[BW+.009,1.309,dz(d)]]}),...body,false);
 for(let k=0;k<(hi?7:3);k++){const x=k*.080;box(x,.862,(BED0+BED1)/2,.034,.018,BED1-BED0-.12,grey,satin);}
 // black tubular roll cage descends into each rear corner; cream roof front light bar.
 rod([[.70,1.31,2.51],[.704,1.95,2.45],[.67,2.025,2.40],[.66,2.023,1.66],[.68,1.963,1.61]],.037,...black,hi?10:5);
 rod([[.665,1.86,2.475],[.603,1.70,2.79],[.458,1.27,3.85]],.043,...black,hi?10:5);
 rod([[.66,1.95,2.42],[.65,1.30,2.57]],.032,...black,hi?8:4);
 if(hi){rod([[.48,1.37,2.72],[.52,1.60,3.05]],.037,redInk,gloss,8);}
 });
 box(0,.833,(BED0+BED1)/2,.98,.047,BED1-BED0-.07,grey,satin);
 rod([[-.67,2.025,1.66],[.67,2.025,1.66]],.043,...black,hi?10:5);
 for(const x of [-.43,-.145,.145,.43]){drum([x,2.065,1.61],'z',[[.125,.075],[.128,-.05],[.105,-.075],[.093,-.081]],...black,hi?18:8);drum([x,2.065,1.61],'z',[[.096,-.083],[.084,-.087],[.0005,-.093]],clear,LENS,hi?20:9);}
 // Inclined off-road spare in the bed. Local ring plane angled like the product.
 {const a=1.977,cx=0,cy=1.375,cd=3.627,rr=.425,seg=hero?36:hi?24:11;
 const p=(k,r,o)=>[cx+r*Math.cos(k),cy+r*Math.sin(k)*Math.cos(a)-o*Math.sin(a),dz(cd+r*Math.sin(k)*Math.sin(a)+o*Math.cos(a))];
 grid(g,range(seg,k=>[[-.12,.25],[-.15,.38],[-.10,rr],[.10,rr],[.15,.38],[.12,.25]].map(([o,r])=>p(k*2*Math.PI,r,o))),grey,satin,false);
 for(const o of [-.12,.12]){grid(g,range(seg,k=>[[.25,o],[.23,o+.006],[.215,o+.004]].map(([r,h])=>p(k*2*Math.PI,r,h))),paint,PAINT,o>0);grid(g,range(seg,k=>[[.215,o-.03],[.025,o-.03],[0,o-.03]].map(([r,h])=>p(k*2*Math.PI,r,h))),paint,PAINT,o>0);for(let j=0;j<8;j++){const k=j*Math.PI/4;grid(g,[[p(k-.08,.05,o+.006),p(k+.08,.05,o+.006)],[p(k-.055,.215,o+.006),p(k+.055,.215,o+.006)]],cream,gloss,o>0);}}
 if(close){
  // Stamped spare wheel dish, rolled lip and five exposed fasteners.
  const ring=(profile,col,mat)=>grid(g,range(hero?32:18,u=>profile.map(([r,o])=>p(u*2*Math.PI,r,o))),col,mat,false);
  ring([[.213,-.151],[.202,-.177],[.188,-.176],[.178,-.153]],steel,gloss);
  ring([[.177,-.154],[.125,-.155],[.102,-.177],[.058,-.181],[.052,-.193],[.001,-.193]],paint,PAINT);
  for(let i=0;i<5;i++){
   const k=i*Math.PI*.4;
   g.tube([p(k,.084,-.175),p(k,.084,-.194)],.012,.012,{sides:6,c:steel,m:gloss});
  }
 }
 if(hi)for(let i=0;i<seg;i++){const k=i*2*Math.PI/seg;g.tube([p(k,rr+.008,-.09),p(k+.045,rr+.012,0),p(k,rr+.008,.09)],.025,.018,{sides:5,c:grey,m:satin});}
 }
 // tail lights, metal painted tailgate and black rear bumper.
 twin(()=>{for(const [x,y,c] of [[.801,1.183,ruby],[.81,.72,t.kit.amber],[.674,.722,ruby]])disc(stern,x,y,.016,[[.035,.028,.005,...black],[.028,.0005,.014,c,LIGHT]]);
 if(hi)rod([[.83,.55,3.85],[.85,.56,3.99],[.60,.56,4.05]],.045,...black,8);});
 beam(stern,.85,[[.48,.012],[.49,.06],[.55,.08],[.62,.07],[.65,.01]],()=>[0,0,1],body);
 if(hi){joint(side,[[3.84,.61],[3.84,1.26]],.003,t.tint(paint,.67));under([],3.66);if(close)wipers(t,...black);}
 // Chunky Real Riders off-road tread, attached to each animated axle rather
 // than static body. Coarser at non-studio LODs so it remains renderable.
 if(close){const {turning,block}=parts26(t.kit);for(const k of [0,1])for(const s of [-1,1])turning(t.ctx,k,s,()=>{const z=k?G.zr:G.zf,R=k?G.rR:G.rF,X=s*(k?G.trackR:G.trackF)/2,N=hero?34:17;for(let j=0;j<N;j++)for(const q of [-1,1]){const a=j*2*Math.PI/N+(q>0?Math.PI/N:0);block(g,(u,v,h)=>{const angle=a+u/(R-.008);return [X+q*.065+v,Math.max(0,R+(R-.01+h)*Math.cos(angle)),z+(R-.01+h)*Math.sin(angle)];},hero?.067:.119,.122,.024);}});}
 // Box sill rail and its two supports (avoids floating step).
 twin(()=>{box(.792,.403,1.985,.19,.045,1.05,ink,satin);for(const d of [1.65,2.30])rod([[.62,.49,d],[.76,.43,d],[.82,.43,d]],.025,...black,hi?8:4);});
 if(close){
  g.loft([[1.592,1.34,1.882,1.91],[1.68,1.51,1.874,1.96],[1.79,1.535,1.874,1.981],[2.32,1.535,1.874,1.984],[2.438,1.486,1.874,1.95],[2.471,1.435,1.875,1.91]].map(([d,w,bot,top])=>({x:0,z:dz(d),w,bot,top,e:8})),{seg:24,sub:2,c:lin('#e2d4a6'),m:PAINT});
  twin(()=>{
   blob(side,[[1.219,1.12,1.223],[1.334,1.12,1.223]],ink,satin,.008,{n:5,r0:.007,r1:.007});
   for(let i=0;i<3;i++)line(side,[[1.23,1.14+.03*i],[1.32,1.14+.03*i]],.005,steel,satin,.012);
   blob(side,[[.314,1.182,1.211],[.374,1.182,1.211]],t.kit.amber,LENS,.008,{n:5,r0:.013,r1:.013});
   line(side,[[1.43,1.281],[2.49,1.281],[3.809,1.267]],.009,paint,PAINT,.009);
   rod([[.753,1.309,1.33],[.75,1.916,1.582],[.712,2.011,1.66]],.039,...black,9);
   rod([[.61,2.02,1.65],[.54,2.192,1.62],[0,2.192,1.62]],.024,...black,8);
   rod([[.464,.536,3.988],[.277,.976,4.048],[0,.976,4.048]],.038,...black,9);
   rod([[.453,1.27,3.84],[.448,1.04,4.03],[.275,.975,4.048]],.03,...black,8);
   rod([[.45,1.83,2.484],[0,1.388,3.06]],.031,...black,8);
   rod([[.48,1.46,2.77],[.455,1.65,2.983]],.068,redInk,gloss,10);
   rod([[.46,.748,-.163],[.363,1.125,-.18],[0,1.125,-.181]],.025,...black,8);
   drum([.242,.982,-.18],'z',[[.111,.042],[.112,-.06],[.094,-.068]],...black,18);
   box(.238,.806,-.202,.129,.138,.097,redInk,gloss);
   disc(stern,.624,.836,.025,[[.054,.045,.003,...chrome],[.045,.001,.007,clear,LENS]]);
   for(const d of [2.78,3.09,3.41,3.72])box(.879,1.272,d,.023,.027,.046,steel,satin);
  });
  box(0,.837,-.204,.30,.086,.105,steel,gloss);
  box(0,.837,-.248,.214,.031,.013,...black);
  box(0,1.863,1.589,1.384,.054,.049,...black);
  blob(prow,[[-.086,1.015,1.081],[.086,1.015,1.081]],lin('#174a39'),gloss,.047,{n:9,r0:.031,r1:.031,rim:[.005,...chrome,.044]});
 }
 // Two horizontal crossbars over the cream cap.
 if(hi)for(const d of [1.82,2.28])rod([[-.62,2.006,d],[.62,2.006,d]],.024,...black,8);
 
}});
