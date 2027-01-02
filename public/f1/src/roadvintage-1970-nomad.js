// Classic Nomad, the original of 1970 (US, 6404), on a body of its own: hooded wings over two cast lamps a side, a grille slot in cast metal,
// a bonnet with two louvred humps that takes the front slab with it and hinges at the screen, an upright corner post with the glass
// running round it, an open roof hatch, nine ribs over the roof, side posts that lean forward, a ribbed gate that rolls over its top, red
// painted lamps, cast bumpers and pipes, the rear wheels larger. Measured on photographs of the casting; no scans, no marks.
import {tailor,shell,lipOver} from './road100-tailor.js?v=2';
import {mix,unit,smooth,bump} from './road100-trim.js?v=1';
import {lin} from './mesh.js?v=5';
import {K} from './car.js?v=7';
import {pressed} from './roadvintage-redline.js?v=1';
import {plate,soft,rolled,rib,redlines,without,hang,cast,RED} from './roadvintage-1970-kit.js?v=1';
const key='vintage-6404-us-purple',F=.755,WB=2.95,Z=F+WB,L=4.86,LID=1.200,half=d=>mix(.566,.690,unit(d/LID)**.9),HATCH=[1.86,2.37,.415];
const white=lin('#f0eedb'),clear=lin('#bfc6bf'),red=lin('#a3221f'),dark=[.012,.012,.013];
const gate=d=>smooth((d-4.36)/.16);
const shape={...shell,ownDoors:true,front:F,length:L,sill:.365,well:.60,clearance:.03,fairing:.07,crisp:.014,flare:[0,.5,.6],columns:22,dish:true,eye:.14,sidewall:[.002,.004],
 arches:[[.452,.010,0,1],[.492,-.004,0,1]],
 body:[[0,.985,1.000,.875],[.06,1.000,1.010,.886],[.20,1.022,1.026,.896],[.50,1.052,1.046,.902],[.90,1.080,1.072,.905],[1.20,1.094,1.092,.906],[1.45,1.104,1.104,.906],[1.80,1.110,1.110,.906],[2.50,1.112,1.112,.906],[3.20,1.112,1.112,.906],[3.80,1.110,1.112,.905],[4.30,1.100,1.112,.902],[4.50,1.082,1.112,.898],[4.66,1.046,1.112,.893],[4.78,.990,1.112,.888],[4.84,.930,1.113,.884],[L,.895,1.113,.882]],
 nose:[[.46,.150],[.60,.128],[.77,.098],[.86,.070],[.93,.034],[.985,.006]],tail:[[.50,.040],[.62,.020],[.80,.018],[.895,.016],[1.00,.010],[1.09,0]],sweep:[.030,.020],
 // (the gate stands in from the ends of the fins)
 relief:(a,y,dir)=>dir<0?0:-.052*(1-smooth((a-.745)/.05)),
 shoulder:[.090,.070],shoulderAt:d=>{const e=1-smooth(d/.40),b=smooth((d-4.1)/.5);return [.100-.030*e-.045*b,.072-.018*e-.030*b];},
 cabin:{a:1.33,b:1.72,c:4.0,d:4.46,base:.80,roof:.70,door:2.40,quarter:4.20,open:{opaqueCowl:true},solo:true,roofHole:HATCH},seat:2.30,trimming:['#f0eedb','#dddac7',true],
 lid:{start:.20,end:LID,half,open:.44},
 bonnet(d,x,{yc,yh}){
  // the bonnet: a slab with a soft crown between two valleys; the wings beside it run forward as hoods
  const h=half(d),lie=1-smooth((d-LID)/.10),e=smooth((.34-d)/.30);
  const slab=yc-.016*(x/h)**2-.030*smooth((x-h+.10)/.10)*e,wing=mix(yh-.006,slab-.020,(1-smooth((x-h-.012)/mix(.130,.090,unit(d))))*.9);
  const front=x<h?slab-.010*smooth((x-h+.035)/.035):wing;
  const hump=.062*smooth((d-.34)/.50)*(1-smooth((d-1.135)/.035))*smooth((.158-Math.abs(x-.235))/.045)*smooth((.060+.110*smooth((d-.30)/.45)-Math.abs(x-.235))/.05);
  const back=mix(yh,yc,1-smooth((x-.665)/.055));
  return (d>3?mix(mix(yc,yh,unit(x/.8)**2),back,gate(d)):mix(mix(yc,yh,unit(x/.8)**2),front,lie))+hump;},
 sideWidth(d,y,{w,top,axles}){return w-.005-.020*smooth((y-.86)/.25)**1.5-.018*smooth((.66-y)/.30)+lipOver(axles,d,y,top,.006);},
 hem:(d,o)=>Math.max(o,d>1.15&&d<1.45?.365+(1.385-d)*1.25:0,d>4.15&&d<4.30?.44+(4.265-d)*1.9:0,d<.40?mix(.47,.44,d/.4):d>L-.66?mix(.44,.55,unit((d-L+.66)/.60)):.365),floor:d=>d<.44||d>L-.62?.42:.330};
// ---- the house over it ----
const TOP=1.475,X=(d,y)=>.815-.115*(y-1.085)/.40-.018*smooth((d-3.6)/.8),roofY=(x,d)=>{const y=d<2.1?mix(1.522,1.586,Math.sin(Math.PI/2*unit((d-1.62)/.48))):d<2.7?mix(1.586,1.592,(d-2.1)/.6):d<3.3?1.592:mix(1.592,1.545,((d-3.3)/.78)**1.6);return y+.016*(1-(x/.66)**2);};
const side0=[[1.635,1.085],[4.325,1.085],[4.060,TOP],[1.645,TOP]];
const panes=[[[1.792,1.128,.030],[2.550,1.128,.035],[2.405,1.450,.045],[1.800,1.450,.070]],[[2.700,1.128,.030],[3.385,1.128,.030],[3.220,1.450,.035],[2.560,1.450,.035]],[[3.525,1.128,.030],[4.170,1.128,.040],[4.000,1.450,.045],[3.380,1.450,.035]]];
const back=(x,y)=>{const t=(y-1.085)/(TOP-1.085);return mix(4.325,4.060,t)+.110*(1-Math.min(1,Math.abs(x)/X(4.2,y))**2);};
const pack0=tailor(key,{shape,wheel:{...pressed},parts:t=>{
 const {ctx,g,G,kit,hero,close,hi,far,dz,twin,grid,range,pick,bonnet,side,prow,stern,front,rear,line,rod,box,drum,blob,paint,PAINT,C,tint,satin,seal,LIGHT}=t,M=kit.METAL,CAST=[cast,C(.34,.72,.30)],zinc=[lin('#9fa19f'),C(.36,.80,.26)];
 const plastic=C(.50,.03,.27),glass=[clear,[K.GLASS,.08,.95,.85]],shut=[tint(paint,.20),C(PAINT[1],.30,PAINT[3])],out=([x])=>[Math.sign(x)||1,0,0];
 // The slab of the front belongs to the bonnet: the body is open there, down to the top of the cast grille.
 without(ctx,(x,y,d,f)=>f===0&&x<half(.2)+.006&&d<.206&&y>.762&&y<1.06&&x<half(d)+.006);without(ctx,(x,y,d,f)=>f===0&&x<half(.2)+.006&&d<.215&&d>.17&&y>.43&&y<1.06); // (and the front wall of the well)
 without(ctx,(x,y,d,f)=>f===0&&x<.80&&d>1.42&&d<4.40&&y>1.03); // (and under the house: there is white plastic inside, no deck)
 // ---- the bonnet, with its slab, its edges and the louvres at the end of each hump ----
 const first=g.n,nx=pick(26,12,6,3),face=(x,q)=>{const y1=bonnet(.065,x)[1]-.022,y=mix(.772,y1,q);return front(x,y,.010);};
 const rows=[...range(pick(6,4,2,1),q=>x=>face(x,q)),...[.020,.060].map(k=>x=>bonnet(.050+k,x,.002)),...range(pick(56,26,9,4),q=>x=>bonnet(mix(.15,LID-.006,q),x,.002))];
 const wide=i=>{const d=i<rows.length?unit((i-pick(6,4,2,1)-2)/pick(56,26,9,4)):1;return half(d*LID)-.006;};
 const skin=(lift,c,m,flip)=>grid(g,rows.map((f,i)=>range(nx,u=>{const p=f(-wide(i)+2*wide(i)*u);return [p[0],p[1]-lift,p[2]];})),c,m,flip);
 skin(0,paint,PAINT,true);
 if(hero){skin(.026,tint(paint,.55),PAINT,false);
  for(const s of [-1,1])grid(g,rows.map((f,i)=>{const p=f(s*wide(i));return [p,[p[0],p[1]-.026,p[2]]];}),paint,PAINT,s<0);
  for(const f of [rows[0],rows.at(-1)])grid(g,range(nx,u=>{const w=wide(f===rows[0]?0:rows.length),p=f(-w+2*w*u);return [p,[p[0],p[1]-.026,p[2]]];}),paint,PAINT,f!==rows[0]);
  for(const s of [-1,1])for(let j=0;j<4;j++){const d=.930+j*.052;rib({g,grid,range},(d,x,l)=>bonnet(d,x,l+.002),range(4,u=>[d,s*mix(.110,.358,u)]),.013,.016,paint,PAINT,true,close?4:2);if(close)grid(g,[.016,.026].map(e=>range(4,u=>bonnet(d+e,s*mix(.115,.353,u),.0045))),...shut);}}
 hang(ctx,first,[1.085,LID+.01]);
 // ---- what lies under it: one rough casting, all of it bare ----
 if(hero){const b=(...a)=>box(...a,...CAST); // (only the lid of the showroom's mesh opens)
  if(hi){for(const s of [-1,1])grid(g,range(6,u=>{const d=mix(.09,LID-.004,u),x=half(d)+.002;return [[s*x,bonnet(d,x)[1]-.012,dz(d)],[s*(x-.045),.60,dz(d)],[s*(x-.06),.45,dz(d)]];}),tint(paint,.50),PAINT,s>0);
   grid(g,range(4,u=>[[mix(-.66,.66,u),1.05,dz(LID-.006)],[mix(-.62,.62,u),.46,dz(LID-.03)]]),tint(paint,.50),PAINT,true);}
  b(0,.735,.155,1.06,.045,.17);b(0,.68,.285,.86,.36,.085);if(hi)for(let j=0;j<9;j++)b(-.36+j*.09,.865,.285,.030,.020,.10);
  b(0,.60,.77,.44,.34,.74);b(0,.80,.77,.30,.10,.66);
  if(hi){twin(()=>{g.loft([[.42,.14,.72,.845],[.46,.17,.71,.868],[1.06,.17,.71,.872],[1.10,.14,.72,.85]].map(([d,w,bot,top])=>({x:.235,z:dz(d),w,bot,top,e:3.6})),{seg:pick(14,10,6,4),sub:1,c:CAST[0],m:CAST[1]});
    for(let j=0;j<4;j++){rod([[.31,.76,.50+j*.155],[.40,.74,.51+j*.155],[.44,.60,.55+j*.155]],.028,...CAST,pick(9,6,4,3));if(hero)rod([[.235,.865,.50+j*.155],[.235,.886,.50+j*.155]],.020,...CAST,7);}
    rod([[.44,.60,.52],[.44,.57,.80],[.43,.52,1.10]],.042,...CAST,pick(10,7,5,4));
    g.loft([[.36,.13,.56,.80],[.38,.17,.55,.83],[.60,.17,.55,.83],[.62,.13,.56,.80]].map(([d,w,bot,top])=>({x:.47,z:dz(d),w,bot,top,e:5})),{seg:pick(14,9,6,4),sub:1,c:CAST[0],m:CAST[1]});});
   drum([0,.885,.74],'y',[[.0005,-.06],[.155,-.055],[.172,-.040],[.172,.018],[.155,.030],[.085,.034],[.080,.044],[.030,.046],[.024,.066],[.0005,.068]],...CAST,pick(30,20,12,8));
   drum([0,.70,.385],'z',[[.0005,-.03],[.06,-.03],[.19,-.014],[.20,.0],[.19,.012],[.0005,.02]],...CAST,pick(24,16,10,6));drum([-.33,.80,1.105],'z',[[.0005,-.06],[.085,-.055],[.095,.0],[.085,.05],[.0005,.05]],...CAST,pick(18,12,8,5));
   rod([[.02,.80,.40],[.10,.88,.46],[.22,.885,.44]],.022,...CAST,6);b(.34,.83,1.10,.17,.10,.10);}}
 // ---- the front: one piece of cast metal behind the hoods ----
 const head=x=>x<.600?.764:mix(.764,.948,Math.sqrt(Math.max(0,1-((x-.755)/.155)**2))),N=pick(26,16,9,4);
 twin(()=>{grid(g,range(N,u=>{const x=.872*u,y1=x<.60?.764:Math.max(.764,head(Math.min(.90,x)));return range(pick(8,5,3,2),v=>prow(x,mix(.44,y1,v),.006));}),...CAST,true);
  // (it runs round the corner in a strip: the wing is cut back behind the lamps)
  if(!far)grid(g,range(pick(8,5,3,1),v=>{const y=mix(.45,.900,v),b=.030+.135*Math.sqrt(1-unit((y-.60)/.30)**2);return range(3,u=>side(mix(.004,b,u),y,.005));}),...CAST,false);
  // Revolve from the pole out so both the dish and its rolled lip face forward.
  const lamp=(x,y,r)=>{
   const q=prow(x,y,0)[2]-dz(0);
   const section=close?[[0,-.041],[.22,-.040],[.42,-.037],[.61,-.030],[.74,-.019],[.79,-.012],[.84,-.012],[.88,-.024],[.91,-.032],[.97,-.035],[1.03,-.032],[1.08,-.026],[1.10,-.018],[1.10,.020]]:
    hi?[[0,-.039],[.36,-.036],[.66,-.026],[.80,-.012],[.84,-.014],[.90,-.032],[1.03,-.032],[1.10,-.020],[1.10,.02]]:
    [[0,-.036],[1,-.030],[1,.02]];
   drum([x,y,q],'z',section.map(([k,d])=>[k*r||.0005,d]),...CAST,pick(36,22,11,6));
  };
  lamp(.752,.832,.094);lamp(.752,.607,.097);
  // (the frame of the grille stands out of it, round a slot)
  const S=close?[[0,.750],[.36,.750],[.50,.750],[.555,.748],[.570,.744],[.579,.736],[.582,.72],[.582,.70],[.563,.525],[.559,.501],[.552,.488],[.540,.481],[.52,.48],[.36,.48],[0,.480]]:[[0,.750],[.50,.750],[.575,.745],[.582,.70],[.560,.500],[.540,.480],[0,.480]],fr=(x,y,l)=>prow(x,y,l);
  if(hi){grid(g,S.map(([x,y],i)=>{const c=[0,.615],k=(e)=>[mix(x,c[0],e*(x?.19:0)),mix(y,c[1],e)];return (close?[[0,.008],[.012,.027],[.035,.040],[.085,.045],[.15,.046],[.215,.044],[.25,.038],[.28,.027],[.30,.012]]:[[0,.008],[.03,.040],[.15,.046],[.24,.040],[.30,.012]]).map(([e,l])=>{const q=k(e);return fr(i&&i<S.length-1?q[0]:0,q[1],l);});}),...CAST,false);
   blob(prow,[[-.02,.556,.692],[.40,.556,.692],[.470,.560,.688]],...CAST,.026,{n:pick(14,9,5,3),across:2,r0:0,r1:.035});
   blob(prow,[[-.02,.572,.676],[.39,.572,.676],[.452,.576,.672]],dark,C(.7),.030,{n:pick(14,9,5,3),across:2,r0:0,r1:.035});}
  else blob(prow,[[-.02,.565,.680],[.39,.565,.680],[.452,.570,.676]],dark,C(.7),.020,{n:5,across:2,r0:0,r1:.03});});
 // ---- bumpers: round bars of cast metal that fold round the corners, a little lower in the middle ----
 const bar=(f,y,h,l,x1)=>{const n=pick(22,14,8,4),m=pick(10,7,5,3),dir=f===prow?-1:1;
  const at=(u,a)=>{const s=Math.min(1,u),e=Math.sqrt(Math.max(0,1-unit((s-.955)/.045)**2)),x=x1*s,o=l+.018*smooth((u-.70)/.20)-.030*smooth((u-.93)/.07),yy=y+.012*smooth((u-.6)/.35),p=f(Math.min(x,.86),.60,0)[2]-dz(0);return [x,yy+h*mix(.25,1,e)*Math.sin(a),dz(p+dir*(-.02+o*mix(.35,1,e)*Math.cos(a)))];};
  twin(()=>{grid(g,range(n,u=>range(m,v=>at(1-(1-u)**1.5,mix(-Math.PI/2,Math.PI/2,v)))),...zinc,dir<0);
   // (the arm that runs back along the corner)
   grid(g,range(pick(10,6,4,2),v=>range(pick(8,6,4,3),q=>{const a=mix(-Math.PI/2,Math.PI/2,q),e=Math.sqrt(Math.max(0,1-unit((v-.72)/.28)**2)),p=at(1,0)[2];return [x1-.055+.055*mix(.3,1,e)*Math.cos(a),y+.012+h*mix(.3,1,e)*Math.sin(a),p-dir*mix(-.045,.235,v)];})),...zinc,dir>0);});};
 bar(prow,.365,.094,.200,.925);bar(stern,.530,.098,.160,.920);
 // ---- the tail: seven ribs that come over the top of the gate, its frame, the painted lamps ----
 const over=(x,q,l)=>{if(q<1){const y=mix(.600,.893,q);return rear(x,y,l);}const d=mix(L-.002,4.462,(q-1)**1.5);return bonnet(d,x,l);};
 twin(()=>{for(let j=0;j<4;j++){const x=.1765*j;if(far&&j%2)continue;const w=.015;
   const path=range(pick(36,22,7,3),u=>2*u);
   const section=close?[-1,-.86,-.67,-.42,0,.42,.67,.86,1]:hi?[-1,-.5,0,.5,1]:[-1,0,1];
   const offsets=j?section:section.slice((section.length-1)/2);
   grid(g,path.map(q=>offsets.map(k=>{
    const fade=close?smooth(q/.10)*smooth((2-q)/.13):1;
    return over(x+w*k,q,.024*fade*(1-k*k)-.001);
   })),paint,PAINT,true);}
  if(hi){line(rear,[[0,.592],[.620,.592]],.0060,...shut,.004);line(rear,[[0,.574],[.640,.574]],.0070,paint,PAINT,.006,true);grid(g,range(pick(24,14,6,3),u=>[0,1].map(k=>over(.628+.010*k,2*u,.0035))),...shut,true);}
  // (each lamp: a red field in the end of the fin, wider at its foot)
  const L0=[[.758,.765],[.868,.765],[.866,1.030],[.800,1.030],[.772,.940]];
  plate(ctx,{at:(x,y,l)=>rear(x,y,l+.004),out:()=>[0,0,1],outline:soft(L0,.020,hi?3:0),c:red,m:LIGHT,len:.12});
  if(hi)line(rear,[[.752,.752],[.874,.752]],.005,...shut,.004);});
 // ---- the flank: the fold that runs from the nose through the door, the door's gaps ----
 twin(()=>{const S=(d,y,l)=>side(d,y,l);
  if(hi){const fold=range(pick(30,20,10,4),u=>mix(.10,2.600,u));grid(g,fold.map(d=>{const y=.890+.012*smooth((d-1.0)/1.2);return [[.020,.0005],[.006,.009],[-.004,.009],[-.010,.0005]].map(([e,l])=>S(d,y+e,l));}),paint,PAINT,true);
   line(side,[[1.560,1.055],[1.560,.80],[1.565,.440],[1.590,.402],[2.560,.402],[2.590,.440],[2.600,.80],[2.600,1.055]],.0052,...shut,.004);}
  // (the pipes of the casting under the sill)
  box(.800,.342,2.32,.190,.052,1.76,...zinc);
  rod([[.800,.305,1.36],[.865,.298,1.42],[.872,.296,1.70],[.872,.296,2.86],[.868,.298,3.10],[.800,.305,3.16]],.034,...zinc,pick(12,8,5,4));
  g.loft([[1.68,.06,.245,.325],[1.72,.10,.205,.342],[2.74,.10,.205,.342],[2.79,.06,.245,.325]].map(([d,w,bot,top])=>({x:.872,z:dz(d),w,bot,top,e:3.4})),{seg:pick(16,10,7,4),sub:1,c:zinc[0],m:zinc[1]});});
 // ---- underneath: a flat cast floor, both axles, the prop shaft with its bulb, two tail pipes ----
 box(0,.318,2.25,1.50,.030,1.80,...zinc);box(0,.390,.37,1.20,.05,.50,...zinc);box(0,.415,4.47,1.30,.05,.46,...zinc);box(0,.340,Z-.42,.90,.03,.60,...zinc);
 for(const [d,r] of [[F,G.rF],[Z,G.rR]])rod([[-.72,r,d],[.72,r,d]],.030,...zinc,pick(10,8,5,4));
 if(hi){rod([[0,.290,1.30],[0,.300,Z-.18]],.030,...zinc,8);drum([0,.345,Z],'z',[[.0005,-.16],[.06,-.14],[.115,-.05],[.120,.03],[.08,.10],[.0005,.12]],...zinc,pick(16,12,8,6));twin(()=>rod([[.42,.33,3.0],[.50,.335,4.20],[.50,.345,4.62]],.030,...zinc,8));}
 // ---- the house: two sides, the frame of the gate, the roof with a rolled edge ----
 const n=pick(6,4,2,0);
 twin(()=>{
  plate(ctx,{at:(d,y,l)=>[X(d,y)+l,y,dz(d)],out,outline:side0,holes:panes.map(p=>soft(p,0,n)),c:paint,m:PAINT,deep:hi?.045:0,len:pick(.16,.24,.5,9),glass:[...glass,.030],pane:i=>i>0});
  // (half of the frame round the rear window, the glass in it)
  const B=(x,y,l)=>[x,y,dz(back(x,y)+l)],w0=.560,w1=.540;
  plate(ctx,{at:B,out:()=>[0,.3,1],outline:[[0,TOP],[0,1.420],[w1-.05,1.420],[w1-.01,1.408],[w1,1.37],[w0,1.110],[w0,1.085],[X(4.325,1.085),1.085],[(X(4.325,1.085)+X(4.06,TOP))/2,(1.085+TOP)/2],[X(4.060,TOP),TOP]],c:paint,m:PAINT,len:pick(.14,.22,.5,9)});
  if(hi)grid(g,[[0,1.420],[w1-.05,1.420],[w1-.01,1.408],[w1,1.37],[w0,1.110],[w0,1.085]].map(p=>[B(...p,0),B(...p,-.045)]),paint,PAINT);
  grid(g,range(pick(6,4,2,1),v=>range(pick(8,5,3,2),u=>{const y=mix(1.085,1.425,v);return B(.565*u,y,-.028);})),...glass,false);});
 // the edge of the roof, from the middle of the front round both corners to the middle of the gate
 const m=pick(10,6,3,2),E=[...range(m,u=>{const x=.655*u;return [x,1.585+.045*(x/.69)**2,0,1];}),...(hi?range(4,u=>{const a=u*Math.PI/2,r=.045;return [X(1.66,TOP)-r+r*Math.sin(a),1.670-r*Math.cos(a)+.004,-Math.sin(a),Math.cos(a)];}):[[X(1.66,TOP)-.01,1.640,-.7,.7]]),...range(pick(14,9,4,2),u=>{const d=mix(1.70,4.02,u);return [X(d,TOP),d,-1,0];}),...(hi?range(3,u=>{const a=u*Math.PI/2;return [X(4.05,TOP)-.02+.02*Math.cos(a),4.045+.030*Math.sin(a),-Math.cos(a),-Math.sin(a)];}):[[X(4.05,TOP)-.01,4.06,-.7,-.7]]),...range(m,u=>{const x=mix(X(4.06,TOP)-.03,0,u);return [x,back(x,TOP),0,-1];})];
 let inner;twin(()=>{inner=rolled(t,E,{r:.105,foot:TOP-.010,top:roofY,c:paint,m:PAINT,n:pick(7,5,3,2)}).inner;
  // (the strip over the screen hangs down to the head of the glass)
  grid(g,E.slice(0,m+1).map(([x,d])=>[[x,TOP-.010,dz(d)],[x,1.440,dz(d-.004)],[x,1.436,dz(d+.030)]]),paint,PAINT,false);
  const q=inner.map(([x,d])=>[Math.max(0,x),d]),[h0,h1,w]=HATCH,H=[[0,h0],...soft([[w,h0,.055],[w,h1,.055],[-w,h1],[-w,h0]],0,pick(5,3,2,0)).slice(0,2*(pick(5,3,2,0)+1)),[0,h1]];
  const a=q[0],z=q.at(-1),outline=[a,...q.slice(1,-1),z,...[...H].reverse()].map(([x,d])=>[x,d]);
  plate(ctx,{at:(x,d,l)=>[x,roofY(x,d)+l,dz(d)],out:()=>[0,1,0],outline,c:paint,m:PAINT,len:pick(.15,.22,.5,9)});
  if(!far)grid(g,H.map(([x,d])=>[[x,roofY(x,d),dz(d)],[x,roofY(x,d)-.055,dz(d)]]),paint,PAINT);});
 // nine ribs across the roof and over its edges, down to the heads of the windows
 if(!far)for(let j=0;j<9;j++){const d=2.545+.158*j,x0=X(d,TOP),r=.105;
  const at=(s,k,l)=>{// s: 0 the middle of the roof, 1 where it starts to roll, 2 the foot of the roll, 3 the head of the window
   let p,nr;if(s<=1){const x=(x0-r)*s;p=[x,roofY(x,d)];nr=[.05*s,1];}else if(s<=2){const a=(2-s)*Math.PI/2;p=[x0-r*(1-Math.cos(a)),mix(TOP-.010,roofY(x0-r,d),Math.sin(a))];nr=[Math.cos(a),Math.sin(a)];}else{const y=mix(TOP-.01,1.452,s-2);p=[X(d,y),y];nr=[1,.2];}
   return [p[0]+nr[0]*l,p[1]+nr[1]*l,dz(d+k)];};
  const S=[...range(pick(5,3,2,1),u=>u),...range(pick(7,5,3,2),u=>1+u).slice(1),3];
  twin(()=>grid(g,S.map(s=>(hi?[-1,-.55,0,.55,1]:[-1,0,1]).map(k=>at(s,.0155*k,.0175*Math.sqrt(Math.max(0,1-k*k))-.001))),paint,PAINT,true));}
 // ---- the screen: one bowed sheet whose corners run round to the upright posts ----
 const foot=u=>1.330+.110*Math.abs(u)**2.4,top=u=>1.600+.050*u*u,W=(u,v)=>{const x=u*mix(.795,.690,v),d=mix(foot(u),top(u),v**.94),y0=bonnet(foot(u),Math.abs(u)*.795)[1]-.006;return [x,mix(y0,1.452,v),dz(d)];};
 ctx.screen=(k,v,u)=>W(u,v);
 grid(g,range(pick(10,6,3,2),v=>range(pick(22,14,8,4),u=>W(2*u-1,v))),...glass,false);
 twin(()=>{grid(g,range(pick(6,4,2,1),v=>{const p=W(1,v),y=p[1];return range(2,u=>[mix(p[0],X(1.60,y)-.006,u),y,mix(p[2],dz(1.647),u)]);}),...glass,true);
  // (the raised edge of the cowl under the glass)
  if(hi)rib({g,grid,range},(u,v,l)=>{const p=W(u,0);return [p[0],p[1]+.006+l,p[2]-.012+v];},range(pick(14,8,5,3),u=>[u,0]),.018,.016,paint,PAINT,true,3);});
 // ---- one piece of white plastic inside ----
 const W0=[white,plastic],F0=(x,rows,e=3.2)=>g.loft(rows.map(([d,w,bot,top])=>({x,z:dz(d),w,bot,top,e})),{seg:pick(18,12,7,5),sub:close?2:1,c:white,m:plastic});
 box(0,.47,2.85,1.50,.04,2.50,...W0);box(0,1.045,3.86,1.50,.035,.96,...W0);box(0,.76,3.385,1.12,.58,.03,...W0);
 twin(()=>{grid(g,range(pick(8,5,3,1),u=>{const d=mix(1.50,4.34,u);return [[.765,1.095,dz(d)],[.755,.95,dz(d)]];}),...W0);
  F0(.345,[[1.96,.44,.48,.66],[2.10,.50,.48,.70],[2.36,.50,.48,.70],[2.44,.44,.50,.66]]);F0(.345,[[2.34,.44,.60,1.14],[2.42,.50,.56,1.215],[2.50,.48,.56,1.21],[2.56,.40,.60,1.14]]);
  F0(.300,[[2.86,.54,.48,.66],[3.00,.58,.48,.69],[3.28,.58,.48,.69]]);F0(.300,[[3.22,.54,.60,1.12],[3.30,.58,.56,1.185],[3.38,.57,.56,1.18]]);});
 box(0,1.030,1.64,1.46,.14,.20,...W0);grid(g,range(pick(10,6,4,2),u=>{const q=2*u-1;return [[q*.775,1.112,dz(1.345+.110*Math.abs(q)**2.4)],[q*.775,1.116,dz(1.56)],[q*.775,1.100,dz(1.60)]];}),...W0,true);if(close)F0(-.36,[[1.58,.34,1.02,1.10],[1.66,.38,1.00,1.13],[1.73,.34,1.00,1.11]]);
 {const x=-.36,y=1.065,d=1.86,a=g.n,R=.155;if(!far){rod([[x,.97,1.66],[x,y,d]],.018,...W0,6);g.tube(range(pick(26,18,10,8),u=>[x+R*Math.cos(u*2*Math.PI),y+R*.86*Math.sin(u*2*Math.PI),dz(d-.34*R*Math.sin(u*2*Math.PI))]),.013,.013,{sides:pick(7,5,4,3),c:white,m:plastic});
  for(const q of [0,Math.PI,1.5*Math.PI])rod([[x,y,d],[x+R*Math.cos(q),y+R*.86*Math.sin(q),d-.34*R*Math.sin(q)]],.012,...W0,4);for(let i=a;i<g.n;i++){const k=i*17;g.v[k+13]=x;g.v[k+14]=y;g.v[k+15]=dz(d);g.v[k+16]=3;}}}
 redlines(ctx,kit,[1.05,1.20],RED);
}});
export const pack={...pack0,openers:()=>({[key]:()=>{}})};
