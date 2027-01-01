// The Cadillac ATS-V.R of 2015 on a body of its own: a tall shield full of net between upright lamps, a bonnet with two hot-air vents, square blown-out
// wheel arches, a fast coupe roof, a short high tail, a wide wing on two leaning stays. Drawn from photographs of the casting and the published
// measurements of the car; no scans, no third-party meshes, no badges.
import {dress,shell,fit,flank,hemOf,curve,mix,unit,smooth,bump,HOLE} from './roadmid.js?v=1';
import {settle,straight,rowsTo,post,mirror,cowl,apron,deckWing} from './roadmodern.js?v=1';
import {chin} from './roadnissan.js?v=1';

const WHITE=[.92,.94,.97];
export const ATS={L:4.660,front:.900,wb:2.776};
const crease=curve([[.3,.760],[1.4,.800],[3.0,.850],[4.6,.850]]);
const blown=(d,y,a,L,R,h,top)=>h*smooth((d-a+L)/.20)*smooth((a+R-d)/.20)*(1-smooth((y-top)/.120));
const roll=flank({c:()=>.600,soft:()=>.85,roll:.050,tuck:.030,add:(d,y)=>Math.max(blown(d,y,.900,.80,.60,.060,.700),blown(d,y,3.676,.66,.90,.066,.750))-.016*smooth((crease(d)-y)/.05)*(1-smooth((crease(d)-y-.05)/.16))*smooth((d-1.5)/.2)*(1-smooth((d-3.0)/.3))-.030*bump(d-2.3,.60)*bump(y-.46,.14),lip:.004});
export const atsShape=fit(settle(straight({...shell,front:ATS.front,length:ATS.L,sill:.140,fairing:.060,crisp:.007,columns:16,fan:30,well:.56,
 stations:hero=>hero?[.24,1.36,1.46,3.02,3.12,4.44]:[1.4,3.08],
 shoulderAt(d){const b=smooth((d-1.5)/1.4),z=smooth((d-4.2)/.35);return [.110+.040*b-.050*z,.080+.040*b-.050*z];},arches:[[.374,.004,0,1],[.384,.004,0,1]],
 body:[[0,.704,.684,.780],[.04,.732,.712,.820],[.10,.764,.748,.852],[.20,.798,.788,.876],[.40,.840,.838,.894],[.900,.902,.892,.904],[1.20,.932,.904,.900],[1.48,.954,.910,.894],[2.00,.960,.922,.892],[2.60,.964,.940,.896],[3.10,.974,.966,.906],[3.676,.988,.982,.910],[4.05,.992,.974,.898],[4.35,.982,.956,.876],[4.52,.962,.932,.850],[4.62,.926,.900,.820],[4.660,.892,.870,.800]],
 nose:[[.150,.080],[.230,.030],[.340,.010],[.460,0],[.580,.014],[.660,.036],[.704,.060]],tail:[[.200,.130],[.300,.060],[.420,.010],[.540,0],[.680,.030],[.830,.056],[.892,.060]],sweep:[.170,.110],bow:[.120,.070],
 roof:[[1.560,1.024],[1.680,1.090],[1.800,1.156],[1.920,1.216],[2.040,1.268],[2.160,1.304],[2.340,1.328],[2.560,1.336],[2.760,1.330],[2.960,1.312],[3.160,1.280],[3.400,1.224],[3.640,1.152],[3.840,1.090],[4.000,1.044]],
 cabin:{a:1.470,b:2.140,c:2.960,d:4.080,base:.735,roof:.545,door:2.860,quarter:3.500,waist:true,crown:.040,round:.110,pull:[.230,.080,0,-.07],blend:.20,margin:[.940,.840],rearTaper:[1,.840],trim:.012,header:.044,frit:1.020,cage:true,
  outline:[[1.780,.944,.954],[1.900,.944,1.034],[2.020,.945,1.108],[2.150,.947,1.174],[2.300,.950,1.212],[2.540,.956,1.226],[2.800,.966,1.218],[3.000,.976,1.196],[3.180,.990,1.158],[3.340,1.010,1.114],[3.450,1.034,1.080],[3.490,1.052,1.066]]},
 seat:2.560,trimming:['#1d2023','#1a1c20',true],cuts:rowsTo(.730,[9,9]),
 bonnet(d,x,{yc,yh}){const k=smooth((d-.12)/.35)*(1-smooth((d-1.40)/.10)),e=mix(.360,.460,unit(d/1.4)),z=smooth((d-3.9)/.3);return mix(yc,yh,smooth((x-.36)/.38))+k*(.026*(1-smooth((x-e+.02)/.055))-.010*bump(x-e-.07,.06))+z*.010*bump(x,.10);},
 sideWidth:(d,y,q)=>roll(d,y,q),hem:hemOf(ATS.L,.140,.140,.200),floor:d=>d<.45?.140:d>3.9?mix(.140,.195,smooth((d-3.9)/.5)):.140,
})),[.328,.337])(ATS.wb);
export const atsvr=dress(t=>{
 const {ctx,kit,hi,close,far,prow,stern,nose,side,line,twin,joint,under,bonnet,chrome,silver,paint,PAINT,shut,drum,lay,black,CF,ruby,LENS,LIGHT,satin,gloss,g,dz,box,range}=t,L=ATS.L,own=[paint,PAINT],pit=[[.010,.011,.013],satin],net=[[.42,.43,.45],kit.METAL];
 // ---- the shield: five sided, broad at the brow, a plated frame, a slanted net; under it a wide low mouth and a duct at each corner ----
 const low=[[0,.408],[.340,.424],[.530,.496]],top=[[0,.680],[.380,.676],[.660,.650]];
 twin(()=>{lay(prow,low,top,...pit,.004,{n:14,across:6});if(hi)line(prow,[[0,.690],[.385,.686],[.680,.658],[.655,.604],[.542,.484],[.344,.410],[0,.394]],.0170,...silver,.014);
  if(close)for(let j=0;j<15;j++){const a=-.300+j*.075,seg=s=>{const q=[];for(let u=0;u<=10;u++){const y=mix(.408,.680,u/10),x=a+s*(y-.408)*.80;const lo=x<.340?mix(.408,.424,unit(x/.34)):mix(.424,.496,(x-.34)/.19),xm=y>.650?.660-(y-.65)*8:mix(.530,.660,unit((y-.496)/.154));if(x>=0&&y>=lo&&x<=xm)q.push([x,y]);}return q;};for(const s of [1,-1]){const q=seg(s);if(q.length>1)line(prow,q,.0060,...net,.012);}}
  else if(hi)for(let j=0;j<5;j++)line(prow,[[0,.450+j*.046],[.480+j*.032,.462+j*.044]],.0080,...net,.012);
  lay(prow,[[0,.192],[.480,.196]],[[0,.360],[.440,.372],[.500,.340]],HOLE,kit.grille,.006,{n:10,across:4,rim:null});if(hi)line(prow,[[0,.368],[.440,.380],[.512,.344],[.492,.186],[0,.184]],.0080,...silver,.010);
  lay(prow,[[.600,.206],[.800,.226]],[[.580,.366],[.790,.372]],...pit,.008,{n:6,across:4,rim:hi?[.0110,...silver]:null});
  // the lamps: a dark blade that stands up the corner, a line of light in it
  lay(nose,[[.716,.410],[.850,.436]],[[.706,.680],[.822,.726]],[.018,.019,.022],LENS,.007,{n:6,across:9,rim:hi?[.0060,...black]:null});line(nose,[[.826,.446],[.820,.570],[.800,.696]],hi?.0140:.020,WHITE,LENS,.016,true);
  if(hi)for(const y of [.490,.560,.630])t.disc(nose,.760,y,.013,[[.028,.022,0,...chrome],[.022,.0005,.006,[.80,.83,.86],LENS]]);});
 // the enamel shield in the middle of the net
 if(hi)for(const [i,c] of ['#ab1a22','#b9bfc6','#d5a745','#186aab'].entries())lay(prow,[[-.044+i*.022,.518],[-.022+i*.022,.518]],[[-.056+i*.028,.574],[-.028+i*.028,.574]],t.lin(c),gloss,.022,{n:1,across:2});
 chin(t,prow,1.16,[[.176,.004],[.166,.070],[.150,.094],[.134,.092],[.138,-.05]],CF,.08);
 if(hi)twin(()=>{for(const y of [.250,.330])t.grid(g,range(close?8:4,u=>{const a=side(mix(.080,.420,u),y+.050*u,.002),b=side(mix(.080,.420,u),y+.050*u+.004,.070*smooth(u*5)*smooth((1-u)*3+.3));return [a,b,[b[0],b[1]-.010,b[2]],[a[0],a[1]-.012,a[2]]];}),...CF,true);});
 // ---- the lid: a raised middle, two vents that run to a point, pins ----
 if(!far){joint(bonnet,[[.100,0],[.110,.420],[.200,.560],[.70,.660],[1.44,.720]],.0046);
  twin(()=>{lay(bonnet,[[.560,.110],[.560,.330]],[[.960,.120],[.960,.160]],...pit,.004,{n:8,across:6,rim:hi?[.0090,...own]:null});if(close)for(let j=0;j<4;j++)line(bonnet,[[.620+j*.080,.114],[.620+j*.080,.316-j*.040]],.0170,...own,.012);
   if(hi)t.oval(bonnet,.260,.480,.018,.018,0,.004,[[1,.0005,.006,...silver]]);});}
 // ---- the side: slats behind the front wheel, a door, the pipe that ends ahead of the hind wheel, a broad black board ----
 twin(()=>{if(hi)for(let j=0;j<(close?5:3);j++)lay(side,[[1.330+j*.014,.300+j*(close?.074:.120)],[1.440+j*.014,.300+j*(close?.074:.120)]],[[1.336+j*.014,.344+j*(close?.074:.120)],[1.446+j*.014,.344+j*(close?.074:.120)]],...pit,.005,{n:2,across:2});});
 joint(side,[[1.700,.930],[1.640,.800],[1.640,.480],[1.700,.260]],.0050);joint(side,[[2.900,.960],[2.930,.760],[2.880,.480],[2.780,.260]],.0050);joint(side,[[1.700,.260],[2.780,.260]],.0050);
 if(hi)twin(()=>line(side,[[2.700,.830],[2.850,.838]],.0110,...black,.010));
 if(!far)twin(()=>t.oval(side,3.090,.300,.074,.042,.1,.006,!hi?[[1,.0005,.004,...pit]]:[[1.2,1,.010,...silver],[1,.0005,.002,...pit]]));
 twin(()=>t.grid(g,range(t.pick(18,11,5,2),u=>{const d=mix(1.330,3.260,u),k=smooth(u/.05)*smooth((1-u)/.05);return [[.196,.002],[.186,.040],[.160,.064],[.136,.062],[.130,-.06]].map(([y,l],i)=>side(d,y,i&&i<4?l*k+.002:l));}),...CF,true));
 post(t,[2.900,2.930],.044,black);t.paneEdge(.0110,black,.005);
 // ---- the tail: upright red blades at the corners, a square recess between two folds, slots at the sides of the bumper, a black diffuser with fins ----
 twin(()=>{lay(stern,[[.700,.520],[.800,.540]],[[.680,.850],[.764,.834]],[.030,.006,.008],gloss,.006,{n:4,across:9,rim:hi?[.0060,...black]:null});line(stern,[[.772,.550],[.762,.690],[.738,.822]],hi?.0160:.022,ruby,LIGHT,.014,true);if(hi)line(stern,[[.724,.550],[.716,.690],[.702,.814]],.0080,ruby,LIGHT,.014,true);
  lay(stern,[[0,.540],[.300,.540]],[[0,.730],[.360,.730]],shut,PAINT,.003,{n:6,across:3,rim:null});if(hi)line(stern,[[0,.740],[.372,.740],[.310,.530],[0,.530]],.0070,...silver,.005);
  lay(stern,[[.690,.290],[.770,.300]],[[.680,.470],[.760,.470]],...pit,.006,{n:3,across:4,rim:hi?[.0090,...silver]:null});
  lay(stern,[[0,.236],[.600,.240]],[[0,.372],[.560,.372]],...pit,.006,{n:9,across:3});});
 joint(stern,[[0,.520],[.600,.520],[.660,.560]],.0044);
 t.tray(.680,4.05,L+.010,.146,.022);t.fins([.10,.26,.42,.58],{d0:4.10,d1:L,y0:.146,y1:.300,lean:.05});
 // ---- the wing ----
 deckWing(t,{d:4.340,y:1.300,w:.930,chord:.380,rake:.050,thick:.036,feet:[.430,3.960,.230,.040],hung:0,c:black,foot:black});
 twin(()=>g.plateX(.944,[[4.310,1.270],[4.340,1.240],[4.700,1.260],[4.740,1.300],[4.740,1.410],[4.680,1.422],[4.360,1.370],[4.310,1.330]].map(([d,y])=>[dz(d),y]),.022,...black));
 mirror(t,1.900,.985,1.010,{h:.052,w:.170,c:own});if(far)return;cowl(t);apron(t);if(hi){const p=t.screen(1,.35,0);drum([0,p[1],p[2]-dz(0)],'y',[[.020,-.01],[.020,.016],[.0005,.024]],...black,8);}under([],3.9);t.wipe();void box;
});
