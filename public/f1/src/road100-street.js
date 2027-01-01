// What the tuned cars and the show cars of the 100% series share (road100-fine-18.js and on): wings of a real section on plates, mirrors in the body's
// colour, dark frames round the glass, a four-cylinder engine across its bay. No scans, no third-party meshes, no marks.
import {mix,unit,smooth} from './road100-trim.js?v=1';
import {lin} from './mesh.js?v=5';

export const inkOf=t=>[[.016,.017,.019],t.satin];
// A plank across the car: x half its span, at [distance, height] of its leading edge, chord, thick, tilt: how far its trailing edge stands above
// the leading one; rise(u): how far the ends stand up, back(u): how far they run back
export const plank=(t,{x,x0=0,at:[d,y],chord,thick=.030,tilt=.02,rise=()=>0,back=()=>0,taper=()=>1,c=[t.paint,t.PAINT],caps=true})=>{const {g,grid,range,twin,dz,pick}=t,n=pick(16,10,5,2),
  sec=[[0,0],[.06,.55],[.22,1],[.50,.86],[.80,.42],[1,0],[.80,-.10],[.45,-.22],[.15,-.30],[0,0]],q=u=>{const X=mix(x0,x,u),k=taper(u);return sec.map(([a,h])=>[X,y+rise(u)+tilt*a+h*thick*k,dz(d+back(u)+a*chord*k)]);};
 twin(()=>{grid(g,range(n,q),...c);if(caps){const e=q(1),m=e.slice(0,-1).reduce((s,p)=>s.map((v,i)=>v+p[i]/(e.length-1)),[0,0,0]);grid(g,[e,e.map(()=>m)],...c);}});};
// A flat plate that stands along the car: its outline as [distance, height], x at its foot, lean: how far its top stands out; th half its thickness
export const plate=(t,pts,x,{th=.010,lean=0,c=[t.paint,t.PAINT]}={})=>{const {g,grid,twin,dz}=t,y0=Math.min(...pts.map(p=>p[1])),y1=Math.max(...pts.map(p=>p[1])),X=y=>x+lean*unit((y-y0)/(y1-y0)),o=[...pts,pts[0]],m=pts.reduce((s,p)=>[s[0]+p[0]/pts.length,s[1]+p[1]/pts.length],[0,0]);
 const P=([d,y],s)=>[X(y)+s*th,y,dz(d)];twin(()=>{for(const s of [1,-1])grid(g,[o.map(p=>P(p,s)),o.map(()=>P(m,s))],...c,s<0);grid(g,o.map(p=>[P(p,-1),P(p,1)]),...c);});};
// A door mirror on a foot in the body's colour
export const wingMirror=(t,d,y,x,{w=.150,h=.050,c=[t.paint,t.PAINT]}={})=>{const {hi,close,twin,rod,g,dz}=t;if(!hi)return;twin(()=>{rod([[x-.15,y-.055,d+.03],[x-.05,y-.030,d+.01]],.018,...c,6);g.loft([[-.080,.30],[-.050,.74],[-.010,.97],[.030,1],[.044,.95]].map(([v,k])=>({x,z:dz(d+v),w:w*k,top:y+h*k,bot:y-h*k,e:2.6})),{seg:close?14:8,sub:close?2:1,c:c[0],m:c[1]});
 g.loft([[.043,.90],[.046,.88]].map(([v,k])=>({x,z:dz(d+v),w:w*k,top:y+h*k*.9,bot:y-h*k*.9,e:2.6})),{seg:close?14:8,sub:1,c:[.10,.11,.12],m:t.LENS});});};
// A line round the glass behind, in ink; half: how wide it is
export const backFrame=(t,half=.915,w=.0110,c=inkOf(t))=>{const {hi,close,twin,screen,range,g}=t;if(!hi)return;const q=(v,x)=>{const p=screen(2,v,x);return [p[0],p[1]+.005,p[2]+.003];};twin(()=>g.tube([...range(8,u=>q(.03,u*half)),...range(9,u=>q(mix(.05,.95,u),half)),...range(8,u=>q(.970,mix(half,0,u)))],w,w*.9,{sides:close?6:4,c:c[0],m:c[1]}));};
// A banner across the top of the screen: v0..1 of its height
export const banner=(t,colour,v0=.80,half=.93)=>{const {far,close,screen,g,grid,range,PAINT}=t;if(far)return;grid(g,range(close?18:8,u=>range(3,v=>{const x=mix(-half,half,u),p=screen(0,mix(v0,.985,v),Math.abs(x));return [Math.sign(x)*p[0],p[1]+.0035,p[2]-.0035];})),lin(colour),PAINT,true);};
// Four cylinders across the bay: D its middle, y its top; a cooler ahead, a box for air, a battery, pipes
export function four(kit,api,ctx,{D,rad=.24,end,cover='#a3252a',y0}){
 const {C,CHROME,METAL,steel,rubber,enamel,grille,red}=kit,{g,S,bonnet}=ctx,T=api.tools(ctx),{box,rod,pipe,drum,form,cap}=T,satin=C(.42,.1,.35),cast=C(.36,.75,.1),ink=[.012,.013,.015],alloy=[.46,.47,.49],chrome=[steel,CHROME],lid=[lin(cover),C(.30,.05,.70)],F=S.floor(D)+.012,y=y0||Math.min(...[-.16,0,.16].flatMap(d=>[0,.30].map(x=>bonnet(D+d,x)[1])))-.060;
 box(.02,mix(F,y,.40),D,.56,(y-F)*.62,.25,[.13,.135,.145],cast);
 form(.02,[[D-.110,.52,y-.110,y-.020],[D-.095,.56,y-.115,y-.004],[D+.055,.56,y-.115,y],[D+.075,.52,y-.110,y-.014]],...lid,{e:5,seg:16});for(const d of [-.060,-.010])rod([[-.20,y-.003,D+d],[.24,y-.003,D+d]],.0055,...chrome,5);cap(-.17,y+.008,D+.02,.022,ink,satin);
 api.each(4,-.16,.20,x=>{pipe([[x,y-.120,D-.12],[x*.9,y-.160,D-.20],[x*.6,y-.26,D-.22],[x*.3,y-.36,D-.18]],.021,...chrome,8);pipe([[x,y-.105,D+.08],[x,y-.075,D+.15],[x*.9,y-.110,D+.20]],.026,alloy,cast,8);});
 form(.02,[[D+.17,.50,y-.170,y-.070],[D+.19,.54,y-.175,y-.060],[D+.25,.54,y-.175,y-.066],[D+.27,.50,y-.170,y-.080]],alloy,cast,{e:4,seg:14});
 for(const [x,h,r] of [[0,y-.14,.050],[0,y-.30,.062]])drum([.33,h,D+x],'x',[[r,-.012],[r,.012],[.0005,.018]],...chrome,14);
 const h=Math.min(bonnet(rad,0)[1],bonnet(rad+.05,.3)[1])-.050;if(h>F+.10){box(0,(F+h)/2,rad,.66,h-F,.050,ink,grille);form(0,[[rad-.040,.62,h-.020,h],[rad-.028,.66,h-.024,h+.006],[rad+.028,.66,h-.024,h+.006],[rad+.040,.62,h-.020,h]],alloy,cast,{e:4,seg:12});pipe([[-.16,h-.03,rad+.02],[-.18,h-.02,mix(rad,D,.4)],[-.20,Math.min(h,y)-.08,D-.05]],.020,[.10,.16,.50],rubber,8);}
 // a cone for air at one side, a battery at the other, bottles by the wall
 const wall=end-.12,top=Math.min(y,bonnet(wall,.42)[1]-.06);box(-.42,top-.10,D+.02,.17,.17,.15,ink,satin);for(const d of [-.045,.045])cap(-.42,top-.008,D+.02+d,.012,d<0?red:[.02,.02,.02],enamel);
 pipe([[.10,y-.09,D+.22],[.36,y-.08,D+.20],[.44,y-.10,D+.02]],.034,...chrome,12);drum([.44,y-.10,D-.10],'z',[[.0005,-.09],[.046,-.09],[.062,.04],[.036,.05]],lin('#2350b0'),enamel,16);
 drum([.36,top-.06,wall],'y',[[.0005,-.08],[.040,-.08],[.040,.02],[.028,.03],[.028,.05],[.0005,.052]],[.80,.80,.76],enamel,14);drum([-.36,top-.06,wall],'z',[[.0005,-.06],[.080,-.045],[.084,0],[.080,.03]],ink,satin,18);
}
// A line along the edge of the side glass, from the shape's own outline of it
export const paneFrame=(t,w,c=inkOf(t),l=.006)=>{const {pane,rail,line,twin,hi,close,S,range}=t;if(!hi)return;const P=(d,y,k)=>{const q=pane(d,Math.min(y,rail(d)[1]-.004));return [q[0]+k,q[1],q[2]];},o=S.cabin.outline,ring=[...o.map(([d,a])=>[d,a]),...[...o].reverse().map(([d,,b])=>[d,b]),[o[0][0],o[0][1]]];
 const pts=ring.flatMap((p,i)=>i?range(Math.max(1,Math.ceil(Math.hypot(p[0]-ring[i-1][0],p[1]-ring[i-1][1])/(close?.05:.16))),u=>ring[i-1].map((v,k)=>mix(v,p[k],u))).slice(1):[p]).map(([d,y])=>[d,Math.min(y,rail(d)[1]-.004)]).filter((p,i,q)=>!i||Math.hypot(p[0]-q[i-1][0],p[1]-q[i-1][1])>.002);twin(()=>line(P,pts,w,...c,l));};
