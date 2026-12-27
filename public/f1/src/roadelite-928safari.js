// Elite 64 HNJ58 Porsche 928 Safari #28. Real elevated 928 front engine
// fastback with orange paint, gold rally wheels, six separate auxiliary lamps.
// Original fixed display casting; no unverified pop-up or hood articulation.
import{tailor,shell,lipOver}from'./road100-tailor.js?v=1';
import{fit,wipers}from'./road100-sport.js?v=1';
import{five,mix,unit,smooth,bump}from'./road100-trim.js?v=1';
import{parts26}from'./road26f.js?v=3';
const key='elite-hnj58',L=4.48,F=.94,WB=2.50,Z=F+WB;
const shape=fit({...shell,front:F,length:L,sill:.36,arches:[[.391,.012,0,1],[.391,.012,0,1]],ownDoors:true,shoulder:[.13,.078],fairing:.11,crisp:.012,
 body:[[0,.757,.777,.697],[.055,.79,.800,.766],[.18,.83,.846,.814],[.40,.88,.895,.86],[.65,.923,.938,.901],[.94,.950,.969,.927],[1.14,.965,.976,.934],[1.40,.979,.985,.913],[1.65,.995,.991,.872],[1.95,1.008,1.004,.857],[2.26,1.014,1.008,.864],[2.53,1.014,1.015,.886],[2.82,1.021,1.037,.926],[3.12,1.024,1.05,.953],[3.44,1.02,1.052,.958],[3.72,.998,1.025,.940],[3.96,.962,.982,.903],[4.21,.925,.944,.849],[4.40,.877,.903,.771],[4.48,.838,.865,.691]],
 nose:[[.34,.033],[.42,.012],[.53,.014],[.64,.021],[.75,.018],[.80,.028]],tail:[[.35,.044],[.45,.029],[.56,.01],[.72,.014],[.83,.031],[.89,.045]],sweep:[.14,.11],
 roof:[[1.40,1.0],[1.55,1.09],[1.75,1.28],[1.98,1.43],[2.17,1.49],[2.40,1.498],[2.62,1.47],[2.88,1.40],[3.14,1.30],[3.41,1.21],[3.67,1.122],[3.91,1.02],[4.15,.95]],
 cabin:{a:1.40,b:2.11,c:2.66,d:3.99,base:.735,roof:.633,door:2.63,quarter:3.48,drop:.07,crown:.046,round:.145,blend:.21,margin:[.94,.89],trim:.013,header:.032,frit:.95,low:.10},seat:2.43,trimming:['#222225','#333438',true],columns:15,
 bonnet(d,x,{yc,yh,f}){return yc+(yh-yc)*smooth(f)+.014*bump(x-.61,.13)*smooth(d/.25)*(1-smooth((d-1.30)/.3));},
 sideWidth(d,y,{w,t,top,axles}){return w-.022*unit((y-.78)/.31)**1.3-.035*smooth((.53-y)/.21)+.025*bump(d-F,.54)+.025*bump(d-Z,.54)-.005*t+lipOver(axles,d,y,top,.020);},
 hem:(d,o)=>Math.max(o,.38),floor:()=>.365,eye:.08},[.367,.367])(WB);
const wheels={...five,count:5,width:.036,taper:[1.28,.86,.90,1.16],tone:'#c59942',cap:'#b78d45',capRadius:.053,lip:.020,dish:.020,bright:false,polished:false,unpolished:true,lug:.011,caliper:'#35362f',hub:true};
export const pack=tailor(key,{shape,wheel:wheels,parts:t=>{
 const {g,G,dz,hi,close,hero,far,prow,stern,side,bonnet,twin,grid,range,line,lights,mouth,crate,beam,joint,trim,handle,rod,drum,blob,disc,box,paint,PAINT,ink,clear,LENS,LIGHT,chrome,gloss,satin,ruby,C}=t,black=[ink,satin],body=[paint,PAINT],tint=t.tint(paint,.65);
 // OEM 928 oval folded lamp pods under the hood; the fixed rally lamps are separate.
 twin(()=>{blob((d,x,l)=>bonnet(d,x,l),[[.12,.60,.72],[.22,.55,.79],[.37,.55,.78],[.48,.61,.73]],paint,PAINT,.008,{n:hi?18:7,across:3,r0:.024,r1:.024,rim:hi?[.004,...black,.008]:null});
 if(hi)line(bonnet,[[.12,.66],[.22,.55],[.4,.56],[.48,.66]],.004,tint,satin,.012);
 blob(prow,[[.525,.623,.71],[.75,.62,.715],[.83,.643,.697]],clear,LENS,.014,{n:hi?12:5,across:3,r0:.011,r1:.011,rim:hi?[.004,...black,.008]:null});if(hi)blob(prow,[[.755,.623,.70],[.826,.64,.686]],t.kit.amber,LENS,.020,{n:7,r0:.010,r1:.010});
 });
 mouth(prow,[[-.012,.48,.588],[.36,.48,.59],[.52,.50,.566]],.003,black,.012);
 // Front black safari hoop, two lower lamps and quartet across bonnet.
 rod([[-.78,.45,.10],[-.61,.42,-.10],[-.37,.55,-.15],[.37,.55,-.15],[.61,.42,-.10],[.78,.45,.10]],.045,...black,hi?10:6);
 const lamp=(x,y,d,r)=>{drum([x,y,d],'z',[[r*.90,.074],[r,.047],[r,-.039],[r*.93,-.059]],...black,hi?26:11);drum([x,y,d],'z',[[r*.91,-.06],[r*.81,-.064],[.0005,-.075]],[.82,.85,.83],LENS,hi?26:12);if(hi){drum([x,y,d],'z',[[r*.91,-.064],[r*.86,-.074]],...chrome,close?24:13);for(let j=-3;j<=3;j++)rod([[x+j*r*.19,y-r*.68,d-.075],[x+j*r*.19,y+r*.68,d-.075]],.0026,[.62,.66,.68],LENS,4);}};
 for(const s of [-1,1]){lamp(s*.30,1.005,.21,.145);lamp(s*.565,.953,.25,.105);lamp(s*.34,.695,-.065,.135);}
 rod([[-.66,.85,.28],[-.56,.85,.27],[.56,.85,.27],[.66,.85,.28]],.027,...black,hi?8:5);
 // Skid plate, wheelarch mud flaps and independent black sill guard.
 beam(prow,.77,[[.365,-.006],[.39,.055],[.44,.075],[.48,.015]],()=>[0,0,1],black);
 twin(()=>{for(const d of [F+.36,Z+.36]){if(hi)g.plateX(.835,[[dz(d),.36],[dz(d+.13),.33],[dz(d+.15),.61],[dz(d),.66]],.04,ink,satin);}
 if(hi){line(side,[[1.43,.938],[1.4,.56],[1.48,.42],[2.88,.42],[2.94,.53],[2.98,.992]],.003,tint,satin,.005);handle(2.59,.91,body);rod([[.75,1.02,1.73],[.89,1.065,1.73]],.017,...black,7);box(.89,1.08,1.74,.11,.06,.13,paint,PAINT);}});
 lights({front:[1.52,2.15],back:[2.98,3.86],belt:1.02,post:[[2.63,2.66,.016]],w:.014,drop:.034,c:black,pillar:.013});
 if(hi)g.loft([[2.10,.10,1.482,1.50],[2.15,.21,1.48,1.55],[2.26,.21,1.48,1.56],[2.36,.14,1.49,1.525]].map(([d,w,bot,top])=>({x:0,z:dz(d),w,bot,top,e:3.8})),{seg:12,sub:2,c:paint,m:PAINT});
 // Raked rear glass, rounded hatch/tail and fixed ducktail contour.
 g.loft([[4.01,.93,.931,.952],[4.16,1.30,.910,.984],[4.27,1.48,.899,1.004],[4.37,1.38,.887,.993]].map(([d,w,bot,top])=>({x:0,z:dz(d),w,bot,top,e:3})),{seg:hi?20:8,sub:close?2:1,c:paint,m:PAINT});
 twin(()=>{blob(stern,[[.438,.69,.823],[.510,.672,.842],[.70,.674,.831],[.754,.696,.814]],ruby,LIGHT,.013,{n:hi?16:7,across:3,r0:.012,r1:.014,rim:hi?[.004,...black,.008]:null});if(hi){for(let j=0;j<3;j++)line(stern,[[.48,.705+j*.038],[.71,.702+j*.038]],.003,[.55,.08,.04],LENS,.024);t.drum([.56,.425,4.47],'z',[[.058,-.10],[.058,.02],[.049,.028],[.037,.028]],...chrome,close?20:10);}});
 beam(stern,.76,[[.36,-.006],[.38,.043],[.43,.052],[.49,.035],[.51,.002]],()=>[0,0,1],black);
 if(hi){box(0,.343,2.25,1.13,.042,1.84,ink,satin);for(const [d,r]of [[F,G.rF],[Z,G.rR]]){rod([[-.64,r,d],[.64,r,d]],.039,ink,satin,9);twin(()=>{rod([[.31,.42,d-.12],[.55,r+.02,d],[.31,.42,d+.14]],.028,ink,satin,7);});}if(close)wipers(t,...black);}
 if(close){const{turning,block}=parts26(t.kit);for(const k of [0,1])for(const s of [-1,1])turning(t.ctx,k,s,()=>{const r=k?G.rR:G.rF,z=k?G.zr:G.zf,X=s*(k?G.trackR:G.trackF)/2,N=hero?30:16,w=k?G.wR:G.wF;for(let j=0;j<N;j++)for(const q of [-1,1]){const a=j*2*Math.PI/N+(q>0?Math.PI/N:0);block(g,(u,v,h)=>{let b=a+u/r;return [X+q*w*.24+v,Math.max(0,r+(r-.01+h)*Math.cos(b)),z+(r-.01+h)*Math.sin(b)];},hero?.062:.103,w*.46,.020);}});}
}});
