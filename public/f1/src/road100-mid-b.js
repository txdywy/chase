// Six independently reconstructed 2002 100% castings. Profile coordinates are
// synthetic simulator metres derived from physical SKU photos, not CAD scans.
import {clubTools} from './roadclub.js?v=5';
const u=t=>Math.max(0,Math.min(1,t)),s=t=>u(t)**2*(3-2*u(t)),m=(a,b,t)=>a+(b-a)*t,B=(x,w)=>Math.exp(-((x/w)**2));
const P=o=>({fairing:.052,crisp:.014,clearance:.025,ownDoors:true,fan:28,columns:14,shoulder:[.085,.06],sill:.16,flare:[0,.5,.6],cuts:[[0,.05,.10,.16,.23,.31,.4,.49,.58,.67,.76,.85,.93,1],[0,.12,.24,.4,.56,.72,.86,1]],...o});
const cab=(a,b,c,d,base,roof,door,quarter,more={})=>({a,b,c,d,base,roof,door,quarter,crown:.035,round:.055,trim:.014,margin:[.95,.75],blend:.22,pull:[.055,.035,-.03,-.04],...more});
export const shapes={
 'hundred-54513':P({front:.82,length:4.30,eye:.18,sill:.12,clearance:.01,shoulder:[.045,.04],
  arches:[[.245,-.185,0,1],[.252,-.185,0,1]],
  body:[[0,1.065,1.065,.76],[.06,1.095,1.09,.82],[.21,1.10,1.09,.90],[.40,1.10,1.09,.92],[.82,1.10,1.09,.92],[1.40,1.10,1.09,.92],[2.20,1.10,1.09,.925],[3,1.10,1.09,.925],[3.56,1.10,1.09,.92],[4.03,1.095,1.08,.90],[4.21,1.08,1.075,.87],[4.30,1.065,1.065,.83]],
  nose:[[.14,.105],[.22,.045],[.35,.01],[.51,0],[.82,.014],[1.055,.055]],tail:[[.14,.075],[.32,.02],[.50,0],[.84,0],[1.065,.03]],sweep:[.20,.10],
  roof:[[.27,1.37],[.31,1.62],[.39,1.76],[.47,1.81],[.67,1.815],[1.60,1.815],[2.70,1.815],[3.73,1.81],[3.99,1.78],[4.08,1.64],[4.13,1.37]],
  cabin:cab(.14,.46,3.99,4.18,.855,.79,1.48,3.99,{flat:true,chrome:true,closed:true,crown:.035,round:.09,margin:[.97,.79],trim:.020,header:.23,drop:.035,paint:'#ef2b95',cap:'#f4f4ef',pull:[.15,.035,-.035,-.065],solo:true}),
  lid:{start:.22,end:4.07,half:d=>.77,open:.35},
  seat:1.04,trimming:['#1c1d21','#111216'],
  sideWidth(d,y,{w,t}){return w-.022*t*t+.013*B(y-1.055,.045)-.013*B(y-.13,.10);},
  hem:(d,o)=>Math.max(.12,o),floor:()=>.12}),
 'hundred-54515':P({front:.56,length:4.02,eye:.18,sill:.16,clearance:.025,shoulder:[.12,.08],
  body:[[0,.37,.39,.55],[.09,.49,.53,.64],[.27,.62,.66,.76],[.56,.79,.77,.83],[.79,.90,.82,.84],[1.03,.985,.82,.82],[1.24,1.00,.80,.78],[1.48,1.005,.83,.73],[1.76,.99,.83,.71],[2.30,.965,.81,.71],[2.72,.94,.83,.77],[3.05,.90,.84,.80],[3.21,.83,.83,.81],[3.51,.68,.70,.74],[3.77,.56,.57,.65],[3.96,.40,.42,.49],[4.02,.31,.34,.43]],
  nose:[[.20,.10],[.31,.035],[.47,0],[.61,.04]],tail:[[.22,.03],[.28,.015],[.38,0],[.50,.06]],sweep:[.24,.19],
  roof:[[.99,1.20],[1.16,1.39],[1.38,1.61],[1.64,1.75],[1.92,1.805],[2.18,1.80],[2.48,1.73],[2.75,1.57],[2.99,1.29],[3.22,.98],[3.42,.84]],
  cabin:cab(.97,1.61,2.55,3.43,.65,.49,2.14,2.94,{crown:.045,round:.14,chrome:true,margin:[.90,.70],trim:.019,pull:[.23,.075,-.075,-.11],drop:.04,low:.34}),seat:1.85,trimming:['#c31b2b','#8a121b',true],
  shoulderAt:d=>[.12,.08-.04*s((d-3.82)/.20)],
  sideWidth(d,y,{w,t,axles}){const f=Math.max(...axles.map(([a,r])=>B(d-a,.42)*B(y-.48,.32)));return w-.10*B(y-.55,.32)+.12*f-.04*t*t;},
  bonnet(d,x,{yc,yh,f}){return m(yc,yh,f*f)+.08*B(x,.32)*s(d/.22)*s((1.05-d)/.20);}}),
 'hundred-54518':P({front:.92,length:5.60,eye:.18,sill:.18,shoulder:[.075,.053],arches:[[.39,0,0,1],[.29,-.15,0,1]],
  body:[[0,.84,.85,.89],[.08,.86,.9,.95],[.24,.94,.92,1.00],[.66,.97,.95,1.01],[.92,.99,.95,1.005],[1.38,1.00,.96,1.00],[1.80,1.00,.96,.99],[2.22,.99,.96,.99],[2.76,.99,.96,.99],[3.26,.97,.97,1.00],[3.67,.97,.98,.99],[4.22,.96,.97,1.00],[4.56,.95,.96,1.015],[4.90,.95,.91,1.02],[5.20,.94,.87,.98],[5.45,.88,.82,.92],[5.60,.84,.78,.86]],
  nose:[[.20,.11],[.32,.02],[.47,0],[.65,.02],[.85,.03]],tail:[[.25,.10],[.36,0],[.58,.01],[.77,.035]],sweep:[.115,.08],
  roof:[[1.77,1.05],[2.02,1.27],[2.24,1.55],[2.42,1.725],[2.57,1.77],[2.90,1.775],[3.22,1.775],[3.48,1.73],[3.72,1.57],[3.96,1.37],[4.22,1.02]],
  cabin:cab(1.78,2.51,3.48,4.18,.81,.70,3.35,3.60,{paint:'#e9dfb9',cap:'#e9dfb9',matt:true,chrome:true,round:.075,margin:[.94,.78],pull:[.14,.05,-.03,-.05],low:.32,header:.17}),seat:2.54,trimming:['#be1823','#e0d4aa',true],
  sideWidth(d,y,{w,t}){return w-.045*t*t+.019*B(y-.73,.07);},hem:(d,o)=>Math.max(.18,o),floor:()=>.18}),
 'hundred-54524':P({front:.98,length:5.18,eye:.19,sill:.18,shoulder:[.10,.07],
  body:[[0,.65,.72,.86],[.08,.77,.80,.96],[.22,.86,.85,.99],[.56,.90,.91,1.01],[.98,.91,.96,1.00],[1.28,.94,.96,.99],[1.63,.96,.95,.98],[2.05,.97,.945,.965],[2.51,.97,.95,.96],[2.92,.975,.985,.98],[3.39,.98,1.02,1.015],[3.94,.98,1.025,1.025],[4.32,.96,.995,1.01],[4.65,.93,.97,.99],[4.96,.90,.91,.96],[5.18,.84,.84,.89]],
  nose:[[.25,.10],[.39,.015],[.60,0],[.79,.035]],tail:[[.25,.12],[.39,.02],[.66,0],[.85,.022]],sweep:[.13,.09],
  roof:[[1.77,1.00],[2.02,1.20],[2.26,1.44],[2.47,1.545],[2.69,1.555],[2.96,1.535],[3.20,1.45],[3.52,1.27],[3.77,1.12],[4.02,1.015]],
  cabin:cab(1.76,2.48,3.05,4.04,.79,.61,2.97,3.50,{chrome:true,margin:[.92,.77],round:.073,pull:[.18,.06,-.05,-.08]}),seat:2.60,trimming:['#15171c','#26272b'],
  lid:{start:.15,end:1.72,half:d=>.68+.026*s(d/.5),c:'#28239d',m:[.23,.045,1]},
  sideWidth(d,y,{w,t}){return w-.085*B(d-2.26,.77)*B(y-.64,.22)-.035*t*t+.025*B(d-3.85,.50)*B(y-.78,.20);}}),
 'hundred-54526':P({front:.74,length:4.59,eye:.16,sill:.14,shoulder:[.125,.085],
  body:[[0,.38,.43,.69],[.08,.52,.52,.83],[.24,.57,.59,.89],[.49,.66,.69,.92],[.74,.76,.77,.93],[.98,.79,.80,.89],[1.25,.80,.78,.85],[1.61,.80,.76,.82],[1.97,.79,.77,.82],[2.28,.79,.79,.87],[2.62,.80,.87,.94],[2.95,.80,.94,.99],[3.30,.83,.99,1.03],[3.61,.84,1.00,1.04],[3.93,.83,.96,1.01],[4.21,.79,.87,.94],[4.48,.75,.77,.83],[4.59,.72,.72,.77]],
  nose:[[.19,.17],[.29,.06],[.40,0],[.53,.07]],tail:[[.19,.08],[.33,.01],[.64,0]],sweep:[.36,.16],
  roof:[[1.69,.82],[1.94,1.01],[2.16,1.15],[2.37,1.185],[2.63,1.18],[2.91,1.12],[3.19,.99],[3.44,.89]],
  cabin:cab(1.67,2.19,2.80,3.48,.65,.49,2.60,3.01,{margin:[.85,.65],chrome:true,round:.07,pull:[.18,.035,-.03,-.05]}),seat:2.30,trimming:['#191a1d','#292a2b'],
  bonnet(d,x,{yc,yh,f}){return m(yc,yh,f*f)+.055*B(x,.30)*s(d/.20)*s((1.63-d)/.20);},
  sideWidth(d,y,{w,t}){return w-.065*B(d-1.95,.66)*B(y-.50,.20)-.025*t*t+.02*B(y-.75,.10);}}),
 'hundred-54536':P({front:1.15,length:4.29,eye:.16,sill:.25,thin:true,fan:10,columns:10,shoulder:[.045,.04],well:d=>Math.min(.20,.026+d*.31),arches:[[.008,-.22,0,1],[.008,-.25,0,1]],
  body:[[0,.26,.26,.035],[.16,.27,.27,.15],[.37,.32,.29,.27],[.63,.43,.38,.37],[.91,.55,.49,.42],[1.15,.58,.49,.48],[1.39,.60,.50,.52],[1.66,.61,.53,.60],[1.91,.63,.56,.68],[2.15,.66,.58,.72],[2.40,.71,.65,.76],[2.66,.76,.70,.80],[2.93,.79,.82,.67],[3.17,.80,.89,.61],[3.43,.82,.88,.60],[3.64,.77,.76,.57],[3.87,.67,.60,.51],[4.08,.52,.47,.43],[4.29,.42,.42,.39]],
  nose:[[.24,0],[.31,.04]],tail:[[.25,.04],[.41,0],[.53,.03]],sweep:[.04,.10],
  cabin:{a:2.40,b:2.43,c:2.46,d:2.49,base:.08,roof:.05,door:2.45,quarter:2.46,solo:true,open:{foot:[2.40,.001],top:[2.41,.001,.60],bow:0,bare:true,plain:true}},
  seat:2.85,trimming:['#171719','#19191c'],
  sideWidth(d,y,{w,t}){return Math.max(.04,w-.05*t*t-.022*B(d-1.15,.40));},hem:(d,o)=>Math.max(.24,o),floor:()=>.24}),
};
const cc={count:5,width:.028,lip:.029,twist:0,dish:.030,polished:true,bright:true,hub:true,tone:'#c3c6c8',cap:'#d6d6d4',taper:[1.2,.98,1.08,1.35]};
export const wheels={
 'hundred-54513':{...cc,front:{...cc,dish:.016}},
 'hundred-54515':{...cc,holes:[.085,.022,1],width:.017,dish:.014},
 'hundred-54518':{...cc,count:16,lace:true,wall:[.012,.096],width:.005,dish:.010},
 'hundred-54524':{...cc,width:.034,dish:.022},
 'hundred-54526':{...cc,width:.037,dish:.041,front:{...cc,dish:.014,width:.023}},
 'hundred-54536':{...cc,count:14,lace:true,width:.008,dish:.027,front:{...cc,count:12,lace:true,width:.008,dish:.017}},
};
export function features(kit,{eldoradoRoof=null,eldoradoRefined=false}={}){
 const {C,CHROME,METAL,GLASS,LENS,LIGHT,lin,steel,grid,range,tint,grille}=kit,{shop,letters}=clubTools(kit);
 const black=lin('#111216'),white=lin('#f4f4ef'),pink=lin('#ef2b95'),red=lin('#d22027'),amber=lin('#ef8d20'),satin=C(.44,.07,.32),metal=C(.34,.45,.58);
 const lamp=(ctx,x,y,r,rear=false,lift=.017)=>{const p=(rear?ctx.stern:ctx.prow)(x,y,lift);shop(ctx).lamp([p[0],p[1],p[2]-ctx.G.z0],[.06,0,rear?1:-1],r,{c:rear?red:white,m:rear?LIGHT:LENS,out:.009,bucket:.013});};
 const band=(ctx,face,rows,c,mat,lift=.006)=>{
  // Sample the actual curved fascia in both axes. A single tall chord between
  // endpoints sinks behind the bulging body and leaves broken chrome/paint.
  const rr=rows.flatMap((p,j)=>j?range(Math.max(1,Math.ceil(Math.abs(p[0]-rows[j-1][0])/(ctx.hero?.065:ctx.close?.12:ctx.hi?.20:.32))),t=>p.map((v,k)=>m(rows[j-1][k],v,t))).slice(1):[p]);
  grid(ctx.g,rr.map(([x,a,b])=>range(ctx.hero?7:ctx.close?4:ctx.hi?3:2,t=>face(x,m(a,b,t),lift))),c,mat,true);
 };
 const thin=(ctx,a,b,y,w=.009)=>ctx.line(ctx.side,[[a,y],[b,y]],w,steel,CHROME,.010,true);
 const bumper=(ctx,face,y,w,h)=>ctx.twin(()=>ctx.line(face,[[0,y],[w*.65,y],[w,y+.04]],h,steel,CHROME,.025,true));
 const seam=(ctx,d0,d1,y0,y1)=>ctx.line(ctx.side,[[d0,y1],[d0+.02,y0],[d1,y0],[d1+.02,y1]],.005,tint(ctx.paint,.23),satin,.008,true);
 const square=(ctx,face,x,y,w,h,c,mat,lift=.008)=>band(ctx,face,[[x-w/2,y-h/2,y+h/2],[x+w/2,y-h/2,y+h/2]],c,mat,lift);
 // Clone the curved pane's own surface; only its visible opening is left
 // unmasked. Period split/oval glass sits within a broad pressed metal roof.
 const windowMask=(ctx,apertures,col,mat,front,rear)=>{const {g,pane,rail,screen,bonnet,S,hi,close,hero,twin}=ctx;
  if(!pane||!rail||!screen)return;
  twin(()=>{
   const points=range(hero?48:close?28:hi?18:10,t=>m(S.cabin.a+.13,Math.min(S.cabin.d-.13,S.cabin.quarter+.03),t)),lower=d=>bonnet(d,S.cabin.base)[1]-.023,upper=d=>rail(d)[1]-.001;
   for(const edge of [0,1])grid(g,points.map(d=>{
    const lo=lower(d),up=Math.max(lo+.001,upper(d)),win=apertures.find(w=>d>=w[0]&&d<=w[1]);let a=lo,b=up;
    if(win){const [d0,d1,y0,y1,e=.5]=win,t=u((d-d0)/(d1-d0)),q=Math.max(0,1-(2*t-1)**2)**e;const low=Math.max(lo,m((y0+y1)/2,y0,q)),high=Math.min(up,m((y0+y1)/2,y1,q));if(edge===0)b=Math.max(lo,low);else a=Math.min(up,Math.max(low,high));}
    else if(edge===1)a=up-.001;
    return range(hero?5:close?3:hi?2:1,t=>{const p=pane(d,m(a,b,t));p[0]+=.008;return p;});
   }),col,mat,true);
   for(const [k,ap] of [[0,front],[2,rear]])if(ap){const [t0,t1,um]=ap;
    const panel=(a,b,l,r)=>grid(g,range(hero?12:close?8:hi?5:3,t=>range(hero?14:close?8:hi?6:3,u=>{const q=screen(k,m(a,b,t),m(l,r,u));return [q[0]+.003,q[1]+.010,q[2]+(k===0?-.010:.010)];})),col,mat,false);
    panel(0,t0,0,1);panel(t1,1,0,1);panel(t0,t1,um,1);
   }
  });
 };
 const engine=(ctx,d,y,x=0,flat=false)=>{const {box,rod,drum}=shop(ctx);
  box(x,y,d,flat?.55:.45,.21,.58,steel,METAL);for(const sign of [-1,1]){
   box(x+sign*.21,y+.14,d,.20,.115,.43,steel,CHROME);
   if(ctx.hi)for(let k=0;k<5;k++)box(x+sign*.21,y+.203,d-.19+k*.088,.18,.01,.021,black,metal);
   for(let k=0;k<(ctx.hi?4:2);k++){const z=d-.19+k*(ctx.hi?.125:.28);rod([[x+sign*.19,y+.04,z],[x+sign*.29,y-.06,z+.03],[x+sign*.31,y-.15,z+.08]],.023,steel,CHROME,ctx.hi?8:5);}
  }
  if(flat){drum([x,y+.14,d+.22],'z',[[.12,-.11],[.12,.04],[.075,.055],[.001,.060]],steel,CHROME,ctx.hi?20:10);drum([x,y-.01,d+.32],'z',[[.065,-.035],[.065,.025],[.001,.03]],steel,CHROME,ctx.hi?16:8);}
  else{box(x,y+.17,d,.30,.09,.43,black,metal);for(let k=0;k<4;k++)drum([x,y+.245,d-.14+k*.095],'y',[[.045,-.016],[.045,.035],[.036,.041],[.001,.04]],steel,CHROME,ctx.hi?16:7);}
 };
 return {
 'hundred-54513'(ctx){const {g,G,S,hi,hero,twin,side,prow,stern,paint,PAINT,pane,rail,screen,bonnet,line,dz}=ctx,{rod,box,drum}=shop(ctx);
  // Pink front nose with a white tapered V, separate chrome lamp bowls.
  const v=x=>.24+.79*Math.pow(Math.abs(x)/.79,.86);
  twin(()=>{band(ctx,prow,range(hi?20:8,t=>{const x=t*.79;return [x,Math.min(1.05,v(x)),1.065]}),white,C(.28,.03,.76),.053);
   lamp(ctx,.51,.50,.093);lamp(ctx,.70,.72,.035);line(prow,[[.04,1.06],[.77,1.06]],.027,white,C(.33,.025,.8),.018,true);
   line(side,[[.24,1.055],[4.07,1.055]],.028,white,C(.32,.01,.8),.016,true);
   seam(ctx,.52,1.45,.17,1.035);seam(ctx,1.52,2.50,.17,1.03);seam(ctx,2.53,3.47,.17,1.03);
   for(const d of [1.23,2.22,2.63])line(side,[[d,.80],[d+.13,.80]],.010,steel,CHROME,.015,true);
   for(let j=0;j<(hi?7:4);j++)line(side,[[3.71,.55+j*.045],[4.13,.55+j*.045]],.007,tint(white,.45),satin,.013,true);
   square(ctx,stern,.65,.30,.078,.10,red,LIGHT,.014);square(ctx,stern,.52,.75,.13,.075,black,satin,.014);
   rod([[.11,.18,4.12],[.11,.16,4.37]],.025,steel,CHROME,hi?10:5);
  });
  drum([0,.65,-.04],'z',[[.122,.005],[.122,-.025],[.101,-.027],[.101,-.02]],steel,CHROME,hi?25:12);
  const p=prow(0,.65,.043);grid(g,range(hi?22:10,t=>{const a=t*6.283185;return [[p[0],p[1],p[2]],[p[0]+.098*Math.cos(a),p[1]+.098*Math.sin(a),p[2]]];}),white,LENS,true);
  let P=(x,y)=>prow(x,y,.086);for(const [a,b] of [[[-.085,.696],[0,.635]],[[-.044,.696],[0,.635]],[[.085,.696],[0,.635]],[[-.088,.665],[-.048,.587]],[[-.048,.587],[0,.650]],[[0,.650],[.048,.587]],[[.048,.587],[.088,.665]]])line(P,[a,b],.007,steel,CHROME,0,true);
  square(ctx,stern,0,.32,.273,.130,lin('#073a88'),C(.35,.025,.95),.016);if(hi)letters(g,(x,y,l)=>stern(x,y,l+.026),'BUS',0,.32,.21,.068,lin('#e9d32b'),C(.25,.04,.92));
  // Rear body is completely opaque; cab only has the front window on each side.
  // Fill opaque panel from belt to actual roof rail, with seams through upper shell.
  if(pane&&rail){twin(()=>{
   const upper=d=>rail(d)[1]-.002,lower=d=>bonnet(d,S.cabin.base)[1]-.026;
   const fill=(a,b,col,mat)=>grid(g,range(hi?18:8,t=>{const d=m(a,b,t);return [lower(d),upper(d)].map(y=>{const p=pane(d,y);p[0]+=.009;return p;});}),col,mat,true);
   fill(1.47,4.16,white,PAINT);
   for(const d of [1.49,2.50,3.48])rod([pane(d,lower(d)),pane(d,Math.max(lower(d),upper(d)-.19))].map(p=>[p[0]+.014,p[1],p[2]-G.z0]),.006,tint(paint,.55),satin,5);
   grid(g,range(hi?32:12,t=>{const d=m(.27,4.16,t),h=upper(d);return [Math.max(lower(d),h-.19),h+.006].map(y=>{const p=pane(d,y);p[0]+=.019;return p;});}),white,C(.30,.02,.73),true);
   });}
  // Split front windscreen, upper glass centre mullion (part of the opening shell).
  if(screen){grid(g,range(hi?10:5,t=>[-.022,.022].map(x=>{const q=screen(0,t,.001);return [x,q[1]+.007,q[2]-.007];})),pink,C(.25,.03,.84),true);twin(()=>grid(g,range(hi?6:3,t=>range(hi?16:7,u=>{const q=screen(0,m(.77,1,t),u);return [q[0],q[1]+.010,q[2]-.012];})),white,C(.30,.02,.73),true));}
  // The center deck is a recessed fixed tray at all LODs. Seats and motor are
  // genuine lower-chassis fittings: exclude this range from exterior carving.
  ctx.frame=g.i.length;
  box(0,.35,2.15,1.42,.055,3.55,black,satin);
  box(0,.49,2.44,.18,.12,2.31,black,satin);
  for(const x of [-.40,.40]){
   box(x,.63,1.02,.53,.20,.46,black,satin);box(x,.86,1.27,.50,.35,.13,black,satin);
   rod([[x,.50,.85],[x,.59,.96]],.027,steel,CHROME,hi?7:4);
  }
  box(0,.86,.40,1.32,.14,.24,black,satin);
  rod([[-.36,.62,.36],[-.36,.98,.65]],.023,steel,CHROME,hi?8:4);
  const steeringAt=g.n;
  drum([-.36,.98,.65],'z',[[.14,-.008],[.14,.008],[.106,.008],[.106,-.006]],black,satin,hi?28:13);
  rod([[-.50,.98,.65],[-.22,.98,.65]],.012,steel,CHROME,5);rod([[-.36,.86,.65],[-.36,.98,.65]],.009,steel,CHROME,5);
  for(let k=steeringAt*17;k<g.n*17;k+=17){g.v[k+13]=-.36;g.v[k+14]=.98;g.v[k+15]=dz(.65);g.v[k+16]=3;}
  box(0,.63,3.12,1.36,.41,.12,black,satin);engine(ctx,3.66,.54,0,true);
 },
 'hundred-54515'(ctx){const {g,hi,twin,side,bonnet,line,stern,prow,dz}=ctx,{rod,box,drum,lamp:light}=shop(ctx);
  windowMask(ctx,[[1.16,2.12,1.10,1.58],[2.16,2.97,1.10,1.56]],lin('#175cae'),C(.36,.05,.68),[.13,.68,.82],[.30,.78,.80]);
  twin(()=>{const p=bonnet(.37,.57,.02);light([p[0],p[1],p[2]-ctx.G.z0],[.16,.42,-.9],.108,{c:white,m:LENS,bucket:.015,out:.013});
   band(ctx,ctx.front,range(hi?10:5,t=>{const x=t*.46;return [x,.21,.46]}),lin('#eccf15'),C(.30,.03,.72),.012);
   const q=bonnet(.17,.37,.014);light([q[0],q[1],q[2]-ctx.G.z0],[.12,.3,-.9],.035,{c:amber,m:LENS,bucket:.007});
   seam(ctx,1.38,2.65,.27,.81);thin(ctx,1.36,2.77,.77,.010);thin(ctx,2.32,2.48,.72,.012);
   // Rocker/running boards stop before both tyre envelopes.
   const [[af,rf],[ar,rr]]=ctx.axles;rod([[.69,.20,af+rf+.06],[.72,.18,1.75],[.72,.18,2.45],[.70,.20,ar-rr-.06]],.032,black,satin,hi?8:5);
   const v=stern(.47,.45,.022);light([v[0],v[1],v[2]-ctx.G.z0],[.18,.12,1],.060,{c:red,m:LIGHT,out:.008,bucket:.013});
  });
  if(hi)for(let i=0;i<9;i++)line(bonnet,[[3.24,-.275+i*.069],[3.40,-.275+i*.069]],.004,black,satin,.013,true);
  square(ctx,stern,0,.455,.25,.10,white,satin,.025);if(hi)letters(g,(x,y,l)=>stern(x,y,l+.03),'HOT',0,.455,.185,.06,black,satin);
  rod([[0,.20,3.78],[0,.19,4.15]],.036,steel,CHROME,hi?12:6);
 },
 'hundred-54518'(ctx){const {g,hi,twin,side,bonnet,line,stern,prow,dz,paint,PAINT}=ctx,{rod,box,drum}=shop(ctx);
  windowMask(ctx,eldoradoRefined?[[2.09,3.46,1.02,1.42,.23]]:[[2.09,3.46,1.055,1.59,.23]],lin(eldoradoRoof??'#e7dab3'),C(.44,.04,.45),[.08,.74,.89],[.36,.70,.73]);
  band(ctx,prow,[[-.87,.34,.67],[-.63,.30,.69],[0,.29,.69],[.63,.30,.69],[.87,.34,.67]],black,grille,.012);
  twin(()=>{lamp(ctx,.78,.775,.083);lamp(ctx,.63,.775,.074);
   for(let i=0;i<(hi?10:5);i++)line(prow,[[.045+i*.076,.35],[.045+i*.076,.63]],.010,steel,CHROME,.028,true);
   seam(ctx,1.89,3.43,.29,.94);thin(ctx,3.11,3.25,.84,.014);
   // Lower side chrome stays on metal; curved sweep up and over the skirted rear arch.
   line(side,[[1.38,.285],[2.80,.29],[3.64,.32],[3.83,.47],[4.10,.59],[4.38,.60],[4.66,.55],[4.86,.40],[5.32,.36]],.012,steel,CHROME,.014,true);
   // Molded twin tapered tailfin crests rising toward rear edge, lower base skin intact.
   const fin=eldoradoRefined?[[4.05,.83,.96,.99,.024],[4.28,.85,.96,1.02,.033],[4.58,.87,.95,1.07,.035],[4.88,.88,.92,1.11,.032],[5.16,.87,.86,1.14,.027],[5.38,.83,.82,1.18,.018],[5.55,.78,.81,1.12,.006]]:[[4.05,.83,.96,1.00,.030],[4.28,.85,.96,1.07,.048],[4.58,.87,.95,1.15,.048],[4.88,.88,.92,1.25,.043],[5.16,.87,.86,1.28,.039],[5.38,.83,.82,1.26,.025],[5.55,.78,.81,1.18,.008]];
   g.loft(fin.map(([d,x,b,t,w])=>({z:dz(d),x,w,bot:b,top:t,e:2.8})),{seg:hi?12:5,sub:1,c:paint,m:PAINT});
   square(ctx,stern,.66,.39,.42,.19,steel,CHROME,.025);for(const x of [.59,.78]){const p=stern(x,.39,.05);drum([p[0],p[1],p[2]-ctx.G.z0],'z',[[.063,-.005],[.063,.013],[.001,.016]],red,LIGHT,hi?12:6);}
  });
  bumper(ctx,prow,.27,.89,.044);bumper(ctx,stern,.27,.91,.040);
  square(ctx,stern,0,.35,.31,.18,black,satin,.021);square(ctx,stern,0,.35,.275,.145,steel,CHROME,.025);if(hi){line(bonnet,[[4.68,-.09],[4.79,0],[4.68,.09]],.006,steel,CHROME,.013,true);}
 },
 'hundred-54524'(ctx){const {g,hi,twin,side,bonnet,line,stern,prow,dz}=ctx,{rod,box,drum}=shop(ctx);
  band(ctx,prow,[[-.90,.38,.68],[-.69,.365,.69],[0,.36,.69],[.69,.365,.69],[.90,.38,.68]],steel,CHROME,.033);
  band(ctx,stern,[[-.89,.43,.71],[0,.43,.71],[.89,.43,.71]],steel,CHROME,.035);
  twin(()=>{band(ctx,prow,[[.08,.42,.65],[.54,.42,.66]],black,grille,.052);
   for(const y of [.421,.661])line(prow,[[.07,y],[.54,y]],.018,steel,CHROME,.031,true);
   for(const x of [.66,.81])lamp(ctx,x,.54,.071,false,.062);
   square(ctx,prow,.70,.28,.19,.06,amber,LENS,.019);
   seam(ctx,1.85,3.20,.33,.96);thin(ctx,2.98,3.12,.86,.012);square(ctx,side,4.76,.53,.14,.05,red,LENS,.010);square(ctx,side,.32,.49,.14,.05,amber,LENS,.010);
   square(ctx,stern,.68,.57,.48,.22,steel,CHROME,.019);
   for(const x of [.51,.66,.81])square(ctx,stern,x,.57,.105,.135,red,LIGHT,.059);
  });
  bumper(ctx,prow,.34,.88,.027);bumper(ctx,stern,.31,.87,.029);
  square(ctx,stern,0,.55,.33,.145,black,satin,.059);
  // Rounded recessed hood scoop with dark slats, not an external intake tower.
  g.loft([[.47,.23,.96,.985],[.57,.26,.96,1.025],[1.02,.29,.95,1.03],[1.39,.23,.95,1.00]].map(([d,w,b,t])=>({z:dz(d),w,bot:b,top:t,e:4})),{seg:hi?16:8,sub:1,c:black,m:satin});
  if(hi)for(let i=0;i<5;i++)box(0,1.032,.62+i*.11,.40,.013,.036,lin('#222329'),satin);
 },
 'hundred-54526'(ctx){const {g,hi,twin,side,bonnet,line,stern,prow,dz,paint,PAINT}=ctx,{box,rod,drum}=shop(ctx);
  twin(()=>{square(ctx,prow,.68,.28,.086,.058,amber,LENS,.021);
   line(bonnet,[[.22,.55],[.48,.58]],.004,tint(paint,.28),satin,.010,true);
   seam(ctx,1.69,2.87,.34,.80);
   for(const x of [.54,.72])lamp(ctx,x,.54,.061,true);
  });
  band(ctx,prow,[[-.49,.335,.385],[0,.33,.385],[.49,.335,.385]],steel,CHROME,.035);
  bumper(ctx,stern,.28,.73,.021);
  // Huge molded pearl intake cowl and polished intake mouth, matching the only
  // retrieved front photo. Keep it static: no hinge direction is evidenced.
  g.loft([[.47,.22,.62,.76],[.71,.32,.70,.91],[.98,.32,.78,1.06],[1.22,.31,.80,1.10],[1.47,.27,.80,1.05],[1.67,.20,.80,.91]].map(([d,w,b,t])=>({z:dz(d),w,bot:b,top:t,e:3.5})),{seg:hi?20:10,sub:1,c:white,m:PAINT});
  g.loft([[1.08,.104,1.02,1.09],[1.18,.125,1.05,1.13],[1.40,.125,1.05,1.13],[1.45,.095,1.02,1.07]].map(([d,w,b,t])=>({z:dz(d),w,bot:b,top:t,e:4})),{seg:hi?12:6,c:steel,m:CHROME});
  box(0,1.086,1.09,.15,.056,.024,black,grille);if(hi)line(bonnet,[[.36,-.35],[.39,.35]],.004,black,satin,.01,true);
 },
 'hundred-54536'(ctx){const {g,G,hi,hero,twin,paint,PAINT,dz,side,line}=ctx,{rod,box,drum}=shop(ctx),yellow=lin('#f1de12');
  // The real toy has an exposed chassis, narrow ray nose, raised asymmetric rear
  // shoulders, a bubble slightly to one side and an exposed V8 on the other.
  // Balance wheel envelope, not the body or cockpit.
  twin(()=>{const ax=G.S.front,rx=ax+G.WB,xf=G.trackF/2,xr=G.trackR/2;
   rod([[.12,.32,ax-.08],[xf-.06,.35,ax-.04]],.029,steel,CHROME,hi?10:5);
   rod([[.18,.31,ax+.19],[xf-.05,.35,ax+.015]],.026,steel,CHROME,hi?10:5);
   rod([[.23,.35,rx-.20],[xr-.09,.43,rx]],.029,steel,CHROME,hi?10:5);
   rod([[.22,.39,rx+.15],[xr-.09,.43,rx]],.022,steel,CHROME,hi?8:4);
   rod([[.69,.34,1.53],[.76,.34,2.06],[.77,.35,2.60],[.71,.36,2.93]],.052,steel,CHROME,hi?10:6);
  });
  for(const sign of [-1,1]){
   const trail=sign>0?.03:0,rows=[[2.34,.32,.66,.74,.16],[2.60,.43,.73,.83,.21],[2.89,.46,.75,.89,.19],[3.19,.43,.77,.96,.17],[3.46,.42,.76,.92,.16],[3.75,.37,.61,.73,.15],[4.04,.29,.50,.57,.10],[4.22,.22,.43,.46,.08]];
   g.loft(rows.map(([d,x,b,t,w])=>({z:dz(d+trail),x:sign*x,w,bot:b,top:t+(sign>0?.025:0),e:2.4})),{seg:hi?20:10,sub:1,c:yellow,m:PAINT});
  }
  // Actual canopy occupies the left of center by a small but perceptible amount.
  const cx=-.20,d0=2.45,d1=3.52;
  box(cx,.78,2.94,.37,.11,.48,black,satin);
  box(cx,.92,3.08,.32,.22,.13,black,satin);
  rod([[cx,.81,2.61],[cx,.89,2.64]],.021,steel,CHROME,hi?8:4);
  const steeringAt=g.n;
  drum([cx,.90,2.64],'z',[[.09,-.005],[.09,.011],[.068,.011],[.068,-.005]],steel,CHROME,hi?24:10);
  rod([[cx-.080,.90,2.64],[cx+.080,.90,2.64]],.007,steel,CHROME,5);
  rod([[cx,.84,2.64],[cx,.90,2.64]],.007,steel,CHROME,5);
  for(let k=steeringAt*17;k<g.n*17;k+=17){g.v[k+13]=cx;g.v[k+14]=.90;g.v[k+15]=dz(2.64);g.v[k+16]=3;}
  const canopy=(t,a)=>{const theta=a*Math.PI*2,q=Math.sin(Math.PI*t),d=m(d0,d1,t),w=.37*q**.67;return [cx+w*Math.cos(theta),.77+.34*q**.83*Math.max(0,Math.sin(theta)),dz(d)];};
  grid(g,range(hi?20:8,t=>range(hi?24:10,a=>canopy(t,a*.5))),lin('#c4c791'),GLASS,true);
  for(const sign of [-1,1])rod(range(hi?18:8,t=>{const p=canopy(t,sign>0?0:.5);return [p[0],p[1],p[2]-G.z0];}),.010,steel,CHROME,hi?7:4);
  // Polished toy V8: slim block, two curved bank covers, four exposed
  // trumpet inlets and individually routed bright side headers.
  const ex=.12,ed=1.92,y=.64;
  g.loft([[ed-.27,.14,.49,.70],[ed-.20,.20,.50,.79],[ed+.20,.20,.50,.79],[ed+.27,.14,.49,.70]].map(([d,w,b,t])=>({z:dz(d),x:ex,w,bot:b,top:t,e:3.0})),{seg:hi?18:8,sub:1,c:steel,m:CHROME});
  for(const sign of [-1,1]){
   g.loft([[ed-.22,.052,.70,.76],[ed-.16,.102,.68,.86],[ed+.16,.102,.68,.86],[ed+.22,.052,.70,.76]].map(([d,w,b,t])=>({z:dz(d),x:ex+sign*.20,w,bot:b,top:t,e:2.7})),{seg:hi?16:7,sub:1,c:steel,m:CHROME});
   for(let j=0;j<(hi?4:2);j++){const d=ed-.17+j*(hi?.115:.30);rod([[ex+sign*.23,.75,d],[ex+sign*.31,.64,d+.04],[ex+sign*.41,.48,d+.12]],.024,steel,CHROME,hi?8:5);}
  }
  box(ex,.84,ed,.24,.10,.36,steel,METAL);
  for(let j=0;j<4;j++)drum([ex,.91,ed-.15+j*.10],'y',[[.052,-.025],[.052,.022],[.071,.052],[.071,.071],[.051,.074],[.04,.055]],steel,CHROME,hi?18:8);
  drum([0,.49,4.26],'z',[[.046,0],[.046,.018],[.001,.02]],red,LIGHT,hi?10:6);
 }
 };
}
export function openers(kit,{carve,lid,tools,moving,lacquer}){
 const {C,CHROME,METAL,black,steel,lin,grid,range,tint,pair}=kit;
 const satin=C(.43,.06,.4),cast=C(.35,.65,.2);
 const bay=(ctx,w,lo,hi,y)=>{const {box,rod}=tools(ctx),{g,paint,PAINT,G}=ctx;
  pair(g,()=>{
   box(w,y-.19,(lo+hi)/2,.105,.38,hi-lo,paint,PAINT);
   box(w+.065,y-.02,(lo+hi)/2,.235,.055,hi-lo,paint,PAINT);
  });
  box(0,y-.12,lo+.07,w*1.87,.34,.09,black,satin);
  if(ctx.hi)for(let j=0;j<7;j++)box(-w+.12+j*w*.22,y-.11,lo+.02,.012,.24,.025,steel,METAL);
 };
 const motor=(ctx,d,y,flat=false,col='#b84c21')=>{const {box,rod,drum}=tools(ctx),ink=lin('#27282a');
  box(0,y,d,.45,.22,.59,lin(col),cast);
  pair(ctx.g,()=>{box(.22,y+.10,d,.22,.105,.49,steel,CHROME);for(let j=0;j<(ctx.hi?5:3);j++)box(.22,y+.161,d-.20+j*(ctx.hi?.094:.17),.20,.009,.022,ink,satin);
   for(let j=0;j<4;j++)rod([[.19,y+.02,d-.22+j*.125],[.32,y-.08,d-.16+j*.125],[.32,y-.13,d-.10+j*.125]],.020,steel,CHROME,6);
  });
  if(flat){drum([0,y+.14,d+.21],'z',[[.125,-.075],[.125,.034],[.09,.052],[.001,.052]],steel,CHROME,20);drum([0,y-.01,d+.30],'z',[[.060,-.025],[.060,.023],[.001,.024]],steel,CHROME,16);box(0,y+.16,d-.12,.16,.07,.26,ink,satin);}
  else{box(0,y+.15,d,.26,.09,.37,ink,satin);drum([0,y+.205,d],'y',[[.14,-.015],[.14,.03],[.125,.040],[.001,.042]],steel,CHROME,20);}
 };
 return{
 'hundred-54513'(ctx,parts){const {g,G,S,PAINT,paint}=ctx,{box,rod,drum}=tools(ctx),hinge=[7,0,1.075,4.12];
  // Horizontal physical seam near belt; roof/windshield/upper side panels
  // move about the rear hinge. The solid generic deck beneath the cabin
  // is removed only this hero opening mesh, not the lower side rails.
  carve(ctx,[
   {pick:(p,t,mat)=>t<parts.cabin,cut:[[0,-1,0,-1.072]],hinge,back:r=>lacquer(r)?[.014,lin('#e6a7c5'),C(.43,.04,.50)]:null},
   {pick:(p,t)=>t>=parts.cabin&&t<parts.interior,hinge,back:r=>lacquer(r)?[.014,lin('#f3b6d1'),C(.43,.04,.50)]:null},
   {pick:(p,t)=>t>=parts.features&&t<ctx.frame,cut:[[0,-1,0,-1.068]],hinge},
  ],kit);
 },
 'hundred-54515'(ctx,parts){lid(ctx,parts,{outline:[[0,3.20],[.37,3.24],[.43,3.61],[.30,3.94],[0,4.01]],hinge:[7,0,.88,3.20],floor:.22,narrow:.35,depth:.10});motor(ctx,3.62,.25,true,'#b9bec2');},
 'hundred-54518'(ctx,parts){lid(ctx,parts,{outline:[[0,.09],[.72,.14],[.79,1.64],[.70,1.80],[0,1.81]],hinge:[7,0,.96,1.80],floor:.31,narrow:.68,depth:.13});bay(ctx,.64,.46,1.48,.79);motor(ctx,.97,.57,false,'#b08731');},
 'hundred-54524'(ctx,parts){lid(ctx,parts,{outline:[[0,.15],[.69,.18],[.74,1.56],[.68,1.72],[0,1.74]],hinge:[7,0,.95,1.74],floor:.31,narrow:.63,depth:.12,carry:([x,y,d],t)=>Math.abs(x)<.32&&d>.43&&d<1.45&&y>.95});bay(ctx,.63,.50,1.45,.72);motor(ctx,.93,.56);}
 };
}
export const pack={shapes,wheels,features,openers};
