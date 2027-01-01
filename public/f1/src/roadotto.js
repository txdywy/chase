// The invented coupe of the first cards, a shell of its own: a low wedge of a bonnet over a wide face that comes to a point in the middle, two sunken
// grilles in a bright cast frame, wheel openings cut high, a door drawn in between them, a waist that kicks up into a round hind end of the
// window, a roof that runs down in one line to a short tail cut away underneath, four stubs of pipe behind each front wheel. Laid over a square
// photograph of this edition of the casting and photographs of four more. No scans, no marks.
import {backlight,base,blade,boxes,daylight,dense,draw,lips,seams,windscreen} from './roadchevelle.js?v=2';
const unit=t=>Math.min(1,Math.max(0,t)),smooth=t=>unit(t)**2*(3-2*unit(t)),mix=(a,b,t)=>a+(b-a)*t,bump=(v,w)=>Math.exp(-((v/w)**2));
const range=(n,f)=>Array.from({length:n+1},(_,i)=>f(i/n));
const L=4.520,LID=1.380,EDGE=d=>mix(.720,.640,unit(d/1.4)),TAIL=boxes([0,.900,.548,.800,-.030,.03,.020]);
export const SHAPE={
 ...base,front:.840,length:L,fairing:.09,eye:.10,rake:0,crisp:.010,well:.580,
 shoulder:[.060,.050],sill:.235,
 shoulderAt(d){const b=smooth((d-1.9)/1.0)*(1-smooth((d-4.0)/.45));return [.052+.090*b,.040+.066*b];},
 arches:[[.392,.020,.03,.97],[.410,.012,.03,.97]],
 body:[[0,.590,.592,.836],[.05,.612,.616,.862],[.20,.650,.658,.892],[.50,.708,.726,.924],[.84,.762,.790,.950],[1.20,.808,.830,.942],[1.55,.846,.856,.918],[1.90,.866,.868,.898],[2.30,.876,.882,.892],[2.60,.888,.906,.904],[2.85,.900,.950,.936],[3.10,.908,.984,.966],[3.36,.904,.990,.982],[3.70,.886,.966,.978],[4.00,.862,.928,.960],[4.25,.838,.890,.934],[4.45,.812,.852,.904],[L,.796,.832,.888]],
 nose:[[.250,.120],[.290,.070],[.400,.040],[.500,.018],[.560,.004],[.584,0]],tail:[[.400,.260],[.460,.150],[.520,.060],[.600,.034],[.720,.012],[.786,0]],
 sweep:[.110,.060],
 relief(a,y,dir){return dir<0?0:TAIL(a,y);},
 roof:[[1.480,.938],[1.600,1.018],[1.740,1.110],[1.850,1.172],[1.950,1.212],[2.100,1.240],[2.400,1.254],[2.680,1.246],[2.920,1.212],[3.120,1.160],[3.320,1.098],[3.520,1.034],[3.700,.978],[3.800,.948]],pull:.050,
 cabin:{a:1.420,b:1.900,c:2.820,d:3.740,base:.745,roof:.590,door:2.560,quarter:2.960,drop:.110,crown:.030,round:.090,blend:.20,margin:[.930,.840],trim:.012,header:.052,pillarless:true,frit:.90},
 columns:14,seat:2.300,trimming:['#383d43','#777b81'],
 bonnet(d,x,{yc,yh,f}){ // a flat lid with a faint ridge down its middle, a crisp fall at its edges
  const on=1-smooth((d-LID)/.08);return yc+(yh-yc)*Math.abs(f)**2.2+on*(.016*(1-smooth(x/.55))+.008*smooth((d-.32)/.30)*(1-smooth((x-EDGE(d)+.05)/.05)));
 },
 sideWidth(d,y,{w,top,axles}){
  // flat above, drawn in between the wheels, a fold low on the flank that rises towards the hind wheel
  const door=smooth((d-1.20)/.35)*(1-smooth((d-2.60)/.55)),c=mix(.560,.640,smooth((d-1.2)/1.8));
  return w-.008-.030*unit((y-c-.06)/.26)**1.6-.014*door*bump(y-.470,.11)-.010*smooth((c-y)/.05)-.040*smooth((.40-y)/.16)+lips(axles,d,y,top-.02,.016,.090,.02,.020);
 },
 hem:(d,open)=>Math.max(open,d<.40?mix(.290,.262,d/.40):d>3.86?mix(.248,.500,smooth((d-3.86)/.60)):.240),floor:d=>d<.40?.300:d>3.86?mix(.270,.520,smooth((d-3.86)/.60)):.236,
};
export const otto=draw((ctx,kit)=>{
 const {g,G,hero,close,hi,far,paint,PAINT,bonnet,side,screen,dz,line,twin,blob,prow,stern}=ctx,{C,LIGHT,CHROME,METAL,steel,red,grille,seal,tint,lin,grid}=kit;
 const satin=C(.34,.05,.3),cast=C(.26,.62,.60),alloy=lin('#cbd0ce'),ink=lin('#111216'),deep=[.006,.007,.008],chrome=[steel,CHROME],shut=tint(paint,.20),n=hero?18:close?12:hi?6:4;
 twin(()=>{
  // the face: a cast frame from corner to corner with a post in the middle, a sunken grille with four level bars each side of it
  blob(prow,[[-.02,.296,.572],[.780,.300,.566],[.826,.312,.556]],alloy,cast,.012,{n,across:close?5:hi?3:2,r0:0,r1:.024,rim:!hi?null:[.010,...chrome,.018]});
  if(!far)blob(prow,[[.044,.340,.532],[.735,.344,.526],[.766,.356,.516]],deep,grille,.016,{n,across:3,r0:.018,r1:.022,rim:!hi?null:[.008,...chrome,.022]});
  for(let k=0;k<(close?4:hi?3:2);k++){const h=mix(.372,.500,k/(close?3:hi?2:1));line(prow,range(close?8:hi?5:2,t=>[mix(.056,.750,t),h]),hi?.0150:.024,alloy,cast,.024,true);}
  if(hi)line(prow,[[.010,.306],[.010,.568]],.0110,...chrome,.026);
  // the tail: a cast panel let in under the edge of the lid, two square lamps a side parted by ribs, a deep blade below it
  blob(stern,[[-.02,.562,.764],[.800,.566,.758],[.840,.580,.744]],alloy,cast,.008,{n,across:close?5:hi?3:2,r0:0,r1:.020,rim:!hi?null:[.010,...chrome,.014]});
  for(const x of [.400,.655]){if(hi)blob(stern,[[x-.105,.594,.732],[x+.105,.596,.730]],ink,satin,.013,{n:hi?8:4,across:3,r0:.014,r1:.014,rim:!hi?null:[.006,...chrome,.020]});
   blob(stern,[[x-.090,.606,.720],[x+.090,.608,.718]],red,LIGHT,.017,{n:hi?8:4,across:3,r0:.012,r1:.012});if(close)line(stern,[[x,.606],[x,.720]],.010,alloy,cast,.022);}
  if(hi)for(const x of [.120,.210])line(stern,[[x,.596],[x,.732]],.0140,alloy,cast,.014);
  blade(ctx,stern,[[-.02,.452,.546,.082],[.400,.452,.546,.080],[.720,.456,.546,.068],[.850,.464,.542,.050],[.930,.476,.532,.020]],alloy,cast);
  // four stubs of pipe behind the front wheel, a bright round end to each
  for(let i=0;i<4;i++){const d=1.345+i*.092;if(!far)g.tube([[.760,.300,dz(d-.02)],[.860,.262,dz(d)],[.945,.250,dz(d+.010)]],.036,.036,{sides:close?10:hi?6:3,c:steel,m:CHROME});if(hi)g.lathe([.945,.250,dz(d+.010)],[[.038,-.004],[.034,.010],[.0005,.014]],{axis:'x',segs:close?12:7,c:steel,m:METAL});}
  // the window: a raked front post, a foot that kicks up to a round hind end
  daylight(ctx,[[1.660,.930],[1.930,1.150,.040],[2.420,1.180],[2.780,1.158,.100],[2.905,1.095,.055],[2.860,1.030,.060],[2.560,.946,.090],[2.100,.926]],{c:steel,m:CHROME,w:.0105});
  if(far)return;
  // the lid, the short leading edge ahead of it, slots at the cowl; the door with its step over the pipes
  line(bonnet,[...(hi?[[.300,0],[.318,.400],[.356,.690]]:[]),...range(close?10:4,t=>{const d=mix(.380,LID-.03,t);return [d,EDGE(d)];}),[LID,.600],[LID+.004,0]],.0060,deep,seal,.004);
  if(hi)for(let j=0;j<(close?11:6);j++){const x=.030+j*(close?.052:.095);line(bonnet,[[1.392,x],[1.430,x]],.0080,deep,seal,.003);}
  if(hi)seams(ctx,[[1.590,.846],[1.580,.700],[1.580,.352],[1.760,.350],[1.775,.290],[2.520,.290],[2.550,.320],[2.556,.700],[2.560,.884]],side);
  if(hi)line(side,[[2.360,.800],[2.500,.804]],.0120,...chrome,.008,true);
  if(hi)line(bonnet,dense([[4.060,0],[4.060,.560],[4.100,.620],[4.400,.640],[4.470,.620]],.14),.0050,shut,seal,.004);
  // two louvres across the slope under the hind window
  if(hi)for(const t of [.70,.77])grid(g,[-.016,.016].map(v=>range(close?6:3,u=>{const p=screen(2,t+v,u*.50);return [p[0],p[1]+.0165,p[2]+.004];})),deep,satin,false);
 });
 windscreen(ctx,...chrome);backlight(ctx,{t0:.10,t1:.60,u0:.74,u1:.80,r:.09,apron:6,rise:.006,c:steel,m:CHROME});
 // the scoop: a flat slab, open to the front, that runs out to the cowl
 g.loft([[.660,.985,.074],[.690,1,.080],[.960,.97,.058],[1.200,.90,.030],[1.340,.80,.004]].map(([d,w,h])=>({x:0,z:dz(d),w:.300*w,top:bonnet(d,0)[1]+h,bot:bonnet(d,.2)[1]-.010,e:6})),{seg:close?20:hi?10:6,sub:close?2:1,c:paint,m:PAINT});
 if(!far)g.box(0,bonnet(.655,0)[1]+.034,dz(.658),.540,.042,.008,deep,satin);if(close)for(let i=-3;i<=3;i++)g.box(.074*i,bonnet(.655,0)[1]+.034,dz(.652),.010,.040,.006,alloy,cast);
 if(!far){g.box(0,.246,-.05,1.36,.040,1.9,ink,satin);g.box(0,.262,dz(.300),.62,.070,.42,alloy,cast);
  if(hi)twin(()=>g.tube([[.470,.300,dz(3.90)],[.470,.360,dz(4.44)]],.034,.034,{sides:close?9:5,c:steel,m:CHROME}));}
 // the bright edge of each rim
 if(hi)twin(()=>{for(const [x,z,r,w,f] of [[G.trackF/2,G.zf,G.rF,G.wF,2],[G.trackR/2,G.zr,G.rR,G.wR,1]]){const rr=.2286,h=w/2+.009;g.lathe([x,r,z],[[rr+.001,h],[rr-.012,h+.001],[rr-.021,h-.007]],{segs:close?44:18,c:lin('#f59835'),m:CHROME,e:[x,r,z,f]});}});
});
