// JCP44 Radford Type 62-2 Pikes Peak and JCP43 Liberty Walk Mazda RX-7.
// Separate body stations and wheel fitment from the exact die-cast photos.
// The white FD has the documented red seats, yellow cage, negative camber,
// sculpted aero and fixed wing; Radford is the short low black/gold hill climb car.
import{tailor,shell,lipOver}from'./road100-tailor.js?v=1';
import{fit}from'./road100-sport.js?v=1';
import{five,mix,unit,smooth,bump}from'./road100-trim.js?v=1';
import{lin}from'./mesh.js?v=5';
const rk='elite-jcp44',mk='elite-jcp43';
const RL=4.52,RF=.88,RWB=2.38,RZ=RF+RWB,ML=4.36,MF=.835,MWB=2.425,MZ=MF+MWB;
const rad=fit({...shell,eliteCompactLOD:true,ownDoors:true,front:RF,length:RL,sill:.097,arches:[[.328,.013,0,1],[.350,.009,0,1]],shoulder:[.11,.077],fairing:.072,crisp:.012,well:.52,
 body:[[0,.285,.327,.786],[.06,.313,.366,.875],[.20,.357,.438,.91],[.39,.418,.543,.96],[.64,.477,.673,.985],[.88,.498,.70,.997],[1.12,.516,.682,.985],[1.39,.555,.624,.935],[1.65,.568,.584,.874],[1.94,.594,.6,.832],[2.19,.614,.62,.842],[2.46,.619,.658,.889],[2.78,.631,.74,.956],[3.26,.646,.772,1.007],[3.48,.635,.75,.999],[3.69,.62,.692,.978],[3.97,.59,.646,.925],[4.23,.577,.602,.893],[4.52,.559,.588,.867]],
 nose:[[.10,.039],[.16,.018],[.24,.006],[.29,.009],[.35,.031]],tail:[[.10,.036],[.19,.018],[.32,.01],[.44,.02],[.56,.035]],sweep:[.092,.075],
 roof:[[1.33,.605],[1.49,.71],[1.68,.85],[1.90,.973],[2.08,1.018],[2.37,1.016],[2.60,.978],[2.85,.887],[3.07,.78],[3.29,.68]],
 cabin:{a:1.31,b:2.06,c:2.48,d:3.31,base:.635,roof:.477,door:2.33,quarter:2.75,low:.21,drop:.10,crown:.026,round:.10,blend:.18,margin:[.93,.81],trim:.012,header:.028,frit:.94,rhd:false},seat:2.11,trimming:['#161719','#252628'],columns:16,eye:.28,
 shoulderAt(d){const f=bump(d-RF,.45),r=bump(d-RZ,.55);return[.07+.10*f+.10*r,.052+.09*f+.095*r];},
 bonnet(d,x,{yc,yh,f}){return mix(yc,yh,smooth(f))-.014*bump(x-.43,.14)*smooth(d/.20)*(1-smooth((d-1.2)/.35));},
 sideWidth(d,y,{w,t,top,axles}){let mid=smooth((d-1.22)/.35)*smooth((2.80-d)/.35);return w-.027*t*t-.085*mid*bump(y-.38,.18)+.035*mid*bump(y-.147,.06)+lipOver(axles,d,y,top,.020);},hem:(d,o)=>Math.max(o,.096+.09*smooth((d-4.2)/.25)),floor:()=>.10},[.315,.337])(RWB);
const rx=fit({...shell,eliteCompactLOD:true,ownDoors:true,front:MF,length:ML,studioCamber:.075,rhd:true,sill:.089,arches:[[.343,.009,0,1],[.350,.011,0,1]],shoulder:[.095,.065],fairing:.061,crisp:.011,well:.53,
 body:[[0,.45,.489,.83],[.07,.496,.541,.89],[.18,.543,.603,.93],[.40,.598,.678,.98],[.66,.651,.733,1.02],[.835,.678,.754,1.04],[1.08,.701,.752,1.035],[1.32,.734,.737,.99],[1.58,.755,.743,.915],[1.80,.767,.750,.877],[2.11,.776,.76,.872],[2.48,.782,.77,.889],[2.77,.796,.812,.970],[3.08,.808,.831,1.025],[3.26,.805,.835,1.048],[3.53,.79,.817,1.038],[3.80,.77,.794,.996],[4.06,.738,.758,.953],[4.26,.713,.738,.907],[4.36,.694,.719,.869]],
 nose:[[.09,.041],[.15,.02],[.25,.009],[.36,.008],[.44,.021],[.48,.031]],tail:[[.13,.045],[.22,.017],[.38,.011],[.55,.015],[.68,.023]],sweep:[.125,.095],
 roof:[[1.27,.75],[1.43,.874],[1.66,1.018],[1.91,1.12],[2.17,1.153],[2.40,1.15],[2.63,1.125],[2.85,1.06],[3.08,.945],[3.33,.817]],
 cabin:{a:1.27,b:1.98,c:2.68,d:3.35,base:.686,roof:.516,door:2.30,quarter:2.82,low:.095,drop:.13,crown:.031,round:.094,blend:.18,margin:[.94,.89],trim:.012,header:.03,frit:.91},seat:2.13,trimming:['#b9202a','#d62e32',true],columns:15,eye:.125,
 shoulderAt(d){return[.067+.11*bump(d-MF,.55)+.11*bump(d-MZ,.57),.049+.064*bump(d-MF,.55)+.071*bump(d-MZ,.55)];},
 bonnet(d,x,{yc,yh,f}){return mix(yc,yh,smooth(f))+.012*bump(x-.56,.14)*smooth((d-.18)/.22)*(1-smooth((d-1.22)/.23));},
 sideWidth(d,y,{w,t,top,axles}){let m=smooth((d-1.28)/.28)*smooth((2.91-d)/.40);return w-.027*t*t-.057*m*bump(y-.41,.16)+.053*m*bump(y-.122,.051)+lipOver(axles,d,y,top,.026);},hem:(d,o)=>Math.max(o,.088+.05*smooth((d-4.0)/.3)),floor:()=>.091},[.324,.331])(MWB);
const gold=lin('#b69a5f'),yellow=lin('#c7aa31'),red=lin('#bd1725'),white=lin('#f0eee8'),black=lin('#121418');
const wr={...five,count:10,width:.013,lip:.023,dish:.035,tone:'#8c7147',cap:'#aa9568',capRadius:.041,bright:false,polished:false,unpolished:true,hub:true,caliper:'#61513a'};
const wm={...five,count:10,width:.012,lip:.025,dish:.042,tone:'#222529',cap:'#282a2b',capRadius:.038,bright:true,polished:true,hub:true,caliper:'#bb3a2b'};
const r=tailor(rk,{shape:rad,wheel:wr,parts:t=>{
 const{g,dz,hi,close,hero,far,prow,stern,side,bonnet,twin,grid,range,line,mouth,beam,joint,rod,drum,disc,blob,box,paint,PAINT,ink,clear,LENS,LIGHT,chrome,gloss,satin,ruby,C}=t,body=[paint,PAINT],dark=[black,satin],carbon=[.010,.012,.015];
 // Low splitting three intakes, gold edged vents and prominent oval lamps.
 mouth(prow,[[-.02,.15,.315],[.32,.151,.315],[.41,.172,.299]],.012,[ink,satin],.014);
 twin(()=>{blob(prow,[[.51,.169,.306],[.80,.183,.316],[.91,.232,.320]],ink,satin,.016,{n:hi?14:6,r0:.022,r1:.017});line(prow,[[.49,.166],[.82,.183],[.91,.26]],.014,gold,gloss,.023);
 const deck=(x,d,l)=>bonnet(d,x,l);blob(deck,[[.538,.18,.39],[.64,.12,.56],[.74,.15,.60],[.82,.23,.53]],ink,satin,.007,{n:hi?20:8,r0:.02,r1:.026,across:5});blob(deck,[[.56,.19,.39],[.64,.155,.52],[.72,.18,.55],[.78,.24,.49]],clear,LENS,.013,{n:hi?18:8,r0:.019,r1:.023,across:4});
 if(hi){line(deck,[[.56,.20],[.61,.16],[.73,.20],[.76,.45],[.69,.51]],.008,white,LENS,.020);line(side,[[1.35,.14],[2.67,.14],[2.92,.19]],.017,gold,gloss,.015);blob(side,[[2.38,.335,.51],[2.55,.35,.70],[2.70,.39,.72],[2.84,.44,.72]],ink,satin,.009,{n:14,r0:.025,r1:.034});}
 g.plateX(.93,[[dz(.15),.08],[dz(.65),.10],[dz(.54),.23],[dz(.18),.17]],.035,carbon,satin);
 // Stout supports connect high wing to rear deck.
 g.plateX(.62,[[dz(3.72),.654],[dz(3.85),1.02],[dz(4.18),1.14],[dz(4.23),1.05],[dz(3.97),.65]],.048,carbon,satin);
 g.plateX(1.13,[[dz(3.98),1.04],[dz(4.02),1.25],[dz(4.61),1.25],[dz(4.62),1.02]],.030,carbon,satin);
 // Small Union Jack printed on both endplates, not a mesh decal image.
 if(hi){const P=(u,v)=>[1.147,mix(1.09,1.205,v),dz(mix(4.12,4.40,u))],B=[.023,.055,.20],W=[.86,.88,.87],R=[.65,.025,.037];
 grid(g,[[P(0,0),P(1,0)],[P(0,1),P(1,1)]],B,satin);
 for(const [a,b]of[[0,1],[1,0]]){grid(g,[[P(0,a-.09),P(0,a+.09)],[P(1,b-.09),P(1,b+.09)]],W,satin);grid(g,[[P(0,a-.035),P(0,a+.035)],[P(1,b-.035),P(1,b+.035)]],R,satin);}
 grid(g,[[P(.41,0),P(.59,0)],[P(.41,1),P(.59,1)]],W,satin);grid(g,[[P(0,.35),P(1,.35)],[P(0,.65),P(1,.65)]],W,satin);grid(g,[[P(.45,0),P(.55,0)],[P(.45,1),P(.55,1)]],R,satin);grid(g,[[P(0,.43),P(1,.43)],[P(0,.57),P(1,.57)]],R,satin);}
 // Two circular rear lamp rings and chrome centre bores.
 for(const x of [.59,.75])disc(stern,x,.473,.023,[[.054,.047,.002,gold,gloss],[.043,.022,.006,ruby,LIGHT],[.021,.0005,.006,dark[0],satin]]);
 });
 beam(prow,.93,[[.086,-.007],[.104,.052],[.135,.075],[.151,.012]],()=>[0,0,1],[carbon,satin]);
 g.wing({x0:-1.13,x1:1.13,z:dz(4.23),y:1.115,chord:.61,aoa:.13,th:.078,camber:.012,steps:hero?14:hi?7:3,c:carbon,m:satin});
 // Roof scoop is an actual intake, not decorative stripes.
 g.loft([[2.22,.13,1.01,1.07],[2.36,.26,1.04,1.145],[2.65,.25,1.02,1.125],[2.88,.15,.93,1.06]].map(([d,w,bot,top])=>({x:0,z:dz(d),w,bot,top,e:3.1})),{seg:hi?16:8,sub:close?2:1,c:carbon,m:satin});
 if(hi){const y=.59;line(stern,[[-.90,y],[.90,y]],.012,gold,gloss,.017);}
 beam(stern,.93,[[.12,0],[.14,.07],[.22,.09],[.30,.05],[.33,-.004]],()=>[0,0,1],[carbon,satin]);rod([[.44,.29,3.43],[.57,.26,3.78]],.025,gold,t.kit.METAL,hi?8:5);rod([[-.44,.29,3.43],[-.57,.26,3.78]],.025,gold,t.kit.METAL,hi?8:5);
 for(const s of [-1,1]){rod([[s*.61,.15,4.15],[s*.70,.20,4.53],[s*.89,.30,4.55]],.022,gold,gloss,hi?8:4);for(const x of [s*.26,s*.43,s*.60])g.plateX(x,[[dz(3.91),.101],[dz(4.57),.105],[dz(4.57),.28],[dz(4.20),.20]],.024,carbon,satin);}
}});
const m=tailor(mk,{shape:rx,wheel:wm,parts:t=>{
 const{g,dz,hi,close,hero,far,prow,stern,side,bonnet,twin,grid,range,line,mouth,beam,joint,rod,drum,disc,blob,box,paint,PAINT,ink,clear,LENS,LIGHT,chrome,gloss,satin,ruby,C}=t,body=[paint,PAINT],carbon=[.009,.010,.012],dark=[carbon,satin];
 // LBWK front fascia with three deep vents, pointed cover and flush lenses.
 mouth(prow,[[-.015,.135,.305],[.36,.136,.305],[.45,.149,.286]],.0,dark,.013);
 twin(()=>{blob(prow,[[.51,.14,.32],[.69,.13,.33],[.83,.16,.32],[.94,.21,.30]],ink,satin,.015,{n:hi?17:7,r0:.019,r1:.017});disc(prow,.47,.224,.023,[[.049,.035,.004,...chrome],[.035,.0005,.007,clear,LENS]]);
 const deck=(x,d,l)=>bonnet(d,x,l);blob(deck,[[.47,.10,.30],[.60,.15,.40],[.77,.24,.56],[.86,.35,.51]],ink,satin,.008,{n:hi?16:7,r0:.018,r1:.023,across:4});
 if(hi){line(deck,[[.50,.115],[.60,.17],[.76,.27],[.85,.40]],.010,clear,LENS,.014);line(deck,[[.49,.12],[.50,.28],[.65,.40],[.78,.42]],.008,white,LENS,.017);}
 // Expanded physical arches and rivets, white rocker kit.
 if(hi)for(const [a,R]of[[MF,.343],[MZ,.350]])for(let i=0;i<(close?10:5);i++){const q=.13+(Math.PI-.26)*i/(close?9:4),d=a-R*Math.cos(q),y=R+R*Math.sin(q);let p=side(d,y,.009);g.lathe(p,[[.007,0],[.006,.004],[.001,.005]],{segs:hi?8:5,c:carbon,m:satin});}
 line(side,[[1.26,.125],[1.64,.098],[2.75,.098],[3.05,.14]],.024,paint,PAINT,.015);
 if(hi)joint(side,[[1.41,.70],[1.35,.24],[2.40,.20],[2.51,.71]],.004,carbon,satin);
 // Body supported wing in the characteristic white/red physical configuration.
 g.plateX(.70,[[dz(3.65),.792],[dz(3.83),1.20],[dz(4.10),1.23],[dz(4.13),.83]],.046,paint,PAINT);g.plateX(1.04,[[dz(3.83),1.08],[dz(3.90),1.30],[dz(4.38),1.31],[dz(4.42),1.12]],.029,paint,PAINT);
 blob(stern,[[.18,.51,.65],[.45,.51,.65],[.71,.54,.64],[.83,.57,.62]],ink,satin,.010,{n:hi?18:8,r0:.013,r1:.016});if(hi)for(const x of [.29,.48,.69])disc(stern,x,.588,.023,[[.055,.045,.004,ruby,LIGHT],[.045,.0005,.006,[.22,.02,.03],LENS]]);
 });
 g.wing({x0:-1.05,x1:1.05,z:dz(4.1),y:1.20,chord:.48,aoa:.13,th:.080,camber:.008,steps:close?12:hi?7:3,c:paint,m:PAINT});
 beam(prow,1.00,[[.082,-.014],[.10,.056],[.13,.071],[.151,-.009]],()=>[0,0,1],body);beam(stern,.93,[[.115,-.004],[.13,.055],[.22,.063],[.25,-.005]],()=>[0,0,1],dark);
 for(const s of [-1,1]){drum([s*.20,.28,ML+.005],'z',[[.058,-.06],[.060,.025],[.047,.028],[.045,-.021]],...chrome,hi?18:9);for(const x of [s*.35,s*.67])g.plateX(x,[[dz(3.91),.088],[dz(4.40),.082],[dz(4.40),.24],[dz(4.12),.22]],.022,carbon,satin);}
 // Visible actual yellow roll cage behind vivid red seats.
 if(close){twin(()=>{rod([[.55,.39,2.12],[.54,.90,2.55],[.46,1.055,2.70],[.42,.62,3.13]],.024,yellow,gloss,10);rod([[.53,.40,2.94],[.53,.94,2.65]],.019,yellow,gloss,8);});rod([[-.46,1.05,2.70],[.46,1.05,2.70]],.024,yellow,gloss,10);rod([[-.52,.42,2.90],[.52,.90,2.65]],.023,yellow,gloss,9);}
}});
export const pack={shapes:{...r.shapes,...m.shapes},wheels:{...r.wheels,...m.wheels},features:kit=>({...r.features(kit),...m.features(kit)}),openers:()=>({})};
