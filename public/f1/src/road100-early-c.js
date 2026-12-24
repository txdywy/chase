// Six source-specific 100% Cool Collectibles castings.
// Distinct nose, roof, fender, opening hood geometry derived from actual toy references.
// Station coordinates in game metres, front = d0. No OEM mesh assets or runtime image requests.
import {clubTools} from './roadclub.js?v=5';
const u=t=>Math.max(0,Math.min(1,t)),s=t=>u(t)**2*(3-2*u(t)),m=(a,b,t)=>a+(b-a)*t,B=(v,w)=>Math.exp(-((v/w)**2));
const P=o=>({fairing:.059,crisp:.009,ownDoors:true,clearance:.038,fan:26,columns:15,shoulder:[.10,.075],sill:.15,flare:[0,.55,.65],well:.53,cuts:[[0,.035,.08,.14,.23,.32,.42,.52,.62,.72,.82,.90,.96,1],[0,.12,.25,.40,.55,.70,.86,1]],...o});
const cab=(a,b,c,d,base,roof,door,quarter,more={})=>({a,b,c,d,base,roof,door,quarter,crown:.034,round:.073,trim:.016,margin:[.92,.76],blend:.22,chrome:true,pull:[.11,.045,-.035,-.055],...more});
const open=(S,foot,top,wide,y,start,end,back,more={})=>({...S,cabin:{...cab(foot,top,end,end,wide,wide*.88,back,end),open:{foot:[foot,wide],top:[top,wide*.88,y],bow:.11,bare:true,plain:true,...more}},lid:{open:.31,start,end,half:d=>wide*.96*Math.sqrt(Math.max(.12,1-(Math.max(0,d-(end-.23))/.23)**2)),c:'#1d1e1b',m:[.5,.05,.4]},seat:back});
export const shapes={
 '100-olds-20283-blue-white':P({front:1.00,length:5.32,sill:.17,eye:.19,shoulder:[.11,.083],body:[
  [0,.75,.77,.86],[.07,.81,.84,.94],[.23,.88,.91,1.00],[.52,.92,.95,1.015],[1.00,.95,.97,1.01],[1.35,.96,.966,.992],[1.76,.973,.975,.973],[2.15,.98,.986,.960],[2.58,.98,.99,.960],[2.98,.974,.994,.971],[3.49,.967,1.005,.990],[3.92,.945,1.027,1.010],[4.18,.90,1.054,1.012],[4.56,.85,1.074,1.005],[4.91,.81,1.08,.96],[5.20,.78,1.052,.90],[5.32,.75,1.002,.85]],
  nose:[[.18,.125],[.26,.05],[.37,0],[.48,.01],[.59,.049],[.73,.049]],tail:[[.20,.07],[.32,.025],[.46,0],[.65,.018],[.81,.07]],sweep:[.16,.085],
  roof:[[1.88,.99],[2.04,1.11],[2.18,1.29],[2.41,1.39],[2.62,1.44],[2.90,1.44],[3.16,1.43],[3.41,1.37],[3.65,1.25],[3.93,1.09],[4.07,1.01]],
  cabin:cab(1.83,2.42,3.22,4.12,.78,.60,3.08,3.88,{pillarless:false,header:.115,margin:[.86,.69],round:.06,pull:[.17,.05,-.055,-.12],drop:.18}),seat:2.53,trimming:['#222323','#28292a'],
  bonnet(d,x,{yc,yh,f}){return m(yc,yh,f*f)+.016*B(x,.27)*s(d/.30)*s((1.82-d)/.42);},
  sideWidth(d,y,{w,t}){return w-.037*t*t-.021*B(d-2.7,.8)*B(y-.49,.18);}}),
 '100-superbird-20286-green':P({front:1.22,length:5.62,eye:.20,sill:.16,shoulder:[.092,.070],body:[
  [0,.46,.50,.64],[.08,.54,.58,.71],[.24,.63,.68,.82],[.53,.73,.78,.91],[.84,.78,.83,.969],[1.22,.83,.89,1.00],[1.50,.845,.897,.989],[1.86,.864,.900,.966],[2.20,.884,.909,.947],[2.65,.889,.914,.947],[3.00,.889,.922,.951],[3.38,.883,.935,.967],[3.83,.880,.946,.986],[4.32,.868,.945,.992],[4.73,.84,.926,.98],[5.08,.81,.89,.941],[5.38,.75,.839,.872],[5.62,.72,.78,.83]],
  nose:[[.19,.075],[.29,.025],[.40,0],[.50,.015],[.58,.045]],tail:[[.18,.10],[.30,.025],[.48,0],[.66,.045],[.74,.05]],sweep:[.13,.065],
  roof:[[1.86,.92],[2.07,1.07],[2.30,1.23],[2.53,1.34],[2.78,1.40],[3.06,1.40],[3.32,1.37],[3.58,1.28],[3.86,1.13],[4.17,.99],[4.37,.94]],
  cabin:cab(1.82,2.53,3.31,4.42,.76,.53,3.13,4.16,{pillarless:true,chrome:false,margin:[.88,.76],round:.07,pull:[.15,.06,-.05,-.10],drop:.16,header:.115,low:.36}),seat:2.74,trimming:['#20211f','#232521'],
  bonnet(d,x,{yc,yh,f}){return m(yc,yh,f*f)-.013*B(x-.40,.13)*s(d/.20)*s((1.82-d)/.35);},
  sideWidth(d,y,{w,t}){return w-.03*t*t-.023*B(d-2.62,.78)*B(y-.50,.20);}}),
 '100-firebird-22055-green':open(P({front:.87,length:4.81,eye:.17,sill:.18,shoulder:[.115,.083],body:[
  [0,.57,.60,.79],[.06,.62,.67,.87],[.20,.70,.74,.932],[.45,.755,.80,.956],[.87,.79,.84,.955],[1.16,.802,.84,.933],[1.48,.815,.83,.907],[1.78,.83,.835,.883],[2.15,.831,.838,.882],[2.54,.832,.84,.897],[2.93,.835,.86,.921],[3.26,.845,.90,.953],[3.67,.855,.93,.966],[4.03,.81,.91,.965],[4.40,.77,.867,.93],[4.69,.72,.815,.865],[4.81,.69,.78,.83]],
  nose:[[.18,.075],[.27,.035],[.43,0],[.53,.015],[.61,.045]],tail:[[.18,.08],[.30,.02],[.49,0],[.65,.014],[.74,.045]],sweep:[.11,.085],
  sideWidth(d,y,{w,t}){return w-.032*t*t+.018*B(d-3.67,.49)*B(y-.70,.12);},
  bonnet(d,x,{yc,yh,f}){return m(yc,yh,f*f)+.011*B(x,.19)*s(d/.25)*s((1.65-d)/.34);}}),1.70,2.04,.68,1.25,1.80,3.47,2.45),
 '100-corvette-c5-22056-silver':open(P({front:.91,length:4.52,eye:.18,sill:.13,shoulder:[.145,.10],body:[
  [0,.38,.46,.70],[.08,.46,.58,.81],[.22,.55,.68,.90],[.52,.60,.76,.94],[.91,.63,.81,.947],[1.17,.67,.79,.925],[1.48,.705,.76,.884],[1.76,.73,.755,.854],[2.07,.75,.76,.85],[2.39,.76,.768,.862],[2.70,.77,.79,.893],[3.02,.78,.82,.929],[3.36,.79,.838,.95],[3.54,.78,.84,.95],[3.83,.75,.83,.947],[4.17,.70,.795,.91],[4.40,.65,.75,.86],[4.52,.62,.72,.83]],
  nose:[[.13,.13],[.20,.06],[.31,0],[.42,.018],[.50,.075]],tail:[[.16,.10],[.27,.035],[.45,0],[.59,.022],[.70,.028]],sweep:[.20,.13],
  shoulderAt:d=>[.10+.095*B(d-.91,.63)+.065*B(d-3.54,.70),.07+.064*B(d-.91,.64)+.045*B(d-3.54,.67)],
  sideWidth(d,y,{w,t}){return w-.033*t*t-.074*B(d-2.05,.74)*B(y-.41,.24);},
  bonnet(d,x,{yc,yh,f}){return m(yc,yh,f*f)+.014*B(x,.25)*s(d/.18)*s((1.62-d)/.36);}}),1.68,2.20,.66,1.23,1.80,3.10,2.48,{bow:.145}),
 '100-ford-23399-lime':open(P({front:.82,length:4.85,eye:.18,sill:.17,shoulder:[.125,.095],body:[
  [0,.69,.56,.65],[.075,.76,.67,.755],[.22,.85,.81,.86],[.45,.92,.91,.935],[.82,.97,.95,.982],[1.13,.985,.93,.97],[1.43,1.01,.92,.938],[1.72,1.025,.92,.91],[2.03,.985,.935,.908],[2.38,.94,.94,.923],[2.78,.925,.945,.93],[3.12,.905,.95,.947],[3.47,.89,.95,.98],[3.90,.86,.94,1.0],[4.21,.79,.88,.96],[4.49,.70,.80,.91],[4.70,.60,.67,.78],[4.85,.54,.59,.68]],
  nose:[[.18,.155],[.27,.073],[.41,.01],[.53,0],[.64,.03],[.72,.052]],tail:[[.20,.10],[.31,.03],[.45,0],[.54,.025]],sweep:[.105,.14],
  shoulderAt:d=>[.10+.14*B(d-.82,.57)+.12*B(d-3.90,.75),.07+.12*B(d-.82,.60)+.10*B(d-3.90,.72)],
  sideWidth(d,y,{w,t}){return w-.03*t*t+.026*B(d-.82,.59)*B(y-.48,.20)+.021*B(d-3.90,.68)*B(y-.53,.21)-.028*B(d-2.45,.7)*B(y-.55,.20);},
  bonnet(d,x,{yc,yh,f,t}){const z=s((1.76-d)/.38)*s(d/.22),narrow=B(x,.36);return m(yc,yh,f*f)+.040*z*narrow-.055*z*(1-narrow);}}),1.73,2.06,.73,1.46,1.82,3.52,2.48,{bow:.046}),
 '100-corvette-c3-23401-yellow':P({front:1.13,length:4.77,eye:.18,sill:.14,shoulder:[.15,.105],body:[
  [0,.40,.47,.68],[.065,.48,.55,.78],[.22,.59,.65,.89],[.47,.67,.77,.95],[.80,.70,.86,.961],[1.13,.73,.92,.965],[1.41,.76,.887,.942],[1.72,.77,.81,.893],[2.01,.787,.796,.846],[2.35,.79,.80,.85],[2.68,.785,.83,.89],[3.03,.78,.882,.944],[3.38,.775,.93,.966],[3.74,.75,.94,.967],[4.10,.71,.86,.93],[4.42,.69,.79,.89],[4.66,.665,.72,.85],[4.77,.63,.69,.80]],
  nose:[[.14,.125],[.23,.065],[.37,0],[.47,.014],[.58,.065]],tail:[[.16,.09],[.27,.025],[.44,0],[.57,.005],[.69,.032]],sweep:[.22,.10],
  roof:[[1.83,.83],[2.02,.99],[2.21,1.17],[2.41,1.26],[2.64,1.29],[2.88,1.29],[3.12,1.26],[3.36,1.18],[3.62,1.05],[3.88,.91],[4.08,.86]],
  cabin:cab(1.79,2.38,3.04,4.12,.684,.46,2.98,3.20,{chrome:false,pillars:true,margin:[.83,.82],round:.065,pull:[.15,.06,-.04,-.07],drop:.16,header:.09}),seat:2.61,trimming:['#1d1e1f','#252627'],
  shoulderAt:d=>[.09+.10*B(d-1.13,.64)+.085*B(d-3.74,.72),.068+.079*B(d-1.13,.62)+.060*B(d-3.74,.70)],
  sideWidth(d,y,{w,t}){return w-.043*t*t-.102*B(d-2.21,.70)*B(y-.46,.21);},
  bonnet(d,x,{yc,yh,f}){return m(yc,yh,f*f)+.013*B(x,.22)*s(d/.20)*s((1.78-d)/.38);}})
};
// Chrome wheel hardware: exact white stamped hubs, slotted steel, redline mags,
// early C5 five spoke and the Ford/C3 cast intricate circular bright wheel faces.
const w=(count,width,more={})=>({count,width,lip:.023,twist:0,dish:.015,polished:true,bright:true,cap:'#d7d7d4',taper:[1.18,.92,1.08,1.24],...more});
export const wheels={
 '100-olds-20283-blue-white':w(5,.045,{holes:[.085,.009],tone:'#f7f6f1',cap:'#f6f4ed',dish:.004,polished:false,bright:false,matt:true,unpolished:true}),
 '100-superbird-20286-green':w(8,.020,{holes:[.090,.022,1.1],dish:.014}),
 '100-firebird-22055-green':w(5,.032,{dish:.010}),
 '100-corvette-c5-22056-silver':w(5,.022,{twist:.14,dish:.008}),
 '100-ford-23399-lime':w(12,.011,{holes:[.08,.009,1.0],dish:.011}),
 '100-corvette-c3-23401-yellow':w(10,.014,{holes:[.096,.012,1.05],dish:.016})
};
const hoodSpec={
 '100-olds-20283-blue-white':{outline:[[0,.10],[.46,.109],[.65,.20],[.70,.58],[.70,1.68],[.61,1.77],[0,1.78]],hinge:[7,0,.92,1.76],floor:.42,narrow:.60},
 '100-superbird-20286-green':{outline:[[0,.36],[.51,.38],[.65,.51],[.68,1.68],[.63,1.77],[0,1.80]],hinge:[7,0,.85,1.78],floor:.35,narrow:.59},
 '100-firebird-22055-green':{outline:[[0,.095],[.44,.095],[.61,.20],[.66,1.49],[.58,1.61],[0,1.63]],hinge:[7,0,.79,1.61],floor:.32,narrow:.56},
 '100-corvette-c5-22056-silver':{outline:[[0,.095],[.40,.12],[.58,.24],[.66,1.21],[.63,1.57],[.54,1.66],[0,1.69]],hinge:[7,0,.36,.12],floor:.27,narrow:.56},
 '100-ford-23399-lime':{outline:[[0,.04],[.30,.08],[.43,.30],[.46,.66],[.52,1.30],[.49,1.66],[0,1.70]],hinge:[7,0,.96,1.68],floor:.35,narrow:.42},
 '100-corvette-c3-23401-yellow':{outline:[[0,.37],[.42,.39],[.57,.51],[.63,1.55],[.57,1.71],[0,1.74]],hinge:[7,0,.40,.39],floor:.29,narrow:.53}
};
export function features(kit,{c5Seat=['#ded5b7','#a59d7e'],fordSeat=['#f0efe9','#5ca540']}={}){
 const {C,CHROME,METAL,LENS,LIGHT,lin,steel,grid,range,tint,grille}=kit,tools=clubTools(kit);
 const black=lin('#141617'),chrome=lin('#dededb'),ice=lin('#f4f1dc'),red=lin('#c32120'),amber=lin('#d58f29'),grey=lin('#7b7d7b'),rubber=C(.68),satin=C(.38,.08,.42),gloss=C(.20,.06,.87);
 const bar=(ctx,f,pts,w=.025,c=chrome,M=CHROME,lift=.020)=>ctx.line(f,pts,w,c,M,lift,true);
 const lamp=(ctx,x,y,r,rear=false,offset=.014)=>{const p=(rear?ctx.stern:ctx.prow)(x,y,.010);tools.shop(ctx).lamp([p[0],p[1],p[2]-ctx.G.z0],[.018,0,rear?1:-1],r,{c:rear?red:ice,m:rear?LIGHT:LENS,out:offset,bucket:.017});};
 const bumper=(ctx,d,w,y,h,back=false)=>ctx.g.loft([[d-(back?.060:.042),w*.85],[d,w],[d+(back?.022:.058),w*.95]].map(([q,ww])=>({z:ctx.dz(q),w:ww,bot:y-h/2,top:y+h/2,e:4.6})),{seg:ctx.hi?24:12,sub:1,c:chrome,m:CHROME});
 const seam=(ctx,a,b,y0,y1)=>{bar(ctx,ctx.side,[[a,y1],[a+.015,y0+.03],[b-.03,y0],[b,y1]],.004,tint(ctx.paint,.21),satin,.009);bar(ctx,ctx.side,[[b-.23,y1-.035],[b-.11,y1-.035]],.009,chrome,CHROME,.018);};
 const hoodSeam=ctx=>{const spec=hoodSpec[ctx.key],pts=spec.outline.map(([x,d])=>[d,x]);ctx.twin(()=>bar(ctx,ctx.bonnet,pts,.0035,tint(ctx.paint,.16),satin,.011));};
 const archTrim=(ctx,path,width,c=chrome,mat=CHROME,lift=.022)=>{
  const {S,axles}=ctx,pad=width*1.4+.026;for(let j=1;j<path.length;j++){const [d,y]=path[j-1],[e,v]=path[j],dx=e-d,dy=v-y,A=dx*dx+dy*dy;if(A<1e-9)continue;let runs=[[0,1]];
   for(const [k,[a,r]] of axles.entries()){const arch=S.arches?.[k],h=arch?r+arch[1]:r,R=Math.max(r,arch?.[0]??r+(S.clearance??.032))+pad,x=d-a,Y=y-h,b=2*(x*dx+Y*dy),cc=x*x+Y*Y-R*R,det=b*b-4*A*cc;if(det<=0)continue;const l=(-b-Math.sqrt(det))/(2*A),t=(-b+Math.sqrt(det))/(2*A);runs=runs.flatMap(([p,q])=>t<=p||l>=q?[[p,q]]:[[p,Math.min(l,q)],[Math.max(t,p),q]].filter(([b,e])=>e-b>1e-5));}
   for(const [l,r] of runs)bar(ctx,ctx.side,[[d+dx*l,y+dy*l],[d+dx*r,y+dy*r]],width,c,mat,lift);
  }
 };
 const grill=(ctx,x0,x1,y0,y1,count=4)=>ctx.twin(()=>{ctx.blob(ctx.prow,[[x0,y0,y1],[x1*.7,y0,y1],[x1,y0+.02,y1-.018]],black,grille,.019,{r0:.013,r1:.012,rim:[.012,chrome,CHROME,.009]});for(let j=0;j<(ctx.hi?count:Math.min(3,count));j++){const n=ctx.hi?count:Math.min(3,count),y=m(y0+.022,y1-.022,j/Math.max(1,n-1));bar(ctx,ctx.prow,[[x0+.011,y],[x1*.94,y]],.007,chrome,CHROME,.028);}});
 const fin=(ctx,rows,c=ctx.paint,M=ctx.PAINT)=>ctx.g.loft(rows.map(([d,x,w,bot,top])=>({z:ctx.dz(d),x,w,bot,top,e:2.4})),{seg:ctx.hi?14:8,sub:1,c,m:M});
 const panel=(ctx,f,p,c,M,l=.016)=>ctx.blob(f,p,c,M,l,{r0:.009,r1:.009,...(ctx.key==='100-corvette-c3-23401-yellow'&&!ctx.hi?{n:10,across:1}:{})});
 const screenFrame=(ctx,col,mat)=>{
  const {g,screen,twin,hi}=ctx;if(!screen)return;
  twin(()=>{const f=(t,u)=>screen(0,t,u);
   g.tube(range(hi?20:8,t=>f(1,t)),.013,.013,{sides:hi?8:5,c:col,m:mat,up:[0,1,0]});
   g.tube(range(hi?8:4,t=>f(t,1)),.018,.018,{sides:hi?8:5,c:col,m:mat,up:[1,0,0]});
   g.tube(range(hi?20:8,t=>f(0,t)),.012,.012,{sides:hi?8:5,c:col,m:mat,up:[0,1,0]});
  });
 };
 const seats=(ctx,{front,back=null,seatColor,baseColor,head=false,bench=false})=>{
  const {g,dz,twin,hi}=ctx,{box,rod}=tools.shop(ctx),soft=C(.55,.02,.25),c=lin(seatColor),base=lin(baseColor);
  const seat=(x,d,w=.43,h=.38)=>{
   g.loft([[d-.30,w*.42,.39,.48],[d-.22,w*.5,.39,.52],[d+.07,w*.5,.39,.50],[d+.18,w*.45,.39,.46]].map(([q,v,bot,top])=>({z:dz(q),x,w:v*2,bot,top,e:3.6})),{seg:hi?14:8,sub:1,c,m:soft});
   g.loft([[d+.06,w*.47,.46,.76+h*.20],[d+.17,w*.45,.44,.78+h*.22],[d+.245,w*.44,.44,.76+h*.19]].map(([q,v,bot,top])=>({z:dz(q),x,w:v*2,bot,top,e:3.3})),{seg:hi?16:8,sub:1,c,m:soft});
   if(head)box(x,.86,d+.22,w*.70,.16,.12,c,soft);
   if(hi)for(let k=-2;k<=2;k++)rod([[x+k*w*.145,.519,d-.20],[x+k*w*.145,.511,d+.05]],.004,base,soft,5);
  };
  box(0,.345,front+.15,ctx.S.cabin.base*1.80,.065,back===null?1.12:1.72,base,soft);
  if(bench){seat(0,front,ctx.S.cabin.base*1.60,.36);}else twin(()=>seat(.30,front,.43,.38));
  if(back!==null){box(0,.48,back-.13,ctx.S.cabin.base*1.70,.17,.40,c,soft);box(0,.68,back+.13,ctx.S.cabin.base*1.70,.40,.16,c,soft);}
  box(0,.67,ctx.S.cabin.a+.13,ctx.S.cabin.base*1.66,.20,.25,base,soft);
  if(hi){const d=ctx.S.cabin.a+.30,x=-.34,y=.78;rod([[x,.55,d-.14],[x,y,d]],.016,black,rubber,8);
   const stem=g.n,rim=(a,r)=>[x+r*Math.cos(a),y+r*Math.sin(a),dz(d+.37*r*Math.sin(a))];
   g.tube(range(28,t=>rim(t*Math.PI*2,.108)),.010,.010,{sides:6,c:base,m:soft,up:[0,0,1]});
   for(const a of [0,Math.PI,Math.PI*1.5])g.tube([rim(a,.006),rim(a,.098)],.009,.009,{sides:5,c:base,m:soft,up:[0,0,1]});
   box(x,y,d,.045,.045,.027,base,soft);
   for(let j=stem;j<g.n;j++){const k=j*17;g.v[k+13]=x;g.v[k+14]=y;g.v[k+15]=dz(d);g.v[k+16]=3;}
  }
 };
 return {
 '100-olds-20283-blue-white'(ctx){const {g,twin,prow,stern,side,bonnet,line,blob,hi}=ctx,{rod,box}=tools.shop(ctx);
  grill(ctx,0,.73,.30,.53,6);bumper(ctx,.06,.87,.235,.14);bumper(ctx,5.29,.86,.245,.13,true);
  twin(()=>{lamp(ctx,.76,.68,.096);bar(ctx,prow,[[.02,.30],[.56,.33],[.84,.38]],.039);bar(ctx,prow,[[.60,.42],[.81,.44]],.029);
   fin(ctx,[[3.85,.86,.035,.97,1.02],[4.24,.89,.052,.99,1.10],[4.66,.90,.046,.99,1.14],[5.05,.84,.035,.95,1.12],[5.30,.80,.022,.91,1.04]]);
   panel(ctx,stern,[[.76,.45,.64],[.84,.44,.65]],red,LIGHT,.016);
   // Exact dark #43 only has the rear-quarter chrome spear; it ends at the rear door edge.
   archTrim(ctx,[[3.10,.93],[3.57,.742],[3.77,.745],[5.21,.76]],.017);
   seam(ctx,1.88,3.10,.31,.88);bar(ctx,bonnet,[[.18,.54],[.25,.56],[.34,.55]],.010,chrome,CHROME,.017);
   // visible roll bars behind small side glass, not street passenger lounges.
   if(hi){rod([[.46,.54,2.93],[.46,1.18,2.93],[.38,1.32,2.93]],.023,black,rubber,7);rod([[.45,1.18,2.93],[.49,.61,3.92]],.021,black,rubber,7);rod([[.45,1.17,2.93],[.45,1.09,2.28]],.020,black,rubber,7);}
  });hoodSeam(ctx);
 },
 '100-superbird-20286-green'(ctx){const {g,twin,side,prow,stern,bonnet,line,blob,hi,hero,dz}=ctx,{rod,box}=tools.shop(ctx);
  // The sharply swept stock nose has two large rectangular black molded lamp overlays.
  twin(()=>{panel(ctx,prow,[[.10,.405,.558],[.40,.405,.558],[.60,.42,.53]],black,satin,.018);bar(ctx,prow,[[.14,.425],[.57,.425]],.005,grey,satin,.021);
   panel(ctx,stern,[[.45,.44,.59],[.76,.44,.59]],red,LIGHT,.019);bar(ctx,stern,[[.02,.27],[.81,.28]],.036);seam(ctx,1.83,3.19,.34,.84);bar(ctx,side,[[3.45,.68],[3.61,.68]],.015,ctx.paint,ctx.PAINT,.015);
   // Actual aero wing two thin, steep swept pylons and elevated transverse slab.
   fin(ctx,[[4.43,.83,.060,.927,.99],[4.55,.82,.074,.94,1.24],[4.68,.81,.075,1.10,1.47],[4.83,.79,.068,1.30,1.69],[4.96,.77,.056,1.54,1.75],[5.07,.76,.029,1.70,1.76]]);
   // Side exhaust joins the sill in the wheel-free central area.
   for(let j=0;j<2;j++)rod([[.64,.29,2.85+j*.12],[.83,.27,3.01+j*.12],[.93,.25,3.06+j*.12]],.029,chrome,CHROME,hi?10:6);
  });bumper(ctx,5.58,.82,.245,.11,true);
  // Driver side only: the original loose photo shows a small black window net.
  // The net stays on its own pane, never floats over the roof or mirrors to passenger side.
  if(hi&&ctx.pane){const at=(d,y)=>{const p=ctx.pane(d,y);p[0]=-p[0]+.019;return p;};
   for(let j=0;j<5;j++){const d=2.56+j*.105;g.tube([at(d,.96),at(d,1.24)],.010,.010,{sides:5,c:black,m:rubber,up:[1,0,0]});}
   for(let j=0;j<4;j++){const y=1.00+j*.065;g.tube([at(2.56,y),at(2.98,y)],.010,.010,{sides:4,c:black,m:rubber,up:[1,0,0]});}
  }
  // Full crossbar, thin profile with slightly cambered top.
  g.loft([[4.83,1.34,1.68,1.735],[4.91,1.61,1.70,1.76],[5.02,1.58,1.695,1.752],[5.10,1.35,1.68,1.714]].map(([d,w,bot,top])=>({z:dz(d),w,bot,top,e:6})),{seg:hi?22:10,sub:1,c:ctx.paint,m:ctx.PAINT});
  hoodSeam(ctx);
 },
 '100-firebird-22055-green'(ctx){const {g,twin,side,prow,stern,bonnet,hi}=ctx,{rod,box,drum}=tools.shop(ctx);
  grill(ctx,.035,.72,.31,.55,3);bumper(ctx,.055,.80,.235,.10);bumper(ctx,4.75,.78,.27,.11,true);
  twin(()=>{for(const x of [.53,.68])lamp(ctx,x,.49,.064);
   for(let j=0;j<2;j++)panel(ctx,stern,[[.38,.46+j*.09,.50+j*.09],[.73,.46+j*.09,.50+j*.09]],red,LIGHT,.025);
   seam(ctx,1.75,3.12,.34,.79);
   for(let j=0;j<3;j++)bar(ctx,side,[[3.22+j*.055,.62],[3.25+j*.055,.78]],.013,chrome,CHROME,.025);
   for(let j=0;j<4;j++)rod([[.62,.26,2.24+j*.21],[.84,.23,2.25+j*.21],[.91,.23,2.35+j*.21]],.034,chrome,CHROME,hi?12:7);
   // Hood's twin stamped ribs, attached to moving bonnet, not chassis.
   for(const [d0,d1] of [[.52,1.38],[.63,1.42]])bar(ctx,bonnet,[[d0,.31],[d1,.30]],.015,ctx.paint,ctx.PAINT,.018);
   const G=ctx.G;for(const [x,r,z,w,n,flag] of [[G.trackF/2,G.rF,G.zf,G.wF,ctx.spec.tyres.rimF,2],[G.trackR/2,G.rR,G.zr,G.wR,ctx.spec.tyres.rimR,1]]){
    g.lathe([x,r,z],[[r-.038,w*.5+.004],[r-.045,w*.5+.005]],{segs:hi?40:18,c:lin('#a6292c'),m:satin,e:[x,r,z,flag]});
   }
  });screenFrame(ctx,lin('#b5ad70'),gloss);seats(ctx,{front:2.38,back:3.23,seatColor:'#939558',baseColor:'#7e8048'});hoodSeam(ctx);
 },
 '100-corvette-c5-22056-silver'(ctx){const {g,twin,side,prow,stern,bonnet,hi}=ctx,{rod}=tools.shop(ctx);
  // Flip-up lamps molded shut. Outline in the front hood/wedge; unlike actual C3 no external grille slats.
  twin(()=>{panel(ctx,prow,[[.07,.20,.29],[.39,.20,.30],[.55,.21,.29]],black,grille,.016);
   panel(ctx,prow,[[.61,.25,.30],[.78,.27,.32]],amber,LENS,.023);bar(ctx,bonnet,[[.22,.40],[.32,.71],[.59,.72],[.65,.43],[.22,.40]],.0035,tint(ctx.paint,.22),satin,.012);
   seam(ctx,1.70,2.92,.30,.73);panel(ctx,side,[[1.53,.36,.56],[1.62,.34,.55],[1.82,.36,.49]],tint(ctx.paint,.38),satin,.014);
   for(const x of [.44,.68]){const p=ctx.stern(x,.52,.024);g.lathe(p,[[.090,0],[.085,.01],[.076,.013],[.001,.013]],{axis:'z',segs:hi?20:6,c:red,m:LIGHT});}
   for(const x of [.15,.28])rod([[x,.20,4.38],[x,.20,4.53]],.032,chrome,CHROME,hi?10:6);
  });screenFrame(ctx,black,rubber);seats(ctx,{front:2.40,seatColor:c5Seat[0],baseColor:c5Seat[1],head:true});hoodSeam(ctx);
 },
 '100-ford-23399-lime'(ctx){const {g,twin,side,prow,stern,bonnet,hi}=ctx,{box}=tools.shop(ctx);
  // 1947 Ford bulbous center section and separately rounded fender shoulders.
  // Actual 23399 front has three unbroken curved chrome grille blades. Long
  // straight chords sank into the curved die-cast nose; sample the true face
  // continuously, including the center, and leave the entire fascia fixed.
  const f=ctx.front,n=ctx.close?28:hi?14:10,edge=.555;
  grid(g,range(n,t=>{const x=(2*t-1)*edge,k=(x/edge)**2;return [f(x,.292+.027*k,.030),f(x,.470+.024*k,.030)];}),black,grille,true);
  for(let i=0;i<3;i++){
   const points=range(n,t=>{const x=(2*t-1)*edge,y=.31+i*.064+.026*(x/edge)**2;return f(x,y,.050);});
   g.tube(points,.015,.015,{sides:ctx.close?8:5,c:chrome,m:CHROME,up:[0,1,0]});
  }
  const bp=range(ctx.close?24:hi?12:10,t=>{const x=(2*t-1)*.705;return f(x,.212+.022*(x/.705)**2,.051);});
  g.tube(bp,.041,.027,{sides:ctx.close?10:6,c:chrome,m:CHROME,up:[0,1,0]});
  twin(()=>{lamp(ctx,.66,.59,.083);
   panel(ctx,stern,[[.61,.50,.60],[.71,.52,.62]],red,LIGHT,.019);seam(ctx,1.81,3.11,.34,.88);
   bar(ctx,side,[[1.75,.87],[1.95,.87],[2.46,.88],[3.30,.89]],.008,chrome,CHROME,.019);
  });bumper(ctx,4.80,.72,.23,.11,true);
  screenFrame(ctx,ctx.paint,ctx.PAINT);seats(ctx,{front:2.39,back:3.25,seatColor:fordSeat[0],baseColor:fordSeat[1],bench:true});hoodSeam(ctx);
 },
 '100-corvette-c3-23401-yellow'(ctx){const {g,twin,side,prow,stern,bonnet,hi}=ctx,{rod}=tools.shop(ctx);
  twin(()=>{if(hi)bar(ctx,bonnet,[[.20,.49],[.31,.72],[.57,.77],[.61,.49],[.20,.49]],.004,tint(ctx.paint,.18),satin,.011);
   panel(ctx,prow,[[.10,.21,.28],[.45,.21,.28],[.63,.25,.30]],black,grille,.016);
   panel(ctx,prow,[[.66,.31,.36],[.78,.31,.35]],amber,LENS,.018);seam(ctx,1.80,3.02,.33,.79);
   // Cross Fire intake scoop and black rocker below door only, no unsupported trim over wheel.
   panel(ctx,side,[[1.64,.36,.56],[1.72,.34,.55],[1.88,.37,.50]],tint(ctx.paint,.36),satin,.015);
   archTrim(ctx,[[1.57,.25],[3.18,.25]],.062,black,rubber,.019);
   for(const x of [.43,.67]){const p=ctx.stern(x,.51,.024);g.lathe(p,[[.078,0],[.075,.011],[.067,.014],[.001,.014]],{axis:'z',segs:hi?20:6,c:red,m:LIGHT});}
   for(const x of [.19,.34])rod([[x,.19,4.61],[x,.19,4.77]],.030,chrome,CHROME,hi?10:4);
  });if(hi)hoodSeam(ctx);
 }
 };
}
export function openers(kit,{lid}){
 const {C,CHROME,METAL,black,lin,steel,pair}=kit,tools=clubTools(kit);
 const engine=(ctx,spec)=>{const {box,rod,drum}=tools.shop(ctx),d=ctx.key.includes('ford')?.88:ctx.key.includes('c5')?.91:.94,base=spec.floor+.08,body=lin(ctx.key.includes('firebird')?'#427c9c':ctx.key.includes('olds')?'#4a835d':ctx.key.includes('superbird')?'#b85b2a':ctx.key.includes('c3')?'#b0302b':'#222526'),cover=ctx.key.includes('c5')?lin('#222526'):steel;
  const Y=Math.min(ctx.bonnet(d,0)[1]-.25,base+.24);
  box(0,base+.045,d,.40,.23,.62,body,METAL);
  pair(ctx.g,()=>{box(.22,Y+.015,d,.20,.12,.55,cover,ctx.key.includes('c5')?C(.38,.08,.35):CHROME);for(let j=0;j<5;j++)rod([[.15,Y+.062,d-.22+j*.103],[.29,Y+.062,d-.22+j*.103]],.005,steel,METAL,5);rod([[.31,Y-.015,d-.19],[.42,base+.015,d+.02],[.41,base-.025,d+.25]],.020,steel,CHROME,8);});
  box(0,Y+.085,d,.24,.09,.41,body,C(.4,.05,.46));
  if(ctx.key.includes('c5')||ctx.key.includes('c3'))box(0,Y+.137,d,.32,.034,.54,black,C(.38,.05,.62));
  else drum([0,Y+.15,d-.012],'y',[[.155,0],[.16,.027],[.148,.044],[.001,.044]],steel,CHROME,20);
  // The low sports-car noses sweep down sharply over the radiator.
  // Fit the actual box below the skin across its width and entire footprint;
  // a fixed full-height box used to poke through the narrow closed bonnet.
  const radD=.25,radW=.64,radL=.065,radTop=Math.min(...[radD-radL*.5,radD,radD+radL*.5].flatMap(z=>[0,.16,.32].map(x=>ctx.bonnet(z,x)[1])))-.048;
  const radBot=Math.max(.12,Math.min(base-.035,radTop-.15));
  box(0,(radBot+radTop)/2,radD,radW,radTop-radBot,radL,black,C(.65));
 };
 return Object.fromEntries(Object.entries(hoodSpec).map(([key,spec])=>[key,(ctx,parts)=>{
  const carry=([x,y,d])=>d>.45&&d<1.44&&Math.abs(x)<.48&&key==='100-firebird-22055-green'&&y>ctx.bonnet(d,x)[1]+.005;
  lid(ctx,parts,{...spec,from:spec.outline[0][1],depth:.052,carry,ribs:[[.018,[[.10,spec.outline[0][1]+.14],[.40,.56],[.42,1.25],[.13,spec.outline.at(-1)[1]-.12]]]]});
  engine(ctx,spec);
 }]));
}
export const pack={shapes,wheels,features,openers};
