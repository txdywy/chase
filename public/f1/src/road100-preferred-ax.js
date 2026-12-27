// Independent photo-calibrated open-wheel chassis, not relabelled F1 or generic donor.
// 1952 Indy no fictitious headlamps/hood/glass; dragster real low windshield and roll hoop.
import {clubTools} from './roadclub.js?v=5';
const k=['100-29215-agajanian','100-29215-full-dragster'];
const P=o=>({fairing:.044,crisp:.009,thin:true,ownDoors:true,fan:14,columns:12,shoulder:[.036,.039],sill:.21,flare:[0,.51,.56],clearance:.018,cuts:[[0,.04,.08,.15,.23,.32,.42,.52,.62,.72,.82,.90,.96,1],[0,.12,.26,.40,.56,.72,.86,1]],central:true,...o});
const indy=P({front:.61,length:4.10,eye:.18,well:d=>Math.min(.12,.055+d*.12,.05+(4.10-d)*.16),arches:[[.008,-.20,0,1],[.008,-.23,0,1]],
 body:[[0,.39,.38,.115],[.07,.51,.49,.21],[.22,.63,.59,.31],[.41,.72,.68,.36],[.61,.76,.72,.39],[.91,.80,.75,.41],[1.26,.84,.78,.43],[1.58,.86,.80,.43],[1.91,.88,.82,.43],[2.20,.93,.85,.43],[2.50,.94,.85,.44],[2.76,.92,.84,.44],[3.02,.96,.88,.43],[3.33,1.01,.93,.415],[3.60,.98,.91,.37],[3.84,.87,.84,.29],[4.01,.70,.67,.19],[4.10,.53,.52,.07]],
 nose:[[.22,.05],[.29,.013],[.38,0]],tail:[[.22,.055],[.34,.02],[.51,0]],sweep:[.07,.06],
 cabin:{a:2.18,b:2.20,c:2.25,d:2.27,base:.27,roof:.26,seat:2.85,door:2.28,quarter:2.28,solo:true,open:{foot:[2.18,.27],top:[2.23,.26,1.08],bow:.07,bare:true,plain:true,opaqueCowl:true}},seat:2.85,
 lid:{start:2.30,end:3.29,half:d=>.31*Math.sqrt(Math.max(.12,1-((d-2.78)/.53)**2)),open:.36},trimming:['#bc252b','#b72a2b',true],hem:(d,o)=>Math.max(.21,o),floor:()=>.20,sideWidth(d,y,{w,t}){return w-.035*t*t;}});
const drag=P({front:.68,length:4.65,eye:.20,well:d=>Math.min(.12,.032+d*.18,.032+(4.65-d)*.17),arches:[[.009,-.22,0,1],[.009,-.26,0,1]],
 body:[[0,.36,.34,.085],[.08,.45,.41,.16],[.26,.49,.45,.23],[.48,.50,.46,.26],[.68,.51,.47,.28],[.94,.53,.49,.30],[1.24,.55,.51,.31],[1.60,.57,.53,.31],[2.01,.61,.56,.31],[2.32,.66,.61,.30],[2.58,.73,.66,.32],[2.88,.81,.73,.34],[3.14,.91,.81,.36],[3.39,.96,.85,.37],[3.68,1.00,.91,.39],[3.96,1.03,.93,.39],[4.22,1.02,.94,.37],[4.47,.97,.91,.34],[4.65,.89,.87,.30]],
 nose:[[.21,.06],[.29,.015],[.34,0]],tail:[[.23,.025],[.41,.016],[.66,0],[.79,.02]],sweep:[.06,.055],
 cabin:{a:3.20,b:3.25,c:3.30,d:3.32,base:.27,roof:0,door:3.33,quarter:3.33,solo:true,open:{foot:[3.22,.31],top:[3.40,.28,1.06],bow:.075,bare:true,plain:true}},seat:3.93,
 lid:{start:3.37,end:4.30,half:d=>.29*Math.sqrt(Math.max(.13,1-((d-3.83)/.53)**2)),open:.39},trimming:['#202123','#222427',true],hem:(d,o)=>Math.max(.21,o),floor:()=>.21,sideWidth(d,y,{w,t}){return w-.032*t*t;}});
export const shapes={[k[0]]:indy,[k[1]]:drag};
const sp={count:12,width:.010,lip:.018,twist:0,dish:.023,polished:true,bright:true,cap:'#d9d9d5',tone:'#d9d9d6',hub:true};
export const wheels={[k[0]]:{...sp,count:8,width:.021,holes:[.070,.015,1],front:{...sp,count:5,width:.026,holes:[.078,.018,1]}},[k[1]]:{...sp,count:5,width:.033,dish:.043,front:{...sp,count:18,width:.007,dish:.006}}};
export function features(kit){const {C,CHROME,METAL,lin,range,grid,grille}=kit,{shop,letters}=clubTools(kit),chrome=lin('#d9d9d4'),black=lin('#17191c'),red=lin('#b92d32'),satin=C(.56,.045,.30);
 const axle=(c,d,y,track)=>{const {rod,drum}=shop(c),{hi,twin}=c;twin(()=>{rod([[.04,y,d],[track/2-.065,y,d]],.038,chrome,CHROME,hi?9:5);rod([[.14,y+.08,d+.21],[track/2-.075,y,d]],.024,chrome,CHROME,hi?9:5);rod([[.22,y-.07,d-.20],[track/2-.09,y-.025,d]],.018,chrome,METAL,hi?7:4);drum([track/2-.13,y,d],'x',[[.076,-.04],[.076,.025],[.060,.045],[.001,.045]],chrome,CHROME,hi?14:7);});};
 const seat=(c,d,b,h,color)=>{const {g,dz,hi}=c,{rod}=shop(c);g.loft([[d-.28,.19,b,b+.09],[d-.13,.25,b,b+.12],[d+.10,.25,b+.015,b+.17],[d+.20,.235,b+.06,b+h-.10],[d+.28,.19,b+.13,b+h],[d+.36,.13,b+.19,b+h-.035]].map(([dd,w,bot,top])=>({z:dz(dd),w,bot,top,e:3.25})),{seg:hi?16:8,sub:1,c:color,m:C(.60,.035,.35)});if(hi)for(const s of [-1,1])rod([[s*.16,b+.12,d-.08],[s*.18,b+h-.08,d+.26]],.013,color,satin,6);};
 const steer=(c,d,y,r)=>{const {g,dz,hi}=c,{rod,drum}=shop(c);rod([[0,y-.24,d-.16],[0,y,d]],.016,chrome,CHROME,hi?8:5);const n=g.n;drum([0,y,d],'z',[[r,-.012],[r,.011],[r*.76,.011],[r*.76,-.012]],black,satin,hi?24:14);for(let j=0;j<3;j++){let t=j*Math.PI*2/3;rod([[0,y,d],[r*.79*Math.cos(t),y+r*.79*Math.sin(t),d]],.009,chrome,CHROME,6);}for(let j=n*17;j<g.v.length;j+=17){g.v[j+13]=0;g.v[j+14]=y;g.v[j+15]=dz(d);g.v[j+16]=3;}};
 const iro=c=>{const {g,G,S,hi,dz,twin}=c,{rod,box,drum}=shop(c);if(!hi){box(0,G.rF,S.front,G.trackF-.12,.06,.08,chrome,CHROME);box(0,G.rR,S.front+G.WB,G.trackR-.12,.06,.08,chrome,CHROME);twin(()=>rod([[.39,.53,1.20],[.46,.51,2.57],[.43,.44,3.26]],.05,chrome,CHROME,5));box(0,.78,2.84,.43,.43,.29,red,satin);return;}axle(c,S.front,G.rF,G.trackF);axle(c,S.front+G.WB,G.rR,G.trackR);
  // The real nose is a cast chrome open tube and grille, with no road headlamps.
  g.tube([[0,.35,dz(.022)],[-.19,.40,dz(.08)],[-.28,.46,dz(.23)],[-.22,.51,dz(.31)],[0,.47,dz(.20)],[.22,.51,dz(.31)],[.28,.46,dz(.23)],[.19,.40,dz(.08)],[0,.35,dz(.022)]],.026,.026,{sides:hi?9:6,c:chrome,m:CHROME,up:[0,1,0]});
  for(let i=0;i<(hi?9:5);i++){const x=-.11+.22*i/(hi?8:4);rod([[x,.36,.07],[x,.52,.10]],.008,chrome,CHROME,hi?7:5);}
  twin(()=>{for(let j=0;j<4;j++){const d=1.14+j*.14;rod([[.31,.69,d],[.46,.57,d+.10],[.47,.55,2.12],[.46,.53,2.55]],.026,chrome,CHROME,hi?9:5);}rod([[.46,.52,1.32],[.50,.50,2.64],[.43,.44,3.37]],.055,chrome,CHROME,hi?12:6);rod([[.25,.31,.78],[.50,.36,1.02],[.52,.36,3.10]],.027,chrome,METAL,8);});
  // Shaped opaque white cast cowl, curved open red seat and fixed steering.
  g.loft([[2.08,.15,.81,.91],[2.16,.30,.83,1.07],[2.23,.35,.83,1.14],[2.29,.28,.83,1.07]].map(([d,w,b,t])=>({z:dz(d),w,bot:b,top:t,e:4.4})),{seg:hi?18:9,sub:1,c:c.paint,m:c.PAINT});
  seat(c,2.84,.56,.66,red);steer(c,2.43,.98,.137);if(hi)box(0,.71,2.45,.33,.18,.13,black,satin);
  rod([[-.23,.48,3.99],[.23,.48,3.99]],.023,chrome,CHROME,hi?8:5);
 };
 const full=c=>{const {g,G,S,hi,dz,twin}=c,{rod,box,drum}=shop(c);if(!hi){box(0,G.rF,S.front,G.trackF-.12,.06,.08,chrome,CHROME);box(0,G.rR,S.front+G.WB,G.trackR-.12,.06,.08,chrome,CHROME);box(0,.83,2.34,.56,.42,.64,chrome,CHROME);box(0,1.27,2.34,.54,.09,.34,c.paint,c.PAINT);box(0,.80,3.93,.42,.39,.29,black,satin);rod([[-.20,1.03,4.25],[-.18,1.27,4.25],[0,1.34,4.25],[.18,1.27,4.25],[.20,1.03,4.25]],.033,black,satin,5);box(0,.76,4.645,.43,.27,.06,black,satin);return;}axle(c,S.front,G.rF,G.trackF);axle(c,S.front+G.WB,G.rR,G.trackR);
  // Chrome engine block, 8 independent bright blower ribs, rocker covers and black headers.
  box(0,.63,2.34,.39,.29,.60,chrome,METAL);box(0,.83,2.34,.40,.25,.60,chrome,CHROME);
  g.loft([[2.03,.21,.93,1.005],[2.12,.28,.94,1.12],[2.53,.28,.94,1.12],[2.62,.20,.94,.995]].map(([d,w,b,t])=>({z:dz(d),w,bot:b,top:t,e:4.8})),{seg:hi?22:9,sub:1,c:chrome,m:CHROME});
  twin(()=>{box(.26,.83,2.34,.22,.16,.54,chrome,CHROME);for(let j=0;j<4;j++){const d=2.09+j*.13;rod([[.29,.80,d],[.44,.64,d+.09],[.45,.51,d+.18],[.37,.49,d+.30]],.033,black,satin,hi?9:6);}for(let j=0;j<6;j++){const d=2.08+j*.09;rod([[.24,.98,d],[.29,1.04,d],[.29,1.08,d]],.016,chrome,CHROME,hi?8:5);}rod([[.20,.28,.72],[.29,.30,1.15],[.30,.30,1.80]],.031,chrome,CHROME,hi?9:5);});
  box(0,1.17,2.34,.36,.11,.31,black,satin);g.loft([[2.15,.19,1.21,1.29],[2.20,.31,1.24,1.34],[2.48,.31,1.24,1.34],[2.55,.19,1.21,1.29]].map(([d,w,b,t])=>({z:dz(d),w,bot:b,top:t,e:5.0})),{seg:hi?18:8,sub:1,c:c.paint,m:c.PAINT});
  seat(c,3.93,.59,.49,black);steer(c,3.54,.94,.116);
  // Fixed roll hoop, actual black parachute on back, not a fictional moving part.
  g.tube(range(hi?22:12,t=>{const a=Math.PI*t;return [.235*Math.cos(a),1.04+.30*Math.sin(a),dz(4.25)];}),.035,.035,{sides:hi?10:7,c:black,m:satin,up:[0,0,1]});
  rod([[0,1.03,4.25],[0,1.34,4.25]],.022,black,satin,8);box(0,.76,4.645,.47,.32,.09,black,satin);
  if(hi)for(const s of [-1,1])rod([[s*.18,.66,4.70],[0,.76,4.71],[s*.18,.86,4.70]],.007,lin('#38383a'),satin,5);
  box(0,.35,4.64,.065,.10,.045,chrome,CHROME);
 };
 return {[k[0]]:iro,[k[1]]:full};
}
export function openers(){return {};}
export const pack={shapes,wheels,features,openers};
