// Hand-authored sectional recreations of 1999 100% castings, not later retools.
// Body stations trace actual loose model proportions: see evidence notes.
import {CARS} from './road100-99-a-data.js?v=1';
import {clubTools} from './roadclub.js?v=5';
const clamp=t=>Math.min(1,Math.max(0,t)),s=t=>clamp(t)**2*(3-2*clamp(t)),mix=(a,b,t)=>a+(b-a)*t,bump=(v,w)=>Math.exp(-((v/w)**2));
const fine=[[0,.025,.05,.08,.12,.17,.24,.32,.40,.48,.56,.64,.72,.79,.85,.91,.96,1],[0,.07,.14,.22,.32,.43,.55,.68,.82,1]];
function form(id,{front,rows,roof,cab,sill,shoulder,nose,tail,sweep,extra={}}){
 const c=CARS.find(c=>c.id===id),{length:L,height:H,width:W}=c.dims,w=W/2;
 const [a,b,e,d,base,r,door,quarter]=cab;
 const S={front:front*L,length:L,fairing:.080,crisp:.011,clearance:.03,ownDoors:true,shoulder,sill,cuts:fine,flare:[0,.54,.64],
 body:rows.map(([x,y,yh,width])=>[x*L,y*H,yh*H,width*w]),
 nose:nose.map(([y,x])=>[y*H,x]),tail:tail.map(([y,x])=>[y*H,x]),sweep,
 roof:roof.map(([x,y])=>[x*L,y*H]),pull:.10,
 cabin:{a:a*L,b:b*L,c:e*L,d:d*L,base:base*w,roof:r*w,door:door*L,quarter:quarter*L,crown:.03,round:.075,blend:.22,margin:[.93,.82],trim:.018,chrome:true},seat:(b+e)*L*.5,
 trimming:[c.trim,c.trim,true],eye:.22, ...extra};
 return S;
}
function open(S,foot,screen,base,seat,end,trim){const L=S.length,H=CARS.find(c=>c.dims.length===L).dims.height;
 S.cabin={...S.cabin,open:{foot:[foot*L,base],top:[screen*L,base*.90,H-.012],bow:.105,plain:true},a:foot*L,b:screen*L,c:end*L,d:end*L,base,roof:base*.9,door:seat*L,quarter:end*L};S.seat=seat*L;
 S.lid={open:.30,start:foot*L+.06,end:end*L,half:d=>base*.96*Math.sqrt(Math.max(.12,1-(Math.max(0,d-(end-.06)*L)/(.06*L))**2)),c:trim,m:[.72,.01,.12]}; return S;}
export const shapes={
 '100-19486-boxster':open(form(2050,{front:.195,sill:.16,shoulder:[.13,.10],sweep:[.19,.16],
 rows:[[0,.41,.45,.72],[.035,.45,.54,.83],[.09,.47,.61,.94],[.16,.49,.65,.975],[.205,.53,.68,.98],[.26,.57,.67,.94],[.33,.61,.65,.91],[.39,.64,.65,.89],[.48,.65,.64,.87],[.58,.65,.64,.91],[.68,.66,.68,.95],[.79,.67,.71,.98],[.88,.62,.65,.95],[.96,.56,.58,.83],[1,.52,.54,.75]],
 roof:[[.34,.72],[.40,.93],[.48,.98],[.60,.95],[.69,.70]],cab:[.33,.42,.57,.71,.73,.65,.60,.69],nose:[[.13,.11],[.21,.035],[.36,0],[.42,.02]],tail:[[.14,.12],[.30,.035],[.46,0],[.53,.035]],
 extra:{valley:true,bonnet(d,x,{yc,yh,f}){return yc+(yh-yc)*f*f;},sideWidth(d,y,{w,t}){return w+.012*Math.sin(Math.PI*t)-.044*t*t-.027*bump(y-.48,.12)*s((d-1.32)/.4)*s((3.13-d)/.30);}}}),.33,.425,.60,.55,.70,'#ae9b72'),
 '100-19486-550':open(form(2051,{front:.198,sill:.14,shoulder:[.17,.11],sweep:[.22,.22],
 rows:[[0,.36,.43,.63],[.04,.41,.50,.77],[.12,.45,.62,.94],[.20,.48,.66,.97],[.27,.51,.64,.96],[.34,.56,.61,.93],[.41,.60,.60,.91],[.50,.58,.60,.90],[.59,.58,.60,.91],[.67,.59,.65,.94],[.78,.60,.68,.98],[.88,.55,.62,.94],[.96,.45,.51,.74],[1,.42,.46,.61]],
 roof:[[.36,.76],[.42,1],[.60,.88]],cab:[.37,.43,.55,.65,.73,.65,.59,.64],nose:[[.15,.14],[.24,.04],[.37,0],[.41,.035]],tail:[[.14,.16],[.25,.055],[.40,0],[.44,.035]],
 extra:{valley:true,bonnet(d,x,{yc,yh,f}){return yc+(yh-yc)*f*f;},sideWidth(d,y,{w,t}){return w+.022*Math.sin(Math.PI*t)-.052*t*t;}}}),.36,.425,.54,.53,.65,'#242528'),
 '100-19486-917':form(2052,{front:.192,sill:.12,shoulder:[.10,.07],sweep:[.18,.055],
 rows:[[0,.27,.33,.78],[.04,.31,.40,.91],[.10,.38,.54,.98],[.17,.42,.61,.99],[.205,.46,.65,1],[.26,.52,.64,.97],[.35,.58,.59,.95],[.44,.60,.59,.94],[.53,.61,.63,.94],[.64,.56,.64,.98],[.74,.61,.69,1],[.83,.53,.72,1],[.90,.55,.75,.99],[.97,.58,.79,.98],[1,.57,.76,.94]],
 roof:[[.28,.70],[.34,.85],[.41,.965],[.48,.98],[.53,.94],[.59,.82],[.64,.68]],cab:[.266,.401,.51,.64,.66,.45,.54,.56],nose:[[.12,.10],[.18,.02],[.26,0],[.31,.02]],tail:[[.14,.07],[.28,.0],[.54,.0],[.68,.02]],extra:{valley:true,bonnet(d,x,{yc,yh,f}){return yc+(yh-yc)*f*f;},sideWidth(d,y,{w,t}){return w-.035*t*t-.04*bump(y-.42,.16)*s((d-1.28)/.4)*s((2.74-d)/.39);}}}),
 '100-20282-gold':form(2053,{front:.191,sill:.20,shoulder:[.088,.065],sweep:[.065,.055],
 rows:[[0,.55,.55,.84],[.035,.58,.58,.94],[.12,.61,.61,.97],[.19,.65,.65,.97],[.28,.66,.66,.94],[.37,.67,.66,.91],[.46,.67,.66,.90],[.55,.69,.69,.94],[.66,.71,.72,.98],[.75,.72,.74,.98],[.85,.72,.72,.96],[.95,.68,.69,.90],[1,.65,.67,.87]],
 roof:[[.365,.73],[.42,.88],[.49,.965],[.56,.98],[.64,.95],[.71,.86],[.79,.75]],cab:[.348,.49,.61,.80,.81,.60,.62,.77],nose:[[.15,.11],[.23,.04],[.43,0],[.53,.025]],tail:[[.15,.11],[.29,.025],[.52,0],[.65,.03]],
 extra:{sideWidth(d,y,{w,t}){return w-.030*t*t+.015*bump(y-.83,.04)-.026*bump(y-.63,.19)*s((d-1.42)/.45)*s((3.03-d)/.35);}}}),
 '100-19902-gt350':form(2054,{front:.180,sill:.19,shoulder:[.087,.07],sweep:[.085,.07],
 rows:[[0,.51,.53,.84],[.035,.56,.58,.90],[.12,.60,.61,.96],[.18,.63,.64,.97],[.27,.64,.65,.94],[.36,.65,.65,.91],[.45,.66,.66,.90],[.55,.68,.69,.92],[.65,.69,.72,.94],[.76,.71,.73,.98],[.88,.70,.71,.96],[.96,.66,.66,.90],[1,.64,.64,.87]],
 roof:[[.32,.74],[.38,.91],[.45,.97],[.56,.98],[.63,.94],[.71,.85],[.80,.73]],cab:[.315,.45,.58,.81,.79,.59,.62,.78],nose:[[.14,.09],[.23,.023],[.43,0],[.51,.025]],tail:[[.14,.12],[.27,.04],[.49,0],[.64,.024]],
 extra:{sideWidth(d,y,{w,t}){return w-.035*t*t+.015*bump(y-.97,.05)-.021*bump(y-.58,.10)*s((d-1.2)/.4)*s((3.3-d)/.4);}}}),
 '100-22320-xkss':form(2055,{front:.186,sill:.20,shoulder:[.18,.12],sweep:[.235,.21],
 rows:[[0,.36,.43,.60],[.035,.42,.50,.75],[.10,.48,.63,.87],[.19,.49,.68,.96],[.26,.55,.67,.96],[.34,.60,.66,.90],[.42,.61,.64,.87],[.50,.61,.63,.86],[.58,.63,.65,.88],[.68,.66,.72,.96],[.77,.65,.72,.98],[.86,.61,.67,.95],[.94,.51,.56,.78],[1,.43,.46,.59]],
 roof:[[.37,.76],[.42,.94],[.46,.98],[.55,.98],[.59,.95],[.65,.74]],cab:[.348,.455,.550,.685,.70,.58,.53,.61],nose:[[.14,.18],[.23,.05],[.36,0],[.43,.036]],tail:[[.17,.17],[.27,.06],[.40,0],[.46,.035]],
 extra:{valley:true,sideWidth(d,y,{w,t}){return w+.013*Math.sin(Math.PI*t)-.045*t*t;},bonnet(d,x,{yc,yh,f}){return yc+(yh-yc)*f*f;}}})
};
shapes['100-22320-xkss'].cabin.paint='#202020';shapes['100-22320-xkss'].cabin.matt=true;shapes['100-22320-xkss'].cabin.own=false;shapes['100-22320-xkss'].cabin.chrome=false;shapes['100-22320-xkss'].cabin.margin=[.88,.56];shapes['100-22320-xkss'].cabin.header=.07;shapes['100-22320-xkss'].cabin.round=.035;
const wheel=(count,width,extra={})=>({count,width,lip:.020,twist:0,bright:true,polished:true,dish:.018,...extra});
export const wheels={
 '100-19486-boxster':wheel(5,.025,{taper:[1,.85,.85,1.1]}),
 '100-19486-550':wheel(9,.016,{holes:[.135,.025],cap:'#c9c9c5'}),
 '100-19486-917':wheel(5,.032,{tone:'#282628',unpolished:true,matt:true,bright:false,cap:'#262426',dish:.025}),
 '100-20282-gold':wheel(5,.028,{tone:'#eeede6',matt:true,bright:false,unpolished:true,cap:'#e5e2d9',taper:[1.1,1.0,.85,1.2]}),
 '100-19902-gt350':wheel(5,.025,{cap:'#b1b4b4'}),
 '100-22320-xkss':wheel(10,.014,{holes:[.143,.021],cap:'#c4c4c2'})
};
export function features(kit,{physical29362=false}={}){
 const {C,CHROME,METAL,RUBBER,LIGHT,LENS,lin,grid,range,tint}=kit,{shop,letters}=clubTools(kit);
 const dark=lin('#141519'),black=lin('#090b0e'),silver=lin('#bcbfc1'),ice=lin('#ebedf0'),red=lin('#b71918'),amber=lin('#e89520'),mat=C(.45,.07,.25),gloss=C(.24,.1,.75);
 const oval=(ctx,fn,x,y,w,h,c,m,l=.01)=>ctx.blob(fn,range(ctx.hi?12:6,t=>{const q=t*2-1,a=x+w*q,r=h*Math.sqrt(Math.max(.002,1-q*q));return [a,y-r,y+r]}),c,m,l,{n:ctx.hi?16:7,across:4,r0:.001,r1:.001});
 // Rectilinear die-cast grilles/panels follow surface with rounded casting
 // corners, not floating flat ovals.
 const rect=(ctx,fn,x,y,w,h,c,m,l=.012,r=.025)=>ctx.blob(fn,[[x-w,y-h,y+h],[x-w+r,y-h,y+h],[x+w-r,y-h,y+h],[x+w,y-h,y+h]],c,m,l,{n:ctx.hi?16:8,across:4,r0:r,r1:r});
 const deck=ctx=>(x,d,l)=>ctx.bonnet(d,x,l);
 const seam=(ctx,d0,d1,x)=>{if(ctx.far)return;ctx.line(ctx.bonnet,[[d0,0],[d0,x*.84],[d0+.09,x],[d1-.09,x],[d1,0]],.0045,tint(ctx.paint,.24),mat,.008);};
 const door=(ctx,a,b,top)=>{if(ctx.far)return;ctx.twin(()=>ctx.line(ctx.side,[[a,top],[a,.25],[b,.25],[b+.04,top]],.007,tint(ctx.paint,.34),mat,.008));};
 const bumper=(ctx,fn,w,y)=>ctx.line(fn,[[-w,y+.025],[0,y],[w,y+.025]],.035,silver,CHROME,.023);
 const lamps=(ctx,x,y,r,d=0)=>ctx.twin(()=>shop(ctx).lamp([x,y,d],[.08,.18,-1],r,{out:.012,ring:silver}));
 const pipes=(ctx,x,y,start,end)=>ctx.twin(()=>shop(ctx).drum([x,y,start],'z',[[.036,0],[.039,end-start],[.029,end-start+.008],[.025,end-start-.018]],silver,CHROME,ctx.hi?12:6));
 const tailbar=(ctx,x,y,w,h)=>oval(ctx,ctx.stern,x,y,w,h,red,LIGHT,.018);
 const cabin=(ctx,bucket,start,end,steer)=>{const {g,hi,dz}=ctx,{box,rod,drum}=shop(ctx),h=ctx.G.H;
 const z0=start,z1=end,seatD=mix(start,end,.65),q=ctx.S.cabin.base*.50;
 // Independent pair of cast seat pans and curved bolsters, not a blank cockpit.
 ctx.twin(()=>{g.loft([[seatD-.26,.17,.33,.43],[seatD-.11,.19,.34,.48],[seatD+.06,.19,.34,.50],[seatD+.16,.17,.34,.55]].map(([d,w,b,t])=>({z:dz(d),x:q,w,bot:b,top:t,e:3.5})),{seg:hi?12:6,sub:hi?2:1,c:bucket,m:mat});g.loft([[seatD+.08,.19,.43,h*.61],[seatD+.19,.20,.45,h*.77],[seatD+.30,.17,.46,h*.78]].map(([d,w,b,t])=>({z:dz(d),x:q,w,bot:b,top:t,e:3.2})),{seg:hi?12:6,sub:hi?2:1,c:bucket,m:mat});});
 box(0,h*.51,start+.12,ctx.S.cabin.base*1.7,.09,.14,bucket,mat);
 // Actual left-hand drive wheel: 986 tan molded rim/hub; 550 thin red
 // rim with metallic spoke structure. Flag every moving wheel vertex about
 // the centre so the studio steering matches the closed-cabin animation.
 const vintage=ctx.key==='100-19486-550',st=[-.27,h*(vintage?.64:.67),start+.26];
 const stem=g.n,r=vintage?.115:.125,thick=vintage?.010:.014,n=ctx.hero?32:hi?18:10;
 const around=(a,r0)=>[st[0]+r0*Math.cos(a),st[1]+r0*Math.sin(a),st[2]-.20*r0*Math.sin(a)];
 rod(range(n+1,t=>around(2*Math.PI*t,r)),thick,steer,gloss,hi?8:5);
 const spoke=vintage?silver:bucket;
 for(let j=0;j<3;j++){let a=j*2*Math.PI/3+Math.PI*.17;rod([around(a,.011),around(a,r-.006)],vintage?.008:.013,spoke,vintage?METAL:mat,hi?7:5)}
 drum(st,'z',[[vintage?.027:.042,-.016],[vintage?.028:.043,.006],[vintage?.017:.035,.014],[.001,.014]],vintage?silver:bucket,vintage?METAL:mat,hi?18:8);
 for(let j=stem*17;j<g.n*17;j+=17){g.v[j+13]=st[0];g.v[j+14]=st[1];g.v[j+15]=dz(st[2]);g.v[j+16]=3;}
 box(0,.42,mix(start,end,.51),.13,.08,.28,bucket,mat);
 };
 return {
 '100-19486-boxster'(ctx){
 const {g,G,hi,far,dz,bonnet,side,paint,PAINT}=ctx,{box,rod,drum}=shop(ctx);
 const D=deck(ctx);ctx.twin(()=>{
 // 986's characteristic raised teardrop headlight assembly and amber lower marker.
 ctx.blob(D,[[.44,.075,.18],[.58,.09,.34],[.69,.22,.43],[.73,.29,.41]],ice,LENS,.016,{n:hi?15:8,across:4,r0:.018,r1:.012,rim:[.008,dark,mat,.014]});
 ctx.line(D,[[.53,.12],[.62,.17],[.69,.23]],.018,amber,LENS,.027);
 oval(ctx,ctx.prow,.57,.255,.20,.055,black,mat,.021);
 tailbar(ctx,.64,.67,.13,.055);
 oval(ctx,side.bind(null),2.94,.58,.11,.065,black,mat,.013);box(.81,.92,1.52,.13,.072,.17,paint,PAINT);
 if(hi)rod([[.64,.85,1.51],[.81,.91,1.54]],.018,silver,METAL,7);
 if(!far){ctx.line(side,[[3.01,.57],[3.15,.57]],.016,black,mat,.022);}
 });
 oval(ctx,ctx.prow,0,.24,.22,.045,dark,mat,.02);seam(ctx,.21,1.36,.62);door(ctx,1.44,2.68,.81);
 // The exact tan open roof has two seat backs and hoops behind them.
 cabin(ctx,lin('#ae9b72'),1.47,2.91,lin('#ae9b72'));
 if(hi)ctx.twin(()=>rod([[.26,.84,2.52],[.27,1.02,2.56],[.43,1.02,2.60],[.45,.82,2.62]],.028,lin('#b1a080'),mat,10));
 drum([0,.23,4.21],'z',[[.044,-.20],[.047,.035],[.033,.035],[.03,-.02]],silver,CHROME,hi?14:7);
 },
 '100-19486-550'(ctx){
 const {g,G,hi,far,dz,paint,PAINT,side}=ctx,{box,rod,drum}=shop(ctx);
 // Low oval nose, two chrome-lipped lamp bowls and molded body fender cheeks.
 ctx.twin(()=>{ctx.blob(deck(ctx),[[.41,.09,.19],[.48,.07,.26],[.55,.095,.22],[.59,.13,.18]],ice,LENS,.013,{n:hi?16:8,across:4,r0:.012,r1:.012,rim:[.008,silver,CHROME,.015]});});
 ctx.twin(()=>oval(ctx,ctx.prow,.28,.225,.11,.038,black,mat,.016));
 ctx.twin(()=>{oval(ctx,ctx.prow,.42,.27,.035,.022,amber,LENS,.02);tailbar(ctx,.47,.49,.05,.037);ctx.line(side,[[2.49,.53],[2.65,.51]],.013,silver,METAL,.013);});
 seam(ctx,.24,1.26,.48);door(ctx,1.39,2.19,.58);
 cabin(ctx,lin('#303031'),1.35,2.38,lin('#b72325'));
 if(hi)ctx.line(ctx.bonnet,[[2.49,0],[2.49,.61],[3.38,.50],[3.48,0]],.0055,dark,mat,.009);
 pipes(ctx,.28,.17,3.14,3.65);
 },
 '100-19486-917'(ctx){
 const {g,G,hi,far,dz,paint,PAINT,side,bonnet}=ctx,{box,rod,drum}=shop(ctx);const D=deck(ctx);
 ctx.twin(()=>{
 // Low teardrop fiberglass headlamp pods, black air intake on each quarter.
 ctx.blob(D,[[.51,.10,.24],[.60,.08,.36],[.69,.14,.48],[.76,.22,.52],[.80,.29,.42]],lin('#b4c9d2'),LENS,.012,{n:hi?14:7,across:5,r0:.02,r1:.012,rim:[.007,dark,mat,.015]});
 ctx.line(D,[[.61,.12],[.66,.25],[.72,.40]],.023,ice,LENS,.023);
 oval(ctx,ctx.prow,.48,.19,.30,.055,black,mat,.016);
 oval(ctx,side,2.67,.58,.17,.065,black,mat,.013);
 // Sculpted raised outboard short-tail shoulders around the open centre.
 // Rear raised outboard tail is the continuous body deck, not a disconnected plate.
 tailbar(ctx,.76,.51,.12,.032);
 for(let j=0;j<(hi?4:2);j++)ctx.line(D,[[.33,3.11+j*.14],[.55,3.11+j*.14]],.016,black,mat,.017);
 rod([[.30,.33,3.72],[.30,.31,4.23]],.043,ice,CHROME,hi?10:6);
 });
 rect(ctx,ctx.stern,0,.42,.26,.05,black,mat,.012,.05);door(ctx,1.20,2.63,.62);
 if(hi)ctx.line(bonnet,[[2.93,0],[2.93,.9]],.0045,dark,mat,.007);
 },
 '100-20282-gold'(ctx){
 const {g,G,hi,far,dz,paint,PAINT,side,bonnet}=ctx,{box,rod,drum}=shop(ctx);
 bumper(ctx,ctx.prow,.83,.27);bumper(ctx,ctx.stern,.84,.285);
 rect(ctx,ctx.prow,0,.52,.77,.115,black,mat,.013,.035);
 ctx.twin(()=>{shop(ctx).lamp([.70,.535,.01],[0,0,-1],.074,{ring:silver,out:.016});shop(ctx).lamp([.51,.535,.01],[0,0,-1],.067,{ring:silver,out:.016});
 for(let j=0;j<4;j++)ctx.line(side,[[1.42+j*.12,.21],[1.53+j*.12,.21]],.028,silver,CHROME,.02);
 box(.69,.83,4.24,.08,.13,.23,paint,PAINT);
 if(hi){ctx.line(bonnet,[[.46,.20],[1.35,.20]],.017,tint(paint,.60),mat,.012);ctx.line(bonnet,[[.46,.29],[1.26,.29]],.014,tint(paint,.60),mat,.012);}
 });
 g.wing({x0:-.77,x1:.77,z:dz(4.40),y:1.065,chord:.27,aoa:.14,th:.065,camber:.01,te:.025,steps:hi?5:2,c:paint,m:PAINT});
 rect(ctx,ctx.stern,0,.66,.79,.158,dark,mat,.012,.037);
 rect(ctx,ctx.stern,0,.66,.745,.138,silver,CHROME,.021,.027);
 rect(ctx,ctx.stern,0,.66,.684,.103,dark,mat,.023,.023);
 rect(ctx,ctx.stern,0,.66,.650,.085,red,LIGHT,.026,.018);
 ctx.line(ctx.stern,[[-.624,.66],[0,.66],[.624,.66]],.012,silver,CHROME,.024);
 rect(ctx,ctx.stern,0,.20,.15,.045,silver,CHROME,.022,.008);
 seam(ctx,.16,1.54,.71);door(ctx,1.70,2.95,.98);
 // Redline rings are physically on the rolling tire, with the wheel flag.
 if(!far)ctx.twin(()=>{for(const [x,z,r,w,flag] of [[G.trackF/2,G.zf,G.rF,G.wF,2],[G.trackR/2,G.zr,G.rR,G.wR,1]]){
 const h=w/2,e=[x,r,z,flag];g.lathe([x,r,z],[[r-.052,h-.002],[r-.059,h+.002],[r-.073,h+.002],[r-.080,h-.003]],{segs:hi?40:16,c:red,m:gloss,e});}});
 },
 '100-19902-gt350'(ctx){
 const {g,G,hi,far,dz,paint,PAINT,side,bonnet}=ctx,{box,rod,drum}=shop(ctx);
 bumper(ctx,ctx.prow,.80,.27);bumper(ctx,ctx.stern,.84,.28);
 if(physical29362){rect(ctx,ctx.prow,0,.58,.78,.19,ice,mat,.009,.005);}
 rect(ctx,ctx.prow,0,.53,.59,.112,dark,mat,.013,.065);ctx.line(ctx.prow,[[-.54,.53],[0,.53],[.54,.53]],.009,silver,METAL,.017);
 ctx.twin(()=>{shop(ctx).lamp([.70,.55,.025],[0,0,-1],.106,{ring:silver,out:.018});shop(ctx).lamp([.69,.31,.02],[0,0,-1],.034,{ring:silver,out:.019,c:amber});
 // '65 fastback three shark-gill vents aft of each window.
 if(hi)for(let i=0;i<5;i++){const d=3.06+i*.078;ctx.line(side,[[d,1.03],[d+.036,.94]],.012,tint(paint,.62),mat,.010);}
 rect(ctx,ctx.stern,.61,.65,.16,.112,silver,CHROME,.015,.012);
 for(let i=0;i<3;i++){const x=.515+i*.095;rect(ctx,ctx.stern,x,.65,.035,.084,red,LIGHT,.025,.008);}
 });
 // Raised longitudinal scoop in two seams, not a flat decal.
 g.loft([[.68,.20,.91,.96],[.78,.24,.95,1.06],[1.28,.24,.99,1.055],[1.47,.18,.99,1.01]].map(([d,w,b,t])=>({x:0,z:dz(d),w,bot:b,top:t,e:4})),{seg:hi?12:6,sub:1,c:paint,m:PAINT});
 oval(ctx,ctx.prow,0,.35,.29,.047,dark,mat,.022);seam(ctx,.15,1.42,.62);door(ctx,1.51,2.94,.96);pipes(ctx,.67,.18,2.52,3.05);
 },
 '100-22320-xkss'(ctx){
 const {g,G,hi,far,dz,paint,PAINT,side,bonnet}=ctx,{box,rod,drum}=shop(ctx);const D=deck(ctx);
 ctx.twin(()=>ctx.blob(D,[[.44,.07,.19],[.51,.055,.27],[.58,.085,.25],[.64,.13,.19]],ice,LENS,.014,{n:hi?15:7,across:4,r0:.018,r1:.014,rim:[.008,silver,CHROME,.016]}));
 oval(ctx,ctx.prow,0,.29,.22,.095,black,mat,.016);
 ctx.twin(()=>{
 ctx.line(ctx.prow,[[.27,.23],[.67,.25],[.78,.30]],.026,silver,CHROME,.024);
 ctx.line(ctx.stern,[[.26,.29],[.57,.31],[.63,.36]],.026,silver,CHROME,.025);tailbar(ctx,.50,.57,.057,.037);
 for(let j=0;j<(hi?9:3);j++){let d=1.06+j*.056;ctx.line(D,[[.24,d],[.39,d]],.012,tint(paint,.55),mat,.009);}
 // Silver heat-shielded sidemounted exhaust with drilled shield and pipe exits.
 drum([.78,.27,2.05],'z',[[.045,-.48],[.065,-.42],[.065,.34],[.040,.48],[.030,.50],[.027,.43]],silver,CHROME,hi?16:8);
 if(hi)for(let j=0;j<8;j++)box(.839,.29,1.72+j*.09,.005,.018,.027,lin('#696c6e'),mat);
 });
 if(!far){ctx.line(bonnet,[[1.80,0],[1.80,.77]],.005,dark,mat,.009);ctx.twin(()=>{const F=G.zf-G.z0, gap=G.rF+.045;ctx.line(side,[[1.80,.80],[1.80,.45],[F+gap,.45]],.006,dark,mat,.006);ctx.line(side,[[F-gap,.45],[.11,.45]],.006,dark,mat,.006);});}
 door(ctx,1.87,3.02,.82);
 }
 };
}
// Catalog-confirmed openings: 550 rear engine lid; 917 rear shell; King Kuda
// and Shelby bonnet; XKSS whole front shell (exact open specimen). No roof/door hinges.
export function openers(kit,{lid,tools,carve,beside,hull,each,moving,above,lacquer}){
 const {C,CHROME,METAL,lin,grid,range,pair,black,rubber}=kit;
 const iron=lin('#484a4d'),silver=lin('#bfbebe'),red=lin('#92221c'),satin=C(.45,.08,.24);
 const engine=(ctx,d0,d1,kind,y)=>{const {g}=ctx,{box,pipe,drum,form}=tools(ctx),d=(d0+d1)/2,l=d1-d0;
 // Models visibly contain contrasting black/silver cast engine panels; distinguish straight-six/V8/flat layout.
 if(kind==='flat4'||kind==='flat12'){
 box(0,y-.12,d,.30,.26,l*.76,iron,satin);
 pair(g,()=>{box(.30,y-.08,d,.30,.18,l*.78,silver,METAL);let n=kind==='flat12'?6:2;for(let i=0;i<n;i++){let q=d0+l*(i+.9)/(n+1);box(.31,y+.018,q,.26,.025,.050,iron,satin);pipe([[.18,y-.02,q],[.39,y-.04,q],[.43,y-.12,q+.04]],.021,silver,CHROME,8);}});
 drum([0,y+.04,d0+l*.22],'y',[[.12,-.04],[.12,.03],[.085,.06],[.001,.06]],silver,METAL,16);
 }else if(kind==='straight6'){
 box(0,y-.12,d,.28,.27,l*.82,red,satin);box(0,y+.025,d,.27,.09,l*.80,silver,METAL);
 pair(g,()=>{for(let i=0;i<6;i++){const q=d0+l*(i+.7)/7;pipe([[.15,y+.03,q],[.37,y+.015,q],[.39,y-.13,q+.06]],.025,silver,CHROME,8);}});
 }else{
 box(0,y-.12,d,.40,.28,l*.82,iron,satin);
 pair(g,()=>{form(.19,[[d0,.19,y-.02,y+.07],[d0+.08,.23,y-.01,y+.09],[d1-.08,.23,y-.01,y+.09],[d1,.19,y-.02,y+.06]],silver,CHROME,{seg:12});for(let i=0;i<4;i++){const q=d0+l*(i+1)/5;pipe([[.17,y-.04,q],[.33,y-.03,q],[.40,y-.17,q+.03]],.025,iron,satin,7);}});
 drum([0,y+.11,d0+l*.4],'y',[[.15,-.06],[.15,0],[.10,.015],[.001,.015]],silver,CHROME,18);
 }
 };
 const clip=(ctx,parts,d0,d1,hinge,ymin)=>{const {g,G,dz}=ctx,{box}=tools(ctx);const cut=beside(hull([[d0,ymin],[d1,ymin],[d1,2],[d0,2]])),on=([x,y,d])=>d>d0-.06&&d<d1+.10&&y>ymin-.06;
 carve(ctx,[{pick:(c,t)=>t<parts.cabin&&on(c),cut,hinge,back:r=>lacquer(r)?[.01,ctx.paint.map(v=>v*.65),ctx.PAINT]:null},{pick:(c,t)=>t>=parts.features&&on(c)&&!((ctx.key==='100-19486-917')&&c[1]<.35),hinge}],kit);
 // The XKSS has a tapered, rounded nose with no black air-dam/flat tray.
 // Recess the fixed floor behind its visible grille and between its rails.
 // Retain a wider rear chassis floor for the 917 clamshell.
 if(ctx.key==='100-22320-xkss'){
  const first=.28,last=d1-.03;
  box(0,.225,mix(first,last,.5),Math.min(G.W*.47,.80),.035,last-first,black,rubber);
 }else box(0,.19,mix(d0,d1,.5),Math.min(G.W*.70,1.15),.035,d1-d0-.05,black,rubber);
 };
 return{
 '100-19486-550'(ctx,parts){const L=ctx.G.L,a=2.47,b=L-.15;lid(ctx,parts,{outline:[[0,a],[.58,a+.02],[.61,a+.27],[.56,b-.23],[.37,b],[0,b]],hinge:[7,0,.62,a],floor:.20,narrow:.51,depth:.065});engine(ctx,a+.12,b-.11,'flat4',.46);},
 '100-19486-917'(ctx,parts){let a=2.89,b=ctx.G.L+.05;clip(ctx,parts,a,b,[7,0,.71,a],.34);engine(ctx,a+.10,b-.23,'flat12',.51);},
 '100-20282-gold'(ctx,parts){lid(ctx,parts,{outline:[[0,.15],[.72,.19],[.76,.56],[.74,1.52],[0,1.55]],hinge:[7,0,.95,1.55],floor:.32,narrow:.63,depth:.08});engine(ctx,.35,1.39,'v8',.62);},
 '100-19902-gt350'(ctx,parts){lid(ctx,parts,{outline:[[0,.15],[.70,.16],[.72,.55],[.69,1.44],[0,1.44]],hinge:[7,0,.94,1.44],floor:.31,narrow:.59,depth:.08,carry:([x,y,d])=>y>.90&&d>.66&&d<1.49&&Math.abs(x)<.28});engine(ctx,.37,1.30,'v8',.61);},
 '100-22320-xkss'(ctx,parts){clip(ctx,parts,-.045,1.82,[7,0,.44,.07],.30);engine(ctx,.46,1.70,'straight6',.55);}
 };
}
export const pack={shapes,wheels,features,openers};
