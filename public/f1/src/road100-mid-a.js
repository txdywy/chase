// 100% Hot Wheels 2002 boxed releases. Independent profiles from exact physical photos,
// not substitutes from their later RLC releases. Station distances in simulator metres.
// Front/rear fenders, radiator, exposed engine, woody tail, and Daytona/Willys clamshells
// are built as separate surfaces. Each part uses the existing adaptive mesh kit.
import {clubTools} from './roadclub.js?v=5';
import {blownV8} from './road22d.js?v=1';
const u=t=>Math.max(0,Math.min(1,t)),s=t=>u(t)**2*(3-2*u(t)),m=(a,b,t)=>a+(b-a)*t,Bu=(x,w)=>Math.exp(-((x/w)**2));
const P=o=>({fairing:.048,crisp:.008,clearance:.018,ownDoors:true,fan:28,columns:14,shoulder:[.085,.06],sill:.16,flare:[0,.5,.6],cuts:[[0,.05,.10,.16,.23,.31,.4,.49,.58,.67,.76,.85,.93,1],[0,.12,.24,.4,.56,.72,.86,1]],...o});
const cab=(a,b,c,d,base,roof,door,quarter,more={})=>({a,b,c,d,base,roof,door,quarter,crown:.035,round:.055,trim:.014,margin:[.95,.75],blend:.22,pull:[.055,.035,-.03,-.04],...more});
const SK=d=>d<1.12?.18:.53;
export const shapes={
 'hundred-54508':P({thin:true,front:.43,length:3.68,eye:.22,sill:.30,well:SK,shoulder:[.045,.038],arches:[[.008,-.24,0,1],[.435,.025,.0,.88]],
  body:[[0,.38,.38,.12],[.24,.37,.37,.20],[.42,.37,.37,.24],[.70,.38,.38,.23],[1.05,.40,.40,.25],[1.28,.51,.49,.43],[1.43,.91,.86,.55],[1.54,1.04,1.00,.61],[1.80,1.075,1.02,.62],[2.15,1.07,1.01,.63],[2.48,1.06,1.00,.63],[2.78,1.04,1.00,.60],[3.10,.96,.92,.58],[3.32,.86,.83,.55],[3.50,.69,.67,.50],[3.68,.60,.59,.44]],
  nose:[[.31,.02],[.37,0]],tail:[[.32,.10],[.45,.03],[.56,0],[.60,.035]],sweep:[.025,.075],
  roof:[[1.47,1.08],[1.50,1.31],[1.55,1.48],[1.64,1.57],[1.76,1.60],[2.05,1.60],[2.39,1.60],[2.56,1.58],[2.66,1.50],[2.73,1.33],[2.84,1.07]],
  cabin:cab(1.45,1.62,2.62,2.87,.59,.53,2.26,2.66,{round:.035,flat:true,closed:true,header:.16,margin:[.69,.60],drop:.10,trim:.023}),seat:2.02,trimming:['#1a1a19','#222221'],
  sideWidth(d,y,{w,t}){return w-.018*t*t+.011*Bu(y-.97,.055)*s((d-1.38)/.15);},
  hem:(d,o)=>Math.max(o,.30),floor:()=>.30}),
 'hundred-54509':P({front:.94,length:5.47,eye:.17,sill:.16,shoulder:[.145,.10],arches:[[.35,.005,0,1],[.018,-.27,0,1]],
  body:[[0,.64,.65,.85],[.07,.72,.74,.91],[.25,.80,.82,.94],[.58,.86,.89,.96],[.94,.90,.94,.96],[1.31,.91,.95,.96],[1.72,.94,.96,.95],[2.16,.94,.95,.95],[2.62,.92,.94,.96],[3.17,.90,.94,.97],[3.73,.88,.94,.97],[4.18,.87,.93,.97],[4.68,.85,.91,.96],[5.10,.82,.87,.92],[5.40,.75,.81,.87],[5.47,.72,.77,.82]],
  nose:[[.22,.13],[.32,.04],[.46,0],[.63,.014],[.78,.055]],tail:[[.26,.12],[.36,.02],[.56,0],[.76,.017]],
  sweep:[.155,.10],
  roof:[[1.83,.97],[1.97,1.15],[2.13,1.32],[2.30,1.41],[2.48,1.44],[3.20,1.44],[3.87,1.435],[4.22,1.416],[4.45,1.37],[4.65,1.20],[4.77,.94]],
  cabin:cab(1.78,2.34,4.40,4.79,.79,.72,3.12,4.08,{paint:'#5a2d21',cap:'#f2f0df',flat:true,chrome:true,margin:[.90,.86],round:.05}),seat:2.54,trimming:['#eae4cf','#ad8262'],
  sideWidth(d,y,{w,t}){const waist=s((d-1.0)/.3)*s((4.72-d)/.35);return w-.04*t*t+.020*Bu(y-.59,.15)*waist-.020*Bu(y-.875,.05);},
  bonnet(d,x,{yc,yh,f}){return m(yc,yh,f*f)+.018*Bu(x,.34)*s(d/.18)*s((1.72-d)/.35);},
  hem:(d,o)=>d>3.5&&d<4.53?.17:Math.max(.16,o),floor:()=>.17}),
 'hundred-54510':P({front:.79,length:4.54,eye:.22,sill:.13,shoulder:[.15,.10],sidewall:[.005,.005],clearance:.025,
  body:[[0,.43,.49,.70],[.065,.49,.55,.82],[.19,.55,.62,.89],[.43,.59,.73,.93],[.79,.64,.82,.94],[1.07,.70,.79,.94],[1.37,.73,.75,.91],[1.63,.76,.76,.88],[1.96,.78,.78,.86],[2.33,.78,.79,.86],[2.68,.78,.82,.88],[3.00,.80,.87,.93],[3.33,.82,.91,.95],[3.66,.85,.91,.94],[3.99,.89,.92,.93],[4.28,.89,.93,.91],[4.47,.89,.92,.89],[4.54,.89,.92,.85]],
  nose:[[.15,.22],[.23,.10],[.38,.020],[.48,0],[.55,.03],[.65,.16]],tail:[[.19,.10],[.35,.028],[.51,0],[.72,.0],[.89,.01]],
  sweep:[.23,.04],roof:[[1.72,.79],[1.93,.93],[2.18,1.11],[2.38,1.23],[2.59,1.25],[2.94,1.25],[3.19,1.21],[3.45,1.10],[3.72,.986],[3.98,.91]],
  cabin:cab(1.66,2.38,3.05,4.04,.69,.57,2.94,3.34,{margin:[.92,.74],round:.09,chrome:true,trim:.013,pull:[.19,.04,-.04,-.02]}),seat:2.58,trimming:['#17191c','#333638'],
  bonnet(d,x,{yc,yh,f}){return m(yc,yh,f*f)-.030*Bu(x-.48,.12)*s(d/.17)*s((1.35-d)/.20);},
  sideWidth(d,y,{w,t}){return w-.04*t*t-.045*Bu(y-.36,.20)*s((d-1.3)/.32)*s((3.1-d)/.40)+.008*Bu(y-.68,.07);}}),
 'hundred-54512':P({thin:true,front:.47,length:3.80,sill:.29,eye:.21,well:d=>d<1.05?.20:.53,shoulder:[.052,.044],arches:[[.01,-.24,0,1],[.414,.01,0,.93]],
  body:[[0,.40,.41,.27],[.18,.58,.54,.30],[.44,.66,.62,.33],[.73,.77,.73,.38],[1.03,.86,.83,.42],[1.29,.91,.89,.50],[1.52,.99,.97,.59],[1.79,1.03,1.01,.65],[2.13,1.035,1.01,.66],[2.52,1.03,.99,.66],[2.82,1.01,.96,.66],[3.12,.92,.88,.63],[3.38,.80,.80,.61],[3.61,.66,.64,.57],[3.80,.62,.60,.48]],
  nose:[[.26,.08],[.38,.02],[.55,0],[.66,.04]],tail:[[.30,.10],[.49,.022],[.60,0]],sweep:[.14,.06],
  roof:[[1.54,1.03],[1.58,1.27],[1.64,1.43],[1.76,1.51],[1.88,1.52],[2.20,1.52],[2.50,1.51],[2.66,1.47],[2.79,1.35],[2.92,1.04]],
  cabin:cab(1.52,1.72,2.66,2.96,.62,.55,2.37,2.70,{closed:true,flat:true,paint:'#151518',cap:'#151518',round:.035,header:.15,margin:[.72,.64],drop:.10,trim:.022}),seat:2.13,trimming:['#20201e','#1a1a19'],
  sideWidth(d,y,{w,t}){return w-.023*t*t+.010*Bu(y-.96,.03);},hem:(d,o)=>Math.max(o,.29),floor:()=>.29}),
 'hundred-54514':P({front:.64,length:4.02,sill:.32,eye:.24,shoulder:[.12,.09],clearance:.05,arches:[[.344,.04,0,.99],[.418,.035,0,.96]],
  body:[[0,.96,.64,.41],[.08,.98,.70,.53],[.23,1.02,.76,.65],[.43,1.05,.91,.79],[.64,1.09,1.04,.85],[.87,1.10,1.02,.84],[1.11,1.12,.99,.79],[1.35,1.12,1.07,.68],[1.61,1.13,1.09,.68],[1.91,1.12,1.08,.72],[2.25,1.11,1.09,.77],[2.55,1.10,1.105,.82],[2.92,1.085,1.12,.88],[3.18,1.03,1.09,.89],[3.44,.92,.98,.87],[3.70,.81,.88,.77],[3.91,.72,.78,.65],[4.02,.65,.68,.57]],
  nose:[[.38,.14],[.51,.04],[.74,0],[.87,.045],[.95,.115]],tail:[[.36,.13],[.53,.03],[.66,0],[.72,.03]],sweep:[.21,.12],
  roof:[[1.49,1.15],[1.53,1.39],[1.60,1.55],[1.76,1.64],[1.98,1.65],[2.21,1.65],[2.45,1.64],[2.64,1.61],[2.75,1.54],[2.94,1.29],[3.06,1.10]],
  cabin:cab(1.46,1.74,2.73,3.12,.66,.58,2.46,2.79,{closed:true,flat:true,paint:'#17171a',cap:'#17171a',round:.042,header:.15,margin:[.72,.70],drop:.10,trim:.022}),seat:2.1,trimming:['#e2d8c1','#bcb2a6'],
  bonnet(d,x,{yc,yh,f}){return m(yc,yh,f*f)+.024*Bu(x,.28)*s(d/.25)*s((1.25-d)/.22);},
  sideWidth(d,y,{w,t}){return w-.039*t*t+.018*Bu(y-.78,.12);},hem:(d,o)=>Math.max(.32,o),floor:()=>.32}),
 'hundred-54516':P({front:1.03,length:5.30,eye:.18,sill:.17,shoulder:[.10,.07],clearance:.018,
  body:[[0,.64,.66,.87],[.07,.73,.76,.91],[.22,.78,.81,.95],[.48,.83,.85,.96],[1.03,.89,.91,.97],[1.32,.92,.93,.97],[1.62,.945,.93,.965],[1.96,.95,.94,.96],[2.35,.95,.95,.96],[2.78,.957,.96,.975],[3.22,.965,.985,1.00],[3.66,.975,1.02,1.017],[4.00,.97,1.01,1.017],[4.36,.95,.98,1.015],[4.70,.90,.955,.99],[5.06,.86,.91,.96],[5.30,.84,.85,.89]],
  nose:[[.23,.10],[.36,.018],[.53,0],[.68,.012],[.77,.052]],tail:[[.28,.12],[.42,.025],[.64,0],[.80,.018]],sweep:[.08,.10],
  roof:[[1.92,1.00],[2.11,1.16],[2.32,1.32],[2.54,1.405],[2.77,1.44],[3.05,1.43],[3.35,1.39],[3.64,1.27],[3.92,1.10],[4.16,.99]],
  cabin:cab(1.86,2.56,3.34,4.23,.80,.62,3.12,3.57,{margin:[.92,.75],chrome:true,round:.075,pull:[.17,.05,-.065,-.04]}),seat:2.75,
  lid:{start:.10,end:1.67,half:d=>.68+.015*s(d/.5),c:'#171819',m:[.30,.06,.56]},trimming:['#17171a','#292b2c'],
  bonnet(d,x,{yc,yh,f}){return m(yc,yh,f*f)+.027*Bu(x,.31)*s(d/.20)*s((1.62-d)/.20);},
  sideWidth(d,y,{w,t}){return w-.046*t*t+.017*Bu(y-.75,.056)+.020*Bu(d-3.80,.43)*Bu(y-.82,.14);}}),
};
// Period-specific chrome Classix / whitewalls rather than generic modern race wheels.
const cc={count:5,width:.021,lip:.033,twist:0,dish:.028,polished:true,bright:true,hub:true,tone:'#bfc1c2',cap:'#d6d6d4',taper:[1.3,.95,1.10,1.4]};
export const wheels={
 'hundred-54508':{...cc,count:5,holes:[.116,.023,1.0],width:.025,dish:.040,front:{...cc,count:5,holes:[.093,.015,1.0],width:.018,dish:.014}},
 'hundred-54509':{...cc,count:8,holes:[.095,.006,1.0],wall:[.010,.097],dish:.012,front:{...cc,count:8,holes:[.095,.006,1.0],wall:[.010,.097],dish:.012}},
 'hundred-54510':{...cc,count:12,lace:true,width:.0058,dish:.017,front:{...cc,count:12,lace:true,width:.0058,dish:.010}},
 'hundred-54512':{...cc,count:5,width:.032,dish:.039,front:{...cc,count:5,width:.019,dish:.013}},
 'hundred-54514':{...cc,count:5,width:.031,dish:.035,front:{...cc,count:5,width:.021,dish:.012}},
 'hundred-54516':{...cc,count:5,width:.033,dish:.026,taper:[1.25,1.05,.98,1.15]}
};
export function features(kit,{graffiti=false,coupe1999=false}={}){
 const {C,CHROME,METAL,LENS,LIGHT,lin,steel,grid,range,tint,grille}=kit,tools=clubTools(kit);
 const ink=lin('#151519'),grey=lin('#45464a'),ice=lin('#e9e7dc'),red=lin('#b31b19'),chrom=steel,satin=C(.40,.07,.32),metal=C(.23,.45,.60),gleam=C(.23,.06,.85);
 const at=(ctx)=> (x,y,d)=>[x,y,ctx.dz(d)];
 const shellWindows=(ctx,windows,back=true)=>{const {g,G,S,hi,hero,far,twin,paint,PAINT,screen,pane,rail,bonnet}=ctx;if(far||!pane||!rail)return;
  const colour=S.cabin.paint?lin(S.cabin.paint):paint,mat=S.cabin.paint?C(.32,.02,.78):PAINT;
  // Mask the generic broad glass panes with painted stamped panels, retaining the specific small
  // two apertures. Window positions are measured cast stations, not a generic modern greenhouse.
  const bottom=d=>bonnet(d,S.cabin.base)[1]-.022,upper=d=>rail(d)[1]-.004;
  const patch=(d0,d1,low,high)=>{if(d1-d0<.006)return;grid(g,range(hi?7:3,t=>{const d=m(d0,d1,t),b=bottom(d),h=upper(d),l=Math.max(b,Math.min(h-.003,low(d))),r=Math.max(l+.002,Math.min(h,high(d)));return [l,r].map(y=>{const p=pane(d,y);p[0]+=.008;return p;});}),colour,mat,true);};
  twin(()=>{for(const [a,b,lo,up] of windows){patch(a,b,d=>bottom(d),()=>lo);patch(a,b,()=>up,d=>upper(d));}
   for(let j=1;j<windows.length;j++){const a=windows[j-1][1],b=windows[j][0];patch(a,b,d=>bottom(d),d=>upper(d));}
   if(back&&screen){const p=(t,u)=>{const v=screen(2,t,u);v[1]+=.008;v[2]+=.007;return v;};grid(g,range(hi?10:5,t=>range(hi?9:4,u=>p(m(.35,.66,t),u*.57))),lin('#080e10'),C(.14,.06,.80),true);
    grid(g,range(hi?8:4,t=>[p(m(.34,.67,t),.57),p(m(.34,.67,t),.61)]),chromeFrame,CHROME,true);}
  });
 };
 const chromeFrame=lin('#d0d0cd');
 const faceLamp=(ctx,x,y,r,back=false)=>{const p=(back?ctx.stern:ctx.prow)(x,y,.027),d=p[2]-ctx.dz(0);tools.shop(ctx).lamp([p[0],p[1],d],[.035,0,back?1:-1],r,{c:ice,m:LENS,out:.008,bucket:.018});};
 const bumper=(ctx,d,w,y,h,back=false)=>{const {g,dz,hi}=ctx;g.loft([[d-(back?.065:.018),w*.89],[d,w],[d+(back?.018:.065),w*.95]].map(([dd,ww])=>({z:dz(dd),w:ww,bot:y-h/2,top:y+h/2,e:5.8})),{seg:hi?20:10,sub:1,c:chrom,m:CHROME});};
 const sideSeam=(ctx,d0,d1,y0,y1)=>{if(!ctx.far)ctx.line(ctx.side,[[d0,y1],[d0+.03,y0],[d1,y0],[d1+.025,y1]],.005,tint(ctx.paint,.22),satin,.008,true);};
 // Trim follows the cast sheet, not the mathematical continuation of side().
 // Clip each polyline segment against both inflated wheel-arch circles. Keep
 // the individual surviving runs separate so no LOD chord bridges the opening.
 const archTrim=(ctx,path,width,c,mat,lift,centreOnly=false)=>{
  const {S,axles,line,side}=ctx,pad=width*1.35+.024;
  const circles=axles.map(([a,r],k)=>{
   const arch=S.arches?.[k];
   return [a,arch?r+arch[1]:r,Math.max(arch?.[0]??r+(S.clearance??.032),r)+pad];
  });
  for(let j=1;j<path.length;j++){
   const [d,y]=path[j-1],[e,z]=path[j],dx=e-d,dy=z-y,A=dx*dx+dy*dy;
   if(A<1e-10)continue;
   let ranges=[[0,1]];
   for(const [a,h,R] of circles){
    const x=d-a,Y=y-h,B=2*(x*dx+Y*dy),C=x*x+Y*Y-R*R,disc=B*B-4*A*C;
    if(disc<=0)continue;
    const lo=(-B-Math.sqrt(disc))/(2*A),hi=(-B+Math.sqrt(disc))/(2*A);
    ranges=ranges.flatMap(([l,r])=>hi<=l||lo>=r?[[l,r]]:[[l,Math.min(lo,r)],[Math.max(hi,l),r]].filter(([b,t])=>t-b>1e-5));
   }
   for(const [l,r] of ranges){
    const at=t=>[d+dx*t,y+dy*t];
    if(centreOnly&&(at((l+r)/2)[0]<=axles[0][0]||at((l+r)/2)[0]>=axles[1][0]))continue;
    line(side,[at(l),at(r)],width,c,mat,lift,true);
   }
  }
 };
 const radiator=(ctx,d,w,y0,y1)=>{const {g,hi,hero,dz,twin}=ctx,{rod,box,lamp}=tools.shop(ctx);const n=hero?14:hi?9:5;
  g.loft([{z:dz(d-.025),w,bot:y0,top:y1,e:3.2},{z:dz(d+.07),w:w*.96,bot:y0,top:y1,e:3.2}],{seg:hi?22:10,sub:1,c:coupe1999?ctx.paint:chrom,m:coupe1999?ctx.PAINT:CHROME});
  g.loft([{z:dz(d-.031),w:w-.027,bot:y0+.03,top:y1-.035,e:5},{z:dz(d-.026),w:w-.027,bot:y0+.03,top:y1-.035,e:5}],{seg:hi?20:10,sub:1,c:ink,m:grille});
  if(hi)for(let j=0;j<n;j++){const x=m(-w+.047,w-.047,j/(n-1));rod([[x,y0+.08,d-.041],[x,y1-.075,d-.041]],.008,chrom,CHROME,5);}
  twin(()=>{lamp([w+.19,y0+.29,d+.10],[.01,0,-1],.096,{c:ice,m:LENS,out:.013,bucket:.045});rod([[w+.02,y0+.22,d+.16],[w+.19,y0+.22,d+.13]],.024,chrom,CHROME,6);});
 };
 const fender=(ctx,ax,r,width,edge,cc=ctx.paint,reverse=false)=>{const {g,G,hi,hero,dz,PAINT,twin}=ctx,x0=edge-width/2;
  twin(()=>{const n=hero?32:hi?26:6;const one=(t,v)=>{const a=m(-.36,Math.PI+.21,t),rr=r+.032+.025*Math.sin(v*Math.PI),x=x0+width*(v-.5);return [x,Math.max(.24,r+rr*Math.sin(a)+.018*Math.sin(v*Math.PI)),dz(ax+rr*Math.cos(a))];};
    grid(g,range(n,t=>range(hi?9:3,v=>one(t,v))),cc,PAINT);
    grid(g,range(n,t=>[one(t,1),[one(t,1)[0]-.012,one(t,1)[1]-.042,one(t,1)[2]]]),cc,PAINT,true);
    grid(g,range(n,t=>[one(t,0),[one(t,0)[0]+.018,one(t,0)[1]-.030,one(t,0)[2]]]),ink,satin,true);
  });
 };
 const hotRod=(ctx,which)=>{const {g,G,S,paint,PAINT,hi,hero,close,far,twin,dz,side,bonnet,line}=ctx,{rod,box,drum}=tools.shop(ctx);
  const A=S.front+G.WB;
  radiator(ctx,which===32?.13:.22,which===32?.23:.26,.34,which===32?.99:.89);
  // Each fender spans only the rear tyre; skinny front wheels and axle stay exposed.
  fender(ctx,A,G.rR,G.wR+.045,G.trackR/2+G.wR/2+.037,paint);
  twin(()=>{rod([[.30,.34,.23],[.34,.34,1.35],[.46,.37,2.70],[.46,.40,A]],.041,chrom,CHROME,hi?9:5);
    rod([[.42,.32,G.S.front],[.63,.31,G.S.front+.015]],.027,chrom,CHROME,hi?8:5);
    rod([[.49,.34,.55],[.55,.58,.70],[.57,.34,.91]],.027,chrom,CHROME,hi?8:5);
    sideSeam(ctx,which===32?1.53:1.60,which===32?2.39:2.45,.42,.97);
    if(hi)line(side,[[1.43,.95],[2.32,.95],[2.78,.92]],.009,chrom,CHROME,.010,true);
    line(side,[[2.26,.88],[2.36,.88]],.009,chrom,CHROME,.014);
    const d=which===32?3.56:3.66;
    drum([.32,.66,d],'z',[[.047,-.013],[.051,.002],[.044,.016],[.001,.016]],chrom,CHROME,hi?14:8);
    drum([.32,.66,d+.017],'z',[[.039,0],[.001,.002]],red,LIGHT,hi?12:6);
  });
  if(which===32){if(coupe1999){
    box(0,.56,.92,.43,.33,.68,ink,metal);
    twin(()=>{g.loft([[.61,.19,.64,.75],[.69,.23,.68,.80],[1.16,.23,.68,.80],[1.23,.19,.64,.75]].map(([d,w,b,t])=>({x:.23,z:dz(d),w,bot:b,top:t,e:3.1})),{seg:hero?18:close?12:8,sub:1,c:chrom,m:CHROME});
      for(let j=0;j<(close?9:hi?5:3);j++){const d=.69+j*.46/((close?9:hi?5:3)-1);rod([[.14,.805,d],[.33,.805,d]],.008,chrom,CHROME,close?6:4);}
      for(let j=0;j<4;j++)rod([[.24,.77,.70+j*.13],[.43,.67,.74+j*.13]],.021,chrom,CHROME,close?9:5);});
    g.loft([[.65,.22,.75,.84],[.70,.28,.77,.88],[1.17,.28,.77,.88],[1.21,.22,.75,.84]].map(([d,w,b,t])=>({z:dz(d),w,bot:b,top:t,e:3.4})),{seg:close?18:8,sub:1,c:chrom,m:CHROME});
    for(const d of [.76,1.04]){g.lathe([0,.91,dz(d)],[[.080,0],[.080,.047],[.066,.125],[.071,.172],[.091,.200],[.093,.217],[.071,.224]],{axis:'y',segs:hero?20:hi?12:7,c:chrom,m:CHROME});g.lathe([0,1.135,dz(d)],[[.071,0],[.002,0]],{axis:'y',segs:hi?12:7,c:ink,m:satin});}
   }else blownV8(kit,ctx,tools,{D:.92,Y:.69,leads:[.010,.011,.012],belt:true});twin(()=>{for(let j=0;j<(hi?4:2);j++){const d=.68+j*.13;rod([[.34,.68,d],[.47,.52,d+.015],[.51,.29,d+.025],[.62,.25,d+.12]],.033,chrom,CHROME,hi?9:5);}rod([[.62,.25,.81],[.63,.25,1.79],[.63,.26,2.15]],.050,chrom,CHROME,hi?10:6);});}
  else {blownV8(kit,ctx,tools,{D:.93,Y:.78,leads:[.010,.011,.012],belt:true});twin(()=>{for(let j=0;j<(hi?4:2);j++){const d=.73+j*.14;rod([[.33,.69,d],[.46,.50,d+.03],[.55,.38,d+.06],[.65,.34,d+.12]],.032,chrom,CHROME,hi?8:5);}rod([[.65,.34,.85],[.68,.33,1.58],[.68,.34,1.87]],.039,chrom,CHROME,hi?10:5);});}
  shellWindows(ctx,which===32?[[1.66,2.22,1.15,1.42],[2.31,2.58,1.16,1.42]]:[[1.78,2.34,1.11,1.34],[2.41,2.63,1.11,1.34]]);
  if(hi&&!graffiti)for(let j=0;j<7;j++)for(const x of [-.38,-.18,.01,.19,.37]){const d=(which===32?2.86:3.00)+j*.055;line(bonnet,[[d,x],[d+.024,x]],.010,chrom,CHROME,.010,true);}
 };
 return {
 'hundred-54508':ctx=>hotRod(ctx,32),
 'hundred-54512':ctx=>hotRod(ctx,34),
 'hundred-54509'(ctx){const {g,hi,hero,twin,dz,paint,PAINT,bonnet,side,prow,stern,line,blob}=ctx,{rod,box,lamp}=tools.shop(ctx);
  blob(prow,[[-.01,.29,.57],[.29,.29,.60],[.58,.31,.61],[.69,.35,.58]],ink,grille,.021,{n:hi?20:10,across:4,r0:0,r1:.018,rim:[.021,chrom,CHROME,.015]});
  for(let j=-8;j<=8;j++)if(hi||j%2===0){let x=j*.073;line(prow,[[x,.30],[x,.59-.08*(x/.64)**2]],.018,chrom,CHROME,.045);}
  twin(()=>{lamp([.74,.743,.18],[.05,0,-1],.085,{c:ice,m:LENS,out:.018,bucket:.030});line(prow,[[.03,.23],[.62,.24],[.83,.29]],.045,chrom,CHROME,.023,true);
   archTrim(ctx,[[.43,.51],[1.25,.58],[1.98,.60],[2.52,.59],[3.03,.55],[3.27,.43]],.024,chrom,CHROME,.026);
   line(side,[[1.86,.92],[1.89,.42],[3.26,.42],[3.30,.92]],.006,tint(paint,.25),satin,.008,true);
   line(side,[[3.00,.86],[3.12,.86]],.014,chrom,CHROME,.020);line(side,[[4.38,.88],[4.51,.88]],.014,chrom,CHROME,.017);
   line(stern,[[.72,.52],[.74,.72]],.037,red,LIGHT,.019,true);line(stern,[[.0,.26],[.61,.26],[.84,.31]],.045,chrom,CHROME,.025,true);
  });
  bumper(ctx,.10,.83,.285,.13);bumper(ctx,5.43,.84,.285,.15,true);
  // sculpted brown rear deck, faux wood grain and the central projecting surfboard.
  const wood=lin('#75412b'),light=lin('#996246');
  grid(g,range(hi?14:6,t=>{const d=m(4.62,5.36,t);return range(hi?13:5,w=>{const p=ctx.bonnet(d,m(-.65,.65,w),.013);return p;});}),wood,gleam);
  if(hi)for(let j=0;j<11;j++)line(bonnet,[[4.64,-.62+j*.12],[5.33,-.62+j*.12]],.009,light,satin,.017,true);
  g.loft([[4.35,.13,.94,.99],[4.55,.19,.96,1.03],[4.95,.18,.99,1.06],[5.35,.135,1.01,1.07],[5.64,.015,1.035,1.06]].map(([d,w,y0,y1])=>({z:dz(d),w,bot:y0,top:y1,e:2.8})),{seg:hi?17:8,sub:1,c:wood,m:gleam});
  if(hi)rod([[0,1.04,4.39],[0,1.083,5.50]],.008,light,gleam,5);
 },
 'hundred-54510'(ctx){const {g,hi,hero,twin,dz,paint,PAINT,bonnet,side,prow,stern,line,blob}=ctx,{rod,box,lamp,drum}=tools.shop(ctx);
  blob(prow,[[-.016,.20,.44],[.19,.20,.45],[.40,.21,.43],[.48,.25,.42]],ink,grille,.025,{n:hi?22:10,across:4,r0:0,r1:.019,rim:[.014,chrom,CHROME,.019]});
  twin(()=>{const pod=(u,t,l)=>bonnet(.31+.196*u*Math.cos(t*6.283185),.659+.091*u*Math.sin(t*6.283185),l);
   grid(g,range(hi?25:12,t=>[pod(1,t,.008),pod(.89,t,.010)]),chrom,CHROME,true);
   grid(g,range(hi?25:12,t=>[pod(.012,t,.013),pod(.89,t,.012)]),lin('#d3d6d5'),LENS,true);
   if(hi)line((d,x,l)=>bonnet(d,x,l),[[.20,.58],[.32,.57],[.42,.61]],.006,lin('#a7b1b3'),METAL,.013,true);
   line(side,[[1.55,.73],[1.58,.37],[2.85,.37],[2.95,.77]],.006,tint(paint,.26),satin,.010,true);
   if(hi)line(prow,[[.11,.35],[.37,.35]],.006,grey,CHROME,.037,true);
   rod([[.76,.27,1.46],[.87,.26,2.22],[.88,.29,2.70]],.031,chrom,CHROME,hi?10:5);
   for(const y of [.63,.77]){drum([.68,y,4.53],'z',[[.051,-.015],[.055,.006],[.046,.02],[.001,.02]],chrom,CHROME,hi?12:7);drum([.68,y,4.555],'z',[[.043,0],[.001,.003]],red,LIGHT,hi?12:7);}
   line(stern,[[.52,.37],[.84,.39]],.022,chrom,CHROME,.019,true);
  });
  g.loft([[4.27,.87,.91,.94],[4.45,.89,.91,1.00],[4.56,.86,.90,1.030]].map(([d,w,y0,y1])=>({z:dz(d),w,bot:y0,top:y1,e:7})),{seg:hi?17:8,sub:1,c:paint,m:PAINT});
 },
 'hundred-54514'(ctx){const {g,hi,hero,twin,dz,paint,PAINT,bonnet,side,prow,stern,line,blob}=ctx,{rod,box,lamp,drum}=tools.shop(ctx);
  radiator(ctx,.032,.29,.47,1.063);
  twin(()=>{faceLamp(ctx,.61,.87,.089);
   line(side,[[1.46,1.08],[1.50,.43],[2.46,.42],[2.54,1.05]],.007,tint(paint,.24),satin,.01,true);
   line(side,[[2.25,.97],[2.40,.97]],.013,chrom,CHROME,.018);
   line(side,[[.25,.79],[.43,.93],[.64,1.03],[.89,.95],[1.12,.82]],.022,paint,PAINT,.016,true);
   for(let j=0;j<(hi?4:2);j++){const d=1.12+j*.105;rod([[.39,.66,d],[.56,.58,d+.05],[.72,.40,d+.095]],.026,chrom,CHROME,hi?8:5);}
   rod([[.43,.34,1.05],[.62,.36,1.60]],.032,chrom,CHROME,hi?8:5);
   drum([.45,.65,3.94],'z',[[.044,-.017],[.050,.005],[.042,.018],[.001,.018]],red,LIGHT,hi?13:7);
  });shellWindows(ctx,[[1.78,2.42,1.22,1.47],[2.49,2.71,1.22,1.47]]);
 },
 'hundred-54516'(ctx){const {g,hi,hero,twin,dz,paint,PAINT,bonnet,side,prow,stern,line,blob}=ctx,{rod,box,lamp}=tools.shop(ctx);
  blob(prow,[[-.02,.39,.66],[.25,.40,.69],[.58,.40,.69],[.83,.42,.65]],ink,grille,.022,{n:hi?22:10,across:4,r0:0,r1:.020,rim:[.012,chrom,CHROME,.022]});
  twin(()=>{for(const x of [.61,.78])faceLamp(ctx,x,.62,.070);
   for(let j=0;j<5;j++)line(prow,[[.015,.445+j*.037],[.52,.445+j*.037]],.006,chrom,CHROME,.031,true);
   line(prow,[[.01,.25],[.70,.25],[.87,.29]],.043,chrom,CHROME,.027,true);
   line(side,[[1.85,.94],[1.89,.35],[3.24,.35],[3.31,.95]],.006,tint(paint,.25),satin,.010,true);line(side,[[3.02,.88],[3.16,.88]],.012,chrom,CHROME,.018);
   archTrim(ctx,[[.43,.34],[4.82,.34]],.011,chrom,CHROME,.011,true);
   for(const x of [.43,.57,.71]){line(stern,[[x,.655],[x+.119,.655]],.067,chrom,CHROME,.036,true);line(stern,[[x+.009,.655],[x+.111,.655]],.043,red,LIGHT,.047,true);}
   line(stern,[[0,.30],[.74,.30],[.88,.35]],.04,chrom,CHROME,.026,true);
  });
  bumper(ctx,.075,.88,.265,.130);bumper(ctx,5.30,.89,.32,.145,true);
  g.loft([[.80,.30,.96,1.015],[.89,.34,.96,1.04],[1.24,.34,.96,1.04],[1.44,.28,.96,1.013]].map(([d,w,b,t])=>({z:dz(d),w,bot:b,top:t,e:5})),{seg:hi?16:8,sub:1,c:ink,m:satin});
 }
 };
}
export function openers(kit,more){
 const {carve,lid}=more,{C,CHROME,METAL,steel,grid,range,tint,lin}=kit,tools=clubTools(kit);
 const engine=(ctx,d,y,blown=false)=>{const {g,dz}=ctx,twin=fn=>kit.pair(g,fn),{box,rod,drum}=tools.shop(ctx),grey=lin('#46474b'),black=lin('#101113'),red=lin('#9a291b');if(blown){blownV8(kit,ctx,tools,{D:d,Y:y,leads:[.009,.009,.009],belt:true});return;}
  box(0,y-.08,d,.37,.28,.71,grey,METAL);
  twin(()=>{box(.24,y+.09,d,.23,.11,.58,steel,CHROME);for(let i=0;i<6;i++)box(.24,y+.147,d-.24+i*.088,.19,.008,.022,grey,METAL);rod([[.34,y+.01,d-.2],[.45,y-.15,d-.04],[.45,y-.22,d+.2]],.024,steel,CHROME,8);});
  box(0,y+.09,d,.26,.12,.42,red,C(.4,.2,.5));drum([0,y+.21,d],'y',[[.18,0],[.185,.035],[.176,.063],[.001,.063]],steel,CHROME,24);box(0,y-.01,d-.42,.48,.35,.05,black,C(.8));
 };
 const flipFront=(ctx,parts,end,hinge)=>{const {paint,PAINT}=ctx;
  carve(ctx,[{pick:(c,t)=>t<parts.cabin||t>=parts.features&&t<(ctx.frame??Infinity),cut:[[0,0,1,end]],hinge,back:(r,t)=>t<parts.cabin?[.012,tint(paint,.58),PAINT]:null}],kit);
 };
 return {
 // Packaged exact photos show complete nose/front wings tipping up toward the front.
 'hundred-54510'(ctx,parts){flipFront(ctx,parts,1.60,[7,0,.37,.09]);engine(ctx,.92,.33);},
 'hundred-54514'(ctx,parts){flipFront(ctx,parts,1.36,[7,0,.49,.12]);engine(ctx,.83,.58,true);const {box}=tools.shop(ctx);box(0,.49,.83,.36,.28,.57,lin('#a92117'),C(.32,.05,.72));},
 // Exact Torino package shows a rear-hinged bonnet, not doors or trunk.
 'hundred-54516'(ctx,parts){lid(ctx,parts,{outline:[[.0,.13],[.66,.15],[.70,1.60],[.64,1.72],[0,1.74]],hinge:[7,0,.94,1.70],floor:.35,narrow:.62,depth:.10,carry:([x,y,d],t)=>Math.abs(x)<.36&&d>.78&&d<1.46&&y>.96});engine(ctx,.91,.60);}
 };
}
export const pack={shapes,wheels,features,openers};
