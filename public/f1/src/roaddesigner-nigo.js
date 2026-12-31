// JGK31 2025 Mercedes-Benz Project G-Class Past II Future, NIGO x Moncler.
// Actual physical 1:64 model with short two-door 1990s G profile, two-tone
// olive / grey paint, black squared wheel arches, gold exposed cargo cage,
// tartan bucket seats and independently removable quilted hardtop.
import{tailor,shell,lipOver}from'./road100-tailor.js?v=1';
import{fit}from'./road100-sport.js?v=1';
import{five,mix,unit,smooth,bump}from'./road100-trim.js?v=1';
import{parts26}from'./road26f.js?v=3';
import{clubTools}from'./roadclub.js?v=5';
import{lin,STRIDE}from'./mesh.js?v=5';
const key='designer-jgk31',L=4.18,F=.79,WB=2.40,Z=F+WB,E=4.15,A=1.36,ct=1.58;
const shape=fit({...shell,eliteCompactLOD:true,elitePrecisionLOD:true,fan:28,front:F,length:L,ownDoors:true,sill:.46,clearance:.035,arches:[[.435,.016,0,1],[.435,.016,0,1]],fairing:.041,crisp:.012,shoulder:[.053,.046],well:.63,
 body:[[0,1.151,1.145,.79],[.065,1.179,1.174,.825],[.22,1.225,1.217,.861],[.52,1.256,1.248,.890],[.79,1.275,1.270,.901],[1.04,1.276,1.271,.892],[1.24,1.277,1.272,.864],[1.37,1.285,1.280,.856],[1.55,1.295,1.289,.855],[1.85,1.295,1.289,.858],[2.15,1.295,1.289,.859],[2.42,1.295,1.289,.86],[2.72,1.295,1.289,.864],[3.02,1.295,1.289,.875],[3.19,1.292,1.287,.89],[3.40,1.28,1.275,.875],[3.68,1.273,1.267,.858],[3.96,1.263,1.259,.841],[4.10,1.252,1.248,.826],[4.18,1.236,1.230,.807]],
 nose:[[.48,.047],[.64,.02],[.88,.012],[1.06,.016],[1.15,.024]],tail:[[.48,.035],[.65,.018],[.88,.010],[1.14,.020],[1.23,.029]],sweep:[.045,.035],
 roof:[[1.36,1.285],[1.5,1.61],[1.64,1.96],[1.82,2.04],[2.1,2.05],[3.5,2.05],[4.02,2.025],[4.13,1.29]],
 cabin:{a:A,b:1.68,c:4.05,d:4.14,base:.80,roof:.75,door:2.39,quarter:4.03,solo:true,open:{foot:[1.35,.73],top:[1.62,.70,1.98],bow:.014,bare:true,opaqueCowl:true},crown:.021,round:.035,frit:.86},
 lid:{start:1.42,end:4.035,half:d=>.72-.025*bump(d-1.45,.13),open:.70,c:'#242424',m:[.61,.04,.21]},seat:2.14,trimming:['#242429','#302a28',true],columns:14,
 bonnet(d,x,{yc,yh,f}){return mix(yc,yh,smooth(f))+.039*bump(d-.68,.72)*bump(x,.54)+.019*bump(x-(.37+.18*d),.042)*smooth(d/.16)*(1-smooth((d-1.12)/.18));},
 sideWidth(d,y,{w,t,top,axles}){return w-.022*t*t-.013*smooth((.68-y)/.20)+lipOver(axles,d,y,top,.014);},hem:(d,o)=>Math.max(o,.46),floor:()=>.47,eye:.10},[.403,.403])(WB);
const wheel={...five,count:8,width:.028,lip:.022,dish:.043,tone:'#1d1e21',cap:'#252729',capRadius:.054,bright:false,polished:false,unpolished:true,hub:true,caliper:'#242527',lug:.010};
const black=lin('#18191a'),rub=lin('#2d2f30'),olive=lin('#696d48'),silver=lin('#bdc1c0'),gold=lin('#b18c49'),amber=lin('#e5a82d'),white=lin('#e3e5dc'),grey=lin('#363739'),yellow=lin('#bdac69'),red=lin('#a53a36');
function canopyPart(ctx,fn){const{g,G,hero}=ctx,start=g.n;fn();if(hero)for(let i=start;i<g.n;i++){const j=i*STRIDE;g.v[j+13]=0;g.v[j+14]=0;g.v[j+15]=G.z0;g.v[j+16]=27.5;}}
export const pack=tailor(key,{shape,wheel,parts:t=>{
 const{ctx,g,G,dz,hi,close,hero,far,prow,stern,side,bonnet,twin,grid,range,pick,line,mouth,beam,joint,rod,disc,blob,box,drum,paint,PAINT,clear,LENS,LIGHT,satin,gloss,ruby,C}=t,dark=[black,satin],metal=t.kit.METAL,fabric=C(.61,.04,.28),puff=C(.53,.035,.29);
 // Squared front fascia, amber hood marker lights and individually modeled round headlights.
 mouth(prow,[[-.01,.835,1.115],[.43,.835,1.115],[.50,.85,1.105]],.011,dark,.01);
 for(let i=0;i<7;i++){const y=.855+i*.037;line(prow,[[-.46,y],[.46,y]],.009,olive,satin,.024);}
 disc(prow,0,.996,.027,[[.097,.082,.003,black,satin],[.082,.0005,.006,olive,metal]]);
 if(hi)for(let j=0;j<3;j++){const q=j*2*Math.PI/3;line(prow,[[0,.996],[.078*Math.sin(q),.996+.078*Math.cos(q)]],.009,black,satin,.039);}
 twin(()=>{
  blob(prow,[[.52,.828,1.13],[.67,.828,1.13],[.765,.859,1.099]],black,satin,.019,{n:close?14:6,r0:.01,r1:.01});
  disc(prow,.655,.975,.031,[[.115,.094,.005,black,satin],[.094,.075,.009,silver,metal],[.075,.0005,.020,clear,LENS]]);
  box(.691,1.24,.26,.11,.048,.16,black,satin);box(.691,1.278,.26,.078,.034,.125,amber,gloss);
  // Each folded flare runs into the black sill below the door.
  for(const a of [F,Z]){
   const edge=[[-.586,.515],[-.435,.856],[-.385,.914],[-.32,.931],[.32,.931],[.385,.914],[.435,.856],[.586,.515]];
   grid(g,edge.map(([d,y])=>[[.85,0],[.963,0],[.968,.052],[.939,.089],[.835,.091]].map(([x,h])=>[x,y+h,dz(a+d*(1+h*1.35))])),black,satin,true);
   const lining=[[-.45,.496],[-.368,.689],[-.281,.791],[-.155,.857],[.155,.857],[.281,.791],[.368,.689],[.45,.496]];
   grid(g,edge.map(([d,y],i)=>[[.945,y,dz(a+d)],[.932,lining[i][1],dz(a+lining[i][0])]]),black,satin,false);
   if(close)rod(edge.map(([d,y])=>[.969,y+.016,a+d]),.008,rub,satin,6);
  }
  box(.856,.512,1.99,.096,.108,1.31,black,satin);
  joint(side,[[1.46,1.275],[1.46,.70],[1.58,.57],[2.51,.58],[2.57,.73],[2.57,1.277]],.005,black,satin);
  joint(side,[[2.61,1.275],[2.61,.69]],.004,black);
  line(side,[[1.35,1.024],[1.54,1.024],[2.59,1.024],[3.20,1.024],[4.09,1.024]],.026,black,satin,.019);
  if(hi){const p=side(2.465,1.052,.018);box(p[0]+.009,1.052,2.465,.027,.041,.15,black,satin);for(const y of [.72,1.13])box(side(1.47,y,.009)[0]+.008,y,1.47,.028,.047,.065,black,satin);rod([[.738,1.35,1.42],[.91,1.43,1.58]],.021,black,satin,8);box(.94,1.45,1.59,.105,.109,.17,black,satin);}
  if(hi){
   box(.879,.899,2.745,.048,.147,.093,black,satin);
   box(.886,.89,1.432,.041,.127,.074,black,satin);
   box(.801,1.092,.35,.059,.059,.52,black,satin);
   box(.68,.779,L+.046,.031,.073,.011,white,LENS);
  }
  // Cast rear lamp blocks and red lower reflectors.
  box(.689,.779,L+.013,.153,.112,.041,black,satin);box(.649,.778,L+.037,.079,.075,.015,ruby,LIGHT);box(.731,.778,L+.038,.063,.075,.015,amber,gloss);

 });
 box(-.49,.572,L+.065,.105,.055,.018,ruby,LIGHT);
 box(.49,.572,L+.065,.105,.055,.018,white,LENS);
 beam(prow,.82,[[.49,-.006],[.53,.068],[.65,.077],[.70,-.003]],()=>[0,0,1],dark);
 beam(stern,.83,[[.47,-.006],[.50,.058],[.64,.064],[.68,.001]],()=>[0,0,1],dark);
 box(0,.546,.007,1.62,.155,.17,black,satin);box(0,.51,2.0,1.22,.12,3.62,black,satin);
 if(hi){joint(bonnet,[[.16,-.54],[.17,.02],[.16,.54],[.42,.59],[1.24,.60],[1.30,.50],[1.30,0]],.004,lin('#464a34'));
 for(let j=0;j<4;j++){let d=1.10+j*.034;line(bonnet,[[d,-.26],[d,.26]],.009,black,satin,.008);}
 for(let j=0;j<5;j++)box((j-2)*.23,.503,-.087,.095,.038,.035,grey,satin);
 for(const d of [F,Z])rod([[-.60,.40,d],[.60,.40,d]],.049,grey,satin,8);}
 if(close){
  box(0,.598,-.083,.523,.096,.018,black,satin);
  clubTools(t.kit).letters(g,(x,y,l)=>[-x,y,dz(-.093-l)],'PAST II FUTURE',0,.598,.448,.049,white,satin,{lift:.003,pen:.15});
 }
 // Fixed windshield, no hidden roof below the detachable hardtop.
 const wscreen=(u,v,l=0)=>[mix(-.703,.703,v),mix(1.31,1.94,u),dz(mix(1.40,1.67,u)-l)];
 grid(g,range(hi?10:4,u=>range(hi?16:7,v=>wscreen(u,v,.004))),lin('#6a7c79'),t.kit.GLASS,false);
 const frame=([[0,0],[1,0],[1,1],[0,1],[0,0]]).map(([u,v])=>wscreen(u,v,.012));g.tube(frame,.030,.030,{sides:hi?8:5,c:olive,m:metal});
 if(hi){for(const x of [-.33,.30])rod([[x-.23,1.354,1.435],[x+.13,1.39,1.435]],.009,black,satin,6);rod([[0,1.88,1.66],[0,1.85,1.80]],.012,black,satin,6);box(0,1.85,1.80,.18,.059,.043,black,satin);}
 // Dark cabin floor, two tartan seats with separate padded backs, fixed dash.
 box(0,.62,2.77,1.38,.075,2.37,black,fabric);box(0,1.204,1.54,1.40,.17,.19,rub,satin);
 for(const x of [-.345,.345]){
  const n=close?12:6;
  g.loft([[1.90,.41,.68,.91],[2.04,.43,.68,.97],[2.29,.41,.69,.92],[2.39,.39,.70,.89]].map(([d,w,bot,top])=>({x,z:dz(d),w:w*.5,bot,top,e:3.3})),{seg:n,sub:1,c:rub,m:fabric});
  g.loft([[2.30,.37,.86,1.50],[2.36,.44,.85,1.56],[2.43,.42,.86,1.57],[2.50,.35,.85,1.51]].map(([d,w,bot,top])=>({x,z:dz(d),w:w*.5,bot,top,e:3.2})),{seg:n,sub:1,c:rub,m:fabric});
  box(x,1.60,2.42,.18,.126,.10,rub,fabric);
  if(hero){
   // Continuous plaid across the cushion and upright back insert.
   const plaid=[rub,lin('#565753'),lin('#343734'),lin('#76736a'),lin('#613d3c')];
   const path=[[1.928,.923],[1.98,.967],[2.04,.975],[2.102,.973],[2.16,.963],[2.222,.948],[2.282,.935],[2.29,1.012],[2.29,1.092],[2.29,1.175],[2.29,1.249],[2.29,1.333],[2.29,1.41],[2.29,1.487]];
   for(let j=0;j<path.length-1;j++)for(let i=0;i<8;i++){
    const row=path.slice(j,j+2).map(([d,y])=>[i,i+1].map(k=>[x+(k-4)*.038,y,dz(d)]));
    grid(g,row,plaid[(i%2)+2*(j%2)],fabric,true);
   }
   for(const u of [-.074,.074])rod(path.map(([d,y])=>[x+u,y+.003,d-.003]),.004,plaid[4],fabric,4);
  }
 }
 box(0,.815,2.03,.14,.18,.54,rub,satin);if(hi){rod([[-.345,.97,1.67],[-.345,1.29,1.82]],.019,black,satin,8);const steerStart=g.n,sw=(a,r)=>[-.345+r*Math.cos(a),1.30+r*.84*Math.sin(a),dz(1.82-r*.54*Math.sin(a))];g.tube(range(24,u=>sw(u*Math.PI*2,.135)),.017,.017,{sides:7,c:black,m:satin});for(let j=0;j<3;j++)g.tube([sw(j*2*Math.PI/3,.02),sw(j*2*Math.PI/3,.125)],.010,.010,{sides:5,c:grey,m:satin});if(close)for(let i=steerStart;i<g.n;i++){let k=i*STRIDE;g.v[k+13]=-.345;g.v[k+14]=1.30;g.v[k+15]=dz(1.82);g.v[k+16]=3;}}
 // Fixed black sound-system speaker cabinet, rear tray and gold cage, as photos 14–28.
 box(0,1.00,2.78,1.28,.62,.23,black,satin);
 for(const x of [-.43,0,.43]){drum([x,1.056,2.914],'z',[[.139,-.006],[.136,.018],[.119,.027],[.001,.045]],grey,satin,close?20:8);drum([x,1.056,2.914],'z',[[.067,.054],[.033,.059],[.001,.061]],black,puff,close?14:6);}
 box(0,.94,3.49,1.37,.07,1.12,black,fabric);
 // Padded main hoop at the front of the load bay. The three gold
 // crossbars are connected along the two outboard rails only.
 const hoop=(d,y,r,c,m)=>rod([[-.663,1.18,d],[-.663,y-.075,d],[-.645,y-.024,d],[-.601,y,d],[.601,y,d],[.645,y-.024,d],[.663,y-.075,d],[.663,1.18,d]],r,c,m,close?10:5);
 hoop(2.645,1.855,.07,black,satin);
 hoop(3.938,1.833,.039,gold,metal);
 for(const d of [3.08,3.509])rod([[-.65,1.833,d],[.65,1.833,d]],.035,gold,metal,close?10:5);
 for(const x of [-.654,.654]){
  rod([[x,1.833,2.64],[x,1.833,3.938]],.038,gold,metal,close?10:5);
  rod([[x,1.38,2.64],[x,1.38,3.938]],.023,gold,metal,close?8:5);
  const cx=x*.812;
  box(cx,1.202,3.462,.292,.137,1.064,rub,fabric);
  if(hero){
   for(let j=-3;j<=3;j++)box(cx+j*.038,1.272,3.462,.015,.003,1.046,grey,fabric);
   for(let j=-9;j<=9;j++)box(cx,1.275,3.462+j*.055,.286,.003,.022,j%5===0?lin('#594141'):lin('#464849'),fabric);
  }
 }
 // Tail-mounted full-size spare and round cover. Decoration is independent vector geometry.
 const spareZ=L+.205;drum([.211,1.083,spareZ],'z',[[.25,-.14],[.345,-.11],[.38,-.025],[.38,.035],[.335,.10],[.270,.125],[.001,.135]],black,satin,hero?40:hi?24:12);
 const sp=(x,y,l)=>[.211+x,1.083+y,dz(spareZ+.14+l)];disc(sp,0,0,.003,[[.225,.211,.008,white,gloss],[.211,.18,.002,black,satin],[.135,.123,.008,white,gloss],[.123,.001,.002,black,satin]]);
 for(let j=0;j<3;j++){const q=j*Math.PI*2/3;line(sp,[[0,0],[.12*Math.sin(q),.12*Math.cos(q)]],.010,white,gloss,.02);}
 if(hi){
  box(-.558,1.239,4.231,.239,.19,.109,gold,metal);
  rod([[-.634,1.312,4.235],[-.604,1.372,4.235],[-.511,1.372,4.235],[-.484,1.312,4.235]],.017,gold,metal,7);
  box(.211,1.067,4.217,.213,.164,.137,black,satin);
  disc(stern,.707,1.002,.009,[[.057,.043,.004,rub,satin],[.043,.001,.006,black,satin]]);
  clubTools(t.kit).letters(g,sp,'MONCLER',0,-.168,.31,.042,white,satin,{lift:.018,pen:.16});box(-.558,1.135,4.26,.313,.256,.087,black,satin);clubTools(t.kit).letters(g,(x,y,l)=>[x,y,dz(4.294+l)],'PAST II',-.558,1.17,.235,.057,white,satin,{lift:.024,pen:.15});clubTools(t.kit).letters(g,(x,y,l)=>[x,y,dz(4.294+l)],'FUTURE',-.558,1.07,.235,.046,white,satin,{lift:.024,pen:.15});}
 // Raised, continuous padded quilting (not printed squares). Three side bands
 // and 8×7 low-relief quilt rows along the roof; the complete C-shaped shell
 // is a single movable module, including all inside skin and sewn edge strips.
 const d0=1.66,d1=4.11,sideD0=2.44,W=.806,top=2.015,base=1.295,rr=.070;
 const N=pick(10,5,3,2),M=pick(10,5,3,2),sideN=close?5:4,roofN=close?8:6,crossN=close?7:4;
 function cell(P,c1,c2,r1,r2,c=black,m=puff,amp=.037){grid(g,range(N,u=>range(M,v=>{let a=mix(c1,c2,u),b=mix(r1,r2,v),h=amp*Math.pow(Math.max(0,Math.sin(Math.PI*u)*Math.sin(Math.PI*v)),.43);return P(a,b,h); })),c,m,true);}
 canopyPart(ctx,()=>{
  const roof=(d,x,h)=>[x,top+h-.025*(x/W)**6,dz(d)];
  const panel=(s,d,y,h)=>[s*(W+h-.024*smooth((y-1.93)/.085)),y,dz(d)];
  // Dark backing continuity and inner exposed walls.
  box(0,top-.045,(d0+d1)/2,2*(W-.009),.074,d1-d0,black,satin);
  for(const s of [-1,1]){box(s*(W-.024),(base+top-.06)/2,(sideD0+d1)/2,.049,top-.06-base,d1-sideD0,black,satin);
   for(let j=0;j<sideN;j++)for(let k=0;k<3;k++){let d=mix(sideD0,d1,j/sideN),e=mix(sideD0,d1,(j+1)/sideN),y=mix(base,top-.071,k/3),z=mix(base,top-.071,(k+1)/3);cell((a,b,h)=>panel(s,a,b,h),d+.003,e-.003,y+.003,z-.003);}
   rod([[s*W,base,sideD0],[s*W,base,d1]],.016,rub,satin,hi?7:4);
  }
  // edge contours bridge the front overhead roof and the rear shoulder.
  for(let j=0;j<roofN;j++)for(let k=0;k<crossN;k++){let d=mix(d0,d1,j/roofN),e=mix(d0,d1,(j+1)/roofN),a=mix(-W,W,k/crossN),b=mix(-W,W,(k+1)/crossN);cell(roof,d+.003,e-.003,a+.003,b-.003,black,puff,.039);}
  box(0,(base+top-.07)/2,d1-.025,2*(W-.019),top-.07-base,.053,black,satin);
  const end=(x,y,h)=>[x,y,dz(d1+h)];for(let k=0;k<crossN;k++)for(let j=0;j<3;j++){let a=mix(-W,W,k/crossN),b=mix(-W,W,(k+1)/crossN),y=mix(base,top-.068,j/3),v=mix(base,top-.068,(j+1)/3);cell(end,a+.003,b-.003,y+.003,v-.003);}
  rod([[-W,top-.041,d0],[W,top-.041,d0]],.016,rub,satin,hi?8:5);
  for(const s of [-1,1]){rod([[s*W,top-.056,d0],[s*W,top-.056,d1],[s*W,top-.07,d1]],.016,black,satin,hi?8:5);}
 });
 if(close){const {turning,block}=parts26(t.kit);for(const k of [0,1])for(const s of [-1,1])turning(ctx,k,s,()=>{let z=k?G.zr:G.zf,R=k?G.rR:G.rF,X=s*(k?G.trackR:G.trackF)/2,N=hero?32:16;for(let j=0;j<N;j++)for(const side of [-1,1]){const a=j*Math.PI*2/N+side*.031;block(g,(u,v,h)=>{const q=a+u/R;return [X+side*.068+v,Math.max(0,R+(R-.016+h)*Math.cos(q)),z+(R-.016+h)*Math.sin(q)];},hero?.063:.11,.123,.026);}});}
}});
