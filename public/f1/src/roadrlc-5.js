// Two of the club's pick-ups on shells of their own (road100-tailor.js), the step-side of 1956 and the wide-bed Apache of 1958, with the cab
// of those years: a screen that wraps round the corner to an upright post. And the Ghia dragster with the nose that belongs to it: a cone
// between two lamps on stalks. From photographs of the castings and of the cars and from published dimensions; no scans, no third-party
// meshes, no marks.
import {facing} from './road21forms.js?v=1';
import {donorPack} from './road100-donor.js?v=2';
import {tailor,shell} from './road100-tailor.js?v=1';
import {plate,hooded,glassline,post,screens,bar,slats,FIVE} from './roadrlc-kit.js?v=2';
import {recoat,alike} from './road100-fine.js?v=1';
import {branded,several} from './roadconv-kit.js?v=1';
import {reform} from './roadreform.js?v=1';
import {pack as ghia} from './road08l.js?v=1';
import {mix,unit,smooth,bump} from './road100-trim.js?v=1';

// ---- the glass of the cab: an upright post at the corner of the screen, the door's window in a bright line with its small front light, the
// broad back post, the rear window that turns the corner ----
const cab=(t,Q,{W,B,C,c,back})=>{const {twin,hi,close,line,chrome,range,grid,g,rail,pane,gloss}=t,{P,T,belt}=Q;
 twin(()=>{const w=hi?.0095:.020;post(t,Q,W+.002,W+.002,.026,c);if(hi)line(P,[[W-.026,belt(W)],[W-.026,rail(W)[1]-.03]],.0065,...chrome,.010);
  line(P,[[W+.040,belt(W)],[W+.044,T(W+.04)-.030],[W+.090,T(W+.09)],...range(close?6:3,v=>{const d=mix(W+.16,B-.09,v);return [d,T(d)];}),[B-.010,T(B)-.024],[B+.004,mix(T(B),belt(B),.5)],[B,belt(B)+.020],[B-.030,belt(B)],[mix(W,B,.5),belt(mix(W,B,.5))],[W+.040,belt(W)]],w,...chrome,.010);
  if(hi)line(P,[[W+.250,belt(W+.25)],[W+.205,T(W+.2)]],.0070,...chrome,.010);
  grid(g,range(close?9:4,v=>{const y=mix(belt(B)-.02,rail(B+.02)[1]-.008,v);return range(3,u=>P(mix(B+.018,C,u),y,.004));}),...c,true);
  if(back&&hi){const last=y=>{let a=C-.05,b=back;for(let k=0;k<14;k++){const m=(a+b)/2;if(rail(m)[1]>y+.030)a=m;else b=m;}return a;},y0=belt(C)+.05,y1=T(C)-.03;
   grid(g,range(close?9:5,v=>{const y=mix(y0,y1,v),b=last(y);return range(3,u=>{const p=pane(mix(C+.016,b,u),y);return [p[0]+.004,p[1],p[2]];});}),[.018,.022,.028],gloss);line(P,[[C+.012,y0],[C+.012,y1]],.0070,...chrome,.008);}
  if(hi)line(P,range(close?14:7,v=>{const d=mix(W-.01,C+.05,v);return [d,rail(d)[1]-.020];}),.0075,...c,.010);});};

// ==== The step-side, 1956 ====
const LS=1.250,ES=d=>mix(.590,.690,unit(d/1.2)),BED=2.500,SEAM=[[1.470,1.120],[1.425,1.060],[1.412,.420],[1.440,.352],[2.255,.352],[2.282,.385],[2.286,1.150]];
// the hind wing: [distance, height] along its crown with the point of the opening under it; a round shoulder that falls away behind
const WING=[[2.862,.360,2.985,.360],[2.856,.600,2.992,.520],[2.862,.840,3.026,.664],[2.884,.965,3.095,.775],[2.950,1.030,3.200,.852],[3.110,1.054,3.330,.892],[3.340,1.060,3.449,.902],[3.600,1.058,3.568,.892],[3.850,1.046,3.695,.852],[4.030,1.024,3.808,.786],[4.128,.965,3.888,.688],[4.166,.780,3.940,.545],[4.186,.390,3.960,.390]],BEDW=.700;
const step=(()=>{const own=tailor('step',{lid:{},wheel:{count:5,width:.0400,lip:.030,twist:0,caliper:'#1c1d20',dish:.012,polished:true,hub:true,taper:[.60,.95,1.45,2.05],cap:'#d9dcdf'},
 shape:{...shell,front:.553,length:4.300,sill:.262,crown:-.060,arches:[[.420,.016,0,1],[.420,.016,0,1]],
  shoulderAt(d){const e=1-smooth(d/.24),b=smooth((d-2.47)/.03),m=smooth((d-1.1)/.4);return [.074-.020*e-.012*m-.024*b,.070-.020*e-.012*m-.016*b];},
  body:[[0,1.010,1.030,.872],[.03,1.085,1.092,.900],[.10,1.150,1.128,.918],[.30,1.222,1.142,.930],[.60,1.256,1.150,.936],[.90,1.274,1.156,.936],[1.20,1.286,1.166,.932],[1.36,1.290,1.206,.930],[1.50,1.300,1.262,.928],[2.30,1.312,1.300,.928],[2.440,1.300,1.292,.924],[2.480,1.180,1.170,.918],[2.500,1.155,1.150,.700],[4.20,1.150,1.146,.700],[4.300,1.146,1.142,.698]],
  nose:[[.500,.070],[.560,.034],[.640,.020],[.740,.012],[.900,.004],[1.060,0],[1.120,.016]],tail:[[.340,.010],[.500,.002],[.900,0],[1.060,.002],[1.130,.008]],sweep:[.070,.028],
  // (each wing's end stands ahead of the hood with the lamp in it; the mouth lies back under the lid's edge)
  relief(a,y,dir){return dir<0?-.004+.034*smooth((a-.68)/.10)*smooth((y-.70)/.14)-.020*(1-smooth((a-.66)/.06))*smooth((y-.63)/.03)*(1-smooth((y-.88)/.04)):0;},
  roof:[[1.300,1.284],[1.342,1.384],[1.384,1.484],[1.430,1.580],[1.496,1.664],[1.600,1.710],[1.780,1.730],[2.000,1.738],[2.200,1.732],[2.320,1.706],[2.382,1.640],[2.420,1.490],[2.452,1.290]],pull:.040,
  cabin:{a:1.250,b:1.580,c:2.330,d:2.470,base:.800,roof:.690,door:2.240,quarter:2.270,drop:.060,crown:.044,round:.110,blend:.20,margin:[.915,.860],wrap:1.480,trim:.012,header:.100,pillarless:true,frit:1.262,paint:'#0b0b0d',pull:[.115,.060,-.008,-.010]},
  seat:2.02,trimming:['#d8b010','#1a1a1c'],columns:14,
  bonnet(d,x,{yc,yh,f}){if(d>BED)return yh+.003;const on=smooth((d-.09)/.05)*(1-smooth((d-LS)/.050)),X=ES(d);return yc+(yh-yc)*f*f+on*(.020*(1-smooth((x-X+.030)/.055))+.010*bump(x,.05)-.012*bump(x-X-.055,.040));},
  sideWidth(d,y,{w,top,axles}){let o=0;axles.forEach(([a,r])=>{if(a>2)return;const q=Math.hypot(d-a,Math.max(0,y-r))-.420;o=Math.max(o,.030*smooth((.105-q)/.045)*smooth((top-.030-y)/.10));});if(d>2.485)return w;const c=y-.945,k=smooth((d-.10)/.2);return w-.010-.010*smooth(c/.12)-.034*smooth((.50-y)/.22)+k*.014*bump(c,.026)-k*.008*bump(c+.060,.040)+.012*bump(d-.553,.50)*smooth((y-.5)/.2)*(1-smooth((y-.94)/.1))+o;},
  hem:(d,open)=>Math.max(open,d<.35?.520:d>2.48?.330:.262),floor:d=>d<.45?.420:d>3.9?.380:.255},
 parts:t=>{const {g,hero,hi,close,far,prow,stern,side,line,blob,twin,mouth,crate,joint,dense,silver,ink,satin,gloss,bonnet,range,ruby,LIGHT,chrome,disc,clear,LENS,deep,grille,mirror,rod,box,drum,grid,dz,paint,PAINT,shut,A,Z,G}=t,{steel,METAL}=t.kit,Q=glassline(t,.070,.800),black=[[.0062,.0062,.0066],gloss];
  // ---- the black lid, the cover over the bed that carries the print ----
  {const W=close?[0,.05,.12,.22,.34,.46,.58,.70,.82,.92,1]:hi?[0,.12,.34,.60,.85,1]:[0,.5,1],D=[.140,.156,...range(close?15:hi?8:3,v=>mix(.200,1.330,v))],U=[...W.slice(1).map(k=>-k).reverse(),...W];grid(g,D.map((d,i)=>U.map(k=>{const p=bonnet(d,Math.min(Math.abs(k)*(ES(d)-.006),.790),i?.0065:-.004);return [p[0]*Math.sign(k),p[1],p[2]];})),...black);}
  {const X=.664,D=[BED+.050,BED+.062,...range(close?10:3,v=>mix(BED+.12,4.190,v)),4.262,4.274],K=close?[-1,-.985,-.8,-.5,-.2,0,.2,.5,.8,.985,1]:[-1,-.97,0,.97,1];grid(g,D.map((d,i)=>K.map(k=>[k*X,1.156+(Math.abs(k)===1||!i||i===D.length-1?0:.022+.006*(1-k**4)),dz(d)])),paint,PAINT);}
  // ---- the face: a wide mouth full of squares in a heavy plated frame, a lamp under a hood in each wing, a small lamp below, a winged clasp ----
  mouth(prow,[[-.02,.660,.862],[.480,.660,.862],[.590,.674,.852],[.630,.712,.826]],.026,[deep,grille],.006);crate(prow,.600,.664,.858,close?7:6,15,{l:.022,w:.0062,c:chrome,taper:u=>1-.06*Math.abs(u*2-1)});if(hi)line(prow,[[-.60,.762],[0,.762],[.60,.762]],.0120,...chrome,.030);
  hooded(t,.752,.880,.092,.056);twin(()=>{if(hi)blob(prow,[[.690,.706,.738],[.706,.696,.748],[.800,.698,.746],[.816,.708,.736]],[.98,.36,.02],LENS,.010,{n:8,across:3,r0:.012,r1:.012,rim:[.008,...chrome,.014]});});
  if(hi)twin(()=>line(prow,[[0,.950],[.090,.968],[.200,.976]],.0130,...chrome,.008));
  bar(t,prow,[.430,.078,.076,.985],u=>[.004*smooth((u-.6)/.3),-.040*smooth((u-.74)/.24),1]);if(hi)twin(()=>blob(prow,[[.396,.330,.520],[.408,.316,.544],[.440,.316,.544],[.452,.330,.520]],...chrome,.082,{n:8,across:5,r0:.018,r1:.018}));
  t.beam(stern,.690,[[.390,-.02],[.394,.050],[.410,.070],[.480,.076],[.570,.072],[.588,.056],[.592,-.01]],()=>[0,0,1],[[.50,.51,.53],METAL]);
  // ---- the hind wings, clear of the narrow bed ----
  twin(()=>{const face=facing(g,grid),z=p=>[p[0],p[1],dz(p[2])],K=hero?[[0,1],[.30,1],[.50,.985],[.66,.950],[.78,.900],[.87,.830],[.94,.740],[.98,.630],[1,.50],[1,.34],[1,.16],[1,.05],[.990,0]]:hi?[[0,1],[.46,.988],[.72,.925],[.88,.815],[.97,.66],[1,.48],[1,.20],[.990,0]]:[[0,1],[.72,.92],[1,.50],[.99,0]];
   const cat=(i,v)=>{const m=WING.length-1,[a,q,r,s]=[WING[Math.max(0,i-1)],WING[i],WING[i+1],WING[Math.min(m,i+2)]];return q.map((_,j)=>.5*(2*q[j]+(r[j]-a[j])*v+(2*a[j]-5*q[j]+4*r[j]-s[j])*v*v+(3*q[j]-a[j]-3*r[j]+s[j])*v**3));},k=hero?4:close?2:1,l=far?WING.filter((_,i)=>i%2===0):[...Array.from({length:(WING.length-1)*k},(_,i)=>cat(Math.floor(i/k),i%k/k)),WING.at(-1)];
   const put=([d,y,e,h],[q,f],s=0)=>{const X=.948-.050*smooth((d-3.75)/.40)-.040*smooth((3.06-d)/.22)-.018*smooth((.55-mix(h,y,f))/.25);return z([mix(BEDW-.004,X,q)-s,mix(h,y,f)-s*(f>.7?1:0),mix(e,d,f)+(f>.7?s*(d<3.0?1:d>4.05?-1:0):0)]);};
   face(K.map(v=>l.map(p=>put(p,v))),paint,PAINT,[.5,1,0]);if(far){drum([.840,.700,4.170],'z',[[.044,.02],[.0005,.05]],ruby,LIGHT,6);return;}
   face(K.filter((_,i)=>i%2===(K.length-1)%2||!i).map(v=>l.map(p=>put(p,v,.022))),shut,PAINT,[-.3,-1,0]);g.tube(l.map(p=>{const q=put(p,K.at(-1));return [q[0]-.002,q[1],q[2]];}),.0130,.0130,{sides:close?7:4,c:paint,m:PAINT});
   drum([.830,.720,4.146],'z',[[.0005,-.05],[.046,-.05],[.048,.030],[.044,.044],[.038,.046]],...chrome,close?20:9);drum([.830,.720,4.146],'z',[[.038,.044],[.026,.058],[.0005,.064]],ruby,LIGHT,close?20:9);});
  cab(t,Q,{W:1.480,B:2.200,C:2.262,c:black,back:2.47});if(far)return;
  // ---- the gate, the lid's edge, the cowl, the door, the pipes under it ----
  if(hi)twin(()=>{line(stern,[[0,.640],[.560,.640],[.600,.680],[.600,1.080],[.560,1.105]],.0060,shut,t.seal,.004);line(stern,[[0,.720],[.480,.720],[.510,.745],[.510,.980],[.480,1.005],[0,1.005]],.0120,t.tint(paint,.62),PAINT,.004);});
  joint(bonnet,[[.125,0],...range(8,v=>{const d=mix(.126,LS-.035,v);return [d,ES(d)+.004];}),[LS+.020,.740],[LS+.024,0]],.0060);slats(t,1.268,.64);
  if(hi)twin(()=>line(side,dense(SEAM,close?.14:.18),.0050,shut,t.seal,.003));
  twin(()=>{blob(side,[[2.080,.880,.902],[2.105,.876,.906],[2.230,.876,.906],[2.250,.882,.900]],...chrome,.016,{n:10,across:3,r0:.010,r1:.008});if(hi)for(let j=0;j<3;j++)rod([[.730+j*.066,.300,2.380],[.734+j*.066,.292,2.60],[.736+j*.066,.292,3.000]],.029,...chrome,close?14:8);});
  mirror(1.520,1.000,1.260);screens(t,{back:.80});box(0,.300,2.10,1.30,.030,2.2,ink,satin);for(const [d,r] of [[A,G.rF],[Z,G.rR]])rod([[-.72,r,d],[.72,r,d]],.034,t.coal,gloss,close?12:6);drum([0,G.rR,Z],'z',[[.0005,-.15],[.100,-.12],[.135,-.02],[.110,.06],[.0005,.12]],steel,METAL,close?20:8);void silver;void disc;void clear;}});
 return {...own,openers:(kit,{doors})=>({step(ctx,parts){doors(ctx,parts,{seam:SEAM,post:1.690,hinge:[8,.900,.70,1.420],wide:[.470,.940],tub:{w:.76,y0:.300,d0:1.250,d1:2.430,cushion:.20,ty:.06,rug:[.050,.012,.016]}});}})};})();

// ==== The Apache, 1958 ====
const LA=1.100,EA=d=>mix(.640,.750,unit(d/1.05)),BA=2.545;
const wide=tailor('wide',{wheel:{count:5,width:.0330,lip:.028,twist:0,caliper:'#1c1d20',dish:.018,polished:true,hub:true,taper:[.80,1.05,1.45,2.00],cap:'#d9dcdf'},
 lid:{LID:LA,EDGE:EA,half:.600,high:1.130,lip:9,D:-.170,Y:.110,start:.090,shelf:-.050},
 shape:{...shell,front:.780,length:4.720,crown:-.050,sill:.290,arches:[[.412,.004,0,1],[.424,-.300,.095,.905]],
  shoulderAt(d){const e=1-smooth(d/.24),b=smooth((d-2.40)/.16),k=smooth((d-1.1)/.4);return [.120-.020*k-.046*e-.076*b,.100-.010*k-.036*e-.062*b];},
  body:[[0,.940,.916,.905],[.04,.980,.944,.936],[.10,1.024,.966,.954],[.22,1.066,.984,.966],[.45,1.098,.998,.974],[.80,1.120,1.006,.978],[1.10,1.130,1.012,.976],[1.40,1.122,1.024,.972],[1.80,1.090,1.030,.972],[2.40,1.050,1.028,.972],[2.52,.985,.978,.972],[2.60,.966,.966,.972],[4.40,.966,.966,.972],[4.60,.964,.962,.966],[4.68,.958,.954,.956],[4.720,.940,.936,.940]],
  nose:[[.280,.080],[.340,.050],[.460,.040],[.500,.040],[.680,.026],[.740,.004],[.840,0],[.920,.012]],tail:[[.290,.060],[.350,.040],[.500,.022],[.720,.006],[.860,0],[.930,.004]],sweep:[.060,.026],
  // (the wings' ends reach over the pairs of lamps, the lid's front edge hangs over the crate)
  relief(a,y,dir){return dir<0?-.030+.034*smooth((a-.58)/.06)*smooth((y-.71)/.03)+.030*smooth((a-.58)/.06)*smooth((y-.850)/.03)+.016*(1-smooth((a-.50)/.06))*smooth((y-.80)/.05)-.014*smooth((y-.49)/.02)*(1-smooth((y-.70)/.03)):0;},
  roof:[[1.290,1.110],[1.340,1.220],[1.390,1.326],[1.450,1.440],[1.520,1.540],[1.620,1.602],[1.780,1.630],[2.000,1.646],[2.220,1.640],[2.350,1.622],[2.430,1.590],[2.476,1.500],[2.510,1.290],[2.545,1.040]],pull:.040,
  cabin:{a:1.240,b:1.570,c:2.385,d:2.560,base:.852,roof:.700,door:2.330,quarter:2.366,drop:.060,crown:.050,round:.120,blend:.16,margin:[.915,.900],wrap:1.480,trim:.012,header:.090,pillarless:true,pull:[.080,.050,-.030,-.020]},
  seat:1.98,trimming:['#1d2320','#2c3430'],columns:10,
  bonnet(d,x,{w,yc,yh}){if(d>BA+.02)return yh+.003;const X=EA(d)-mix(.030,0,unit(d/.4)),k=1-smooth((x-X+.100)/Math.min(.190,Math.max(.06,w-.060-X+.100))),q=smooth((d-.05)/.3)*(1-smooth((d-LA-.02)/.15));return yh+(yc-yh)*k+q*(.016*bump(x-.500,.070)-.016*(1-smooth((x-.26)/.09)));},
  // (a ledge along the cab, and along the bed a long bullet that swells towards the lamp in its end)
  sideWidth(d,y,{w,axles}){let o=0;{const [a,r]=axles[0],q=Math.hypot(d-a,Math.max(0,y-r))-r;o=.016*smooth((.085-q)/.060)*smooth((.86-y)/.06);}{const q=Math.hypot(d-axles[1][0],Math.max(0,y-.060))-.424;o=Math.max(o,.010*smooth((.055-q)/.040));}
   const k=smooth((d-.14)/.2)*(1-smooth((d-2.36)/.05)),b=smooth((d-2.62)/.16),v=(y-.770)/mix(.030,.085,unit((d-2.7)/1.9));return w-.008-k*.012*bump(y-.782,.026)-b*(.034-.030*Math.exp(-v*v))*smooth((y-.600)/.06)-.012*smooth((.64-y)/.24)-.030*smooth((.42-y)/.16)+o;},
  hem:(d,open)=>Math.max(open,d<.30?mix(.330,.300,d/.3):d>4.2?mix(.290,.310,smooth((d-4.2)/.4)):.290),floor:d=>d<.4?.320:d>4.4?.330:.260},
 parts:t=>{const {g,hi,close,far,prow,stern,side,line,blob,twin,mouth,joint,dense,silver,ink,satin,gloss,bonnet,range,ruby,LIGHT,chrome,disc,clear,LENS,deep,grille,mirror,rod,box,drum,grid,paint,PAINT,shut,seal,A,Z,G,handle}=t,{steel,METAL}=t.kit,Q=glassline(t,.066,.852);
  // ---- the cover over the bed: two panels in a raised frame, ribs between them ----
  if(!far){for(const x of [-.870,-.200,.200,.870])line(bonnet,[[BA+.090,x],[4.560,x]],.0060,shut,seal,.004);for(const d of [BA+.090,4.560])line(bonnet,range(close?9:5,v=>[d,mix(-.870,.870,v)]),.0060,shut,seal,.004);
   if(hi)for(let j=-3;j<4;j++)grid(g,range(close?12:5,v=>{const d=mix(BA+.105,4.545,v);return [-.017,-.011,.011,.017].map((q,i)=>{const p=bonnet(d,Math.abs(j*.052+q),i===0||i===3?.001:.011);return [j*.052+q,p[1],p[2]];});}),paint,PAINT);}
  // ---- the face: two pairs of lamps under the wings' brows, a wide crate below with a lamp at each end ----
  twin(()=>{if(hi)blob(prow,[[.590,.722,.860],[.604,.708,.872],[.850,.712,.868],[.866,.726,.850]],...silver,.004,{n:10,across:3,r0:.03,r1:.03,rim:[.009,...chrome,.012]});for(const x of [.660,.800])disc(prow,x,.790,.010,!hi?[[.062,.0005,.010,clear,LENS]]:[[.070,.062,.004,...chrome],[.062,.056,.020,...chrome],[.056,.028,.012,clear,LENS],[.028,.0005,.020,clear,LENS]]);
   if(hi)grid(g,range(close?12:7,v=>{const u=mix(.580,.890,v),k=smooth((v-.0)/.12)*smooth((1-v)/.10);return [[.862,-.004],[.866,.040*k],[.882,.050*k],[.930,.012*k],[.952,-.004]].map(([y,l])=>prow(u,y,l));}),paint,PAINT,true);});
  mouth(prow,[[-.02,.500,.684],[.500,.500,.684],[.800,.502,.682],[.850,.520,.664]],.020,[deep,grille],.006);
  twin(()=>{for(let j=0;j<(close?5:hi?3:1);j++){const y=close?mix(.528,.660,j/4):hi?mix(.535,.655,j/2):.595;bar(t,prow,[y,.011,.034,.630],()=>[0,0,1]);}if(hi)for(const x of close?[.09,.20,.31,.42,.53]:[.20,.42])line(prow,[[x,.508],[x,.592],[x,.678]],.0056,...silver,.018);
   blob(prow,[[.660,.544,.640],[.676,.530,.654],[.800,.532,.652],[.820,.546,.638]],[.98,.34,.02],LENS,.026,{n:hi?10:4,across:hi?4:2,r0:.012,r1:.012,rim:far?null:[.010,...chrome,.034]});if(hi){line(prow,[[0,.856],[.080,.862],[.200,.866]],.0140,...chrome,.008);}});
  bar(t,prow,[.392,.076,.078,.985],u=>[.006*smooth((u-.6)/.3),-.040*smooth((u-.76)/.24),1]);bar(t,stern,[.392,.066,.070,.975],u=>[-.030*(1-smooth((u-.16)/.16)),-.036*smooth((u-.76)/.24),1]);
  // ---- the tail: a round lamp at the end of each bullet, a drop gate, a bright clasp ----
  twin(()=>disc(stern,.866,.770,.004,far?[[.056,.0005,.016,ruby,LIGHT]]:[[.074,.064,.006,...chrome],[.064,.050,.026,...chrome],[.050,.024,.022,ruby,LIGHT],[.024,.0005,.032,ruby,LIGHT]]));
  cab(t,Q,{W:1.480,B:2.290,C:2.366,c:[paint,PAINT],back:2.545});if(far)return;
  joint(bonnet,[[.074,0],[.074,.560],...range(8,v=>{const d=mix(.100,LA-.035,v);return [d,EA(d)+.012];}),[LA,.700],[LA+.004,0]],.0060);slats(t,1.130,.66);
  joint(side,[[1.440,1.060],[1.402,.980],[1.388,.860],[1.388,.350],[1.410,.324],[2.392,.324],[2.414,.350],[2.414,.980],[2.404,1.060]]);joint(side,[[LA+.02,.960],[1.108,.800],[1.108,.700]],.0045);if(hi)twin(()=>line(side,dense([[BA,.300],[BA,.944]],.14),.0110,deep,seal,.003));handle(2.236,.912);
  if(hi)twin(()=>{line(stern,dense([[0,.480],[.735,.480],[.752,.500],[.752,.905],[.740,.925]],.08),.0070,shut,seal,.004);line(stern,dense([[0,.560],[.670,.560],[.690,.580],[.690,.730],[.670,.750],[0,.750]],.08),.0100,t.tint(paint,.60),PAINT,.003);for(const y of [.850,.868])blob(stern,[[.600,y-.006,y+.006],[.620,y-.009,y+.009],[.740,y-.009,y+.009],[.752,y-.006,y+.006]],...chrome,.014,{n:8,across:3,r0:.006,r1:.006});drum([.560,.250,4.600],'z',[[.0005,-.40],[.030,-.40],[.030,.10],[.025,.104],[.022,.06],[.0005,.05]],...chrome,close?16:8);});
  mirror(1.520,1.020,1.200);screens(t,{back:.80});box(0,.262,2.30,1.34,.030,2.00,ink,satin);for(const [d,r] of [[A,G.rF],[Z,G.rR]])rod([[-.72,r,d],[.72,r,d]],.034,t.coal,gloss,close?12:6);drum([0,G.rR,Z],'z',[[.0005,-.15],[.100,-.12],[.135,-.02],[.110,.06],[.0005,.12]],steel,METAL,close?20:8);}});

// ==== The Ghia: the same car as before with a rounder shell ====
const bug={crown:-.030,
 body:[[0,.560,.600,.660],[.05,.612,.668,.724],[.20,.676,.748,.786],[.45,.726,.804,.826],[.75,.764,.822,.842],[1.05,.796,.812,.822],[1.30,.828,.812,.802],[1.70,.842,.822,.796],[2.20,.848,.834,.802],[2.55,.846,.866,.832],[2.85,.832,.896,.872],[3.15,.810,.900,.890],[3.50,.782,.878,.882],[3.80,.744,.826,.852],[4.00,.704,.768,.806],[4.080,.680,.732,.776]],
 // (a cone with the pointed lid on it runs out ahead between two hollows; each lamp stands on the end of its wing)
 relief(a,y,dir){return dir<0?-.030+.066*(1-smooth(a/.46))*smooth((y-.24)/.16)-.022*bump(a-.52,.12)*smooth((y-.40)/.08)+.030*Math.exp(-(((a-.80)/.17)**2)-(((y-.56)/.13)**2)):-.010+.018*Math.exp(-(((a-.80)/.18)**2)-(((y-.57)/.14)**2))-.012*bump(a-.55,.12);}};

// what the show car wears besides: white words on its tyres in place of the thin line, a plated intake let into the foot of each quarter
const vent=(ctx,{C,range,grid,steel,CHROME})=>{const {g,twin,side,hi,close}=ctx,n=close?20:hi?12:6,oval=(k,l)=>range(n,v=>{const a=v*2*Math.PI,c=Math.cos(a),s=Math.sin(a);return side(2.462+.135*k*Math.sign(c)*Math.abs(c)**.62,.292+.056*k*Math.sign(s)*Math.abs(s)**.80,l);});
 twin(()=>{grid(g,[oval(1.18,-.004),oval(1.10,.014),oval(.92,.018),oval(.80,.004)],steel,CHROME,true);grid(g,[oval(.80,.005),oval(.02,.005)],[.34,.35,.37],C(.40,.45,.40),true);if(hi)for(const y of [.272,.312])g.tube([side(2.375,y,.009),side(2.549,y,.009)],.006,.004,{sides:4,c:steel,m:CHROME,up:[0,1,0]});});};
const plain=(ctx,{lin,seal,C})=>{recoat(ctx,0,(p,c)=>alike(c,[.80,.80,.77]),lin('#17181a'),seal);recoat(ctx,0,(p,c)=>alike(c,[.30,.010,.018]),[.175,.010,.017],C(.24,.05,.70));};
const mesh=donorPack([
 {pack:step,car:'step',cars:{flashsider:{open:true,after:plate('STEP 56',.480,.080)}}},
 {pack:wide,car:'wide',cars:{apache58:{open:true,after:plate('APC 58',.420,.080)}}},
 {pack:ghia,car:'ghia',shape:bug,wheel:{...FIVE,width:.0300,dish:.040,lip:.038,taper:[1.05,.90,.95,1.40],front:{...FIVE,width:.0290,lip:.034}},cars:{ghia:{open:true,after:several(plain,branded('CHARITY 2008',[0,1],{h:.040,arc:.62}),vent,plate('KG 65',.345,.014))}}},
]);
// (the casting's glasshouse and its board stand taller over the belt)
export const pack=reform(mesh,{ghia:([x,y,d])=>[x,y+.24*(y>.80?(y-.80)**2/(y-.80+.05):0),d]});
