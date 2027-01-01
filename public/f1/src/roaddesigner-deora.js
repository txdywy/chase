// HJV83 Sean Wotherspoon x adidas Color Shifters Deora II.
// Closely referenced compact plastic iteration; no claimed lift tray or
// exposed RLC engine hoop. Two surfboards fixed on a shallow molded deck.
import {SHAPES05B} from './road05b.js?v=3';
import {tailor,lipOver} from './road100-tailor.js?v=2';
import {fit} from './road100-sport.js?v=2';
import {five,mix,unit,smooth,bump} from './road100-trim.js?v=1';
import {parts26} from './road26f.js?v=4';
import {lin} from './mesh.js?v=5';
const key='designer-hjv83',L=4.44,F=.93,WB=2.84,Z=F+WB,base=SHAPES05B.deora2;
const shape=fit({...base,elitePrecisionLOD:true,fan:28,front:F,length:L,ownDoors:true,arches:[[.371,.012,0,1],[.371,.012,0,1]],trimming:['#291d4c','#160e30'],cabin:{...base.cabin,margin:[.89,.88],frit:.96,quarter:1.321,drop:.091,trim:.009,base:.784,roof:.636,round:.12,
 low:.088,dripEnd:1.38,singlePane:true,sidePaintBelow:true,separateGlazing:{inset:.014,lip:.003},screenInset:[[.123,.887]],
 frontBacklight:[[0,.285],[.123,.321],[.17,.463],[.28,.558],[.43,.602],[.61,.586],[.76,.525],[.84,.425],[.887,.284],[1,.246]],
 sideProfile:[[.392,1.072,1.072],[.438,1.045,1.139],[.544,1.034,1.215],[.685,1.038,1.288],[.842,1.063,1.335],[1.018,1.103,1.349],[1.155,1.151,1.333],[1.271,1.193,1.302],[1.31,1.224,1.273],[1.321,1.248,1.248]]},
 body:base.body.map(([d,yc,yh,w])=>[d,yc-.05,yh-.038,w+.022]),roof:[[.15,.957],[.23,1.066],[.32,1.173],[.42,1.258],[.56,1.339],[.74,1.405],[.96,1.435],[1.23,1.454],[1.398,1.462],[1.48,1.451],[1.54,1.387],[1.6,1.12]],
 bonnet(d,x,{yc,yh,f}){const out=smooth((.66-Math.abs(x))/.045)*smooth((d-1.64)/.10)*(1-smooth((d-3.94)/.14));return mix(yc+(yh-yc)*f*f,.922,out);},
 sideWidth(d,y,{w,t,top,axles}){const mid=smooth((d-1.24)/.18)*(1-smooth((d-3.28)/.30));return w-.025-.043*unit((y-.70)/.28)**2-.022*mid*bump(y-.45,.17)+.021*mid*smooth((.28-y)/.06)+lipOver(axles,d,y,top,.017)-.008*t;},
 hem:(d,o)=>Math.max(o,.185)},[.33,.33])(WB);
const rim={...five,count:7,width:.043,holes:[.126,.023,1],dish:.034,lip:.025,tone:'#bca12d',cap:'#a58d23',polished:false,bright:false,unpolished:true,hub:true};
export const pack=tailor(key,{shape,wheel:rim,parts:t=>{
 const {ctx,g,G,dz,hi,far,close,hero,screen,pane,rail,prow,stern,side,twin,grid,range,line,blob,disc,mouth,beam,rod,drum,paint,PAINT,ink,clear,LENS,LIGHT,chrome,silver,gloss,satin}=t;
 // Compact casting has a single oval front grille and small integral chin,
 // not the tall separate RLC bumper. Oval glazed cab is dark violet.
 mouth(prow,[[-.018,.347,.492],[.17,.353,.485],[.294,.373,.46],[.36,.4,.435]],.007,chrome,.012);
 mouth(prow,[[-.018,.374,.465],[.15,.378,.463],[.286,.397,.445],[.318,.412,.428]],.014,[ink,satin],.019);
 if(hi)line(prow,range(10,u=>[mix(-.267,.267,u),.418]),.009,...chrome,.029);
 beam(prow,.65,[[.167,.008],[.178,.036],[.205,.040],[.218,.008]],()=>[0,0,1],chrome);
 twin(()=>blob(prow,[[.569,.266,.305],[.682,.269,.304]],clear,LIGHT,.012,{n:7,across:2,r0:.010,r1:.010}));
 // Fixed two surfboards in the shallow deck, pearly color-matched with soft
 // chamfers and small vertical fins. The actual rear bridge is molded plastic,
 // much lower and smoother than the 2005 RLC's exposed metal engine arch.
 twin(()=>{const x=.31,m=hero?20:hi?16:5;
  // Closed tapered boards with a gently lifted nose and swept solid fin.
  g.loft([[1.715,.012,1.028],[1.781,.215,1.013],[1.958,.397,.989],[2.37,.471,.978],[2.914,.455,.975],[3.358,.386,.984],[3.604,.263,1.001],[3.665,.04,1.014]].map(([d,w,y])=>({x,z:dz(d),w,bot:y-.038,top:y+.036,e:2.14})),{seg:m,sub:close?3:hi?2:1,c:paint,m:PAINT});
  if(hi)g.loft([[3.26,1.033],[3.358,1.099],[3.502,1.151],[3.568,1.163],[3.59,1.053]].map(([d,top])=>({x,z:dz(d),w:.049,bot:.991,top,e:2.9})),{seg:close?12:9,sub:2,c:paint,m:PAINT});
 });
 g.loft([[3.78,.95,.945,1.10],[3.88,1.42,.956,1.153],[4.03,1.56,.955,1.185],[4.12,1.49,.968,1.191],[4.19,1.33,.995,1.131]].map(([d,w,bot,top])=>({z:dz(d),w,top,bot,e:4.2})),{seg:hero?24:hi?16:5,sub:hi?2:1,c:paint,m:PAINT});
 // A low ribbed chrome insert wraps across the back of the casting.
 mouth(stern,[[-.018,.226,.396],[.52,.229,.391],[.76,.247,.368]],.004,chrome,.012);
 if(hi)for(const y of [.256,.301,.346])line(stern,range(14,u=>[mix(-.709,.709,u),y]),.008,ink,satin,.021);
 twin(()=>blob(side,[[2.846,.432,.456],[2.921,.449,.564],[3.048,.513,.669],[3.115,.60,.677]],ink,satin,.009,{n:hi?12:5,across:3,r0:.009,r1:.013}));
 // The physical wheels are gold-yellow plastic right through the tire;
 // mark only wheel vertices. The shader opt-in for this single paint ID
 // retains real dyed rubber rather than the stock black tyre override.
 const mustard=lin('#c7b540'),violet=lin('#37118a');
 for(let i=0;i<g.v.length;i+=17){const material=g.v[i+9],flag=g.v[i+16];if(material===3&&flag>.5&&flag<2.1)for(let j=0;j<3;j++)g.v[i+6+j]=mustard[j];if(material===5&&flag<.5){for(let j=0;j<3;j++)g.v[i+6+j]=violet[j];g.v[i+11]=.92;}}
 if(hi){const {hoop}=parts26(t.kit);for(const [k,r] of [[0,G.rF],[1,G.rR]]){const rr=r-.064;hoop(ctx,k,[[rr,.004],[rr-.007,.008],[rr-.016,.008],[rr-.020,.004]],lin('#126bdc'),t.C(.38,.05,.33));}}
 }});
