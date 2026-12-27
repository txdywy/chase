// HJV83 Sean Wotherspoon x adidas Color Shifters Deora II.
// Closely referenced compact plastic iteration; no claimed lift tray or
// exposed RLC engine hoop. Two surfboards fixed on a shallow molded deck.
import {SHAPES05B} from './road05b.js?v=2';
import {tailor,lipOver} from './road100-tailor.js?v=1';
import {fit} from './road100-sport.js?v=1';
import {five,mix,unit,smooth,bump} from './road100-trim.js?v=1';
import {parts26} from './road26f.js?v=3';
import {lin} from './mesh.js?v=5';
const key='designer-hjv83',L=4.44,F=.93,WB=2.84,Z=F+WB,base=SHAPES05B.deora2;
const shape=fit({...base,front:F,length:L,ownDoors:true,arches:[[.371,.012,0,1],[.371,.012,0,1]],trimming:['#291d4c','#160e30'],cabin:{...base.cabin,margin:[.98,.88],frit:.91,quarter:1.47,drop:.085,trim:.010,base:.775,roof:.62,round:.15},
 body:base.body.map(([d,yc,yh,w])=>[d,yc-.05,yh-.038,w+.022]),roof:base.roof.map(([d,y])=>[d,y?y+.025:y]),
 bonnet(d,x,{yc,yh,f}){const out=smooth((.66-Math.abs(x))/.045)*smooth((d-1.64)/.10)*(1-smooth((d-3.94)/.14));return mix(yc+(yh-yc)*f*f,.922,out);},
 sideWidth(d,y,{w,t,top,axles}){const mid=smooth((d-1.24)/.18)*(1-smooth((d-3.28)/.30));return w-.025-.043*unit((y-.70)/.28)**2-.022*mid*bump(y-.45,.17)+.021*mid*smooth((.28-y)/.06)+lipOver(axles,d,y,top,.017)-.008*t;},
 hem:(d,o)=>Math.max(o,.185)},[.33,.33])(WB);
const rim={...five,count:7,width:.043,holes:[.126,.023,1],dish:.034,lip:.025,tone:'#bca12d',cap:'#a58d23',polished:false,bright:false,unpolished:true,hub:true};
export const pack=tailor(key,{shape,wheel:rim,parts:t=>{
 const {ctx,g,G,dz,hi,far,close,hero,screen,pane,rail,prow,stern,side,twin,grid,range,line,blob,disc,mouth,beam,rod,drum,paint,PAINT,ink,clear,LENS,LIGHT,chrome,silver,gloss,satin}=t;
 // Compact casting has a single oval front grille and small integral chin,
 // not the tall separate RLC bumper. Oval glazed cab is dark violet.
 mouth(prow,[[-.018,.315,.455],[.32,.315,.455],[.45,.336,.438]],.007,chrome,.012);
 beam(prow,.686,[[.167,.008],[.178,.036],[.205,.040],[.218,.008]],()=>[0,0,1],chrome);
 if(hi)twin(()=>blob(prow,[[.56,.49,.535],[.646,.494,.535]],clear,LENS,.008,{n:7,across:2,r0:.010,r1:.010}));
 // Paint the ring between an elliptical windscreen and the original
 // curved cabin edge, leaving transparent material in the real oval.
 twin(()=>{const n=hero?34:hi?18:8;grid(g,range(n,a=>{
  const q=a*Math.PI,x=Math.sin(q),y=Math.cos(q),t0=.50+.42*y,u0=.92*x,r=Math.min(.50/Math.max(.001,Math.abs(y)),1/Math.max(.001,x));
  return range(close?4:2,v=>{const t1=mix(t0,.5+r*y,v),u=mix(u0,r*x,v),p=screen(0,t1,u);p[1]+=.004;p[2]-=.008;return p;});}),paint,PAINT,false);
  const center=[.865,1.225],r1=.400,r2=.178,N=hero?40:hi?24:10,P=(d,y,l)=>{const p=pane(d,Math.min(y,rail(d)[1]-.008));return [p[0]+l,p[1],p[2]]};
  const outside=a=>{const x=Math.cos(a),y=Math.sin(a);let lo=0,up=1;for(let j=0;j<16;j++){const t=(lo+up)/2,d=center[0]+x*t,v=center[1]+y*t;if(d>.26&&d<1.55&&v>.945&&v<rail(d)[1]-.014)lo=t;else up=t;}return [center[0]+x*lo,center[1]+y*lo];};
  grid(g,range(N,a=>{const q=a*2*Math.PI,i=[center[0]+r1*Math.cos(q),center[1]+r2*Math.sin(q)+.04*Math.cos(q)],o=outside(q);return range(close?4:2,v=>P(mix(i[0],o[0],v),mix(i[1],o[1],v),.007));}),paint,PAINT,true);
 });
 // Fixed two surfboards in the shallow deck, pearly color-matched with soft
 // chamfers and small vertical fins. The actual rear bridge is molded plastic,
 // much lower and smoother than the 2005 RLC's exposed metal engine arch.
 twin(()=>{const x=.31,n=hero?20:hi?12:5,m=hero?18:hi?10:6;
  grid(g,range(n,u=>range(m,v=>{let q=v*2*Math.PI,w=.225*Math.sin(Math.PI*(.04+u*.91))**.48,d=mix(1.75,3.60,u);return [x+w*Math.cos(q),.971+.037*Math.sin(q)+.044*(1-smooth(u/.25)),dz(d)];})),paint,PAINT,true);
  if(hi)rod([[x+.05,1.00,3.36],[x+.05,1.19,3.48],[x+.05,1.01,3.64]],.026,paint,PAINT,close?9:6);
 });
 g.loft([[3.78,.95,.945,1.10],[3.88,1.42,.956,1.205],[4.03,1.56,.955,1.245],[4.12,1.49,.968,1.245],[4.19,1.33,.995,1.165]].map(([d,w,bot,top])=>({z:dz(d),w,top,bot,e:4.2})),{seg:hero?24:hi?13:6,sub:close?2:1,c:paint,m:PAINT});
 if(hi){for(const d of [3.75,4.23])twin(()=>{for(let j=0;j<3;j++){let x=.14+j*.18;drum([x,1.013,d],'y',[[.030,-.018],[.047,.036],[.036,.041],[.027,.02],[.0005,.014]],...chrome,close?18:9);}});}
 // Thin chrome rear panel, small recessed side intake and fabricated
 // no rear tray hinge: all closed pose.
 mouth(stern,[[-.018,.42,.54],[.43,.42,.54],[.56,.435,.527]],.004,chrome,.012);
 twin(()=>{blob(stern,[[.47,.582,.632],[.78,.586,.63]],[.72,.025,.04],LIGHT,.013,{n:8,r0:.010,r1:.010});blob(side,[[2.79,.43,.52],[2.905,.42,.60],[3.00,.44,.63]],ink,satin,.010,{n:hi?12:5,across:3,r0:.016,r1:.019});});
 // The physical wheels are gold-yellow plastic right through the tire;
 // mark only wheel vertices. The shader opt-in for this single paint ID
 // retains real dyed rubber rather than the stock black tyre override.
 const mustard=lin('#c7b540'),violet=lin('#37118a');
 for(let i=0;i<g.v.length;i+=17){const material=g.v[i+9],flag=g.v[i+16];if(material===3&&flag>.5&&flag<2.1)for(let j=0;j<3;j++)g.v[i+6+j]=mustard[j];if(material===5&&flag<.5){for(let j=0;j<3;j++)g.v[i+6+j]=violet[j];g.v[i+11]=.92;}}
 if(hi){const {hoop}=parts26(t.kit);for(const [k,r] of [[0,G.rF],[1,G.rR]]){const rr=r-.064;hoop(ctx,k,[[rr,.004],[rr-.007,.008],[rr-.016,.008],[rr-.020,.004]],lin('#126bdc'),t.C(.38,.05,.33));}}
 }});
