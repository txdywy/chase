// NFT Garage Series 2 physical cars. Reuse the shared casting geometry only
// for HMY56 and HMY53, which use the same recognizable die-cast bodies. All
// dimensions for fictional castings are proportional reconstruction, not scans.
import {castingTools} from './roadnft-details.js?v=1';
import {SHAPES,WHEELS,clubFeatures,clubTools} from './roadclub.js?v=5';
import {ICONS,ICON_WHEELS,iconFeatures} from './roadicons.js?v=5';
import {parts26} from './road26f.js?v=3';
const u=x=>Math.max(0,Math.min(1,x)),smooth=x=>u(x)**2*(3-2*u(x)),mix=(a,b,t)=>a+(b-a)*t;
const cuts=[[0,.05,.10,.17,.25,.34,.43,.52,.61,.70,.79,.88,.95,1],[0,.08,.16,.28,.42,.56,.68,.80,.90,1]];
export const shapes={
 'nft-hmy56':{...SHAPES.gasser,fairing:.094,crisp:.009,
  cabin:{...SHAPES.gasser.cabin,paint:null,chrome:false,cap:'#fff5dd',round:.132,blend:.34},trimming:['#433129','#241b17'],
  body:SHAPES.gasser.body.map(([d,y,h,w])=>{
   const rear=smooth((d-3.1)/.68)*(1-smooth((d-4.55)/.24));
   return [d,y-.018*rear,h+.035*rear,w];
  }),
  sideWidth(d,y,section){
   const flank=smooth((d-1.11)/.39)*(1-smooth((d-3.09)/.38));
   return SHAPES.gasser.sideWidth(d,y,section)+.012*Math.exp(-(((y-.984)/.054)**2))-.017*flank*Math.exp(-(((y-.514)/.128)**2));
  },
  shoulderAt(d){const n=smooth(d/.26)*smooth((1.05-d)/.39),r=smooth((d-3.08)/.41)*smooth((4.6-d)/.33);return [.091+.021*n+.022*r,.068+.016*n+.025*r];}},
 'nft-hmy53':{...ICONS.s2000,sidewall:[.031,.019],well:.595,
  sideWidth(d,y,p){
   const flare=Math.exp(-(((d-.85)/.49)**2))+Math.exp(-(((d-3.25)/.53)**2));
   return ICONS.s2000.sideWidth(d,y,p)+.026*flare*smooth((y-.22)/.31)-.034*Math.exp(-(((d-2.67)/.16)**2+((y-.44)/.22)**2));
  },
  bonnet(d,x,p){
   const channel=smooth((d-.42)/.21)*smooth((1.29-d)/.31);
   return ICONS.s2000.bonnet(d,x,p)+channel*(.023*Math.exp(-(((x-.302)/.054)**2))-.019*smooth((.304-x)/.081));
  },
  trimming:['#16191d','#283441'], cabin:{...ICONS.s2000.cabin,paint:'#101215',frit:.886,header:.079}},
 // Chopped single-seat cab, tiny exposed front chassis, huge rear tyres,
 // rectangular plated pickup box and a rear aerofoil. Not a conventional pickup.
 'nft-hmy54':{
 front:.62,length:4.25,clearance:.032,crisp:.007,fairing:.054,sill:.13,shoulder:[.075,.050],flare:[0,.5,.6],ownDoors:true,cuts,
 arches:[[.09,-.16,.10,.90],[.455,-.015,.025,.975]],well:d=>mix(.26,.49,smooth((d-.78)/.46))-.152*smooth((d-2.65)/.34),
 body:[[0,.27,.31,.39],[.16,.30,.34,.42],[.34,.34,.38,.42],[.52,.37,.41,.39],[.62,.39,.42,.39],[.84,.402,.43,.38],[1.03,.453,.512,.49],[1.132,.608,.631,.639],[1.23,.727,.749,.733],[1.37,.755,.79,.81],[1.59,.79,.83,.83],[2.05,.81,.86,.84],[2.37,.82,.85,.822],[2.59,.805,.832,.778],[2.724,.758,.792,.683],[2.858,.577,.612,.413],[3.16,.55,.56,.37],[3.49,.55,.56,.38],[3.76,.543,.559,.395],[4.04,.54,.55,.401],[4.25,.522,.54,.392]],
 nose:[[.15,.01],[.23,0],[.33,.014],[.37,.03]],tail:[[.419,.03],[.478,.01],[.54,.018]],sweep:[.08,.07],
 roof:[[1.26,.90],[1.31,1.03],[1.37,1.194],[1.47,1.238],[1.70,1.262],[2.03,1.274],[2.20,1.274],[2.43,1.249],[2.61,1.152],[2.78,.968]],
 cabin:{a:1.19,b:1.39,c:2.43,d:2.8,base:.68,roof:.59,door:2.51,quarter:2.68,trim:.039,flat:false,margin:[.88,.87],frit:.84,crown:.029,round:.068,pull:[.008,.006,-.01,-.015],blend:.226,header:.066,pillars:true},seat:1.98,trimming:['#1a1b1c','#363b3b'],
 floor:d=>.121+.273*smooth((d-2.69)/.35),hem:(d,y)=>Math.max(y,.13+.287*smooth((d-2.72)/.33)),
 sideWidth:(d,y,{w,t})=>w-.014*t*t-.027*Math.exp(-(((y-.38)/.15)**2))*smooth((d-.9)/.3)*(1-smooth((d-2.7)/.3))
 },
 // Otto Kuhni packaging-inspired coupe: broad straight nose, coke-bottle hips,
 // sharply raked screen, long bonnet and compact fastback.
 'nft-hmy52':{
 front:.91,length:4.6,clearance:.035,crisp:.008,fairing:.072,sill:.15,shoulder:[.075,.075],flare:[.028,.58,.67],ownDoors:true,cuts,
 body:[[0,.64,.679,.844],[.094,.697,.735,.896],[.228,.725,.777,.925],[.5,.784,.848,.939],[.91,.87,.91,.94],[1.35,.89,.92,.92],[1.73,.891,.918,.897],[2.1,.90,.925,.878],[2.55,.92,.95,.9],[2.90,.94,1.00,.97],[3.42,.94,1.03,.99],[3.82,.921,1.01,.974],[4.15,.89,.967,.94],[4.43,.872,.92,.895],[4.60,.841,.864,.85]],
 nose:[[.20,.024],[.35,.008],[.48,.005],[.64,.012],[.72,.04]],tail:[[.20,.09],[.36,.05],[.62,0],[.80,.025]],sweep:[.068,.075],
 roof:[[1.75,.94],[1.91,1.06],[2.08,1.18],[2.23,1.252],[2.42,1.283],[2.60,1.290],[2.78,1.281],[2.98,1.25],[3.17,1.178],[3.38,1.058],[3.65,.963]],pull:.12,
 cabin:{a:1.61,b:2.22,c:2.98,d:3.75,base:.728,roof:.557,pillarless:true,door:2.80,quarter:3.23,margin:[.93,.81],trim:.020,chrome:true,crown:.031,round:.067,blend:.20,taper:.29,header:.064},seat:2.30,trimming:['#383d43','#777b81'],
 shoulderAt(d){const a=smooth((d-.17)/.35)*(1-smooth((d-1.15)/.31)),b=smooth((d-2.64)/.43)*(1-smooth((d-4.08)/.35));return [.063+.032*a+.036*b,.045+.026*a+.030*b];},
 bonnet(d,x,{yc,yh,f}){
  const hood=smooth((d-.082)/.355)*(1-smooth((d-1.22)/.397));
  return mix(yc,yh,f)+hood*(.027-.052*smooth((x-.335)/.138)+.025*smooth((x-.49)/.149));
 },
 sideWidth:(d,y,{w,t})=>w-.052*t*t+.016*Math.sin(Math.PI*t)+.019*Math.exp(-(((y-.71)/.085)**2))-.029*smooth((d-1.37)/.38)*(1-smooth((d-2.56)/.45))*Math.exp(-(((y-.416)/.133)**2))
 },
 // C8.R: mid-engine GT race body, thin front, low centre, wide rear hips,
 // massive chevron intake behind doors and full-width GT wing.
 'nft-hmy51':{
 sidewall:[.029,.024],well:.67,front:1.02,length:4.63,eye:.205,clearance:.037,crisp:.010,fairing:.075,sill:.108,shoulder:[.105,.08],flare:[.019,.61,.70],ownDoors:true,cuts,
 body:[[0,.395,.445,.86],[.10,.46,.52,.92],[.34,.51,.63,.98],[.65,.57,.75,1.00],[1.02,.61,.80,1.018],[1.43,.67,.78,.97],[1.73,.70,.75,.91],[2.12,.72,.755,.921],[2.5,.744,.787,.947],[2.82,.76,.82,.99],[3.10,.80,.88,1.021],[3.40,.82,.89,1.035],[3.78,.80,.86,1.025],[4.13,.77,.80,.995],[4.50,.72,.76,.93],[4.63,.68,.72,.92]],
 nose:[[.12,.01],[.18,0],[.27,.004],[.40,.016],[.46,.026]],tail:[[.12,.10],[.25,.035],[.40,.006],[.63,.01],[.72,.04]],sweep:[.24,.115],
 roof:[[1.39,.76],[1.57,.87],[1.76,.981],[1.96,1.073],[2.12,1.132],[2.28,1.154],[2.43,1.160],[2.64,1.146],[2.82,1.10],[3.02,1.018],[3.19,.938],[3.46,.845]],pull:.16,
 cabin:{a:1.28,b:2.06,c:2.72,d:3.52,base:.715,roof:.548,door:2.63,quarter:2.88,trim:.012,margin:[.94,.69],pillarless:true,blend:.23,round:.067,crown:.032,taper:.19,header:.049},seat:2.25,trimming:['#101315','#6a6b6c'],
 bonnet(d,x,{yc,yh,f}){return yc+(yh-yc)*smooth((f-.21)/.67)-.029*Math.exp(-(((Math.abs(x)-.53)/.15)**2))*smooth(d/.2)*(1-smooth((d-1.1)/.35));},
 shoulderAt(d){const f=smooth((d-.10)/.45)*(1-smooth((d-1.18)/.37)),r=smooth((d-2.80)/.32)*(1-smooth((d-3.93)/.40));return [.086+.054*f+.047*r,.058+.028*f+.052*r];},
 sideWidth(d,y,{w,t}){const scoop=smooth((d-1.78)/.6)*(1-smooth((d-3.18)/.31));return w-.035*t*t-.069*scoop*Math.exp(-(((y-.43)/.16)**2))+.013*Math.exp(-(((y-.77)/.12)**2))*smooth((d-2.5)/.40)*(1-smooth((d-3.9)/.4));}
 }
};
const white='#eeeae0',aqua='#1b9d92';
export const wheels={
 'nft-hmy56':{...WHEELS.gasser,tone:'#201911',cap:'#bb6b38',dish:.048,wall:[.055,.076],front:{...WHEELS.gasser.front,tone:'#201911',cap:'#bb6b38',dish:.024,wall:[.041,.058]}},
 'nft-hmy53':{...ICON_WHEELS.s2000,lace:false,count:10,width:.021,dish:.012,taper:[1.15,1,.89,1.34],matt:true,tone:white,cap:'#e1e4e0',polished:false},
 'nft-hmy54':{count:5,width:.021,lip:.023,twist:0,dish:.075,matt:true,cap:'#b8c8c4',tone:aqua,front:{count:5,width:.026,lip:.015,twist:0,dish:.007,matt:true,tone:aqua,cap:'#b8c8c4'}},
 'nft-hmy52':{count:5,width:.039,lip:.022,twist:0,dish:.058,taper:[1.28,.75,.83,1.34],polished:true,cap:'#dbc0ac',tone:'#bb7755'},
 'nft-hmy51':{count:10,width:.013,lip:.018,twist:0,dish:.037,matt:true,cap:'#232427',tone:'#151719',caliper:'#252628'}
};
function features(kit){
 const {C,LENS,LIGHT,CHROME,METAL,CARBON,black,dark,steel,red,range,grid,tint,lin}=kit;
 const {shop}=clubTools(kit),{turning,block}=parts26(kit),satin=C(.34,.05,.3),gloss=C(.18,.05,.8),chrome=lin('#e0dedb'),ink=lin('#111216');
 return {
  'nft-hmy56'(ctx){
   const {g,G,hi,close,hero}=ctx;
   clubFeatures(kit).gasser(ctx,true);
   const {rod,drum}=shop(ctx),{side,line,stern,twin,paint,PAINT}=ctx;
   if(close)twin(()=>{
    // Smooth wheel-opening beads follow the two different axle heights.
    for(const [d,y,r] of [[.72,.441,.469],[3.641,.356,.402]]){
     line(side,range(hero?24:14,t=>[d-r*Math.cos(t*Math.PI),y+r*Math.sin(t*Math.PI)]),.01,paint,PAINT,.009);
    }
    rod([[.853,.414,1.39],[.88,.411,1.63],[.884,.386,2.65],[.873,.38,3.187]],.022,steel,CHROME,7);
    line(stern,[[.059,.79],[.262,.795],[.608,.824],[.777,.884]],.01,steel,CHROME,.011);
    line(stern,[[.058,.843],[.51,.859],[.766,.92]],.006,lin(white),gloss,.012);
    if(hero){
     // Shoulder seam and plug wires on the exposed blower.
     line(side,[[.154,1.08],[.822,1.089],[1.256,1.085],[1.493,1.079]],.004,tint(paint,.38),satin,.006);
     for(let j=0;j<4;j++){
      const d=.66+.112*j;
      rod([[.117,1.256,d],[.188,1.223,d+.017],[.224,1.121,d+.023],[.333,1.082,d+.064]],.009,ink,satin,6);
     }
    }
   });
   if(close){
    drum([0,1.137,.468],'z',[[.061,.006],[.058,-.001],[.032,-.004],[.026,-.015],[.001,-.015]],ink,METAL,hero?18:10);
    for(const d of [.715,.955])drum([0,1.366,d],'y',[[.07,-.015],[.077,-.009],[.074,.006],[.056,.012],[.048,.004]],steel,CHROME,hero?22:12);
    twin(()=>{for(const [x,z,r,w,f] of [[G.trackF/2,G.zf,G.rF,G.wF,2],[G.trackR/2,G.zr,G.rR,G.wR,1]]){
     const h=w/2+.006;
     g.lathe([x,r,z],[[.193,h-.004],[.188,h+.002],[.169,h+.003],[.162,h-.004]],{segs:hero?46:22,c:lin('#d78445'),m:CHROME,e:[x,r,z,f]});
    }});
   }
  },
  'nft-hmy53'(ctx){
   iconFeatures(kit).s2000(ctx);
   const {far,line,twin,side,stern,paint,PAINT}=ctx;
   const {bead,deck,recess,solid}=castingTools(kit,ctx),shadow=tint(paint,.18);
   // Wide extractor rolled down between the two pressed bonnet rails.
   recess(deck,[[-.294,.692,.749],[-.245,.655,.813],[0,.637,.83],[.245,.655,.813],[.294,.692,.749]],
    {base:shadow,back:gloss,r:.022,l:.012,depth:.019});
   if(ctx.close)for(const d of [.683,.719,.755])line(deck,[[-.239,d+.019],[0,d],[.239,d+.019]],.011,ink,satin,.02);
   twin(()=>{
    if(ctx.close){bead(false,chrome,satin,.021);bead(true,chrome,satin,.021);}
    const lip=[[1.251,.029,.103,.184],[1.386,.106,.103,.214],[2.377,.107,.104,.214],[2.71,.118,.106,.264],[2.805,.067,.113,.284]];
    solid(.862,lip,paint,PAINT);
    recess(side,[[2.653,.277,.319],[2.722,.298,.469],[2.79,.36,.588],[2.836,.504,.589]],
     {base:shadow,back:gloss,r:.014,l:.011,depth:.014});
    if(far)return;
    line(side,[[1.323,.699],[1.684,.71],[2.477,.747],[2.746,.763]],.012,paint,PAINT,.009);
    recess(side,[[2.46,.688,.733],[2.613,.694,.744]],{base:shadow,n:11,r:.019,l:.007,depth:.009});
    line(side,[[2.477,.716],[2.598,.724]],.016,chrome,METAL,.021);
    for(const y of [.514,.582,.65]){
     line(side,[[3.739,y],[3.901,y+.017],[4.025,y+.019]],.032,shadow,gloss,.01);
     line(side,[[3.739,y+.019],[3.901,y+.036],[4.025,y+.038]],.013,paint,PAINT,.019);
    }
    line(stern,[[.652,.363],[.768,.371],[.867,.376]],.012,red,LIGHT,.025);
    solid(.289,[[4.047,.01,.122,.159],[4.184,.022,.104,.215],[4.226,.013,.126,.213]],ink,CARBON);
   });
  },
  'nft-hmy54'(ctx){
   const {g,G,hero,close,hi,far,paint,PAINT,side,bonnet,front,rear,dz,twin,line}=ctx,{rod,box}=shop(ctx);
   // The toy has a full-width snowplough, curved face, visible rivets and
   // trussed front suspension. Build the bent 3D blade using separate
   // sections across its span instead of the former flat rectangular plate.
   const blade=[[0,-.052,.115],[.32,-.052,.105],[.59,-.045,.089],[.79,-.026,.067],[.91,.045,.049]];
   const bladeAt=([x,d,y])=>[[x,y,dz(d)],[x,y+.025,dz(d+.006)],[x,y+.185,dz(d+.18)],[x,y+.185,dz(d+.204)],[x,y+.014,dz(d+.025)]];
   twin(()=>grid(g,blade.map(bladeAt),ink,satin));
   box(0,.227,.185,1.33,.079,.14,ink,satin);
   // Sculpted bellmouth on the front cross-member; distinct exposed lamp
   // pods project past the little axle and diagonal suspension arms.
   g.loft([[.15,.45,.245,.355],[.23,.48,.25,.46],[.31,.445,.255,.50],[.48,.32,.26,.47]].map(([d,w,bot,top])=>({z:dz(d),w,bot,top,e:2.5})),{seg:hi?16:8,sub:1,c:paint,m:PAINT});
   if(hi)twin(()=>{for(const x of [.34,.50,.66,.80])g.lathe([x,.25,dz(.10+x*.04)],[[.013,-.010],[.013,.003],[.001,.006]],{axis:'z',segs:6,c:steel,m:CHROME});});
   twin(()=>{
    rod([[.09,.29,.64],[.68,.32,.64],[.85,.37,.64]],.038,steel,METAL,close?10:5);
    // Exact solid lake-disc front and sunken rear disc, white lip and
    // silver centre pin. The hidden spokes retain their runtime blur flags.
    if(hi)for(const [x,z,r,w,f] of [[G.trackF/2,G.zf,G.rF,G.wF,2],[G.trackR/2,G.zr,G.rR,G.wR,1]]){
     const rr=.2286,h=w/2,deep=f===1?.069:-.009,segs=hero?55:close?26:hi?14:10,e=[x,r,z,f];
     g.lathe([x,r,z],[[rr-.009,h+.002],[rr-.014,h-deep],[rr-.052,h-deep-.007],[.07,h-deep-.004],[.037,h-deep+.009],[.001,h-deep+.009]],{segs,c:lin(aqua),m:METAL,e});
     g.lathe([x,r,z],[[rr+.005,h+.005],[rr-.009,h+.005]],{segs,c:lin(white),m:C(.53),e});
     g.lathe([x,r,z],[[.030,h-deep+.012],[.026,h-deep+.026],[.001,h-deep+.026]],{segs:12,c:steel,m:CHROME,e});
    }
    rod([[.33,.40,.92],[.64,.27,.62],[.74,.42,.57]],.029,paint,PAINT,hi?8:4);
    g.lathe([.54,.56,dz(.225)],[[.093,-.077],[.113,-.05],[.113,.018],[.081,.064],[.012,.076]],{axis:'z',segs:close?24:10,c:paint,m:PAINT});
    g.lathe([.54,.56,dz(.19)],[[.095,0],[.073,-.02],[.001,-.03]],{axis:'z',segs:close?24:10,c:chrome,m:LENS});
    if(close){
     g.lathe([.54,.56,dz(.148)],[[.105,-.005],[.105,.021],[.094,.021],[.092,.012]],{axis:'z',segs:24,c:steel,m:CHROME});
     rod([[.172,.295,.664],[.363,.37,.92],[.714,.464,.574]],.023,ink,satin);
     rod([[.272,.386,.367],[.566,.33,.533],[.744,.309,.661]],.015,steel,CHROME);
     rod([[.401,.303,.53],[.411,.376,.82],[.405,.504,1.048]],.04,ink,satin);
     line(side,[[1.451,.205],[2.211,.194],[2.522,.2]],.014,steel,CHROME,.012);
     for(let i=0;i<3;i++)line(side,[[1.34+i*.056,.41],[1.332+i*.056,.587]],.011,ink,satin,.011);
    }
    rod([[.54,.49,.23],[.36,.36,.38]],.024,steel,METAL);
    line(side,[[1.35,.77],[1.40,.24],[2.47,.24],[2.56,.74]],.008,tint(paint,.20),satin,.006,true);
    // Rolled aluminium bed rail and recessed tail panel on a narrow chassis.
    const shell=(x,rows,c,m)=>g.loft(rows.map(([d,w,bot,top])=>({x,z:dz(d),w,bot,top,e:4})),{seg:close?16:8,sub:close?2:1,c,m});
    shell(.482,[[2.83,.025,.52,.894],[2.92,.043,.479,.934],[3.92,.05,.492,.955],[4.197,.046,.51,.957],[4.248,.031,.54,.939]],chrome,CHROME);
    rod([[.484,.938,2.85],[.485,.96,3.92],[.482,.965,4.19],[.449,.965,4.226],[0,.965,4.226]],.028,steel,CHROME,close?10:5);
    if(close)for(let i=0;i<5;i++)box(.533,.708,2.992+i*.246,.012,.36,.023,steel,METAL);
    box(.4,.671,4.253,.094,.057,.016,red,LIGHT);
    rod([[.252,.361,2.735],[.257,.366,3.919],[.275,.483,4.177]],.051,ink,satin);
    if(hi)for(const x of [.18,.302])rod([[x,.483,3.75],[x,.457,4.121],[x,.465,4.277]],.037,steel,CHROME);
    if(close)for(const x of [.18,.302])g.lathe([x,.465,dz(4.28)],[[.03,0],[.001,0]],{axis:'z',segs:12,c:ink,m:satin});
   });
   box(0,.54,3.535,.967,.12,1.38,steel,METAL);
   box(0,.734,4.204,.936,.42,.069,chrome,CHROME);
   box(0,.708,2.903,.96,.412,.064,chrome,CHROME);
   if(hi){
    box(0,.623,4.247,.568,.089,.018,ink,satin);
    for(let i=-2;i<=2;i++)box(.156*i,.608,3.539,.032,.024,1.19,chrome,CHROME);
   }
   // The photo depicts a small raised three-port intake at the rear roof
   // and white triangular aerofoil end plates, integrated into painted fins.
   g.loft([[2.26,.125,1.25,1.309],[2.31,.172,1.255,1.329],[2.47,.17,1.25,1.325],[2.56,.13,1.25,1.30]].map(([d,w,bot,top])=>({z:dz(d),w,bot,top,e:3.4})),{seg:hi?14:8,sub:1,c:chrome,m:CHROME});
   if(hi)for(const x of [-.09,0,.09])box(x,1.29,2.264,.046,.027,.02,ink,satin);
   twin(()=>{
    g.loft([[2.468,.032,1.088,1.225],[2.662,.057,.967,1.223],[2.821,.054,1.093,1.25],[3.03,.041,1.19,1.268]].map(([d,w,bot,top])=>({x:.494,z:dz(d),w,bot,top,e:2.7})),{seg:close?12:6,sub:1,c:paint,m:PAINT});
    const face=[[2.637,1.169,1.218],[2.817,1.094,1.238],[3.129,1.191,1.275],[3.444,1.294,1.322]];
    grid(g,face.map(([d,l,h])=>[[.671,l,dz(d)],[.671,h,dz(d)]]),lin(white),gloss,true);
    for(const k of [1,2])rod(face.map(v=>[.672,v[k],v[0]]),.016,paint,PAINT,hi?6:4);
   });
   g.wing({x0:-.678,x1:.678,z:dz(2.769),y:1.226,chord:.671,aoa:.126,th:.076,camber:0,te:.043,steps:hero?6:2,c:paint,m:PAINT});
   // Real rear off-road tyre shoulders have raised angled tread lugs. Keep
   // their tips just under the tyre's maximum radius, preserving clearance.
   if(hi)for(const side of [-1,1])turning(ctx,1,side,()=>{
    const X=side*G.trackR/2,R=G.rR,Z=G.zr,h=G.wR/2,N=hero?18:close?16:10;
    for(let j=0;j<N;j++)for(const q of [-1,1]){
     const a=(j+(q>0?.45:0))*2*Math.PI/N;
     block(g,(along,across,rad)=>{
      const theta=a+along/(R-.025),x= X+side*(q*(h-.037)+across+along*.23);
      return [x,R+(R-.026+rad)*Math.cos(theta),Z+(R-.026+rad)*Math.sin(theta)];
     },h*.75,.106,.026,.79);
    }
   });
  },
  'nft-hmy52'(ctx){
   const {g,G,hi,close,far,paint,PAINT,bonnet,side,front,rear,dz,twin,line,blob}=ctx,{box,rod}=shop(ctx);
   const bezel=C(.22,.65,.78),alloy=lin('#cbd0ce');
   twin(()=>{
    if(hi){
     blob(bonnet,[[3.82,.049,.484],[3.888,.045,.471],[4.014,.052,.44]],ink,satin,.009,{n:9,across:4,r0:.011,r1:.013,rim:[.009,tint(paint,.5),gloss,.01]});
     for(const d of [3.858,3.91,3.962])line(bonnet,[[d,.066],[d,.432]],.011,paint,PAINT,.013);
     line(bonnet,[[4.07,.535],[4.277,.556],[4.482,.579]],.005,ink,satin,.007);
     line(rear,[[.048,.665],[.066,.435],[.158,.432],[.166,.668],[.048,.665]],.009,steel,CHROME,.019);
    }
    // Broad cast grille and recessed bright rear insert with four inset lenses.
    blob(front,[[0,.274,.623],[.542,.289,.624],[.795,.322,.606]],alloy,bezel,.014,{n:18,across:5,r0:0,r1:.033,rim:[.013,steel,CHROME,.014]});
    blob(front,[[.049,.361,.56],[.386,.365,.566],[.682,.378,.551]],dark,satin,.019,{n:14,across:4,r0:.018,r1:.022});
    for(let k=0;k<(hi?5:3);k++){
     const h=.374+k*(hi?.042:.077);
     line(front,[[.061,h],[.371,h+.005],[.668,h+.009]],.014,chrome,CHROME,.024,true);
    }
    line(front,[[.028,.335],[.03,.586]],.017,alloy,CHROME,.024);
    blob(rear,[[0,.341,.734],[.507,.343,.727],[.755,.398,.706]],alloy,bezel,.012,{n:18,across:4,r0:0,r1:.023,rim:[.016,steel,CHROME,.014]});
    for(const x of [.328,.559]){
     blob(rear,[[x-.088,.447,.63],[x+.089,.453,.629]],ink,satin,.018,{n:8,across:3,r0:.019,r1:.019});
     blob(rear,[[x-.072,.464,.61],[x+.073,.47,.61]],chrome,LENS,.023,{n:8,across:3,r0:.017,r1:.016});
     line(rear,[[x-.059,.477],[x+.058,.478]],.009,red,LIGHT,.026,true);
    }
    if(hi){
     line(rear,[[.01,.394],[.496,.402],[.686,.419]],.014,steel,CHROME,.018);
     for(const [d,h,r] of [[.91,.337,.385],[3.42,.359,.414]])
      line(side,range(close?24:10,t=>[d-r*Math.cos(t*Math.PI),h+r*Math.sin(t*Math.PI)]),.01,paint,PAINT,.009);
    }
    if(hi)for(const [x,z,r,w,f] of [[G.trackF/2,G.zf,G.rF,G.wF,2],[G.trackR/2,G.zr,G.rR,G.wR,1]]){
     const rr=.2286,h=w/2+.009;
     g.lathe([x,r,z],[[rr+.001,h],[rr-.012,h+.001],[rr-.021,h-.007]],{segs:close?44:18,c:lin('#f59835'),m:CHROME,e:[x,r,z,f]});
    }
    if(!far){
     line(side,[[1.73,.88],[1.73,.46],[1.82,.25],[2.73,.25],[2.78,.90]],.006,tint(paint,.20),satin,.006);
     line(side,[[2.44,.83],[2.62,.83]],.012,steel,CHROME,.008,true);
     for(let i=0;i<4;i++){
      const d=1.427+i*.086;
      rod([[.763,.303,d],[.87,.226,d+.007],[.977,.211,d+.024]],.037,steel,CHROME,close?12:5);
      if(hi)g.lathe([.98,.211,dz(d+.024)],[[.029,0],[.001,0]],{axis:'x',segs:close?12:6,c:ink,m:satin});
     }
    }
   });
   g.loft([[.593,.278,.82,.917],[.682,.309,.814,.942],[.911,.287,.852,.956],[1.251,.212,.886,.931],[1.388,.17,.892,.906]].map(([d,w,bot,top])=>({z:dz(d),w,bot,top,e:4})),{seg:close?20:10,sub:close?2:1,c:paint,m:PAINT});
   box(0,.875,.588,.47,.051,.017,black,satin);
   if(hi)for(let i=-3;i<=3;i++)box(.057*i,.876,.575,.009,.048,.014,steel,METAL);
   box(0,.278,.072,1.459,.047,.103,steel,CHROME);
   box(0,.312,4.516,1.458,.068,.134,steel,CHROME);
  },
  'nft-hmy51'(ctx){
   const parts=castingTools(kit,ctx);
   parts.recess(ctx.prow,[[-.49,.31,.349],[-.383,.133,.369],[0,.123,.364],[.383,.133,.369],[.49,.31,.349]],{lip:ink,mat:gloss,l:.01,depth:.013});
   ctx.blob(ctx.stern,[[-.906,.182,.257],[-.74,.118,.31],[0,.11,.349],[.74,.118,.31],[.906,.182,.257]],ink,CARBON,.019,{n:27,across:6});
   parts.solid(0,[[4.108,1.854,1.17,1.192],[4.184,1.894,1.154,1.21],[4.374,1.887,1.18,1.223],[4.477,1.879,1.219,1.237]],ctx.paint,ctx.PAINT,6);
   const {g,hi,far,hero,paint,PAINT,bonnet,side,front,rear,dz,twin,line,blob}=ctx,{box,rod}=shop(ctx);
   twin(()=>{
    const {nose,prow}=ctx,{lens}=parts;
    blob(nose,[[.441,.397,.447],[.55,.416,.508],[.681,.474,.565],[.818,.58,.638]],ink,gloss,.014,
     {n:24,across:7,r0:.017,r1:.019,rim:[.008,ink,satin]});
    line(nose,[[.474,.426],[.583,.459],[.714,.523],[.805,.602]],.013,chrome,LENS,.029);
    if(hi)for(let j=0;j<3;j++)lens(nose,.562+j*.054,.482+j*.023,.018,chrome,LENS,{l:.028,aspect:.75});
    for(let j=0;j<3;j++)line(prow,[[.539,.18+j*.059],[.771,.196+j*.057],[.896,.241+j*.046]],.022,paint,PAINT,.02);
    if(!far)for(let j=0;j<4;j++){
     const d=.772+j*.105;
     line(parts.deck,[[.05,d],[.25,d+.037]],.024,ink,CARBON,.014,true);
    }
    // C8 characteristic side air intake, very distinct from a front engine Corvette.
    parts.recess(side,[[2.573,.294,.319],[2.684,.316,.521],[2.762,.381,.697],[3.064,.669,.731]],
     {lip:ink,mat:gloss,r:.012,depth:.017});
    line(side,[[2.54,.283],[2.671,.486],[2.723,.703],[2.61,.771]],.032,paint,PAINT,.019);
    if(!far)line(side,[[1.65,.74],[1.72,.53],[1.78,.24],[2.35,.24],[2.59,.44],[2.63,.74]],.0045,tint(paint,.18),satin,.006);
    parts.recess(ctx.stern,[[.341,.532,.578],[.444,.481,.64],[.726,.506,.656],[.869,.568,.649]],{lip:ink,mat:gloss,r:.011});
    for(const x of [.413,.612])line(ctx.stern,[[x,.599],[x+.044,.544],[x+.14,.552],[x+.164,.603],[x,.599]],.016,red,LIGHT,.035);
    parts.solid(.55,[[3.935,.024,.775,.805],[4.044,.032,.738,.948],[4.245,.044,.728,1.169],[4.354,.042,.99,1.18]],paint,PAINT);
    parts.solid(.941,[[4.083,.016,1.166,1.193],[4.16,.026,1.118,1.22],[4.413,.029,1.117,1.249],[4.493,.019,1.154,1.243]],red,gloss);
    for(const x of [.402,.673])parts.solid(x,[[4.194,.012,.107,.16],[4.519,.019,.086,.23],[4.611,.013,.139,.197]],ink,CARBON);
    shop(ctx).tip(.286,.248,4.627,.057);
    shop(ctx).bar([[.947,1.487],[.951,2.08],[1.015,2.986],[1.018,3.251]],[[.156,.112],[.126,-.011],[.087,-.014],[.091,.141]],ink,CARBON);
   });
   grid(g,[-.98,-.82,-.52,0,.52,.82,.98].map(x=>{
    const d=.23*Math.abs(x)**2;
    return [[x,.10,dz(d+.001)],[x,.085,dz(d+.015)],[x,.10,dz(.47)],[x,.14,dz(.43)]];
   }),ink,CARBON);
   grid(g,[-.92,-.70,-.38,0,.38,.70,.92].map(x=>[[x,.09,dz(4.625-.10*Math.abs(x))],[x,.10,dz(4.45)],[x,.22,dz(4.45)]]),ink,CARBON);
  }
 };
}
export const pack={shapes,wheels,features,openers:()=>({})};
