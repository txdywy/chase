// Models of five actual Series 1 redemptions. Original station sections
// authored from photographs of each physical casting. Independent of RLC.
import {STRIDE} from './mesh.js?v=5';
import {clubTools} from './roadclub.js?v=5';
import {parts26} from './road26f.js?v=3';
const u=t=>Math.max(0,Math.min(1,t)),smooth=t=>u(t)**2*(3-2*u(t)),mix=(a,b,t)=>a+(b-a)*t;
const cuts=[[0,.06,.12,.18,.25,.32,.40,.48,.56,.65,.74,.83,.92,1],[0,.09,.18,.30,.43,.57,.70,.83,1]];
export const shapes={
 // Narrow rails, exposed front wheels and motor, tiny Model A cab and pickup bed.
 'nft-hlp65':{front:.49,length:4.07,fairing:.048,crisp:.006,clearance:.035,ownDoors:true,thin:true,
 // The photo's ~78% wheelbase and exposed front wheel define this chassis.
 // No full-width front fenders: the common deck is only a narrow rail, the
 // cowl, exposed skull, bed and suspension are independent pieces below.
 shoulder:[.037,.038],sill:.19,flare:[0,.48,.60],sidewall:[.006,.02],cuts,
 arches:[[.075,-.18,.10,.90],[.47,-.012,.03,.97]],well:d=>mix(.135,.55,smooth((d-1.32)/.42)),
 body:[[0,.32,.32,.20],[.08,.31,.33,.20],[.24,.30,.33,.20],[.49,.315,.345,.205],[.74,.32,.35,.24],[1.02,.36,.39,.28],[1.22,.45,.49,.36],[1.42,.61,.65,.49],[1.58,.76,.80,.65],[1.76,.88,.90,.73],[2.12,.89,.91,.73],[2.56,.9,.92,.74],[2.74,.92,.95,.77],[2.91,.91,.93,.78],[3.18,.89,.92,.79],[3.49,.87,.91,.80],[3.77,.85,.88,.78],[3.94,.83,.86,.76],[4.07,.80,.84,.72]],
 nose:[[.195,.025],[.22,.012],[.31,0]],tail:[[.32,.11],[.45,.035],[.67,.01],[.84,0]],sweep:[.004,.055],
 cabin:{open:{foot:[1.68,.625],top:[1.77,.595,1.39],bow:.012,plain:true},a:1.68,b:1.77,c:2.61,d:2.75,base:.65,roof:.595,door:2.51,quarter:2.54},
 seat:2.2,trimming:['#17191b','#343538'],
 shoulderAt(d){const t=smooth((d-1.28)/.35);return [.037+.031*t,.038+.019*t];},
 floor:d=>mix(.196,.38,smooth((d-1.30)/.42)),hem:(d,o)=>Math.max(o,.19)},
 // Sixth-generation Camaro hood, low narrow lamps, tall haunch and compact notchback.
 'nft-hlp64':{front:.86,length:4.784,fairing:.095,crisp:.007,clearance:.05,ownDoors:true,
 shoulder:[.13,.075],sill:.135,flare:[0,.58,.68],cuts,
 body:[[0,.62,.62,.80],[.055,.684,.70,.86],[.14,.738,.775,.90],[.32,.775,.828,.93],[.60,.82,.875,.947],[.86,.87,.90,.949],[1.17,.89,.90,.943],[1.60,.917,.895,.927],[2.07,.951,.901,.917],[2.60,.963,.93,.925],[3.15,.969,.976,.947],[3.67,.992,1.012,.949],[4.12,.984,1.001,.939],[4.48,.956,.980,.916],[4.62,.966,.985,.905],[4.71,.989,1.006,.884],[4.784,.969,.987,.849]],
 nose:[[.16,.14],[.23,.03],[.34,.005],[.55,0],[.68,.02],[.72,.053]],tail:[[.16,.21],[.34,.058],[.56,.01],[.81,0],[.94,.048]],sweep:[.14,.088],
 roof:[[1.89,1.058],[2.08,1.184],[2.31,1.279],[2.54,1.324],[2.78,1.329],[3.02,1.313],[3.24,1.262],[3.49,1.173],[3.70,1.054]],pull:.12,
 cabin:{a:1.72,b:2.31,c:3.02,d:3.89,base:.752,roof:.599,door:3.04,quarter:3.26,pillarless:true,crown:.034,round:.045,margin:[.935,.78],trim:.021,header:.061,taper:.18,blend:.20},
 seat:2.57,trimming:['#19191a','#333539'],hem:(d,o)=>Math.max(o,.13),floor:d=>.16,
 bonnet(d,x,{yc,yh,f}){
  const power=smooth((d-.19)/.42)*(1-smooth((d-1.29)/.39));
  return mix(yc,yh,f)+power*(.034-.045*smooth((x-.30)/.121)+.011*smooth((x-.47)/.13));
 },
 shoulderAt(d){const f=smooth((d-.19)/.47)*(1-smooth((d-1.01)/.34)),r=smooth((d-2.90)/.36)*(1-smooth((d-4.02)/.42));return [.10+.047*f+.055*r,.065+.027*f+.042*r];},
 sideWidth(d,y,{w,t}){const waist=smooth((d-1.38)/.34)*(1-smooth((d-2.9)/.34));return w-.035*t*t-.039*waist*Math.exp(-(((y-.47)/.18)**2))+.013*Math.exp(-(((y-.73)/.061)**2))+.017*waist*Math.exp(-(((y-.254)/.048)**2));}},
 // Two sculpted front nacelles and a low central cockpit, broad swept rear deck.
 'nft-hlp61':{front:1.25,length:4.86,fairing:.075,crisp:.005,clearance:.047,ownDoors:true,
 // Photo silhouette: the rear tyre ends just short of the tail; the bonnet
 // is a narrow central wedge between two rounded, pinched wheel pods.
 shoulder:[.115,.09],sill:.105,flare:[.015,.66,.66],cuts,
 body:[[0,.268,.272,.694],[.085,.288,.32,.773],[.23,.335,.425,.854],[.43,.38,.559,.931],[.69,.432,.696,.986],[1.05,.43,.79,1.009],[1.25,.494,.814,1.012],[1.43,.513,.789,.99],[1.58,.534,.727,.941],[1.71,.55,.607,.867],[1.95,.585,.66,.865],[2.175,.61,.67,.86],[2.40,.64,.718,.902],[2.80,.70,.786,.958],[3.22,.74,.845,.987],[3.65,.76,.865,1.01],[4.12,.79,.915,1.015],[4.35,.78,.92,1.00],[4.54,.788,.902,.98],[4.72,.759,.852,.91],[4.86,.69,.736,.814]],
 nose:[[.105,.09],[.16,.03],[.22,.003],[.275,.035]],tail:[[.15,.18],[.30,.054],[.55,.01],[.755,0]],sweep:[.145,.19],
 roof:[[2.30,.77],[2.48,.868],[2.66,.955],[2.82,1.004],[3.04,1.016],[3.26,1.00],[3.49,.95],[3.69,.884],[3.91,.81]],pull:.14,
 cabin:{a:2.18,b:2.77,c:3.18,d:3.94,base:.666,roof:.49,door:3.16,quarter:3.52,crown:.022,round:.065,margin:[.93,.75],trim:.010,blend:.26},
 seat:2.88,eye:.20,trimming:['#c1c3c5','#777a80'],
 shoulderAt(d){const f=smooth((d-.15)/.45)*(1-smooth((d-1.15)/.50)),r=smooth((d-3.1)/.6)*(1-smooth((d-4.45)/.36));return [.084+.10*f+.078*r,.040+.018*f+.028*r];},
 bonnet(d,x,{yc,yh,w}){const f=smooth((Math.abs(x)-.28)/Math.max(.28,w-.45));const tip=1-smooth(d/.45);const scallop=smooth((d-.25)/.36)*(1-smooth((d-1.40)/.38));return mix(yc,yh,f)-.025*tip*Math.exp(-(((x-.35)/.24)**2))-.042*scallop*Math.exp(-(((x-.43)/.12)**2));},
 sideWidth(d,y,{w,t}){const pinch=smooth((d-1.35)/.42)*(1-smooth((d-3.0)/.5));return w-.033*t*t-.066*pinch*Math.exp(-(((y-.40)/.19)**2))+.018*pinch*Math.exp(-(((y-.48)/.043)**2))+.018*Math.exp(-(((y-.60)/.10)**2))*smooth((d-3.25)/.45);},
 hem:(d,o)=>Math.max(o,.11),floor:d=>.14},
 // Futuristic racing prototype: knife-point nose, inlet channels, very low cabin and wing.
 'nft-hlp63':{front:.97,length:4.74,fairing:.068,crisp:.005,clearance:.04,ownDoors:true,
 shoulder:[.115,.065],sill:.075,flare:[.022,.62,.69],cuts,
 body:[[0,.301,.307,.584],[.095,.334,.371,.73],[.22,.362,.475,.854],[.38,.406,.63,.932],[.68,.478,.761,.996],[.97,.538,.817,1.014],[1.21,.608,.784,1.006],[1.43,.649,.717,.963],[1.59,.66,.703,.924],[1.88,.68,.73,.90],[2.19,.713,.742,.919],[2.51,.733,.766,.951],[2.82,.741,.796,.98],[3.10,.74,.83,1.01],[3.55,.76,.84,1.02],[3.79,.752,.852,1.019],[4.07,.711,.8,1.012],[4.28,.659,.72,.977],[4.52,.601,.672,.924],[4.74,.514,.573,.792]],
 nose:[[.075,.08],[.11,.02],[.19,0],[.27,.04]],tail:[[.10,.12],[.24,.06],[.46,.015],[.63,0]],sweep:[.246,.132],
 roof:[[1.51,.75],[1.72,.806],[1.95,.875],[2.19,.921],[2.40,.94],[2.62,.93],[2.83,.90],[3.14,.845],[3.62,.772]],pull:.13,
 cabin:{a:1.38,b:2.10,c:2.64,d:3.72,base:.61,roof:.446,door:2.72,quarter:2.94,crown:.018,round:.05,margin:[.93,.65],closed:true,trim:.007,blend:.18},
 seat:2.32,eye:.20,trimming:['#15191c','#2c3037'],bonnet(d,x,{yc,yh}){const pod=smooth((d-.135)/.28)*(1-smooth((d-1.08)/.44));
  return mix(yc,yh,smooth((x-.30)/.515))-.071*pod*Math.exp(-(((x-.431)/.123)**2));},
 sideWidth(d,y,{w,t}){return w-.02*t*t-.159*smooth((d-1.38)/.45)*(1-smooth((d-3.10)/.45))*Math.exp(-(((y-.496)/.171)**2));},hem:(d,o)=>Math.max(o,.085),floor:d=>.11},
 // 1970s muscle-car silhouette: high raised chrome blower, long bonnet, big rear haunch.
 'nft-hlp62':{front:.91,length:4.92,fairing:.071,crisp:.008,clearance:.055,ownDoors:true,sidewall:[.006,.018],
 shoulder:[.10,.08],sill:.22,flare:[.024,.63,.76],cuts,
 body:[[0,.69,.702,.855],[.073,.734,.75,.904],[.187,.764,.792,.933],[.39,.802,.823,.952],[.65,.84,.85,.963],[.91,.87,.90,.971],[1.26,.88,.90,.963],[1.70,.89,.90,.949],[2.12,.91,.92,.942],[2.65,.94,.96,.952],[3.09,.979,1.003,.976],[3.43,1.005,1.042,.99],[3.86,1.012,1.058,.995],[4.26,1.005,1.037,.987],[4.62,.99,1.01,.953],[4.83,.972,.995,.918],[4.92,.957,.982,.884]],
 nose:[[.24,.13],[.32,.06],[.47,0],[.59,0],[.68,.04]],tail:[[.24,.19],[.46,.06],[.64,.035],[.79,.028],[.95,.045]],sweep:[.083,.065],
 roof:[[2.02,1.07],[2.22,1.177],[2.42,1.264],[2.60,1.296],[2.83,1.299],[3.02,1.272],[3.23,1.207],[3.45,1.115],[3.74,1.017],[3.94,.971]],pull:.09,
 cabin:{a:1.82,b:2.50,c:2.98,d:4.02,base:.76,roof:.62,door:3.00,quarter:3.26,crown:.028,round:.055,margin:[.93,.76],trim:.019,solo:true,blend:.20,taper:.23},
 bonnet(d,x,{yc,yh,f}){
  const crown=smooth((d-.16)/.36)*(1-smooth((d-1.51)/.28));
  return mix(yc,yh,f)+crown*(.025-.032*smooth((x-.36)/.14)+.007*smooth((x-.59)/.13));
 },
 sideWidth(d,y,{w,t}){
  const door=smooth((d-1.21)/.39)*(1-smooth((d-3.11)/.43));
  return w-.034*t*t-.039*door*Math.exp(-(((y-.422)/.163)**2))+.012*Math.exp(-(((y-.755)/.064)**2));
 },
 seat:2.62,trimming:['#17191b','#303239'],hem:(d,o)=>Math.max(o,.20),floor:d=>.24}
};
const five={count:5,width:.037,lip:.022,twist:0,dish:.033,cap:'#aeb1b3',caliper:'#313136',taper:[1.15,1,.8,1]};
export const wheels={
 'nft-hlp65':{...five,matt:true,cap:'#211b18',dish:.038},
 'nft-hlp64':{...five,width:.044,dish:.048,taper:[1.18,.86,.79,1.22],polished:true,bright:true},
 'nft-hlp61':{...five,width:.042,dish:.051,taper:[1.08,.88,.78,1.19],polished:true,bright:true},
 'nft-hlp63':{count:6,width:.028,lip:.021,dish:.046,twist:.075,holes:[.152,.043,.73],matt:true,cap:'#acb5be'},
 'nft-hlp62':{...five,width:.049,taper:[1.1,.81,.85,1.18],matt:true,cap:'#acb1b8',dish:.051}
};
export function features(kit){
 const {C,LIGHT,LENS,CHROME,METAL,CARBON,steel,range,grid,tint,lin,grille}=kit,{shop}=clubTools(kit),{hoop}=parts26(kit);
 const ink=lin('#080a0c'),gray=lin('#2b3035'),ice=lin('#edf1f4'),red=lin('#9a1719'),silver=lin('#babdc0'),gold=lin('#e9c34c'),satin=C(.37,.10,.35),gloss=C(.18,.03,.89),chrome=[steel,CHROME];
 // Wire-frame and exposed engine components, not baked colour on a hood.
 const motor=(ctx,x,d,y,w,h,dual=false)=>{
  const {box,rod,drum}=shop(ctx),{g,hi,hero,close,dz}=ctx;
  box(x,y-.16,d,w*.86,.27,.69,gray,satin);
  g.loft([[d-.35,.80],[d-.31,1],[d+.27,1],[d+.33,.78]].map(([z,t])=>({z:dz(z),x,w:w*.5*t,top:y+.10,bot:y-.13,e:4})),{seg:hero?16:8,sub:1,c:steel,m:CHROME});
  for(const s of [-1,1]){
   box(x+s*w*.38,y+.055,d,w*.33,.13,.65,...chrome);
   if(hi)for(let j=0;j<5;j++)box(x+s*w*.38,y+.125,d-.25+j*.12,w*.29,.009,.016,gray,satin);
   for(let j=0;j<(hi?4:2);j++){const z=d-.24+j*(hi?.15:.36);rod([[x+s*w*.50,y-.01,z],[x+s*(w*.5+.10),y-.12,z+.035],[x+s*(w*.5+.14),y-.25,z+.10]],.028,...chrome,close?10:5);}
  }
  box(x,y+.12,d,w*.63,.14,.43,...chrome);
  g.loft([[d-.23,.80],[d-.20,1],[d+.10,1],[d+.22,.70]].map(([z,t])=>({z:dz(z),x,w:w*.37*t,top:y+h,bot:y+.18,e:4})),{seg:hero?18:8,sub:1,c:steel,m:CHROME});
  for(const a of dual?[-.09,.09]:[-.11,0,.11]){drum([x+a*w/.60,y+h-.055,d-.235],'z',[[.046,-.016],[.046,0],[.039,0],[.039,.025]],...chrome,hi?12:5);drum([x+a*w/.60,y+h-.055,d-.235],'z',[[.038,-.004],[.001,-.005]],ink,grille,8);}
 };
 const rings=(ctx,col,{white=false}={})=>{
  const {G,hi}=ctx;if(!hi)return;
  for(const k of [0,1]){const r=k?G.rR:G.rF,rr=(k?ctx.spec.tyres.rimR:ctx.spec.tyres.rimF)*.0254/2;
   hoop(ctx,k,[[rr-.012,.001],[rr-.013,.006],[rr-.023,.006],[rr-.025,.001]],col,C(.17,.65,.7));
   if(white)hoop(ctx,k,[[r-.017,.001],[r-.022,.006],[r-.055,.006],[r-.062,.001]],lin('#f5ecd8'),C(.45,.05,.30));
  }
 };
 return {
  'nft-hlp65'(ctx){
   const {g,G,S,hi,far,hero,close,paint,PAINT,dz,twin,side,stern,prow,line,blob}=ctx,{box,rod,drum,lamp}=shop(ctx);
   // Render the shortened engine rails with front axle and a stylised chromed skull grille.
   box(0,.22,.77,.28,.083,1.40,ink,satin);
   // Two black separate frame rails, forward transverse leaf spring and
   // chromed steering tie rods with a completely open space above each wheel.
   rod([[-.74,G.rF,S.front],[.74,G.rF,S.front]],.037,...chrome);
   twin(()=>{rod([[.13,.24,.16],[.15,.22,.49],[.21,.26,1.18],[.34,.40,1.54]],.045,ink,satin,hi?8:5);});
   const spring=range(hi?14:6,t=>[-.53+1.06*t,.255+.13*Math.sin(t*Math.PI),S.front-.06]);
   g.tube(spring,.022,.018,{up:[0,0,1],sides:hi?8:4,c:steel,m:CHROME});
   if(hi){rod([[-.61,.31,S.front+.04],[.60,.31,S.front+.04]],.019,steel,CHROME);}
   
   twin(()=>{lamp([.32,.46,.20],[0,0,-1],.072,{out:.016});rod([[.23,.21,.42],[.49,.28,.51],[.70,.30,.56]],.026,...chrome);});
   // Cast grille, with a separate maxilla and a dark gap between teeth.
   const casting=(rows,col=steel,mat=CHROME,e=3)=>g.loft(rows.map(([d,w,bot,top])=>({z:dz(d),w,bot,top,e})),
    {seg:close?32:hi?(ctx.headerSteps?10:14):8,sub:close?3:1,c:col,m:mat});
   casting([[.015,.155,.326,.638],[.045,.235,.324,.742],[.115,.284,.38,.793],[.21,.287,.41,.786],[.33,.24,.46,.724]],steel,CHROME,2.35);
   box(0,.338,.039,.34,.131,.059,hi?ink:steel,hi?grille:CHROME);
   if(hi)for(let k=-3;k<=3;k++){
    const d=.009+.004*k*k;
    drum([k*.046,.345,d],'y',[[.016,-.062],[.021,-.045],[.022,.034],[.017,.06]],...chrome,close?12:6);
   }
   twin(()=>{
    drum([.126,.566,.028],'z',[[.106,.024],[.101,-.018],[.094,-.024],[.083,-.018]],...chrome,close?22:10);
    drum([.126,.566,.028],'z',[[.087,-.017],[.001,-.018]],ink,grille,close?22:10);
    if(hi)rod([[.044,.635,.012],[.133,.684,.023],[.208,.664,.055],[.247,.62,.091]],.03,...chrome,close?12:6);
    if(hi)rod([[.105,.418,.032],[.214,.443,.058],[.264,.493,.112]],.046,...chrome,close?12:6);
    if(hi)rod([[.019,.493,.012],[.033,.455,.008],[.044,.43,.011]],.022,ink,grille);
   });
   // Continuous red bonnet with a rolled edge over polished banks.
   casting([[.18,.206,.71,.764],[.27,.295,.694,.794],[.52,.364,.704,.824],[1.22,.426,.755,.895],[1.53,.50,.784,.924],[1.72,.58,.785,.938]],paint,PAINT,4.6);
   twin(()=>{
    rod([[.289,.711,.28],[.363,.727,.52],[.427,.774,1.23],[.51,.804,1.54]],.021,paint,PAINT,close?10:5);
    if(close)for(let n=0;n<4;n++)rod([[.365,.62+n*.024,.57],[.401,.66+n*.024,1.18]],.009,...chrome);
    // Window surround with separate quarter light and solid B pillar.
    box(.605,1.151,2.411,.074,.483,.091,paint,PAINT);
    box(.613,.976,2.186,.061,.139,.91,paint,PAINT);
    box(.605,1.333,2.202,.067,.118,.90,paint,PAINT);
    if(close)for(const [a,b] of [[1.795,2.36],[2.46,2.594]]){
     rod([[.634,1.046,a+.027],[.634,1.066,a],[.626,1.245,a],[.626,1.272,a+.027],[.626,1.272,b-.027],[.626,1.245,b],[.634,1.066,b],[.634,1.046,b-.027],[.634,1.046,a+.027]],.012,...chrome);
    }
    box(.602,1.423,1.675,.072,.067,.24,paint,PAINT);
   });
   box(0,1.423,1.59,1.216,.067,.088,paint,PAINT);
   box(0,1.145,2.64,1.19,.491,.071,paint,PAINT);
   // Chopped rectangular open roof: individual painted jambs and perimeter,
   // not a closed passenger-car canopy. Low rails leave side windows entirely clear.
   twin(()=>{box(.595,1.42,2.20,.058,.066,.91,paint,PAINT);
    rod([[.625,.88,1.70],[.595,1.42,1.76]],.035,paint,PAINT);
    rod([[.625,.90,2.69],[.595,1.42,2.64]],.042,paint,PAINT);
    if(hi){const leather=C(.68,.03,.36);g.loft([[2.28,.36,.875,1.125],[2.34,.39,.88,1.185],[2.42,.35,.88,1.18]].map(([d,w,bot,top])=>({x:.31,z:dz(d),w,bot,top,e:3.2})),{seg:close?14:8,sub:close?2:1,c:gray,m:leather});box(.31,.885,2.17,.38,.10,.36,gray,leather);}
    // Four separately curved zoomie pipes; their exposed chrome is a signature of the casting.
    for(let j=0;j<4;j++){
     const d=.94+j*.143;
     const path=range(close?(ctx.headerSteps||15):4,t=>[.338+.582*t,.649+.013*j-.39*smooth(t),d+.276*t*t]);
     rod(path,.054,...chrome,close?14:ctx.headerSteps?4:5);
     if(hi)drum([.921,.259+.013*j,d+.276],'x',[[.054,-.02],[.056,.021],[.045,.026],[.043,.012]],...chrome,close?14:ctx.headerSteps?4:5);
     if(hi)drum([.921,.259+.013*j,d+.276],'x',[[.045,.018],[.001,.018]],ink,grille,close?14:ctx.headerSteps?4:5);
    }
   });box(0,1.42,1.76,1.20,.066,.065,paint,PAINT);box(0,1.42,2.64,1.20,.066,.065,paint,PAINT);
   if(close){
    box(0,.945,1.91,1.06,.08,.14,ink,C(.50));
    const x=-.305,y=1.02,d=1.99,stem=g.n,at=(t,r)=>[x+r*Math.cos(t),y+r*Math.sin(t),dz(d-.22*r*Math.sin(t))];
    g.tube(range(hero?32:22,t=>at(t*2*Math.PI,.118)),.012,.012,{sides:6,c:ink,m:C(.55),up:[0,0,1]});
    for(const t of [0,Math.PI,Math.PI*1.5])g.tube([at(t,.008),at(t,.113)],.010,.010,{sides:5,c:steel,m:CHROME,up:[0,0,1]});
    g.lathe([x,y,dz(d)],[[.037,-.013],[.037,.012],[.001,.018]],{axis:'z',segs:12,c:steel,m:CHROME});
    for(let j=stem*STRIDE;j<g.n*STRIDE;j+=STRIDE){g.v[j+13]=x;g.v[j+14]=y;g.v[j+15]=dz(d);g.v[j+16]=3;}
   }
   // The four stacks emerge through the bonnet.
   g.loft([[.62,.20,.32,.62],[.69,.24,.32,.73],[1.30,.25,.39,.79],[1.46,.22,.46,.76]].map(([d,w,bot,top])=>({z:dz(d),w,bot,top,e:4})),{seg:close?16:8,sub:1,c:steel,m:CHROME});
   twin(()=>{g.loft([[.67,.115,.65,.75],[.78,.16,.66,.815],[1.34,.175,.71,.86],[1.46,.125,.72,.81]].map(([d,w,bot,top])=>({x:.25,z:dz(d),w,bot,top,e:4})),{seg:close?16:8,sub:1,c:steel,m:CHROME});});
   for(let i=0;i<(hi?4:2);i++){const d=.84+(hi?.15:.32)*i;g.lathe([0,.88+(d-1)*.1,dz(d)],[[.051,-.09],[.051,.065],[.066,.10],[.067,.125],[.055,.125],[.055,.09]],{axis:'y',segs:hero?20:close?16:8,c:steel,m:CHROME});
    g.lathe([0,.88+(d-1)*.1,dz(d)],[[.055,.109],[.001,.109]],{axis:'y',segs:hero?20:close?16:8,c:ink,m:grille});
   }
   if(close)for(const [y,r] of [[.52,.105],[.72,.074]])g.lathe([0,y,dz(.65)],[[r,-.035],[r,-.012],[r*.76,-.005],[.01,-.005]],{axis:'z',segs:14,c:steel,m:CHROME});

   // Bed rails and chromed exhausts that mark the casting.
   box(0,.945,3.35,1.19,.034,1.21,ink,satin);
   if(close)for(let i=-5;i<=5;i++)box(.095*i,.965,3.35,.033,.017,1.17,...chrome);
   box(0,.926,3.978,1.42,.216,.105,paint,PAINT);
   twin(()=>{
    box(.645,.998,3.328,.146,.122,1.302,paint,PAINT);
    rod([[.718,1.049,2.716],[.718,1.049,3.948],[.687,1.049,4.01],[.001,1.049,4.01]],.024,paint,PAINT);
    rod([[.18,.25,3.85],[.39,.32,3.951],[.462,.464,3.958]],.042,...chrome);
   });
   twin(()=>{grid(g,[[2.84,.77,.89],[3.03,.79,.96],[3.45,.79,.962],[3.83,.75,.945]].map(([d,x,y])=>[[x-.05,y-.02],[x-.016,y],[x+.004,y-.03],[x+.003,y-.10]].map(([x,y])=>[x,y,dz(d)])),paint,PAINT);});
   twin(()=>{box(.65,.91,3.35,.12,.16,.92,paint,PAINT);box(.45,.90,3.79,.55,.12,.09,paint,PAINT);line(side,[[1.78,.70],[1.80,.37],[2.55,.37],[2.58,.78]],.006,tint(paint,.18),satin,.009);line(stern,[[.37,.60],[.57,.60]],.026,red,LIGHT,.008);});
   rings(ctx,gold,{white:true});
  },
  'nft-hlp64'(ctx){
   const {g,hero,close,hi,far,paint,PAINT,dz,twin,bonnet,side,prow,stern,line,blob}=ctx,{box,rod,tip}=shop(ctx);
   twin(()=>{
    blob(prow,[[-.01,.535,.651],[.47,.545,.665],[.67,.577,.675],[.83,.582,.659]],ink,gloss,.011,{n:16,across:4,r0:0,r1:.01});
    blob(prow,[[-.01,.23,.472],[.42,.23,.484],[.62,.265,.470],[.75,.31,.455]],ink,grille,.009,{n:16,across:4,r0:0,r1:.018});
    // Projector, stepped running light and outboard air curtain.
    line(prow,[[.466,.622],[.66,.64],[.787,.638],[.814,.606]],.014,ice,LENS,.022);
    line(prow,[[.483,.563],[.697,.58],[.8,.611]],.011,steel,CHROME,.021);
    if(hi){
     blob(prow,[[.55,.581,.626],[.61,.586,.632]],silver,LENS,.02,{n:close?10:4,across:3,r0:.022,r1:.022});
     blob(prow,[[.707,.269,.355],[.76,.266,.489],[.815,.285,.501]],gray,grille,.017,{n:6,across:2,r0:.01,r1:.012});
     for(let j=0;j<4;j++)line(prow,[[0,.258+j*.052],[.49,.268+j*.052],[.628,.299+j*.046]],.009,gray,satin,.019);
     if(close)for(let j=0;j<13;j++)line(prow,[[j*.045,.254],[j*.045+.022,.459]],.005,gray,satin,.022);
     line(prow,[[.05,.582],[.451,.592]],.008,steel,CHROME,.021);
     blob(bonnet,[[.61,.374,.421],[.74,.362,.458],[.966,.363,.461],[1.07,.38,.45]],ink,grille,.01,{n:8,across:2,r0:.012,r1:.018});
     for(let i=0;i<4;i++)line(bonnet,[[.713+i*.081,.367],[.738+i*.081,.45]],.012,gray,satin,.017);
    }
    line(side,[[1.68,.873],[1.643,.644],[1.67,.334],[1.72,.276],[2.99,.28],[3.054,.318],[3.144,.626],[3.145,.918]],.007,tint(paint,.16),satin,.008);
    line(side,[[1.278,.177],[1.54,.159],[2.945,.164],[3.258,.203]],.049,ink,satin,.01);
    if(hi){
     line(side,[[2.8,.819],[2.97,.822]],.021,tint(paint,.35),gloss,.012);
     line(side,[[2.801,.832],[2.964,.835]],.016,paint,PAINT,.024);
     for(const d of [.86,3.671]){
      const lip=range(close?24:12,t=>[d-.405*Math.cos(t*Math.PI),.35+.418*Math.sin(t*Math.PI)]);
      line(side,lip,.012,paint,PAINT,.008);
     }
    }
    // Separate smoked bezel, inset red lenses and a continuous valance.
    blob(stern,[[.31,.714,.823],[.48,.708,.851],[.734,.731,.857],[.828,.771,.844]],ink,gloss,.008,{n:hi?13:5,across:3,r0:.015,r1:.013});
    for(const x of [.454,.677]){
     line(stern,[[x-.088,.804],[x-.063,.753],[x+.062,.761],[x+.094,.815],[x-.088,.804]],.017,red,LIGHT,.019);
     if(hi)line(stern,[[x-.052,.784],[x+.052,.788]],.009,silver,LENS,.017);
    }
    blob(stern,[[-.004,.172,.359],[.354,.163,.344],[.592,.204,.387],[.807,.253,.41]],ink,satin,.009,{n:hi?12:5,across:3,r0:0,r1:.029});
    line(stern,[[.574,.439],[.765,.468]],.018,red,LIGHT,.009);
    tip(.548,.292,4.769,.048);tip(.665,.292,4.764,.048);
    rod([[.75,.86,1.80],[.872,.917,1.84]],.022,ink,satin);
    g.loft([[1.768,.018,.916,.952],[1.81,.076,.897,.977],[1.881,.088,.894,.974],[1.907,.075,.896,.966]].map(([d,w,bot,top])=>({x:.862,z:dz(d),w,bot,top,e:2.6})),{seg:close?16:8,sub:1,c:paint,m:PAINT});
    if(hi)box(.862,.932,1.908,.129,.047,.008,...chrome);
   });
   twin(()=>grid(g,[[0,.012],[.30,.025],[.58,.07],[.78,.165],[.85,.25]].map(([x,d])=>[[.126,-.015],[.145,-.021],[.17,.06],[.17,.13]].map(([y,z])=>[x,y,dz(d+z)])),ink,satin));
   for(const [d,y] of [[-.009,.598],[4.772,.786]]){
    box(0,y,d,.168,.022,.018,...chrome);
    box(0,y,d,.077,.041,.021,gray,gloss);
   }
   if(close)for(const k of [0,1])hoop(ctx,k,[[.253,.001],[.249,.008],[.235,.009],[.229,.001]],steel,CHROME);
  },
  'nft-hlp61'(ctx){
   const {g,paint,PAINT,twin,dz,hi,hero,close,bonnet,side,prow,stern,line,blob}=ctx,{box,rod,drum}=shop(ctx);
   // Independent chrome engine volume. Compared with the former common motor
   // preset this has the two blowers behind the front wheel centres, sculpted
   // tapered banks, separate supercharger housing and visible individual belts.
   // All chrome surfaces are geometry, including the curved side manifolds.
   twin(()=>{
    // Thin seam along the die-cast nose, following the rounded fender.
    line(prow,[[0,.202],[.31,.206],[.61,.221],[.705,.24]],.012,tint(paint,.3),satin,.009);
    if(hi)line(bonnet,[[.26,.552],[.39,.632],[.604,.693]],.009,ice,LENS,.008);
    const x=.551;
    const loft=(rows,c=steel,m=CHROME)=>g.loft(rows.map(([d,w,bot,top,shift=0])=>({z:dz(d),x:x+shift,w,bot,top,e:3.2})),{seg:hero?16:close?12:hi?10:8,sub:close&&rows.length>3?2:1,c,m});
    loft([[1.42,.136,.42,.79],[1.50,.188,.44,.815],[1.80,.203,.43,.812],[2.05,.176,.48,.795],[2.13,.13,.51,.75]],gray,satin);
    for(const side of [-1,1]){
     loft([[1.47,.07,.704,.83,.12*side],[1.54,.102,.716,.883,.12*side],[1.84,.116,.72,.889,.125*side],[2.07,.082,.724,.847,.12*side]],steel,CHROME);
     if(hi)for(let i=0;i<4;i++){const d=1.56+i*.135;box(x+.12*side,.881,d,.15,.011,.028,gray,C(.5));}
    }
    loft([[1.52,.087,.81,.92],[1.56,.124,.814,.964],[1.91,.12,.814,.964],[1.99,.095,.813,.935]]);
    loft([[1.59,.095,.94,1.009],[1.85,.095,.94,1.016],[1.94,.063,.94,.99]],silver,CHROME);
    if(hi){
     // Toothed drive, paired pulleys and hollow scoop in each blower.
     for(const [y,r] of [[.655,.084],[.865,.066]]){
      drum([x,y,1.47],'z',[[r,-.034],[r,-.008],[r*.7,.006],[.006,.008]],...chrome,close?18:9);
      if(close)drum([x,y,1.43],'z',[[r*.72,.004],[r*.68,-.004],[r*.32,-.004],[r*.31,-.012],[.001,-.012]],gray,satin,14);
     }
     for(const k of [-1,1])rod([[x+k*.081,.654,1.455],[x+k*.065,.866,1.455]],.013,ink,satin,5);
     box(x,.974,1.583,.153,.044,.018,ink,grille);
     if(close)for(let k=-2;k<=2;k++)box(x+k*.027,.975,1.570,.006,.043,.011,...chrome);
    }
    // Outboard valve cover and individual headers merge into the side pipe.
    loft([[1.612,.039,.469,.666,.276],[1.69,.082,.437,.705,.327],[2.048,.081,.449,.721,.338],[2.127,.044,.464,.694,.321]]);
    if(close)for(let k=0;k<3;k++)rod([[.951,.526+k*.051,1.71],[.969,.531+k*.051,2.027]],.009,silver,CHROME,6);
    for(let k=0;k<(hi?4:2);k++){
     const d=1.543+k*(hi?.131:.303);
     rod([[x+.164,.818,d],[.807,.806,d+.026],[.898,.721,d+.069],[.94,.602,d+.109],[.945,.45,d+.135]],.032,...chrome,close?8:5);
    }
    g.loft([[1.688,.04,.36,.456],[1.826,.066,.344,.466],[2.83,.067,.355,.477],[3.326,.056,.378,.481],[3.394,.047,.395,.479]].map(([d,w,bot,top])=>({z:dz(d),x:.907+.062*smooth((d-2.16)/.95),w,bot,top,e:2.8})),{seg:close?16:8,sub:close?2:1,c:steel,m:CHROME});
    if(hi){
     drum([.969,.437,3.396],'z',[[.041,0],[.034,.005],[.001,.005]],ink,grille,close?16:8);
     line(side,[[2.205,.496],[2.801,.513],[3.458,.543],[3.723,.562]],.007,tint(paint,.24),satin,.009);
     for(const [d,h,r] of [[1.25,.344,.39],[4.35,.394,.444]])
      line(side,range(close?24:10,t=>[d-r*Math.cos(Math.PI*t),h+r*Math.sin(Math.PI*t)]),.011,paint,PAINT,.007);
    }
    blob(stern,[[.311,.536,.65],[.544,.541,.658],[.717,.556,.647]],silver,CHROME,.009,{n:hi?10:4,across:3,r0:.014,r1:.016});
    blob(stern,[[.328,.552,.635],[.542,.557,.64],[.693,.571,.631]],red,LIGHT,.016,{n:hi?10:4,across:3,r0:.009,r1:.01});
    if(close)for(let k=0;k<8;k++)line(stern,[[.361+.041*k,.565],[.361+.041*k,.629]],.005,tint(red,.55),gloss,.02);
    line(stern,[[0,.455],[.48,.459],[.739,.475]],.009,tint(paint,.26),satin,.007);
   });
   if(ctx.spec.key==='nft-hlp61'){
    for(const k of [0,1]){
     const r=k?ctx.G.rR:ctx.G.rF;
     hoop(ctx,k,[[r-.031,0],[r-.033,.005],[r-.043,.005],[r-.045,0]],lin('#d12a19'),C(.39,.12,.39));
     if(close){const rim=(k?20:19)*.0127;hoop(ctx,k,[[rim,.001],[rim-.005,.006],[rim-.014,.006]],steel,CHROME);}
    }
   }else rings(ctx,red);
  },
  'nft-hlp63'(ctx){
   const {g,paint,PAINT,twin,dz,hi,hero,close,bonnet,side,prow,stern,line,blob}=ctx;
   const white=lin('#f0f1ee'),aqua=lin('#19b8ef'),edge=tint(paint,.48);
   const shell=(x,rows,c,m,e=3.8)=>g.loft(rows.map(([d,w,bot,top])=>({x,z:dz(d),w,bot,top,e})),
    {seg:hero?20:close?12:hi?8:6,sub:close?2:1,c,m});
   twin(()=>{
    // Recess the intake visually between the raised wheel pod and central keel.
    blob(prow,[[.069,.135,.293],[.183,.113,.315],[.48,.128,.36],[.647,.145,.389],[.772,.193,.365]],ink,grille,.012,
     {n:21,across:5,r0:.024,r1:.045,rim:[.012,gray,gloss,.012]});
    line(prow,[[.094,.138],[.072,.221],[.102,.304],[.277,.329],[.514,.366],[.68,.394],[.757,.354],[.805,.223]],.024,ink,gloss,.012);
    if(hi){
     line(prow,[[.279,.287],[.451,.304],[.559,.321]],.017,silver,LENS,.024);
     line(prow,[[.493,.161],[.579,.237],[.614,.335]],.016,steel,METAL,.022);
     if(close)for(let k=0;k<4;k++)line(prow,[[.177,.16+.033*k],[.472,.177+.033*k]],.007,gray,grille,.021);
    }
    // Curved lip follows the nose in plan, with a white return under each duct.
    grid(g,[[0,.003],[.16,.018],[.365,.047],[.581,.108],[.754,.184],[.857,.315]].map(([x,d])=>
     [[.08,.133],[.074,.011],[.103,0],[.124,.018],[.125,.165]].map(([y,z])=>[x,y,dz(d+z)])),white,satin);
    const duct=[[1.548,.468,.501],[1.802,.343,.552],[2.25,.328,.628],[2.62,.413,.695],[2.831,.649,.699]];
    blob(side,duct,ink,grille,.011,{n:27,across:7,r0:.018,r1:.045,rim:[.019,edge,PAINT,.014]});
    line(side,[[1.552,.496],[1.885,.563],[2.333,.654],[2.64,.707],[2.819,.704]],.022,paint,PAINT,.024);
    line(side,[[1.582,.443],[1.836,.328],[2.22,.319],[2.612,.397],[2.794,.619]],.017,edge,PAINT,.018);
    if(hi){
     line(side,[[1.563,.178],[2.162,.168],[2.85,.189],[3.29,.23]],.013,white,satin,.011);
     for(const [d,h,r] of [[.97,.337,.381],[3.75,.354,.412]])
      line(side,range(close?26:10,t=>[d-r*Math.cos(Math.PI*t),h+r*Math.sin(Math.PI*t)]),.012,paint,PAINT,.008);
     for(let k=0;k<3;k++)line(bonnet,[[.83+k*.088,.609],[.86+k*.088,.741]],.009,ink,satin,.008);
    }
    // Cantilevered wing supports and rounded outer tips.
    shell(.437,[[3.958,.029,.65,.702],[4.132,.042,.642,.821],[4.377,.038,.737,.974],[4.518,.022,.932,.977]],ink,CARBON);
    shell(.953,[[4.156,.011,.962,.987],[4.236,.026,.924,1.003],[4.493,.024,.94,1.028],[4.616,.013,.992,1.031]],ink,satin);
    blob(stern,[[.002,.263,.482],[.406,.247,.503],[.671,.291,.493],[.782,.361,.466]],ink,grille,.009,{n:18,across:4,r0:0,r1:.024});
    line(stern,[[.218,.461],[.555,.468],[.744,.442]],.016,red,LIGHT,.017);
    if(hi)line(stern,[[.311,.438],[.561,.444],[.691,.429]],.008,red,LIGHT,.017);
    shell(.51,[[4.389,.059,.093,.148],[4.541,.139,.09,.249],[4.683,.146,.103,.296],[4.733,.116,.117,.207]],white,satin);
   });
   shell(0,[[.004,.086,.079,.307],[.036,.102,.079,.326],[.173,.113,.092,.354],[.276,.071,.113,.355]],ink,gloss);
   shell(0,[[4.38,.47,.083,.181],[4.577,.611,.072,.223],[4.739,.661,.102,.241]],white,satin);
   g.wing({x0:-.964,x1:.964,z:dz(4.181),y:.989,chord:.438,aoa:.112,th:.126,camber:-.015,te:.043,steps:close?10:4,c:ink,m:CARBON});
   shell(0,[[2.615,.015,.908,.938],[2.721,.043,.899,1.042],[2.816,.048,.876,1.068],[3.037,.039,.838,.989],[3.436,.017,.767,.803]],ink,satin,2.3);
   rings(ctx,aqua);
  },
  'nft-hlp62'(ctx){
   const {g,paint,PAINT,twin,dz,hi,hero,close,bonnet,side,prow,stern,line,blob}=ctx,{box,rod,drum,tip}=shop(ctx);
   const nft=ctx.spec.key==='nft-hlp62';
   const cast=(x,rows,c=steel,m=CHROME)=>g.loft(rows.map(([d,w,bot,top])=>({x,z:dz(d),w,bot,top,e:3.6})),
    {seg:hero?18:close?12:8,sub:close?2:1,c,m});
   twin(()=>{
    blob(prow,[[0,.423,.653],[.532,.429,.659],[.812,.451,.645]],ink,grille,.011,{n:16,across:4,r0:0,r1:.03,rim:[.012,steel,CHROME,.013]});
    line(prow,[[0,.358],[.397,.363],[.744,.377],[.857,.408]],.049,steel,METAL,.007);
    if(hi){
     for(let k=0;k<4;k++)line(prow,[[0,.466+k*.045],[.45,.469+k*.045]],.007,gray,satin,.018);
     line(prow,[[.044,.427],[.049,.652]],.012,...chrome,.018);
    }
    for(const x of [.554,.723]){
     const d=x<.6?.021:.049;
     drum([x,.545,d],'z',[[.086,.021],[.088,-.019],[.075,-.027],[.066,-.022]],...chrome,close?20:8);
     drum([x,.545,d],'z',[[.067,-.023],[.045,-.029],[.001,-.031]],ice,LENS,close?18:8);
    }
    line(side,[[1.801,.857],[1.743,.636],[1.791,.362],[1.834,.322],[3.061,.333],[3.139,.393],[3.211,.918]],.006,tint(paint,.23),satin,.008);
    if(hi){
     if(nft&&ctx.pane){
      const vent=(d,y,h)=>{const v=ctx.pane(d,y);v[0]+=h;return v};
      for(let k=0;k<3;k++){
       const d=3.251+k*.123,h=1.154-k*.039;
       line(vent,[[d,h],[d+.046,1.047],[d+.084,1.025]],.021,ink,grille,.014);
       line(vent,[[d+.029,h],[d+.076,1.049],[d+.105,1.03]],.012,paint,PAINT,.021);
      }
     }
     line(side,[[2.927,.846],[3.063,.851]],.013,steel,CHROME,.011);
     for(const [d,y,r] of [[.91,.345,.409],[3.9,.385,.457]])
      line(side,range(close?22:9,t=>[d-r*Math.cos(Math.PI*t),y+r*Math.sin(Math.PI*t)]),.012,paint,PAINT,.009);
     line(side,[[1.435,.276],[2.237,.251],[3.316,.271]],.018,...chrome,.009);
    }
    // Four short, open zoomies exit just behind each front wheel.
    for(let k=0;k<(hi?4:2);k++){
     const d=1.449+k*(hi?.105:.272);
     rod([[.648,.354,d-.073],[.768,.233,d-.035],[.862,.207,d],[.976,.201,d+.011]],.043,...chrome,close?10:5);
     if(hi)drum([.977,.201,d+.011],'x',[[.035,.001],[.001,.001]],ink,grille,close?12:6);
    }
    blob(stern,[[0,.552,.851],[.543,.558,.857],[.819,.587,.842]],gray,gloss,.01,{n:17,across:4,r0:0,r1:.036,rim:[.021,steel,CHROME,.014]});
    line(stern,[[.137,.732],[.575,.738],[.765,.747]],.032,red,LIGHT,.022);
    if(hi){
     line(stern,[[.134,.664],[.542,.671],[.764,.682]],.015,red,LIGHT,.02);
     if(close)for(let k=0;k<7;k++)line(stern,[[.171+k*.089,.632],[.171+k*.089,.785]],.006,ink,satin,.029);
    }
    line(stern,[[0,.458],[.594,.465],[.823,.498]],.052,steel,CHROME,.012);
    tip(.557,.319,4.883,.048);
   });
   if(close)twin(()=>{box(.30,.91,2.52,.41,.17,.43,gray,C(.62));g.loft([[2.72,.20,.89,1.21],[2.80,.22,.89,1.25],[2.9,.19,.89,1.24]].map(([d,w,bot,top])=>({x:.30,z:dz(d),w,bot,top,e:3})),{seg:12,sub:1,c:ink,m:C(.62)});box(.30,1.22,2.86,.23,.08,.13,gray,C(.62));});
   if(close){const x=-.30,y=1.06,z=dz(2.20),v=g.n;g.tube(range(hi?36:18,t=>[x+.12*Math.cos(t*2*Math.PI),y+.12*Math.sin(t*2*Math.PI),z-.026*Math.sin(t*2*Math.PI)]),.013,.013,{sides:6,c:ink,m:C(.58),up:[0,0,1]});for(let j=v*17;j<g.n*17;j+=17){g.v[j+13]=x;g.v[j+14]=y;g.v[j+15]=z;g.v[j+16]=3;}}
   if(!nft){motor(ctx,0,1.21,.94,.65,.43);rings(ctx,red);return;}
   // Cast blower housing, belt, inset scoop and longitudinal valve covers.
   cast(0,[[.711,.322,.803,.883],[.817,.39,.824,.911],[1.478,.376,.831,.934],[1.584,.296,.836,.924]],ink,satin);
   cast(0,[[.842,.172,.868,1.082],[.928,.228,.857,1.127],[1.321,.223,.864,1.131],[1.449,.168,.911,1.089]]);
   cast(0,[[.906,.167,1.077,1.187],[1.024,.203,1.083,1.219],[1.31,.202,1.079,1.217],[1.37,.157,1.08,1.192]],gray,gloss);
   cast(0,[[.735,.214,1.218,1.361],[.792,.239,1.195,1.389],[1.139,.228,1.183,1.382],[1.325,.204,1.157,1.33],[1.397,.178,1.128,1.247]]);
   cast(0,[[.725,.186,1.241,1.337],[.742,.197,1.23,1.344]],ink,grille);
   twin(()=>{
    cast(.294,[[.846,.054,.88,.971],[.947,.096,.888,1.032],[1.474,.099,.895,1.051],[1.577,.058,.902,1.008]]);
    if(hi){
     rod([[.106,.938,.795],[.076,1.137,.795]],.017,ink,satin,6);
     for(let k=0;k<5;k++){
      const d=.958+k*.087;
      rod([[.219,.995,d],[.219,1.091,d],[.186,1.115,d]],.013,gray,gloss,close?8:4);
      if(close)rod([[.251,1.035,d],[.353,1.036,d]],.008,...chrome,6);
     }
     if(close)for(let k=0;k<3;k++)box(.032+k*.061,1.286,.721,.008,.094,.01,...chrome);
    }
   });
   for(const [y,r] of [[.946,.106],[1.128,.074]]){
    drum([0,y,.799],'z',[[r,.036],[r,-.02],[r*.78,-.026],[r*.53,-.027],[.001,-.033]],...chrome,hi?16:8);
    if(hi)drum([0,y,.759],'z',[[r*.62,.01],[r*.59,.002],[r*.21,.002],[.001,-.011]],ink,satin,12);
   }
   rings(ctx,lin('#fa3028'));
  }
 };
}
export const pack={shapes,wheels,features,openers:()=>({})};
