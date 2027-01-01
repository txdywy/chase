// JGV38 MoMA x Hot Wheels 1959 Volkswagen Type 1 Sedan. Mignonette
// green steel body, whitewall tyre and matching painted wheels/chrome caps,
// softly rounded divided fenders, small rear lamps and actual rear engine lid.
import{tailor,shell,lipOver}from'./road100-tailor.js?v=2';
import{fit,wipers}from'./road100-sport.js?v=2';
import{five,mix,unit,smooth,bump}from'./road100-trim.js?v=1';
import{clubTools}from'./roadclub.js?v=5';
import{lin}from'./mesh.js?v=5';
const key='designer-jgv38',L=4.02,F=.70,WB=2.40,Z=F+WB;
const shape=fit({...shell,eliteCompactLOD:true,elitePrecisionLOD:true,fan:28,front:F,length:L,ownDoors:true,sill:.235,clearance:.029,fairing:.10,crisp:.011,shoulder:[.13,.12],well:.55,arches:[[.345,.013,0,1],[.35,.013,0,1]],
 body:[[0,.465,.455,.32],[.05,.519,.490,.45],[.17,.598,.558,.606],[.35,.665,.644,.748],[.57,.712,.713,.800],[.70,.742,.745,.808],[.90,.769,.762,.788],[1.10,.802,.752,.721],[1.32,.832,.752,.672],[1.56,.857,.753,.663],[1.84,.873,.763,.674],[2.15,.876,.772,.680],[2.49,.859,.770,.711],[2.79,.841,.771,.775],[3.10,.945,.778,.802],[3.34,.847,.735,.777],[3.58,.735,.658,.717],[3.77,.617,.590,.614],[3.94,.519,.511,.477],[4.02,.458,.458,.376]],
 nose:[[.24,.035],[.33,.014],[.41,.007],[.49,.015]],tail:[[.24,.035],[.33,.014],[.42,.009],[.46,.021]],sweep:[.17,.16],
 roof:[[1.10,.87],[1.22,1.02],[1.39,1.265],[1.51,1.359],[1.68,1.418],[1.91,1.458],[2.17,1.467],[2.44,1.449],[2.67,1.393],[2.89,1.269],[3.065,1.107],[3.17,.94]],
 cabin:{a:1.10,b:1.54,c:2.71,d:3.17,base:.644,roof:.54,door:2.17,quarter:2.944,crown:.077,round:.108,blend:.24,margin:[.825,.74],screenInset:[[.13,.86],[.12,.82]],trim:.013,header:.125,drop:.16,glassTint:'#828c79',low:.32,
 sidePaintBelow:true,sideProfile:[[1.22,.949,.95],[1.29,.962,1.038],[1.465,.973,1.239],[1.55,.974,1.283],[1.78,.98,1.315],[2.11,.983,1.322],[2.29,.984,1.31],[2.51,.981,1.273],[2.71,.976,1.20],[2.87,.968,1.09],[2.944,.967,.976]]},seat:1.97,trimming:['#a3ac83','#899576',true],columns:15,
 shoulderAt:d=>[.065+.105*bump(d-.68,.48)+.106*bump(d-Z,.45),.061+.075*bump(d-.68,.53)+.075*bump(d-Z,.50)],
 bonnet(d,x,{yc,yh,f}){return yc+(yh-yc)*f*f+.143*bump(x,.33)*bump(d-.85,.66)-.024*bump(x-.44,.15)*bump(d-.88,.47);},
 sideWidth(d,y,{w,t,top,axles}){return w-.021*t*t-.034*smooth((.40-y)/.18)+.029*(bump(d-.70,.40)+bump(d-Z,.40))*bump(y-.47,.18)+lipOver(axles,d,y,top,.013);},
 hem:(d,o)=>Math.max(.235,o),floor:()=>.235,eye:.13},[.319,.319])(WB);
const wheel={...five,count:8,width:.020,holes:[.135,.018],lip:.020,dish:.014,tone:'#9aa58d',cap:'#e5e8e3',capRadius:.139,bright:true,polished:true,hub:true,wall:null};
const metal=lin('#ced1cf'),black=lin('#1d2524'),red=lin('#9b1f24'),white=lin('#f0efdf'),amber=lin('#bf792a');
const base=tailor(key,{shape,wheel,parts:t=>{
 const{ctx,g,G,dz,hi,close,hero,prow,stern,side,bonnet,twin,grid,range,line,mouth,beam,joint,trim,rod,disc,blob,box,drum,paint,PAINT,ink,clear,LENS,LIGHT,gloss,satin,ruby,C}=t,body=[paint,PAINT],blackM=[black,satin],chrome=[metal,C(.24,.74,.50)];
 // Fender-mounted round lenses embedded in the curved body. Each silver
 // ring follows the slope between the front fender and the hood.
 twin(()=>{
  // Each arch rolls from the wing crown down to the tyre opening.
  for(const axle of [F,Z]){
   const arch=(u,r,x)=>{const q=mix(-.13,Math.PI+.13,u);return [x,.319+r*Math.sin(q),dz(axle-r*Math.cos(q))];};
   grid(g,[[.355,.816],[.369,.829],[.406,.833],[.458,.805],[.49,.746],[.504,.671],[.483,.595],[.426,.539]].map(([r,x])=>range(hero?42:close?24:hi?12:10,u=>arch(u,r,x))),...body,true);
   if(close)g.tube(range(close?32:16,u=>arch(u,.365,.827)),.005,.005,{sides:5,c:paint,m:PAINT});
  }
  const lamp=(x,y,l)=>[x,y,dz(.217+.61*(y-.59)-l)];
  disc(lamp,.574,.592,.005,[[.116,.101,.012,...chrome],[.101,.087,.023,...chrome],[.087,.075,.024,...blackM],[.075,.028,.034,lin('#69706e'),LENS],[.028,.001,.037,clear,LENS]],.945);
  if(hi)rod([[.57,.776,.495],[.57,.804,.569],[.57,.81,.64]],.022,...chrome,8);
  disc(stern,.47,.494,.022,[[.058,.046,.005,...chrome],[.046,.0005,.011,ruby,LIGHT]],1.25);
  // Real over-rider vertical bumper bars and thin chrome fender piping.
  for(const rear of [false,true]){
   const point=(x,y,d)=>[x,y,rear?L-d-.049:d+.049];
   rod([[0,.321,-.058],[.43,.321,-.049],[.61,.322,-.017],[.717,.325,.058],[.758,.332,.15]].map(p=>point(...p)),.041,...chrome,close?10:6);
   if(hi){
    rod([[0,.431,-.047],[.481,.431,-.039],[.564,.422,-.02],[.607,.396,.003],[.631,.34,.017]].map(p=>point(...p)),.016,...chrome,8);
    rod([[.444,.25,-.053],[.444,.306,-.086],[.444,.427,-.069],[.444,.47,-.043]].map(p=>point(...p)),.028,...chrome,8);
   }
  }
  if(hi){
   rod([[.644,.927,1.34],[.715,.959,1.335],[.747,1.041,1.32]],.011,...chrome,6);
   drum([.747,1.052,1.32],'z',[[.001,-.021],[.048,-.015],[.061,0],[.057,.012],[.001,.012]],...chrome,close?22:10);
   const beltLine=range(close?22:11,u=>{const d=mix(1.25,2.96,u),p=ctx.pane(d,.931);return [p[0]+.005,.931,d];});
   rod(beltLine,.007,...chrome,6);
   line(side,[[1.16,.721],[1.36,.729],[1.86,.731],[2.36,.732],[2.56,.73]],.006,metal,chrome[1],.009);
   let p=ctx.pane(2.025,.887);box(p[0]+.008,.887,2.025,.020,.024,.13,metal,chrome[1]);
  }
  rod([[.74,.268,1.13],[.735,.268,1.4],[.735,.268,2.59],[.74,.268,2.68]],.037,...blackM,hi?9:5);
  if(hi)rod([[.769,.262,1.17],[.769,.262,2.64]],.008,...chrome,6);
 });
 joint(side,[[1.22,.817],[1.21,.44],[1.28,.329],[2.126,.329],[2.17,.415],[2.17,.867]],.0035,t.tint(paint,.48));
 if(hi){joint(bonnet,[[.09,.16],[.35,.26],[.70,.35],[1.04,.32],[1.15,0]],.004,t.tint(paint,.61));line(bonnet,[[.23,0],[.89,0],[1.07,0]],.009,metal,chrome[1],.010);let p=bonnet(.27,0,.014);box(0,p[1]+.013,.27,.12,.022,.062,metal,chrome[1]);
  // Rear deck lid central handle, recessed license plate and actual cooling slots.
  for(let j=-8;j<=8;j+=close?1:2){const x=j*.028;line(bonnet,[[3.245,x],[3.31,x],[3.385,x]],.006,black,satin,.010);}
  let p2=bonnet(3.67,0,.012);box(0,p2[1]+.011,3.67,.16,.026,.057,metal,chrome[1]);blob(stern,[[-.16,.332,.396],[.16,.332,.396]],white,satin,.026,{n:7,r0:.007,r1:.007});if(close)wipers(t,...blackM);
  t.under([.11,.20],3.81);}
 if(hi){
  t.whitewall(.053,.068);
  twin(()=>{
   const profile=shape.cabin.sideProfile;
   for(const section of [profile.slice(0,7),profile.slice(7)]){
    const rim=[...section.map(([d,l,h])=>[d,h]),...section.slice().reverse().map(([d,l])=>[d,l]),[section[0][0],section[0][2]]];
    rod(t.dense(rim,close?.065:.18).map(([d,y])=>[ctx.pane(d,y)[0]+.005,y,d]),.006,...chrome,close?6:4);
   }
  });
 }
}});
export const pack={...base,openers:(kit,api)=>({[key]:(ctx,parts)=>{
 const{g,dz,paint,PAINT,hero}=ctx,{box,rod,drum,pipe,form}=api.tools(ctx),{C,CHROME,METAL,steel,rubber}=kit,satin=C(.52,.06,.30);
 api.lid(ctx,parts,{outline:[[0,3.17],[.26,3.20],[.36,3.45],[.35,3.72],[.26,3.95],[0,4.00]],hinge:[7,0,.86,3.17],floor:.25,narrow:.31,depth:.085,lining:[paint.map(x=>x*.6),PAINT]});
 // Air-cooled horizontally opposed four-cylinder engine, rear fan shroud,
 // carburettor and silver lower exhaust. All components stay fixed.
 box(0,.395,3.58,.43,.18,.41,steel,METAL);form(0,[[3.30,.33,.49,.62],[3.38,.43,.48,.69],[3.57,.43,.48,.68],[3.64,.33,.49,.61]],lin('#242d2b'),satin,{e:4,seg:16});
 for(const s of [-1,1]){box(s*.24,.42,3.64,.19,.15,.32,steel,METAL);for(let j=0;j<5;j++)rod([[s*.18,.49,3.49+j*.066],[s*.33,.49,3.49+j*.066]],.007,steel,METAL,6);
 for(let j=0;j<2;j++)pipe([[s*.29,.43,3.49+j*.17],[s*.32,.31,3.56+j*.16],[s*.18,.27,3.8]],.024,steel,CHROME,8);}
 drum([0,.53,3.76],'z',[[.084,-.06],[.092,-.04],[.092,-.01],[.077,.025],[.0005,.030]],lin('#4e514c'),satin,20);drum([0,.40,3.79],'z',[[.047,-.025],[.047,.010],[.0005,.02]],steel,CHROME,15);
 rod([[-.04,.42,3.79],[-.081,.53,3.77],[.081,.53,3.77],[.04,.42,3.79]],.008,lin('#191a19'),rubber,8);box(0,.65,3.47,.11,.14,.13,steel,METAL);
}})};
