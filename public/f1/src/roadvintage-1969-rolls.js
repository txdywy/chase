// Rolls-Royce Silver Shadow, the original of 1969 (Hong Kong, 6276), on a body of its own: an upright saloon with a square radiator shell that stands
// between two deep pockets with four small lamps, a bonnet whose raised middle narrows to that shell, wings that end in points ahead and behind, a formal
// black roof on posts in the colour of the car, a crowned boot let in between the wings, slim red lamps in its corners and cast bumpers that fold far
// round them. The bonnet hinges at the screen over a plated engine. Measured on photographs of the casting; no scans, no marks.
import {tailor,shell,lipOver} from './road100-tailor.js?v=2';
import {mix,unit,smooth} from './road100-trim.js?v=1';
import {lin,STRIDE} from './mesh.js?v=5';
import {K} from './car.js?v=7';
import {pressed} from './roadvintage-redline.js?v=1';
import {plate,soft,house,rib,redlines,without,hang,cast,RED} from './roadvintage-1970-kit.js?v=1';
const key='vintage-6276-hk-aqua-black',F=.770,WB=3.110,Z=F+WB,L=5.000;
const black=lin('#1d1d1e'),blue=lin('#78b3c7'),amber=lin('#d2401f'),ruby=lin('#b3221f'),pearl=lin('#dfe2e2');
// The bonnet: half its width, where its raised middle ends, how far back its edge lies at the screen (it bows with the glass) and ahead.
const half=d=>mix(.605,.722,unit(d/1.55)),ridge=d=>mix(.315,.665,unit((d-.02)/1.50)),END=x=>1.470+.115*(x/.72)**2,boot=d=>mix(.690,.655,unit(d-4)),AHEAD=x=>mix(.030,.085,smooth((x-.300)/.045));
const shape={...shell,ownDoors:true,front:F,length:L,sill:.300,well:.60,clearance:.03,fairing:.06,crisp:.012,flare:[0,.5,.6],columns:26,eye:.14,sidewall:[.002,.002],
 arches:[[.470,-.004,0,1],[.440,-.010,0,1]],
 body:[[0,.975,.930,.800],[.05,.985,.938,.812],[.20,1.000,.950,.828],[.50,1.020,.964,.840],[.90,1.042,.976,.848],[1.20,1.056,.984,.852],[1.50,1.068,.990,.855],[1.80,1.072,.994,.857],[2.40,1.072,.996,.858],[3.00,1.072,.996,.858],[3.50,1.072,.994,.857],[3.95,1.070,.988,.854],[4.20,1.066,.980,.851],[4.45,1.052,.970,.847],[4.65,1.030,.960,.842],[4.82,.998,.950,.836],[4.93,.965,.944,.830],[L,.935,.938,.824]],
 nose:[[.44,.045],[.55,.030],[.70,.016],[.85,.006],[.93,0]],tail:[[.40,.004],[.55,0],[.72,.012],[.84,.034],[.94,.066]],sweep:[.022,.022],
 // (the pockets of the lamps lie behind the ends of the wings; the boot bulges between its own)
 relief:(a,y,dir)=>dir<0?-.050*(1-smooth((a-.640)/.035))*smooth((y-.47)/.05):.016*(1-(a/.64)**2)*smooth((.64-a)/.05),
 shoulder:[.105,.080],shoulderAt:d=>{const e=1-smooth(d/.35),b=smooth((d-4.55)/.35);return [.105-.050*e-.050*b,.078-.030*e-.028*b];},
 cabin:{a:1.55,b:1.97,c:3.76,d:3.98,base:.78,roof:.66,door:2.68,quarter:3.45,periodSeat:true,open:{opaqueCowl:true},solo:true},seat:2.42,trimming:['#393936','#373733',true],
 lid:{start:.110,end:1.440,half:d=>d<2.5?half(d)-.016:boot(d),open:.44},
 bonnet(d,x,{yc,yh,w}){
  const wing=(v,a,b)=>mix(v,yh,smooth((x-a)/b));
  if(d<1.75){const t=unit(d/1.5),r=ridge(d),h=half(d),low=mix(.888,1.040,t**.8),crest=yc-.010*(x/r)**1.2,mid=x<r?crest:mix(crest,low,smooth((x-r+.004)/.052));
   // (the scuttle behind the bonnet rises to the foot of the screen)
   return mix(x<h?mid:wing(low,h,.085),wing(1.068,.655,.070),smooth((d-END(Math.min(x,.72))-.004)/.050));}
  if(d<3.85)return mix(yc,yh,smooth((x-.655)/.070));
  const g=boot(d),lidY=yc-.046*(x/g)**2.6-.010*smooth((x-g+.05)/.05);
  return x<g?lidY:mix(lidY,Math.max(yh,lidY+.004),smooth((x-g-.004)/.045));},
 sideWidth(d,y,{w,top,axles}){return w-.002-.030*smooth((.80-y)/.42)**1.4-.014*smooth((.40-y)/.09)+lipOver(axles,d,y,top,.008);},
 hem:(d,o)=>Math.max(o,d<.32?mix(.455,.430,unit(d/.3)):d>4.28?mix(.345,.405,unit((d-4.28)/.5)):.300),floor:d=>d<.38||d>4.25?.40:.300};
const FOOT=.985,HEAD=1.425,RAIL=1.392,X=(d,y)=>.752-.108*(y-FOOT)/(HEAD-FOOT)-.012*smooth((d-3.0)/.9),front=(x,y)=>{const t=(y-FOOT)/(HEAD-FOOT);return mix(1.545,1.935,t)+mix(.110,.055,t)*(x/.74)**2;},
 back=(x,y)=>{const t=(y-FOOT)/(HEAD-FOOT);return mix(3.985,3.800,t)-.055*(x/.74)**2;},roofY=(x,d)=>mix(1.463,1.500,smooth((d-1.95)/.65))-.034*smooth((d-2.85)/1.0)+.012*(1-(x/.62)**2);
const packed=tailor(key,{shape,wheel:{...pressed},parts:t=>{
 const {ctx,g,G,kit,hero,close,hi,far,dz,twin,grid,range,pick,bonnet,side,prow,stern,line,rod,box,drum,paint,PAINT,C,tint,dense,LIGHT,LENS}=t,kg={g,grid,range};
 const zinc=[lin('#b4b6b3'),C(.33,.80,.30)],bare=[cast,C(.30,.76,.34)],rough=[lin('#d3d5d3'),C(.34,.84,.36)],shut=[tint(paint,.28),C(PAINT[1],.30,PAINT[3])],matt=C(.62,.03,.14),plastic=C(.50,.04,.24),W0=[lin('#373733'),plastic],P=[paint,PAINT],glass=[blue,[K.GLASS,.08,.95,.85]];
 const loft=(x,rows,c,m,e=3.4,s=1)=>g.loft(rows.map(([d,w,bot,top])=>({x,z:dz(d),w,bot,top,e})),{seg:pick(18,12,7,5),sub:s,c,m});
 without(ctx,(x,y,d,f)=>f===0&&x<.738&&d>1.72&&d<3.90&&y>.90);
 const n=pick(6,4,2,0),len=pick(.14,.22,.5,9);

 // ==== the cab: a black roof with the rear quarters, everything else in the colour of the car ====
 const QUARTER=3.480,screen=[[0,RAIL],[.560,RAIL-.004,.030],[.672,1.050,.040],[0,1.044]];
 const h0=g.n;house({...t,paint:black,PAINT:matt},{X,foot:FOOT,head:HEAD,front,back,screen,rear:[[0,1.388],[.540,1.384,.030],[.620,1.088,.040],[0,1.082]],top:roofY,r:.066,glass,deep:.030,
  side:[...range(pick(6,4,2,1),q=>{const y=mix(RAIL,HEAD,q);return [front(.65,y),y];}),...range(pick(6,4,2,1),q=>{const y=mix(HEAD,FOOT,q);let d=back(.6,y);for(let i=0;i<4;i++)d=back(X(d,y),y);return [d,y];}),[QUARTER+.020,FOOT],[QUARTER-.040,RAIL]]});
 // (below its head the frame of the screen has the colour of the car)
 for(let i=h0;i<g.n;i++){const o=i*STRIDE;if(g.v[o+9]===matt[0]&&g.v[o+6]===black[0]&&g.v[o+2]<dz(1.96)&&g.v[o+1]<RAIL-.012){for(let k=0;k<3;k++)g.v[o+6+k]=paint[k];for(let k=0;k<4;k++)g.v[o+9+k]=PAINT[k];}}
 twin(()=>{const edge=y=>{let d=front(.7,y);for(let i=0;i<4;i++)d=front(X(d,y),y);return d;},A=range(pick(6,4,2,1),q=>mix(FOOT,RAIL,q));
  plate(ctx,{at:(d,y,l)=>[X(d,y)+l,y,dz(d)],out:()=>[1,0,0],outline:[...A.map(y=>[edge(y),y]),[QUARTER-.040,RAIL],[QUARTER+.020,FOOT]],c:P[0],m:P[1],deep:hi?.032:0,len,glass:[...glass,.018],pane:i=>i===1,
   holes:[[[1.800,1.046,.020],[2.655,1.046,.020],[2.655,RAIL-.008,.030],[2.085,RAIL-.008,.050]],[[2.752,1.046,.020],[3.484,1.046,.006],[3.436,RAIL-.008,.020],[2.752,RAIL-.008,.030]]].map(q=>soft(q,0,n))});
  // (the post of the screen: a sheet in the colour of the car over the black frame, a ridge down each of its edges)
  const post=(y,q,l)=>{const x0=mix(.674,.563,unit((y-1.050)/(RAIL-1.054))),x=mix(x0,X(edge(y),y),q);return [x+(q===1?l:0),y,dz(front(x,y)-l)];};
  grid(g,A.map(y=>[0,.5,1].map(q=>post(y,q,.0045))),...P,false);
  // (and the sheet under the glass)
  grid(g,[FOOT-.004,1.046].map(y=>range(pick(12,8,4,2),q=>{const x=X(edge(y),y)*q;return [x+(q===1?.003:0),y,dz(front(x,y)-.0045)];})),...P,false);
  if(hi){rib(kg,(y,q,l)=>{const p=post(y,1,.004);return [p[0]+q-.004,p[1],p[2]-l-.002];},A.map(y=>[y,0]),.011,.012,...P,false,3);rib(kg,(y,q,l)=>{const p=post(y,0,.004);return [p[0]+q+.006,p[1],p[2]-l];},A.map(y=>[y,0]),.008,.009,...P,false,3);
   // the double post between the doors, the black gutter over the windows
   const S=(d,y,l)=>[X(d,y)+l,y,dz(d)];for(const d of [2.684,2.722])rib(kg,S,[[d,FOOT+.02],[d,RAIL]],.009,.010,...P,true,3);
   rib(kg,S,[[edge(RAIL)+.01,RAIL+.004],...range(5,q=>[mix(2.1,3.40,q),RAIL+.004]),[3.74,RAIL+.004]],.013,.012,black,matt,false,3);}
  // (the sheet closes up to the foot of the glass and of the side windows)
  grid(g,[0,.5,1].map(k=>range(pick(12,8,4,2),q=>{const x=.745*q,d=mix(front(x,FOOT)-.035,front(x,1.075)+.006,k);return bonnet(d,x,.0025);})),...P,false);
  grid(g,range(pick(16,10,5,2),q=>{const d=mix(1.640,3.985,q);return [.730,.765,.800].map(x=>bonnet(d,x,.0025));}),...P,true);
  // the two long steps of the roof
  if(hi)rib(kg,(d,x,l)=>[x,roofY(x,d)+l,dz(d)],[[2.16,.345],...range(5,q=>[mix(2.4,3.3,q),.345+.010*q]),[3.58,.352]],.014,.0055,black,matt,true,3);});
 // the moulding at the foot of the screen, two across the head of the boot
 if(hi){const foot=(u,v,l)=>{const d=front(Math.abs(u),FOOT)-.022+v;return bonnet(d,Math.abs(u),l).map((q,i)=>i?q:u);};rib(kg,foot,range(pick(26,16,8,4),u=>[mix(-.735,.735,u),0]),.018,.012,...P,true,3);
  for(const [d0,w,h] of [[4.030,.018,.012],[4.120,.010,.008]])rib(kg,(u,v,l)=>bonnet(d0-.05*(u/.7)**2+v,Math.abs(u),l).map((q,i)=>i?q:u),range(pick(24,14,8,4),u=>[mix(-.665,.665,u),0]),w,h,...P,true,3);}

 // ==== the bonnet, one shell ====
 {const first=g.n,over=(a,d)=>{const r=Math.min(ridge(d),half(d)-.03),h=half(d)-.006,w=.050;return a<.5?a*2*r:a<.66?mix(r,Math.min(r+w,mix(r,h,.6)),(a-.5)/.16):mix(Math.min(r+w,mix(r,h,.6)),h,(a-.66)/.34);},nd=pick(44,20,6,4),at=(q,u,l)=>{const s=Math.sign(u),a=Math.abs(u);let d=q*1.5;for(let i=0;i<4;i++){const x=over(a,d);d=mix(AHEAD(x),END(x)-.006,q);}const x=over(a,d),p=bonnet(d,x,.006);return [s*p[0],p[1]-l,p[2]];};
  // (columns that keep to the ridge)
  const half0=[...range(pick(10,6,3,1),q=>q*.5),...pick([.54,.58,.62,.66],[.58,.66],[.66],[.66]),...range(pick(5,3,2,1),q=>mix(.66,1,q)).slice(1)],U=[...half0.slice(1).reverse().map(u=>-u),...half0],Q=range(nd,q=>q),skin=(l,c,m,flip)=>grid(g,Q.map(q=>U.map(u=>at(q,u,l))),c,m,flip);
  skin(0,...P,true);
  if(hi){const e=.030;for(const q of [0,1])grid(g,U.map(u=>[at(q,u,0),at(q,u,e)]),...P,q===1);for(const s of [-1,1])grid(g,Q.map(q=>[at(q,s,0),at(q,s,e)]),...P,s<0);
   if(hero){skin(e,...rough,false);grid(g,range(28,a=>{const w=a*2*Math.PI;return [0,1].map(k=>{const q=.50+(.150+.008*k)*Math.cos(w),u=(.340+.012*k)*Math.sin(w);return at(q,u,e+.004);});}),tint(cast,.35),matt,true);}
   const S=(u,v,l)=>at(u,v,-l);rib(kg,S,range(pick(16,10,6,3),q=>[q*.985+.01,0]),.007,.006,...P,false,3);
   // (the sharp folds of the raised middle)
   for(const s of [-1,1])rib(kg,(d,x,l)=>bonnet(d,Math.abs(x),l+.006).map((q,i)=>i?q:x),range(pick(18,12,6,3),q=>{const d=mix(.045,1.50,q);return [d,s*(ridge(d)-.006)];}),.009,.006,...P,true,3);}
  hang(ctx,first,[1.030,1.600]);
  // the dark gap round it
  if(hi)twin(()=>{line(bonnet,range(pick(20,12,6,3),q=>{const d=mix(.100,1.560,q);return [d,half(d)+.003];}),.0055,...shut,.002);line(bonnet,range(pick(14,9,5,3),q=>{const x=.720*q;return [END(x)+.006,x];}),.0070,[.006,.008,.008],matt,.002);});}

 // ==== under it, one bright casting: a block with two rows of plugs, a ribbed hose in an S, tanks and the inner wings ====
 if(hero){const b=(...a)=>box(...a,...rough);b(0,.470,.78,1.24,.03,1.26);for(const s of [-1,1])grid(g,range(8,u=>{const d=mix(.115,1.430,u),x=half(d)-.016;return [[s*x,bonnet(d,x)[1]-.012,dz(d)],[s*(x-.060),.74,dz(d)],[s*(x-.070),.470,dz(d)]];}),...rough,s>0);
  grid(g,range(6,u=>[[mix(-.70,.70,u),1.030,dz(1.436)],[mix(-.66,.66,u),.47,dz(1.42)]]),...rough,true);grid(g,range(4,u=>[[mix(-.58,.58,u),.870,dz(.114)],[mix(-.56,.56,u),.47,dz(.13)]]),...rough,false);
  b(0,.64,.80,.40,.34,.86);twin(()=>{loft(.205,[[.36,.12,.70,.800],[.40,.16,.69,.826],[1.14,.16,.69,.826],[1.18,.12,.70,.800]],...rough);for(let j=0;j<4;j++){rod([[.28,.77,.48+j*.19],[.37,.74,.49+j*.19],[.40,.60,.52+j*.19]],.030,...rough,9);rod([[.205,.82,.48+j*.19],[.205,.850,.48+j*.19]],.022,...rough,8);}
   loft(.500,[[.20,.09,.73,.800],[.24,.11,.73,.825],[1.34,.11,.73,.870],[1.38,.09,.73,.850]],...rough,8);
   loft(.490,[[.62,.10,.54,.78],[.66,.15,.53,.82],[1.02,.15,.53,.82],[1.06,.10,.54,.78]],...rough,5);});
  drum([-.02,.855,1.09],'y',[[.0005,-.08],[.150,-.075],[.165,-.055],[.165,.014],[.145,.028],[.060,.034],[.050,.048],[.0005,.050]],...rough,30);
  // (the hose: rings on a pipe)
  const H=[[-.20,.800,.20],[-.23,.850,.34],[-.16,.880,.50],[-.02,.890,.62],[.04,.892,.78],[-.02,.890,.94]],h=u=>{const k=Math.min(4.999,u*5),i=Math.floor(k),f=k-i,p=(a,b,c,d)=>.5*(2*b+(c-a)*f+(2*a-5*b+4*c-d)*f*f+(3*b-a-3*c+d)*f**3);return [0,1,2].map(j=>p(H[Math.max(0,i-1)][j],H[i][j],H[i+1][j],H[Math.min(5,i+2)][j]));};
  rod(range(20,h),.040,...rough,9);for(let j=1;j<19;j++){const a=h((j-.16)/20),c=h((j+.16)/20);rod([a,c],.052,...rough,9);}
  rod([[.30,.82,1.20],[.36,.84,1.02],[.44,.80,.90],[.47,.72,.52]],.026,...rough,8);drum([.47,.700,.50],'y',[[.0005,-.1],[.055,-.1],[.060,.02],[.045,.05],[.0005,.055]],...rough,14);loft(0,[[.170,.56,.50,.840],[.185,.60,.49,.862],[.235,.60,.49,.862],[.250,.56,.50,.840]],...rough,9);}

 // ==== the radiator: a shell with a gable, thin upright bars, a small slot in the middle of its head ====
 {const w=.322,top=x=>1.004-.072*(Math.abs(x)/w)**1.1,d0=-.030,z0=dz(d0),y0=.500,N=pick(16,10,6,4),K0=range(N,u=>mix(-w,w,u));
  grid(g,K0.map(x=>[[x*.985,top(x)-.010,z0],[x,top(x),dz(d0+.012)],[x,top(x),dz(.070)]]),...bare,true);if(hero)grid(g,K0.map(x=>[[x,top(x),dz(.070)],[x,.56,dz(.072)]]),...bare,true);
  for(const s of [-1,1])grid(g,[y0,.70,.90,top(w)-.010].map((y,i)=>[[s*w*.985,y,z0],[s*w,y+(i===3?.010:0),dz(d0+.012)],[s*w,y+(i===3?.010:0),dz(.090)]]),...bare,s<0);
  // (its face: the head with the slot, two posts, and the bars lying a little behind them)
  const HEAD0=.902;
  grid(g,K0.map(x=>{
   const t=top(x)-.010,u=x*.985;
   return close?[[u,t,z0],[u,t-.006,dz(d0-.004)],[u,HEAD0+.006,dz(d0-.004)],[u,HEAD0,z0]]:[[u,t,z0],[u,HEAD0,z0]];
  }),...bare,false);
  for(const s of [-1,1])grid(g,[y0,HEAD0].map(y=>(close?[[.290,.018],[.290,.002],[.295,-.004],[.310,-.004],[.317,0]]:[[.290,0],[.317,0]]).map(([x,l])=>[s*x,y,dz(d0+l)])),...bare,s<0);
  grid(g,[y0,HEAD0].map(y=>[-.290,.290].map(x=>[x,y,dz(d0+.018)])),[.052,.058,.060],C(.49,.48,.16),false);
  grid(g,[[-.290,HEAD0],[.290,HEAD0]].map(([x,y])=>[[x,y,z0],[x,y,dz(d0+.018)]]),...bare,false);
  // Narrow rounded crests and rolled roots leave a dark slot between adjacent bars.
  const k=pick(33,27,13,0);
  for(let j=0;j<k;j++){
   const x=mix(-.277,.277,j/(k-1)),q=.290/k*.62;
   const profile=close?[[-1,.018],[-.84,.008],[-.58,.003],[-.32,.001],[.32,.001],[.58,.003],[.84,.008],[1,.018]]:[[-1,.018],[-.5,.003],[.5,.003],[1,.018]];
   grid(g,(close?[y0,y0+.015,HEAD0-.012,HEAD0]:[y0,HEAD0]).map(y=>profile.map(([u,l])=>[x+q*u,y,dz(d0+l+(close&&(y===y0||y===HEAD0)?.005:0))])),...bare,false);
  }
  if(hi){grid(g,[.908,.980].map(y=>[-.022,.022].map(x=>[x,y,dz(d0-(close?.0060:.0015))])),[.03,.032,.03],matt,false);for(const s of [-1,1])rib(kg,(x,y,l)=>[x,y,dz(d0-l)],[[s*.030,.905],[s*.030,top(.03)-.014]],.006,.008,...bare,s>0,2);
   rib(kg,(x,y,l)=>[x,y,dz(d0-l)],[[-.300,HEAD0],[.300,HEAD0]],.007,.006,...bare,true,3);}}

 // ==== the nose beside it: a pocket with two lamps under a brow, a slot below, the painted lamp in the corner ====
 twin(()=>{const ring=(x0,x1,y0,y1,r,w,h,c=P,f=prow)=>{const q=soft([[x0,y0],[x1,y0],[x1,y1],[x0,y1]],r,n);rib(kg,f,[...q,q[0]],w,h,...c,f!==prow,3);return q;};
  const lamp=x=>{const y=.765,q=prow(x,y,0)[2]-dz(0);if(!hi){drum([x,y,q],'z',[[.054,.03],[.054,-.012],[.0005,-.026]].reverse(),pearl,LENS,pick(20,14,8,6));return;}
   drum([x,y,q],'z',[[.070,.02],[.070,-.012],[.064,-.019],[.055,-.014],[.050,-.006]].reverse(),...P,pick(26,18,10,6));if(close)drum([x,y,q],'z',[[.060,-.014],[.059,-.020],[.056,-.023],[.052,-.022],[.049,-.017],[.049,-.008]].reverse(),...bare,pick(28,18,8,6));
   drum([x,y,q],'z',[[.050,-.004],[.045,-.020],[.030,-.029],[.0005,-.033]].reverse(),pearl,LENS,pick(22,14,8,6));};
  lamp(.398);lamp(.545);
  if(hi){ring(.338,.612,.682,.852,.060,.012,.014);rib(kg,prow,[[.345,.858],[.47,.866],[.590,.858],[.618,.835]],.014,.024,...P,false,3);ring(.372,.585,.575,.640,.028,.010,.012);if(close){const q=soft([[.384,.586],[.573,.586],[.573,.629],[.384,.629]],.020,n);plate(ctx,{at:(x,y,l)=>prow(x,y,.002+l),out:()=>[0,0,-1],outline:q,c:tint(paint,.55),m:PAINT,deep:0,len:.3});}
   ring(.702,.776,.625,.800,.030,.010,.016);}
  plate(ctx,{at:(x,y,l)=>prow(x,y,.010+l),out:()=>[0,0,-1],outline:soft([[.708,.632],[.770,.632],[.770,.792],[.708,.792]],.024,hi?3:0),c:amber,m:LENS,deep:0,len:.2});
 });

 // ==== the boot: its gap along the wings, the panel pressed into its face, a red lamp in either corner ====
 if(hi)twin(()=>{const gd=d=>boot(d)+.006;line(bonnet,range(pick(12,8,5,3),q=>{const d=mix(4.030,4.985,q);return [d,gd(d)];}),.0070,...shut,.002);line(stern,[[.662,.900],[.664,.70],[.666,.440]],.0070,...shut,.005);});
 if(hi){const q=[[-.545,.440],[-.535,.66],[-.500,.755,.05],[-.30,.790],[0,.800],[.30,.790],[.500,.755,.05],[.535,.66],[.545,.440]];rib(kg,stern,soft(q.map(([x,y,r])=>[x,y,r||0]),0,n),.009,.006,...P,false,3);}
 twin(()=>{const a=[.735,.500],b=[.768,.840],lamp=(x,y,l)=>stern(x,y,l);
  if(hi)rib(kg,stern,[[.722,.480],[.718,.70],[.728,.868],[.752,.884],[.776,.868],[.782,.70],[.782,.480]],.010,.016,...P,false,3);
  plate(ctx,{at:(x,y,l)=>lamp(x,y,.012+l),out:()=>[0,0,1],outline:soft([[a[0]-.004,a[1]],[b[0]+.004,a[1]],[b[0],b[1]],[a[0],b[1]]],.014,hi?2:0),c:ruby,m:LIGHT,deep:0,len:.2});});

 // ==== the bumpers: a square bar ahead with a block for a number and two horns, a round one behind; both run far back along the flank ====
 {const path=(u,w,dx,r,arm)=>{// 0..1: from the middle round the corner and back along the side: [x, how far back from the front line, turn]
   const A=w-r,B=r*Math.PI/2,C0=arm-r,s=u*(A+B+C0);if(s<A)return [s,dx*(s/w)**2,0];if(s<A+B){const a=(s-A)/r;return [A+r*Math.sin(a),dx*(A/w)**2+r*(1-Math.cos(a)),a];}return [w-.010*(s-A-B),dx*(A/w)**2+r+(s-A-B),Math.PI/2];};
  const bar=(dir,d0,y,sec,w,r,arm)=>twin(()=>{const M=pick(30,18,7,5);grid(g,range(M,u=>{const [x,b,a]=path(u,w,.050,r,arm),e=Math.sqrt(Math.max(.02,1-unit((u-.93)/.07)**2));return sec.map(([v,l])=>[x+l*Math.sin(a)*mix(.4,1,e),y+v*mix(.55,1,e),dz(d0+dir*(b-l*Math.cos(a)))]);}),...zinc,dir<0);
   // (the end of the arm)
   const [x,b,a]=path(1,w,.050,r,arm);grid(g,[sec.map(([v,l])=>[x+l*Math.sin(a)*.48,y+v*.59,dz(d0+dir*b)]),sec.map(()=>[x-.02,y,dz(d0+dir*b)])],...zinc,dir>0);});
  const S=hi?[[.074,-.060],[.074,.004],[.060,.022],[.014,.030],[-.014,.030],[-.060,.022],[-.074,.004],[-.074,-.060]]:[[.074,-.06],[.066,.024],[-.066,.024],[-.074,-.06]];bar(1,-.085,.435,S,.862,.090,.330);
  const R=range(pick(10,7,4,3),v=>{const a=mix(Math.PI*.72,-Math.PI*.72,v);return [.062*Math.sin(a),.062*Math.cos(a)-.030];});bar(-1,L+.085,.440,R,.858,.095,.440);
  // the block for the number, the horns
  loft(0,[[-.150,.54,.335,.455],[-.140,.585,.325,.468],[-.06,.585,.325,.468]],...zinc,9);if(hi)rib(kg,(x,y,l)=>[x,y,dz(-.148-l)],[[-.272,.440],[.272,.440]],.010,.008,...zinc,true,3);
  twin(()=>{loft(.530,[[-.138,.060,.350,.560],[-.128,.092,.325,.592],[-.095,.108,.310,.610],[-.040,.108,.315,.600]],...zinc,2.6,hi?2:1);loft(.650,[[L+.040,.085,.345,.560],[L+.085,.085,.340,.566],[L+.118,.070,.355,.540],[L+.128,.040,.385,.500]],...zinc,2.6,hi?2:1);});
  box(0,.420,-.010,1.40,.060,.10,...zinc);box(0,.420,L+.010,1.40,.055,.10,...zinc);}

 // ==== the flank: one fine fold from lamp to lamp under the edge of the wings, the gaps of four doors, a small lamp on the wing ====
 twin(()=>{if(!hi)return;const fold=[[.055,.880],[.40,.893],[1.0,.904],[1.75,.910],[2.68,.910],[3.48,.906],[4.0,.900],[4.5,.888],[4.93,.872]];rib(kg,side,dense(fold,close?.16:.3),.014,.010,...P,false,4);
  for(const q of [[[1.748,.975],[1.746,.70],[1.752,.312]],[[2.690,.978],[2.690,.66],[2.694,.312]],[[3.500,.975],[3.506,.915],[3.478,.880],[3.430,.800],[3.402,.690],[3.386,.560],[3.345,.400],[3.322,.312]]])line(side,q,.0052,...shut,.003);
  rib(kg,side,[[1.262,.338],[1.8,.337],[2.3,.336],[2.9,.337],[3.39,.338]],.009,.006,...P,false,3);
  const q=soft([[1.365,.770],[1.440,.770],[1.440,.796],[1.365,.796]],.012,n);plate(ctx,{at:(d,y,l)=>side(d,y,.010+l),out:()=>[1,0,0],outline:q,c:P[0],m:P[1],deep:0,len:.3});rib(kg,side,[...q,q[0]],.006,.010,...P,false,3);});

 // ==== underneath: a flat bright floor, the prop shaft, one long pipe ====
 box(0,.298,2.33,1.56,.034,2.10,...zinc);box(0,.385,.30,1.30,.05,.56,...zinc);box(0,.400,4.62,1.30,.05,.60,...zinc);for(const [d,r] of [[F,G.rF],[Z,G.rR]])rod([[-.72,r,d],[.72,r,d]],.028,...zinc,pick(10,8,5,4));
 if(hi){rod([[0,.276,1.34],[0,.282,Z-.20]],.026,...zinc,7);drum([0,.345,Z],'z',[[.0005,-.16],[.06,-.14],[.110,-.05],[.115,.03],[.08,.10],[.0005,.12]],...zinc,pick(16,12,8,6));rod([[.20,.33,.75],[.44,.285,1.45],[.56,.272,1.75],[.56,.272,2.90],[.40,.285,3.35],[.38,.345,4.50]],.022,...zinc,6);loft(.56,[[2.0,.07,.245,.30],[2.04,.10,.238,.306],[2.50,.10,.238,.306],[2.54,.07,.245,.30]],...zinc);}

 // ==== one piece of dark plastic inside: two chairs with pleated backs, a bench, a dash ====
 const T=[lin('#393936'),C(.52,.04,.10)];box(0,.45,2.60,1.24,.04,2.10,...W0);box(0,.945,3.72,1.38,.04,.34,...W0);
 grid(g,range(pick(8,5,3,2),u=>{const q=2*u-1;return [[q*.72,.992,dz(1.570+.110*q*q)],[q*.72,1.018,dz(1.72)],[q*.72,1.018,dz(1.84)],[q*.72,.90,dz(1.87)]];}),...W0,true);
 twin(()=>{grid(g,range(pick(6,4,2,1),u=>{const d=mix(1.74,3.84,u);return [[.720,1.020,dz(d)],[.705,.84,dz(d)]];}),...W0);
  loft(.345,[[2.16,.48,.44,.60],[2.26,.55,.43,.640],[2.56,.55,.43,.645],[2.62,.50,.45,.62]],...T,3.4,hi?2:1);loft(.345,[[2.44,.42,.58,1.210],[2.50,.54,.54,1.285],[2.62,.54,.54,1.285],[2.69,.46,.60,1.230]],...T,4.2,hi?2:1);
  if(close)for(let j=-4;j<5;j++)rod([[.345+j*.050,.72,2.502],[.345+j*.050,1.235,2.496]],.010,...W0,4);
  loft(.325,[[3.06,.56,.44,.62],[3.16,.62,.44,.66],[3.50,.62,.44,.66]],...T,3.4);loft(.325,[[3.44,.56,.58,1.120],[3.52,.62,.54,1.175],[3.64,.60,.54,1.165]],...T,3.6);});
 {const x=-.360,y=1.080,d=2.06,a=g.n,Rr=.165;if(!far){rod([[x,.97,1.84],[x,y,d]],.018,...W0,6);g.tube(range(pick(26,18,12,8),u=>[x+Rr*Math.cos(u*2*Math.PI),y+Rr*.88*Math.sin(u*2*Math.PI),dz(d-.34*Rr*Math.sin(u*2*Math.PI))]),.013,.013,{sides:pick(7,5,4,3),c:W0[0],m:W0[1]});
  for(const q of [0,Math.PI,1.5*Math.PI])rod([[x,y,d],[x+Rr*Math.cos(q),y+Rr*.88*Math.sin(q),d-.34*Rr*Math.sin(q)]],.012,...W0,4);for(let i=a;i<g.n;i++){const k=i*STRIDE;g.v[k+13]=x;g.v[k+14]=y;g.v[k+15]=dz(d);g.v[k+16]=3;}}}
 redlines(ctx,kit,[1,1],RED);
}});
export const pack={...packed,openers:()=>({[key]:()=>{}})};
