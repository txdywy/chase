// The Chevrolets of 1955, 1956 and 1957 on shells of their own: the hardtop and the two-door estate, in one set of measures with the nose,
// the tail and the bright work of each year. Built with road100-tailor.js. From photographs of the castings and of the cars and from
// published dimensions; no scans, no third-party meshes, no marks.
import {tailor,shell,lipOver} from './road100-tailor.js?v=1';
import {mix,unit,smooth,bump} from './road100-trim.js?v=1';

const LID=1.430,EDGE=d=>mix(.560,.680,unit(d/1.4));
// the measures are written for a car 5.00 long whose front wheel stands .75 from the nose, at the height it left the works
// o: {year, estate, front, length, up: how much higher the body stands, r: radius of each wheel opening, trimming, seat, wheel, parts, hole;
// tall: how much deeper the flank is than the car's, for the stocky castings (the roof keeps its own height above it); rake: nose down;
// nose, top: rows of the flank's front and of the roof in place of the usual ones, glass: where the roof of an estate ends;
// sedan: a longer roof with a post behind the door; posts: [[foot, head, half its width], ...] of an estate; ribs: false for a smooth roof}
export function trifive(name,o){
 const {year,estate,sedan,front=.75,length=5,up=0,r=[.400,.400],tall=1}=o,V=y=>y*tall+up,U2=V(.996)-.996,more=sedan?.100:0,fins=year===57,s=front-.75,k=(length-3.74-s)/(5-3.74);
 const D=d=>d<.20?d*(1+s/.20):d<3.74?d+s:3.74+s+(d-3.74)*k,I=d=>d<.20+s?d/(1+s/.20):d<3.74+s?d-s:3.74+(d-3.74-s)/k,put=l=>l.map(([d,...h])=>[D(d),...h]),lift=l=>l.map(p=>p.map((v,i)=>i&&i<=2?V(v):v)),raise=l=>l.map(([d,y])=>[d,y+U2]),hi=l=>l.map(([y,q])=>[V(y),q]);
 // (behind the door of the hardtop the waist drops a hand's breadth and climbs again to the tail)
 const rows=estate?[[2.10,.996,.998,.936],[2.70,.990,.998,.936],[3.10,.980,1.000,.938],[3.50,.964,1.004,.942],[3.90,.944,fins?1.016:1.008,.940],[4.30,.922,fins?1.034:1.006,.930],[4.65,.900,fins?1.048:.998,.914],[4.88,.884,fins?1.052:.986,.896],[5,.878,fins?1.046:.972,.884]]
  :[[2.10,.998,.998,.936],[2.60,.998,.996,.936],[2.88,.994,.990,.936],[3.02,.990,.966,.938],[3.16,.988,.950,.940],[3.50,.984,fins?.962:.950,.944],[3.90,.972,fins?.992:.952,.940],[4.30,.952,fins?1.022:.954,.928],[4.65,.926,fins?1.044:.950,.912],[4.88,.902,fins?1.050:.940,.896],[5,.890,fins?1.046:.928,.884]];
 const body=lift(put([...(o.nose||[[0,.860,.918,.892],[.05,.880,.936,.904],[.20,.906,.950,.914],[.50,.932,.962,.926],[1.00,.962,.976,.934],[1.44,.994,.988,.936]]),...rows]));
 // hoods over the lamps ahead of the grille, a hollow for the grille between them; pods for the lamps of the tail
 const relief=(a,y,dir)=>{const h=(y-up)/tall,side=smooth((a-.62)/.14);
  if(dir<0)return -.058+.058*side*smooth((h-.660)/.10)+.022*side*smooth((h-.88)/.03)*(year===57?.4:1)-.024*(1-smooth((a-.66)/.10))*smooth((h-.50)/.03)*(1-smooth((h-.80)/.05));
  return -.046+(fins?.056*smooth((a-.78)/.10)*smooth((h-.70)/.30):.034*smooth((a-.76)/.10)*smooth((h-.62)/.10));};
 const roof=o.top||(estate?[[1.560,1.060],[1.660,1.180],[1.750,1.296],[1.830,1.390],[1.950,1.452],[2.150,1.474],[2.500,1.496],[2.950,1.506],[3.400,1.502],[3.750,1.488],[3.960,1.462],[4.070,1.420],[4.220,1.318],[4.400,1.178],[4.560,1.044],[4.716,.904]]
  :[[1.560,1.062],[1.660,1.180],[1.750,1.292],[1.830,1.392],[1.950,1.460],[2.120,1.493],[2.350,1.512],[2.600,1.518],[2.850,1.512],[3.060,1.490],[3.220,1.438],[3.360,1.344],[3.490,1.214],[3.600,1.078]].map(([d,y])=>[d+more*smooth((d-2.3)/.8),y+more*.48*bump(d-3.34,.34)]));
 const wedge=(d,y)=>{const t=unit((d-2.9)/2.1),lo=V(mix(.790,.560,t**1.15)),hiY=V(mix(.880,.965,t));return smooth((d-2.80)/.30)*smooth((y-lo)/.030)*smooth((hiY-y)/.030);};
 const shape={...shell,front,length,...o.rake?{rake:o.rake}:{},...estate?{columns:10}:{columns:14},arches:[[r[0],.012,0,1],[r[1],.012,0,1]],body,relief,
  shoulderAt(d){const e=1-smooth(d/.30),b=smooth((I(d)-3.5)/.8);return fins?[.105-.030*e-.062*b,.085-.030*e-.050*b]:[.105-.030*e-.010*b,.085-.030*e-.006*b];},
  nose:hi([[.260,.150],[.340,.070],[.420,.030],[.520,.018],[.700,.010],[.800,.004],[.870,0],[.918,.012]]),
  tail:hi(fins?[[.300,.170],[.390,.090],[.480,.044],[.600,.030],[.760,.022],[.900,.010],[.990,0],[1.046,.012]]:[[.300,.170],[.390,.090],[.480,.044],[.600,.030],[.760,.020],[.870,.006],[.928,.020]]),sweep:[.034,.040],
  roof:raise(put(roof)),
  cabin:{a:D(1.500),b:D(1.880),c:D(estate?o.glass||3.990:3.060+more),d:D(estate?4.720:3.660+more),base:.790,roof:estate?.640:.630,door:D(estate?2.700:2.880),quarter:D(estate?4.380:3.300+more),drop:estate?.300:.110,crown:estate?.034:.040,round:.150,blend:.20,margin:[.900,estate?.880:.900],wrap:D(1.800),trim:.012,header:estate?.070:.052,pillarless:true,frit:(estate?.86:1.02)+U2,...o.roof?{paint:o.roof,plated:true}:{},...o.hole?{roofHole:o.hole}:{}},
  seat:D(2.42),trimming:o.trimming||['#e6e2d8','#7c0c1c'],
  // the lid stands between two valleys, over the wings; the deck is flat between the fins, round without them
  bonnet(d,x,{yc,yh,f}){const e=I(d),lie=1-smooth((e-1.38)/.12),b=smooth((e-3.3)/.8);
   const front=mix(f**1.5,smooth((x-.600)/.200),lie),w=mix(front,smooth((x-(fins?.660:.560))/(fins?.150:.260)),b);
   return yc+(yh-yc)*w+lie*smooth((d-.03)/.16)*(.020*(1-smooth((x-.500)/.090))-.014*bump(x-.640,.060)+(year===57?.012*bump(x-.330,.045):.010*bump(x,.080)));},
  sideWidth(d,y,{w,t,top,axles}){const e=I(d),c=V(.800);
   return w-.012-.034*unit((y-c)/.20)**1.8*(1-.7*b57(e)*(fins?1:.2))-.016*smooth((c-.10-y)/.20)-.050*smooth((.46+up*.6-y)/.22)-.004*t+lipOver(axles,d,y,top,.013)-(fins&&!o.plain?.010*wedge(e,y):0);},
  hem:(d,open)=>Math.max(open,d<.46?mix(.350,.285,smooth(d/.42))+up*.5:d>length-.70?mix(.285,.390,smooth((d-length+.70)/.60))+up*.5:.275+up*.5),floor:d=>d<.44?.340+up*.5:d>length-.62?.380+up*.5:.268+up*.5};
 return tailor(name,{shape,wheel:o.wheel,parts:t=>work(t,{...o,up,D,I,fins,estate,year,more,V}),
  lid:{LID:D(LID),EDGE,half:.560,high:V(.985),lip:9,D:s,Y:V(.985)-1.030,start:.112,shelf:-.010}});
}
const b57=e=>smooth((e-3.2)/.8);

function work(t,o){
 const {g,S,A,Z,hero,close,hi,far,paint,PAINT,prow,stern,side,line,blob,twin,disc,beam,mouth,crate,joint,trim,sheet,mirror,under,handle,pick,dense,range,grid,drum,chrome,silver,ink,satin,deep,clear,ruby,bonnet,screen,pane,rail,dz,LENS,LIGHT,C,grille,lin}=t,{up:U,D,year,fins,estate,more,V:Y}=o;
 const bars=[[.62,.62,.60],C(.22,.80,.55)],amber=[.98,.36,.02],W=S.cabin.wrap,TOP=[S.cabin.paint?lin(S.cabin.paint):paint,PAINT];
 // ---- the nose ----
 // (a lamp in a deep plated ring under the hood of the wing)
 const lampY=year===57?.796:.786,lampX=.756;
 twin(()=>{const y=Y(lampY),q=.092;disc(prow,lampX,y,.006,!hi?[[q,.0005,.010,clear,LENS]]:[[q*1.13,q*1.03,.004,...chrome],[q*1.03,q*.96,.024,...chrome],[q*.96,q*.42,.016,clear,LENS],[q*.42,.0005,.030,clear,LENS]]);
  if(hi)grid(g,range(pick(18,12,7),v=>{const a=mix(-.18,Math.PI+.18,v),n=.25+.75*smooth(Math.sin(Math.max(0,Math.min(Math.PI,a)))*1.3);return [[1.12,-.004],[1.16,.044*n],[1.28,.050*n],[1.52,-.004]].map(([m,l])=>prow(lampX+q*m*Math.cos(a),y+q*m*Math.sin(a)*.98,l));}),paint,PAINT);});
 const bumper=(sec,x1,bend)=>beam(prow,x1,sec.map(([y,l])=>[Y(y),l]),bend);
 if(year===55){
  mouth(prow,[[-.02,Y(.560),Y(.756)],[.430,Y(.560),Y(.756)],[.520,Y(.580),Y(.744)],[.560,Y(.620),Y(.710)]],.020,[deep,grille],.012);
  crate(prow,.530,Y(.566),Y(.750),9,14,{l:.022,w:.0044,c:bars,taper:u=>1-.06*Math.abs(2*u-1)**3});
  twin(()=>blob(prow,[[.630,Y(.600),Y(.650)],[.650,Y(.586),Y(.664)],[.740,Y(.586),Y(.664)],[.765,Y(.602),Y(.648)]],...(hi?[amber,LENS]:chrome),.022,{n:8,across:3,r0:.02,r1:.02,rim:!hi?null:[.008,...chrome,.016]}));
  bumper([[.386,-.004],[.392,.050],[.420,.084],[.470,.092],[.512,.076],[.530,.044],[.536,-.004]],.950,u=>[.012*smooth((u-.7)/.25),-.010*smooth((u-.86)/.1),1]);
 }else if(year===56){
  mouth(prow,[[-.02,Y(.556),Y(.716)],[.780,Y(.556),Y(.716)],[.850,Y(.566),Y(.706)]],.016,[deep,grille],.012);
  crate(prow,.640,Y(.560),Y(.712),8,18,{l:.022,w:.0042,c:bars});
  if(hi)line(prow,[[0,Y(.640)],[.30,Y(.640)],[.640,Y(.640)]],.0110,...chrome,.032);
  twin(()=>blob(prow,[[.690,Y(.582),Y(.692)],[.704,Y(.576),Y(.698)],[.812,Y(.576),Y(.698)],[.830,Y(.584),Y(.690)]],...(hi?[amber,LENS]:chrome),.022,{n:8,across:3,r0:.01,r1:.01,rim:!hi?null:[.014,...chrome,.014]}));
  bumper([[.380,-.004],[.386,.052],[.416,.086],[.466,.092],[.506,.074],[.522,.040],[.528,-.004]],.955,u=>[.014*smooth((u-.6)/.3),-.012*smooth((u-.86)/.1),1]);
 }else{
  mouth(prow,[[-.02,Y(.500),Y(.742)],[.500,Y(.500),Y(.742)],[.590,Y(.530),Y(.732)],[.628,Y(.580),Y(.700)]],0,[deep,grille],.012);
  crate(prow,.590,Y(.506),Y(.736),11,16,{l:.022,w:.0036,c:o.gold?[[.70,.54,.26],C(.30,.80,.35)]:bars,taper:u=>1-.05*Math.abs(2*u-1)**3});
  if(hi){line(prow,[[0,Y(.632)],[.30,Y(.632)],[.590,Y(.632)]],.0130,...chrome,.034);twin(()=>disc(prow,.400,Y(.632),.036,[[.040,.030,.008,...chrome],[.030,.0005,.010,clear,LENS]]));}
  // (the ring of plate over the mouth and down its ends into the bumper, two rubber-tipped cones under the lamps)
  twin(()=>{const P=[[0,.768],[.480,.768],[.600,.756],[.662,.706],[.672,.620],[.664,.540]].map(([x,y])=>[x,Y(y)]);line(prow,hi?dense(P,close?.06:.14):P,.0190,...chrome,.026);});
  bumper([[.366,-.004],[.372,.050],[.400,.086],[.444,.090],[.480,.066],[.496,.030],[.500,-.004]],.950,u=>[.066*smooth((u-.66)/.28),-.016*smooth((u-.86)/.1),mix(1,1.25,smooth((u-.55)/.2))]);
  twin(()=>{const p=prow(.560,Y(.500),0),q=p[2]-dz(0);drum([.560,Y(.500),q],'z',[[.074,-.02],[.070,-.10],[.050,-.142],[.046,-.142]],...chrome,pick(20,14,8,5));drum([.560,Y(.500),q],'z',[[.046,-.140],[.040,-.176],[.022,-.196],[.0005,-.200]],...(hi?[ink,satin]:chrome),pick(16,12,7,5));});
 }
 if(hi)twin(()=>{if(year!==57){const p=prow(.300,Y(.470),0),q=p[2]-dz(0);g.loft([[-.150,.55],[-.138,.9],[-.05,1],[.02,1]].map(([d,m])=>({z:dz(q+d),x:.300,w:.070*m,top:Y(.470+.110*m),bot:Y(.470-.090*m),e:2.6})),{seg:close?16:8,sub:close?2:1,c:chrome[0],m:chrome[1]});}});
 // ---- the bonnet: its lip, a mascot, or two darts on its ribs ----
 const B=(d,x,l=0)=>bonnet(d,x,l);
 if(hi){joint(bonnet,[[.098,0],[.098,.420],[.112,.520],[.180,EDGE(.18)],[.60,EDGE(.60)],[1.10,EDGE(1.10)],[D(LID)-.03,EDGE(1.4)],[D(LID),.640],[D(LID)+.004,0]],.0058);
  if(fins)twin(()=>g.loft([[.150,.08],[.190,.7],[.260,1],[.420,.8],[.560,.35],[.620,.08]].map(([d,m])=>({x:.330,z:dz(d),w:.042*m,top:B(d,.330)[1]+.004+.034*m,bot:B(d,.330)[1]-.010,e:2.2})),{seg:close?12:6,sub:close?2:1,c:chrome[0],m:chrome[1]}));
  else{g.loft([[.060,.10],[.090,.7],[.200,1],[.340,.8],[.480,.4],[.560,.08]].map(([d,m])=>({x:0,z:dz(d),w:.034*m,top:B(d,0)[1]+.006+.042*m,bot:B(d,0)[1]-.010,e:2.2})),{seg:close?12:6,sub:close?2:1,c:chrome[0],m:chrome[1]});
   twin(()=>grid(g,[[.200,.010,.030],[.260,.150,.036],[.330,.190,.030]].map(([d,x,h])=>[[d-.02,0],[d+.02,h*.35],[d+.10,0]].map(([q,l])=>B(q,x,l+.012))),...chrome,true));}
  if(close)for(let j=0;j<12;j++)twin(()=>line(bonnet,[[D(1.462),.040+j*.050],[D(1.488),.040+j*.050]],.0080,deep,grille,.003));
  joint(prow,[[0,Y(.852)],[.420,Y(.852)],[.520,Y(.846)]],.0050);
  if(!fins)twin(()=>line(prow,hi?dense([[0,Y(.836)],[.260,Y(.826)]],.1):[[0,Y(.836)],[.26,Y(.826)]],.0100,...chrome,.012));}
 // ---- the tail ----
 const back=(sec,x1,bend)=>beam(stern,x1,sec.map(([y,l])=>[Y(y),l]),bend);
 back([[.400,-.004],[.406,.050],[.436,.084],[.486,.090],[.526,.072],[.542,.040],[.548,-.004]],.950,u=>[.012*smooth((u-.6)/.3)+(fins?.020*smooth((u-.72)/.16):0),.006*smooth((u-.7)/.2),fins?mix(1,1.18,smooth((u-.70)/.14)):1]);
 twin(()=>{
  if(fins){// (a round lamp in a plated pod at the foot of the fin, the fin's plated edge)
   blob(stern,[[.690,Y(.610),Y(.730)],[.706,Y(.580),Y(.990)],[.780,Y(.572),Y(1.030)],[.826,Y(.590),Y(1.020)]],...chrome,.008,{n:close?10:5,across:close?6:3,r0:.02,r1:.02});
   disc(stern,.768,Y(.800),.022,!hi?[[.052,.0005,.006,ruby,LIGHT]]:[[.062,.052,.004,...chrome],[.052,.026,.014,ruby,LIGHT],[.026,.0005,.026,ruby,LIGHT]]);
   if(hi)disc(stern,.768,Y(.660),.020,[[.044,.036,.004,...chrome],[.036,.0005,.010,clear,LENS]]);
  }else if(year===56){
   blob(stern,[[.716,Y(.640),Y(.850)],[.730,Y(.622),Y(.884)],[.812,Y(.622),Y(.884)],[.838,Y(.640),Y(.856)]],...chrome,.010,{n:close?10:5,across:close?6:3,r0:.03,r1:.03});
   disc(stern,.774,Y(.812),.026,!hi?[[.046,.0005,.006,ruby,LIGHT]]:[[.052,.044,.006,...chrome],[.044,.022,.024,ruby,LIGHT],[.022,.0005,.046,ruby,LIGHT]]);
   if(hi)disc(stern,.774,Y(.692),.020,[[.040,.032,.006,...chrome],[.032,.0005,.012,clear,LENS]]);
  }else{
   blob(stern,[[.722,Y(.690),Y(.820)],[.736,Y(.664),Y(.872)],[.806,Y(.664),Y(.880)],[.832,Y(.690),Y(.850)]],...chrome,.008,{n:close?10:5,across:close?6:3,r0:.03,r1:.03});
   blob(stern,[[.738,Y(.752),Y(.822)],[.748,Y(.736),Y(.858)],[.798,Y(.736),Y(.864)],[.814,Y(.754),Y(.838)]],ruby,LIGHT,.026,{n:close?8:4,across:4,r0:.03,r1:.03});
   if(hi)disc(stern,.776,Y(.700),.018,[[.030,.024,.006,...chrome],[.024,.0005,.012,clear,LENS]]);
  }});
 if(hi){const w=fins?.640:.660,h=Y(estate?.884:.880);
  if(estate){twin(()=>grid(g,range(4,v=>range(close?8:4,u=>B(mix(S.cabin.d-.075,S.length-.012,v),u*.700,.007))),paint,PAINT)); // (the gate: seven plated strips, its lower edge, a chain of light round the glass)
   for(let j=-3;j<4;j++)line(stern,[[j*.150,Y(.610)],[j*.150,Y(.740)],[j*.150,Y(.858)]],.0095,...chrome,.012);twin(()=>joint(stern,[[0,Y(.580)],[w-.02,Y(.580)],[w,Y(.610)],[w,h]],.0046));}
  else{joint(bonnet,[[D(3.720+more),0],[D(3.720+more),.520],[D(3.770+more),w-.02],[D(4.60),w-.03],[D(4.94),w-.06]],.0046);twin(()=>joint(stern,[[w-.06,h],[w-.06,Y(.640)],[w-.10,Y(.604)],[0,Y(.604)]],.0046));
   twin(()=>line(stern,[[0,Y(fins?.800:.770)],[.090,Y(fins?.816:.806)],[.180,Y(fins?.840:.838)]],.0100,...chrome,.012));}
  blob(stern,[[-.155,Y(.626),Y(.704)],[-.145,Y(.622),Y(.708)],[.145,Y(.622),Y(.708)],[.155,Y(.626),Y(.704)]],ink,satin,.010,{n:close?8:4,across:3,r0:.004,r1:.004,rim:[.006,...chrome,.012]});}
 // ---- the glass: the screen runs round the corner to an upright post; a quarter light, plated drip rail ----
 const P=(d,y,l)=>{const q=pane(d,Math.min(y,rail(d)[1]-.003));return [q[0]+l,q[1],q[2]];},T=d=>rail(d)[1]-(estate?.074:.056),belt=d=>B(d,.79)[1]+.006,q0=S.cabin.quarter;
 twin(()=>{
  const post=(d0,d1,w,c,l=.006)=>grid(g,range(hi?5:2,v=>[-1,1].map(s=>P(mix(d0,d1,v)+s*w,mix(belt(d0)-.02,T(d1)+.010,v),l))),...c,true);
  post(W+.004,W+.004,.026,[paint,PAINT]);if(hi)for(const s of [-1,1])line(P,[[W+.004+s*.026,belt(W)],[W+.004+s*.024,rail(W)[1]-.03]],.0062,...chrome,.010);
  if(hi)line(P,[[W+.200,belt(W+.2)],[W+.150,T(W+.15)]],.0066,...chrome,.009);
  const w=hi?.0088:.018,back=estate?[[q0-.400,T(q0-.40)],[q0-.300,T(q0-.30)-.010],[q0-.150,mix(T(q0-.15),belt(q0-.15),.30)],[q0-.030,mix(T(q0-.03),belt(q0),.60)],[q0,belt(q0)+.02]]:[[q0-.150,T(q0-.15)],[q0-.080,T(q0-.08)-.024],[q0-.026,mix(T(q0),belt(q0),.42)],[q0-.002,belt(q0)+.030]];
  line(P,[[W+.03,belt(W)],[W+.03,mix(belt(W),T(W),.5)],[W+.034,T(W+.03)-.02],[W+.070,T(W+.07)],...range(close?10:4,v=>{const d=mix(W+.12,q0-(estate?.46:.200),v);return [d,T(d)];}),...back,[q0-.05,belt(q0-.05)],...range(close?6:2,v=>{const d=mix(q0-.2,W+.2,v);return [d,belt(d)];}),[W+.03,belt(W)]],w,...chrome,.008);
  if(hi)line(P,range(close?16:6,v=>{const d=mix(W-.02,q0-.04,v);return [d,rail(d)[1]-.016];}),.0060,...chrome,.010);
  if(estate){// (broad posts that lean forward, plated down both edges)
   for(const [b,h,m] of o.posts||[[2.690,2.560,.062],[3.620,3.440,.056]]){post(D(b),D(h),m,o.roof?silver:TOP,.007);if(hi)for(const s of [-1,1])line(P,[[D(b)+s*m,belt(D(b))],[D(h)+s*m,T(D(h))]],.0070,...chrome,.012);}}
  if(o.sedan){post(D(2.866),D(2.856),.052,TOP,.007);if(hi)for(const s of [-1,1])line(P,[[D(2.866)+s*.052,belt(D(2.87))],[D(2.856)+s*.052,T(D(2.86))]],.0066,...chrome,.012);}
  if(close){g.tube([...range(8,v=>{const p=screen(0,.985,v);return [p[0],p[1]+.006,p[2]];})],.0076,.0060,{sides:hero?6:4,c:chrome[0],m:chrome[1]});g.tube(range(10,v=>{const p=screen(0,.016,v);return [p[0],p[1]+.008,p[2]];}),.0076,.0060,{sides:hero?6:4,c:chrome[0],m:chrome[1]});}
  if(close&&!estate)g.tube([...range(8,v=>{const p=screen(2,.03,v*.90);return [p[0],p[1]+.006,p[2]];}),...range(8,v=>{const p=screen(2,mix(.03,.96,v),.90);return [p[0]+.002,p[1]+.005,p[2]];}),...range(8,v=>{const p=screen(2,.97,.90*(1-v));return [p[0],p[1]+.006,p[2]];})],.0076,.0060,{sides:hero?6:4,c:chrome[0],m:chrome[1]});
 });
 if(o.hole&&!far){const [a,b,w]=o.hole,R=(v,u)=>{const p=screen(1,v,u);return [p[0],p[1]+.004,p[2]];};twin(()=>g.tube([...range(6,v=>R(a,w*v)),...range(6,v=>R(mix(a,b,v),w)),...range(6,v=>R(b,w*(1-v)))],.0110,.0090,{sides:close?6:3,c:chrome[0],m:chrome[1]}));}
 if(estate&&hi&&o.ribs!==false){const R=(d,u,l)=>{const c0=S.cabin.b,c1=S.cabin.c,p=screen(1,unit((d-c0)/(c1-c0)),u);return [p[0],p[1]+l,p[2]];},c=o.roof?chrome:TOP;
  for(let j=0;j<(close?9:5);j++){const d=D(2.900)+j*(close?.118:.236);if(d>S.cabin.c-.06)break;twin(()=>g.tube(range(close?9:5,v=>R(d,v*.93,.001)),.0100,.0076,{sides:close?5:3,c:c[0],m:c[1]}));}}
 // ---- the flank ----
 const m=D(estate?2.68:2.86);if(hi)joint(side,[[W-.02,belt(W)-.06],[W-.05,Y(.90)],[W-.06,Y(.36)],[W-.03,Y(.306)],[m-.05,Y(.306)],[m-.01,Y(.35)],[m,Y(.70)],[m,belt(m)-.07]]);
 handle(m-.200,Y(.862));under([.50],S.length-.30);mirror(W-.06,.955,Y(1.045));
 if(hi)twin(()=>line(side,[[A+S.arches[0][0]+.06,.302+U*.5],[2.2,.300+U*.5],[Z-S.arches[1][0]-.06,.302+U*.5]],.0110,...chrome,.004));
 o.trim?.(t,{Y,D,trim,sheet,silver,chrome,side,line,blob,joint,belt});
 o.after?.(t,{Y,D,belt});
}

// the bright lines of each year: a bar along the wing and the door that meets a slash from the dip in the waist (1955), a line that falls
// along the whole flank with the slash behind the door (1956), a wedge let into the hind wing (1957)
export const bar55=(t,{Y,D,trim,silver})=>{trim([[.13,.872],[1.40,.858],[2.80,.842]].map(([d,y])=>[D(d),Y(y)]),.0110,silver);trim([[2.90,.742],[3.60,.768],[4.90,.796]].map(([d,y])=>[D(d),Y(y)]),.0110,silver);trim([[2.90,.742],[2.99,.840],[3.08,.918]].map(([d,y])=>[D(d),Y(y)]),.0110,silver);};
export const line56=(t,{Y,D,trim,silver})=>{trim([[.14,.782],[1.0,.800],[2.0,.780],[2.95,.735],[3.7,.670],[4.4,.590],[4.86,.530]].map(([d,y])=>[D(d),Y(y)]),.0110,silver);trim([[2.92,.735],[3.02,.840],[3.12,.905]].map(([d,y])=>[D(d),Y(y)]),.0100,silver);};
export const wedge57=(t,{Y,D,trim,silver})=>{const lo=d=>Y(mix(.790,.560,unit((d-2.9)/2.1)**1.15));
 trim([[.13,.826],[1.4,.815],[2.80,.790]].map(([d,y])=>[D(d),Y(y)]),.0110,silver);trim([[2.80,.790],[2.92,.866],[3.10,.892],[3.6,.912],[4.3,.940],[4.90,.962]].map(([d,y])=>[D(d),Y(y)]),.0100,silver);trim([2.80,3.1,3.5,3.9,4.3,4.6,4.90].map(d=>[D(d),lo(d)]),.0100,silver);};
