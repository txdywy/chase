// 名车车库 (road cars): published figures, the physics calibrated from them on the Frenet car model,
// guests in a race, no pit stops, and the meshes (five levels of detail at the real dimensions).
import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {TRACKS,TEAMS,clamp,readCSV,modelTrack,makeRace,step as step0,standings,runOut,requestPit,pitOpen,roadProfile,pose,lineAt} from '../public/f1/src/sim.js?v=10';
import {ROAD_CARS,wheelRadius} from '../public/f1/src/garage-data.js?v=54';
import {ROAD_TEAMS,roadTeam,sprint,power,torqueAt} from '../public/f1/src/roadcar.js?v=55';
import {roadDrive} from '../public/f1/src/sim.js?v=10';
import {buildRoadCar,roadEye,roadGeometry} from '../public/f1/src/roadmodels.js?v=60';
import {ROAD_PAINT,finishOf} from '../public/f1/src/roadpaint.js?v=53';
import {compare,guestPicker,guests,makeGarageCatalog,rivalCars,matchesCatalog,seriesOf} from '../public/f1/src/garage.js?v=55';
import {gridOrder} from '../public/f1/src/racecontrol.js?v=6';
import {K} from '../public/f1/src/car.js?v=7';
import {STRIDE,lin} from '../public/f1/src/mesh.js?v=5';
import {loadCars,carsReady} from '../public/f1/src/roadload.js?v=41';
// The player car as the tests' autopilot: with no input the steering assist keeps its full
// authority (g.pilot; in the game it fades after a second without a hand on the wheel).
const step=(g,i,dt)=>{if(g.pilot===null)g.pilot=true;return step0(g,i,dt);};
// A convention car is measured by the allowances of the car whose body it has.
const like=c=>c.series==='展会限定'?c.conv.mesh:c.key;
const load=i=>modelTrack(readCSV(readFileSync(new URL('../public/f1/data/'+TRACKS[i].id+'.csv',import.meta.url),'utf8')),TRACKS[i]);
const monza=load(0),spa=load(3);

assert.equal(carsReady(ROAD_TEAMS),false,'most cars are fetched when they are chosen');
await loadCars(ROAD_TEAMS);assert.ok(carsReady(ROAD_TEAMS));

test('garage data: every car has a source and self-consistent figures',()=>{
 assert.deepEqual(ROAD_CARS.filter(c=>!c.key.startsWith('nft-')&&!c.key.startsWith('id-')&&!['100% 限定','展会限定','Elite 64 限定','Designer 联名','Vintage 经典红线','员工限定'].includes(c.series)).map(c=>c.key),['f40','quattro','22b','amg','mustang','rwb','r34','gasser','d510','countach','sl300','dragbus','s2000','e30','nsx','golf','r32','z240','targa','s1','k720','j2000','demon','f100','cobra','javelin','fleetline','bronco','huayra','p312','rockster','nova','p959','ht','fd','p4','supra','itr','e36','etype','e46','gt40','charger','cobrar','typhoon','ss454','sr5','brookwood','miura','fox93','cuda','tradesman','jesko','mcf1','ss69','boss302','g63','impala','monte','c10','w200','wagon','lincoln','kawabug','s964','mangusta','snova','camaro67','vette','bosshoss','willys','ford32','delivery','fleetside','hauler','grosser','eldorado','raptor','mb44','thunder','tvbat','mustang67','steampunk','customvw','texas','tbird','cougar','silhouette','cheetah','firebird','barracuda','kingkuda','heavychevy','cabbin','tntbird','lightfire','torino','goat64','champ63','gmc64','gt293','longgone','convoy','dairy','fury58','elcamino','airflow','greenwood','haulflame','dodge330','silverado','bucket','maxitaxi','rocketoil','customamx','firebirdfc','galaxie','mustang69','mustang92','k917','dragbug','honkytonk','passion','mark3','otto','vision','dumper','maverick','hornet','merc','woody31','gtx71','irocz','cyclone65','dragger','dmc','mightymav','panel55','dodgevan','mobster','dragtruck','bird57','milkvan','hiway','mini01','towncar','busted','bandit','hotheap','coe50','camarofc','bigf1','olds442','dart68','ssexpress','gtowagon','chevy57','vicky32','coupe36','olds67','chargerfc','showoff','wrecker','surfpickup','bajabruiser','ttotaller','ambulance','noodlist','goat73','rodger','pinto','turbine','icet','supervan','mixer','jcar','larger','buick57','cord','cougar68','chevy56','rocketbye','vette62','superbee','monte70','gangster','vwfast','gremlin','falcon64','nomad','dbldemon','scoolbus','funnymoney','goat67','redbaron','sugarcad','pitcrew','tribaby','duster','camino80','bonerod','camaro70','decovan','eldo59','coe38','weevil','nitty','openfire','chief','towtruck','racetruck','ramptruck','vendtruck','signtruck','goat69','hotbird','samba','mustang65','bird69','torino70','sandcrab','ghia','whipcream','nomad56','flashsider','purple','amazoom','whip2','runner70','superbird','gt350','camino68','sled49','byefocal','motorhome','beachtoo','coach63','woody37','merc51','nova68','buick50','barracudafc','imp70','bugopen','sofine51','deora2','deliv34','vette65','charger67','vette63','window34','blown34','coupe40','bajavan','packard','charger71','panel56','woody40','bajabug','swoop','hypermite','apache58','shoebox','eviltwin','surfcrate','twinmill','muttmobile','tbucket','watson','deora','wagoneer','blazer70','truck56','caddyfc','challfc','chevelle69','challenger70','charger70','svo84','wagon510','power70','kafer','koolkombi','turbinetime','deville63','nomad57','chevy55','regal87','escalade','londoncab','aok','pickup29','goldenarrow','sentinel','patriot','oxbow','veneno-nft']);
 for(const c of ROAD_CARS){
  assert.ok(c.sources.length&&c.sources.every(([l,u])=>l&&/^https:\/\//.test(u)));
  assert.ok(Math.abs(c.ps*.7355-c.kw)<2,c.key+' PS and kW agree');
  assert.ok(c.dims.wheelbase<c.dims.length&&c.dims.trackF<c.dims.width&&c.dims.trackR<c.dims.width);
  const r=wheelRadius(c.tyres.rear,c.tyres.rimR);assert.ok(r>(['impala','monte'].includes(c.key)?.26:.28)&&r<(({bajavan:.60,turbinetime:.60,'id-hbg17':.65,'id-hbg20':.47,'id-hbg23':.49,'id-hbg29':.81,'elite-hnj63':.56,'elite-hwr95':.56,'employee-1996-drag-bus-white':.53,'employee-2009-p9116':.53,'designer-jfl28':.57 })[c.key]??(c.key==='bigf1'?.95:c.key==='rockster'?.55:like(c)==='power70'&&c.conv.mesh?.56:c.key==='w200'||c.key==='g63'?.48:like(c)==='w200'?.53:['wagon','haulflame','power70','escalade'].includes(c.key)?.50:['raptor','silverado','cabbin','longgone','convoy','hiway','cvbus'].includes(like(c))?.53:.45)),c.key+' rear wheel radius '+r);
  assert.equal(roadTeam(ROAD_TEAMS.find(t=>t.road.key===c.key).id).road.key,c.key);
  assert.match(c.code,/^[0-9A-Z]{3}$/);
 }
 assert.equal(roadTeam(3),null,'F1 ids are not road cars');
 // The fragment shader selects the material recipe by ID. Keep the IDs stable
 // even if the team picker changes order.
 assert.deepEqual(ROAD_CARS.filter(c=>!c.id).map(c=>ROAD_PAINT[c.key].id),ROAD_CARS.filter(c=>!c.id).map((_,i)=>i+1));
 assert.equal(new Set(ROAD_CARS.map(c=>ROAD_PAINT[c.key].id)).size,ROAD_CARS.length);
 assert.equal(new Set(ROAD_TEAMS.map(t=>t.id)).size,ROAD_CARS.length);
 assert.equal(ROAD_TEAMS.find(t=>t.road.key==='veneno-nft').id,900);
 assert.equal(new Set(ROAD_CARS.map(c=>ROAD_PAINT[c.key].number)).size,ROAD_CARS.length);
 const nft=ROAD_CARS.filter(c=>c.key.startsWith('nft-'));
 const physical=readFileSync(new URL('../docs/nft-garage.md',import.meta.url),'utf8').split('\n').filter(l=>/^\| .* \| [A-Z0-9]{5} \|/.test(l));
 assert.equal(physical.length,60,'physical redemption inventory');
 for(const c of nft){
  const sku=c.key.slice(4).toUpperCase();
  assert.ok(physical.some(l=>l.includes('| '+sku+' |')&&l.includes('| '+c.id+' |')),c.key+' registered physical SKU / reserved ID');
  assert.equal(c.series,'NFT 限定');
  assert.equal(ROAD_PAINT[c.key].id,c.id);
  assert.ok(!c.rlc,'do not mix in Red Line Club');
 }
 assert.equal(nft.length,58,'all physical series, no partial or duplicate model packs');
});
test('road car finishes: every garage button has a colour, a recipe and a name, and old saves still open',()=>{
 const names=new Set();
 for(const c of ROAD_CARS){
  const {finishes}=ROAD_PAINT[c.key];
  assert.ok(c.series==='展会限定'?finishes.length===1:finishes.length>=3&&finishes.length<=4,c.key+' fits the four buttons'); // (a convention car has the one finish it was made in)
  // (some castings are known by their artwork, so there the livery comes first)
  assert.equal(!!c.physicalVectorLivery,[4025,4026,5014,5022,5023,5024,5025,5026,5027,5030,6011,6021,6024,6025,6026,6027,6035,6041,6042,6046,6048,6049,6050,6054,6055,6056,6057,6058,6059,6060,6063,6064,6066,6067,6068,6071,6072,6075,6076,6077,6078,6082,6083,6084,6087,6088,6089,6090,6091,6094,6095,6097,6101,6102,6104,6105,6106,6108,6110,6113,6115,6116].includes(c.id),c.key+" vector tampo eligibility");
  assert.equal(!!finishes[0].art,!c.physicalPlainPaint&&!c.physicalVectorLivery&&(c.id>=901||['wagoneer','kingkuda','heavychevy','cabbin','tntbird','lightfire','torino','goat64','champ63','gmc64','gt293','longgone','convoy','dairy','fury58','elcamino','airflow','greenwood','haulflame','dodge330','silverado','maxitaxi','rocketoil','customamx','firebirdfc','galaxie','mustang69','mustang92','k917','dragbug','passion','mark3','otto','vision','dumper','maverick','hornet','merc','gtx71','irocz','cyclone65','mightymav','panel55','dodgevan','mobster','dragtruck','milkvan','hiway','hiway','mini01','towncar','busted','coe50','camarofc','bigf1','olds442','dart68','ssexpress','gtowagon','chevy57','vicky32','coupe36','olds67','chargerfc','showoff','wrecker','surfpickup','bajabruiser','ttotaller','ambulance','noodlist','goat73','rodger','pinto','turbine','icet','supervan','mixer','jcar','larger','buick57','cougar68','chevy56','vette62','superbee','monte70','gangster','vwfast','gremlin','falcon64','nomad','dbldemon','scoolbus','funnymoney','goat67','redbaron','sugarcad','pitcrew','tribaby','duster','camino80','bonerod','camaro70','decovan','eldo59','coe38','weevil','nitty','openfire','chief','towtruck','racetruck','ramptruck','vendtruck','signtruck','goat69','hotbird','samba','mustang65','bird69','torino70','sandcrab','ghia','whipcream','nomad56','flashsider','purple','amazoom','whip2','runner70','superbird','gt350','camino68','sled49','byefocal','motorhome','beachtoo','coach63','woody37','merc51','nova68','buick50','barracudafc','imp70','bugopen','sofine51','deora2','deliv34','vette65','charger67','vette63','window34','blown34','coupe40','bajavan','packard','charger71','panel56','woody40','bajabug','swoop','hypermite','apache58','shoebox','eviltwin','surfcrate','twinmill','muttmobile','tbucket','watson','wagoneer','blazer70','truck56','caddyfc','challfc','chevelle69','challenger70','charger70','svo84','wagon510','power70','kafer','koolkombi','turbinetime','deville63','nomad57','chevy55','londoncab','aok','goldenarrow','sentinel','patriot','s2000','golf','z240','s1','k720','j2000','cobra','javelin','bronco','p312','nova','f499','p4','itr','e46','gt40','cobrar','ss454','sr5','brookwood','tradesman','jesko','boss302','impala','monte','c10','w200','kawabug','s964','mangusta','snova','camaro67','vette','bosshoss','willys','ford32','delivery','hauler','eldorado','raptor','mustang67','texas','veneno-nft'].includes(c.key)),c.key+' factory artwork matches the physical edition');
  assert.ok(finishes.some(f=>f.art)||c.physicalPlainPaint||c.physicalVectorLivery,c.key+' has original artwork or documented plain factory paint');
  for(const f of finishes){
   names.add(f.name);
   for(const k of ['ink','paint'])assert.match(f[k],/^#[0-9a-f]{6}$/,f.name+' '+k);
   assert.equal(f.coat.length,4);assert.ok(f.coat.every((v,i)=>v>=0&&v<=1||!i&&v===-1||i===3&&v===-.001),f.name+' recipe'); // (-1: solid enamel)
   if(['mustang','golf','k720','j2000','demon','f100','cobra','fleetline','bronco'].includes(c.key))assert.match(f.stripe,/^#[0-9a-f]{6}$/,'plated cars have a second colour');
  }
  // Saves from before there were four finishes held true or false.
  assert.equal(finishOf(c.key,true),finishes[1]?1:0);
  for(const bad of [false,undefined,null,-1,9,1.5,'2'])assert.equal(finishOf(c.key,bad),0);
  assert.equal(finishOf(c.key,finishes.length-1),finishes.length-1);
 }
 assert.equal(names.size,ROAD_CARS.reduce((n,c)=>n+ROAD_PAINT[c.key].finishes.length,0),'no two finishes share a name');
});
test('road car physics reproduce the specified 0–100 km/h and top speed',()=>{
 for(const t of ROAD_TEAMS){
  const rp=t.road.phys,r=t.road;
  assert.ok(Math.abs(sprint(rp)-r.zero100)<.06,r.key+' 0–100 '+sprint(rp));
  const car={v:0,gear:1,shift:0,rpm:0};
  for(let i=0;i<240*200;i++)car.v+=power(rp,car,1/240)*(1/240);
  assert.ok(Math.abs(car.v*3.6-r.vmax)<3,r.key+' top speed '+car.v*3.6);
  // (the R34's and the Supra's 250 km/h limiters cut in while they are in fifth; their sixth is an overdrive, as are the Demon's eighth, the 1993 Cobra R's fifth and the Raptor's last two)
  assert.equal(car.gear,({mini01:5,r34:5,supra:5,demon:7,fox93:4,mustang92:4,svo84:4,raptor:8,'nft-jfj03':5,'designer-hhg50':4})[like(r)]||r.gears,r.key+' reaches top gear');
  // (the 240Z's American axle is too short for the casting's tall rear tyres: it never sees peak power in top; the RX-7's fifth is a cruising gear; the 454 pulls low in all three)
  assert.ok(car.rpm>rp.redline*({z240:.74,fd:.77,ss454:.77,'nft-jcx87':.74,'nft-hpw90':.79}[r.key]||.8)&&car.rpm<=rp.redline,r.key+' revs '+car.rpm);
 }
});
test('engine and gearbox from the published figures: torque and power peaks, ratios, rev limit',()=>{
 for(const t of ROAD_TEAMS){
  const r=t.road,rp=r.phys,w=rpm=>rpm*Math.PI/30;
  // the torque curve holds the published peak over its band and gives the rated power at its revs
  for(const rpm of r.rpm.torque)assert.ok(Math.abs(torqueAt(r,rpm)-r.nm)<1,r.key+' torque at '+rpm);
  let best=0,at=0;for(let rpm=500;rpm<=r.est.redline;rpm+=10){const p=torqueAt(r,rpm)*w(rpm);if(p>best){best=p;at=rpm;}}
  assert.ok(Math.abs(best/1000-r.kw)/r.kw<.02,r.key+' peak power '+best/1000+' kW');
  assert.ok(at>=r.rpm.power[0]-150&&at<=r.rpm.power[1]+150,r.key+' peak power at '+at+' rpm');
  for(let rpm=500;rpm<=r.est.redline;rpm+=50)assert.ok(torqueAt(r,rpm)<=r.nm+1e-6,'never above the published torque');
  assert.ok(Math.abs(Math.max(...rp.pw)-1)<1e-6);
  // each gear tops out at the rev limit at the road speed its ratio and the rear tyre give
  assert.equal(rp.top.length,r.gears);
  for(let k=1;k<rp.top.length;k++)assert.ok(rp.top[k]>rp.top[k-1]);
  if(r.ratios){
   const tyre=wheelRadius(r.tyres.rear,r.tyres.rimR);
   r.ratios.gears.forEach((g,k)=>assert.ok(Math.abs(rp.top[k]-r.est.redline/60*2*Math.PI*tyre/(g*r.ratios.final))<1e-6));
  }
  // top gear still has revs to spare at the published top speed (the car is not rev-limited short of it)
  assert.ok(rp.top.at(-1)>=rp.vmax*.995,r.key+' top gear '+rp.top.at(-1)*3.6);
  // the drag area this gives is a road car's (Cd x frontal area, plus the AMG's wing)
  // (the Demon's claimed top speed leaves over a square metre to its scoop, flares and drag tyres; the Bronco is as tall as it is wide, the Rockster taller; the Charger and the Typhoon ran out of revs, not of power; the lifted pick-up stands as tall)
  // (and the GT40 is a racing car barely a metre high, the Jesko shaped for nothing but top speed, the McLaren F1 small and smooth; the Barracuda, the van and the two muscle cars of 2024 ran out of revs too, and the G 63 and the Raptor are held to their limits by their makers)
  assert.ok(r.id>=901?rp.cda>.35&&rp.cda<({hiway:4.6,convoy:3.1,thunder:3.7,coe50:3.4,'100-29213-coe-box':3.8,'100-29361-coe-flatbed':3.4,'employee-2000-00003':3.1,'employee-1999-00002':3.0,'vintage-6453-hk-green':6,'vintage-6452-hk-copper':7,'vintage-6454-hk-red':6.5,'vintage-6455-hk-blue':7,'vintage-6194-hk-white':7,'vintage-6468-hk-yellow':4.0,'vintage-6018-hk-white-racing-fuel':6,'vintage-6019-hk-red-team-trailer':7,'vintage-6192-hk-light-green':6}[like(r)]||2.8):rp.cda>({gt40:.54,jesko:.48,mcf1:.47}[r.key]||.55)&&rp.cda<(({oxbow:3.6,demon:1.2,tbucket:2.7,watson:2.4,deora:2.6,wagoneer:2.9,blazer70:2.4,truck56:2.2,caddyfc:2.4,challfc:1.9,chevelle69:2.2,challenger70:2.2,charger70:2.5,svo84:2.2,wagon510:1.9,power70:3.1,kafer:2.2,koolkombi:2.0,turbinetime:3.7,deville63:2.6,nomad57:2.2,chevy55:2.2,regal87:1.9,escalade:3.4,londoncab:2.3,aok:2.7,pickup29:3.0,goldenarrow:1.05,sentinel:1.9,patriot:1.6,bronco:1.7,rockster:2,sr5:1.6,ss454:1.5,typhoon:1.7,brookwood:1.75,charger:1.9,cuda:1.7,tradesman:2.2,g63:1.9,ss69:1.7,boss302:1.4,impala:1.95,monte:1.35,c10:2.3,w200:2.7,wagon:2.1,lincoln:2.15,kawabug:1.6,snova:1.4,camaro67:1.6,vette:1.4,bosshoss:1.7,willys:1.4,ford32:1.4,delivery:1.7,fleetside:2.1,hauler:1.4,grosser:1.6,bird57:1.9,milkvan:2.4,hiway:4.6,towncar:2.3,busted:3.2,bandit:2.1,hotheap:2.6,coe50:3.4,camarofc:1.9,bigf1:5.5,olds442:1.9,dart68:1.9,ssexpress:2.0,gtowagon:2.0,chevy57:2.6,vicky32:2.6,coupe36:2.4,olds67:2.2,chargerfc:1.9,showoff:2.2,wrecker:3.4,surfpickup:1.9,bajabruiser:1.9,ttotaller:2.6,ambulance:2.5,goat73:3.1,rodger:2.6,pinto:2.6,turbine:2.9,icet:2.4,supervan:2.6,mixer:7,jcar:1.6,larger:3.0,buick57:3.4,cord:3.4,cougar68:2.8,chevy56:2.6,rocketbye:3.0,vette62:1.8,superbee:2.2,monte70:2.4,gangster:2.4,vwfast:1.6,gremlin:2.6,falcon64:2.3,nomad:3.0,dbldemon:2.6,scoolbus:5.0,funnymoney:5.0,goat67:2.2,redbaron:2.6,sugarcad:2.4,pitcrew:2.0,tribaby:1.7,duster:2.2,camino80:2.3,bonerod:2.6,camaro70:2.2,decovan:2.4,eldo59:2.4,coe38:4.2,weevil:2.8,nitty:2.2,openfire:2.6,chief:2.2,towtruck:3.3,racetruck:2.8,ramptruck:3.4,vendtruck:3.8,signtruck:4.3,goat69:2.2,hotbird:2.2,samba:3.2,mustang65:2.1,bird69:2.2,torino70:2.2,sandcrab:1.4,ghia:2.0,whipcream:1.8,nomad56:2.6,flashsider:2.6,purple:2.6,amazoom:2.6,whip2:1.8,runner70:2.2,superbird:2.0,gt350:2.1,camino68:2.2,sled49:2.4,byefocal:2.2,motorhome:3.0,beachtoo:1.7,coach63:2.0,woody37:1.9,merc51:1.6,nova68:1.8,buick50:1.9,barracudafc:1.9,imp70:2.6,bugopen:2.2,sofine51:1.9,deora2:1.6,deliv34:1.9,vette65:1.6,charger67:2.2,vette63:1.6,window34:1.9,blown34:1.6,coupe40:1.9,bajavan:2.9,packard:2.4,charger71:2.0,panel56:3.0,woody40:3.4,bajabug:2.2,swoop:1.6,hypermite:3.6,apache58:2.4,shoebox:2.1,eviltwin:2.6,surfcrate:2.6,twinmill:2.9,muttmobile:2.8,ssexpress:2.0,dart68:1.9,ssexpress:2.0,bigf1:5.5,eldorado:2.1,mb44:2.6,thunder:3.7,longgone:3.7,convoy:3.1,dairy:1.7,fury58:1.9,elcamino:1.9,airflow:1.9,greenwood:1.9,haulflame:2.8,dodge330:1.9,silverado:4.6,bucket:1.9,maxitaxi:2.1,rocketoil:3.1,customamx:1.9,firebirdfc:1.9,galaxie:1.9,mustang69:1.9,mustang92:1.9,k917:1.9,dragbug:1.9,honkytonk:1.9,passion:1.9,mark3:1.9,otto:1.9,vision:1.9,dumper:6,woody31:2.9,gtx71:1.9,irocz:1.9,cyclone65:1.4,dragger:1.9,dmc:1.9,mightymav:1.9,panel55:1.9,mobster:2.7,dragtruck:2.7,dodgevan:2.2,maverick:1.9,hornet:1.9,merc:2.1,tvbat:2.2,mustang67:1.9,steampunk:4.1,customvw:1.9,texas:4.6,tbird:2.1,cougar:1.9,silhouette:1.9,cheetah:1.9,firebird:1.9,barracuda:1.9,kingkuda:1.9,heavychevy:1.9,tntbird:2.0,lightfire:1.9,torino:1.9,goat64:1.9,champ63:1.9,gmc64:2.2,cabbin:3.1,raptor:3.7})[like(r)]||1.05),r.key+' CdA '+rp.cda);
 }
 // published ratios where they exist: AMG seven, quattro and 22B five; the F40's, the race 510's and the Countach's are spaced
 assert.deepEqual(ROAD_TEAMS.filter(t=>!t.road.ratios&&!t.road.key.startsWith('nft-')&&!t.road.key.startsWith('id-')&&!['100% 限定','展会限定','Elite 64 限定','Designer 联名','Vintage 经典红线','员工限定'].includes(t.road.series)).map(t=>t.road.key),['f40','d510','countach','s1','k720','j2000','f100','javelin','fleetline','bronco','huayra','p312','rockster','nova','p959','ht','p4','supra','itr','e36','etype','e46','gt40','charger','cobrar','typhoon','ss454','sr5','brookwood','miura','fox93','cuda','tradesman','jesko','mcf1','g63','monte','w200','wagon','lincoln','kawabug','mangusta','snova','vette','bosshoss','willys','ford32','delivery','hauler','grosser','eldorado','raptor','mb44','thunder','tvbat','mustang67','steampunk','customvw','texas','tbird','cougar','silhouette','cheetah','firebird','barracuda','kingkuda','heavychevy','cabbin','tntbird','lightfire','torino','goat64','champ63','gmc64','longgone','convoy','dairy','fury58','elcamino','airflow','greenwood','haulflame','dodge330','silverado','bucket','maxitaxi','rocketoil','customamx','firebirdfc','galaxie','mustang69','mustang92','k917','dragbug','honkytonk','passion','mark3','otto','vision','dumper','maverick','hornet','merc','woody31','gtx71','irocz','dragger','dmc','mightymav','panel55','dodgevan','mobster','dragtruck','bird57','milkvan','hiway','mini01','towncar','busted','bandit','hotheap','coe50','camarofc','bigf1','olds442','dart68','ssexpress','gtowagon','chevy57','vicky32','coupe36','olds67','chargerfc','showoff','wrecker','surfpickup','bajabruiser','ttotaller','ambulance','noodlist','goat73','rodger','pinto','turbine','icet','supervan','mixer','jcar','larger','buick57','cord','cougar68','chevy56','rocketbye','vette62','superbee','monte70','gangster','vwfast','gremlin','falcon64','nomad','dbldemon','scoolbus','funnymoney','goat67','redbaron','sugarcad','pitcrew','tribaby','duster','camino80','bonerod','camaro70','decovan','eldo59','coe38','weevil','nitty','openfire','chief','towtruck','racetruck','ramptruck','vendtruck','signtruck','goat69','hotbird','samba','mustang65','bird69','torino70','sandcrab','ghia','whipcream','nomad56','flashsider','purple','amazoom','whip2','runner70','superbird','gt350','camino68','sled49','byefocal','motorhome','beachtoo','coach63','woody37','merc51','nova68','buick50','barracudafc','imp70','bugopen','sofine51','deora2','deliv34','vette65','charger67','vette63','window34','blown34','coupe40','bajavan','packard','charger71','panel56','woody40','bajabug','swoop','hypermite','apache58','shoebox','eviltwin','surfcrate','twinmill','muttmobile','tbucket','watson','deora','wagoneer','blazer70','truck56','caddyfc','challfc','chevelle69','challenger70','charger70','svo84','wagon510','power70','kafer','koolkombi','turbinetime','deville63','nomad57','chevy55','regal87','escalade','londoncab','aok','pickup29','goldenarrow','sentinel','patriot','oxbow','veneno-nft']);
});
test('turbo lag: off boost only part of the power, and the older turbos take longer to build boost',()=>{
 const regain=t=>{
  const rp=t.road.phys,c={v:rp.top[2]*.6,gear:3,shift:0,rpm:0,boost:1};
  const full=roadDrive(rp,{...c},c.v,1/240,1);
  for(let i=0;i<240*2;i++)roadDrive(rp,c,c.v,1/240,0);   // two seconds off the throttle
  const off=roadDrive(rp,{...c},c.v,0,1);
  let s=0;while(roadDrive(rp,c,c.v,1/240,1)<full*.9&&s<5)s+=1/240;
  return {off:off/full,s};
 };
 const [f40,qua,b22,amg]=ROAD_TEAMS.map(regain);
 for(const [t,x] of [[ROAD_TEAMS[0],f40],[ROAD_TEAMS[1],qua],[ROAD_TEAMS[2],b22],[ROAD_TEAMS[3],amg]])
  assert.ok(Math.abs(x.off-t.road.est.lag)<.02,t.road.key+' off boost '+x.off);
 assert.ok(qua.s>f40.s&&f40.s>b22.s&&b22.s>amg.s,'quattro '+qua.s+' F40 '+f40.s+' 22B '+b22.s+' AMG '+amg.s);
 assert.ok(amg.s<.4&&qua.s>.8);
 // a manual gearchange (foot off the throttle) lets some boost go; the AMG's twin-clutch box keeps it
 const shift=t=>{const rp=t.road.phys,c={v:rp.top[2]*1.001,gear:3,shift:0,rpm:0,boost:1};roadDrive(rp,c,c.v,1/240,1);
  assert.equal(c.gear,4);while(c.shift>0)roadDrive(rp,c,c.v,1/240,1);return c.boost;};
 assert.ok(shift(ROAD_TEAMS[0])<.8&&shift(ROAD_TEAMS[3])>.98);
});
test('balance at the limit from the drivetrain and the weight on the front axle',()=>{
 const [f40,qua,b22,amg]=ROAD_TEAMS.map(t=>t.road.phys);
 assert.ok(qua.push>1&&b22.push>1&&f40.push<1&&amg.push<1,'the nose-heavy four-wheel-drive cars run wide');
 assert.ok(f40.kick===1&&amg.kick===1&&qua.kick<.5&&b22.kick<.5,'the rear-driven cars step out under power');
 assert.ok(f40.kickV>qua.kickV);
 assert.ok(f40.lift>amg.lift&&amg.lift>0&&qua.lift===0&&b22.lift===0,'the mid-engined F40 tucks in most on a lift');
 for(const t of ROAD_TEAMS)assert.equal(t.road.phys.drive,t.road.drive);
});
function lap(track,team){
 const g=makeRace(track,team,{mode:'trial'});g.count=0;const inp={steer:0};
 while(!g.done&&g.t<400)step(g,inp);
 return g;
}
test('every road car laps Monza and Spa (with its hills) on its own power, much slower than an F1 car',()=>{
 for(const track of [monza,spa]){
  const f1=lap(track,TEAMS[0]).t;
  for(const t of ROAD_TEAMS){
   const g=lap(track,t);
   assert.ok(g.done,t.road.key+' finished');
   assert.ok(g.t>f1*1.25&&g.t<f1*(t.road.id>=901?3.7:['wagon','kawabug','mb44','londoncab'].includes(t.road.key)?3.4:['sr5','tradesman','monte','w200','thunder','steampunk','texas','bajavan','silverado','cabbin','longgone','convoy','rocketoil','dumper','hornet','merc','panel55','dodgevan','samba','motorhome','coach63','woody37','buick50','deliv34','sofine51','bugopen','hiway','coe38','towncar','packard','bajabug','bigf1','mixer','deora','wagoneer','power70'].includes(t.road.key)?2.6:2.2),t.road.key+' lap '+g.t+' vs F1 '+f1);
   assert.ok(g.t<roadProfile(track,t.road.phys).ideal*1.06,'close to its own ideal lap');
   // The low-powered DS 23 reaches its documented flat-road top speed in the separate power test;
   // over Spa's uphill straight it reaches ~161.6 km/h, and must still match its ideal lap.
   // The original Silver Shadow has a 2,050 kg sedan's three-speed
   // drivetrain. It hits 166 km/h at Monza and 161 up Spa's incline;
   // its flat-road 185 km/h and ideal lap are independently validated.
   const speedFraction=track===spa?(t.road.key==='vintage-6276-hk-aqua-black'?.86:t.road.key==='designer-jgl48'?.87:.88):.88;
   assert.ok(g.vtop*3.6>Math.min(165,t.road.vmax*speedFraction)&&g.vtop*3.6<=t.road.vmax+2,t.road.key+' top '+g.vtop*3.6);
   assert.equal(g.ers,0);assert.equal(g.fuel,0);assert.equal(g.aero,false);assert.equal(g.wear,0);
   assert.ok(g.gear>=1&&g.gear<=t.road.gears);
  }
 }
 // The quicker road car is the quicker one everywhere (AMG > F40 > 22B > quattro).
 const order=ROAD_TEAMS.map(t=>roadProfile(spa,t.road.phys).ideal);
 assert.ok(order[3]<order[0]&&order[0]<order[2]&&order[2]<order[1]);
});
test('a road car driven in a race: measured 0–100 from the launch close to official, no pit stop, no hybrid',()=>{
 for(const t of [ROAD_TEAMS[0],ROAD_TEAMS[3]]){
  const g=makeRace(monza,t,{mode:'race',laps:1,grid:1,seed:3});const inp={steer:0,launch:false};
  while(!g.done&&g.t<300){inp.launch=g.count<=0;step(g,inp);}
  assert.ok(g.done);
  assert.ok(Math.abs(g.t100-t.road.zero100)<.25,t.road.key+' measured 0–100 '+g.t100);
  assert.equal(g.stops,0);assert.equal(g.ers,0);assert.equal(g.penalty,0);
  assert.equal(pitOpen(g),false);
 }
});
test('guests take F1 places, race to the flag and are classified; a road car cannot pit or be added twice',()=>{
 const me=TEAMS[2],guests=[ROAD_TEAMS[0],ROAD_TEAMS[3]];
 const g=makeRace(monza,me,{mode:'race',laps:4,guests,seed:7});
 assert.equal(g.players.length,7);
 const teams=g.players.map(a=>a.team);
 assert.ok(guests.every(x=>teams.includes(x)));
 assert.equal(teams.filter(x=>x.road).length,2);
 assert.ok(!teams.includes(me));
 // Road cars qualify by their own pace: at the back of the grid.
 assert.ok(g.players.filter(a=>a.team.road).every(a=>g.players.filter(b=>!b.team.road).every(b=>b.gridS>=a.gridS)));
 const inp={steer:0,launch:false};
 while(!g.done&&g.t<900){inp.launch=g.count<=0;step(g,inp);}
 assert.ok(g.done);
 runOut(g);
 const rows=standings(g);
 assert.equal(rows.length,8);
 for(const r of rows)assert.ok(Number.isFinite(r.total),r.team.name);
 const road=rows.filter(r=>r.team.road);
 assert.ok(road.every(r=>r.stops===0&&!r.rule&&r.penalty===0),'no stops, and the two-compound rule is for F1 cars');
 assert.ok(road.every(r=>rows.indexOf(r)>rows.findIndex(x=>x.player)),'F1 player ahead of the road cars');
 assert.match(compare(g,rows),/名车最快圈 \d:\d\d\.\d{3}（AMG GT BS）/);
 const p=makeRace(monza,ROAD_TEAMS[1],{mode:'race',guests:[ROAD_TEAMS[1]]});
 assert.ok(p.players.every(a=>!a.team.road),'own car is not added twice');
 assert.equal(requestPit(p,'H'),false);
 assert.equal(makeRace(monza,me,{mode:'race',guests:ROAD_TEAMS.concat(ROAD_TEAMS)}).players.filter(a=>a.team.road).length,Math.min(7,ROAD_TEAMS.length));
 assert.equal(makeRace(monza,me,{mode:'trial',guests}).players.length,0,'no guests in a time trial');
});
test('guest chips: bounded page, seven places and only real rivals lit',()=>{
 const el=()=>({hidden:false,dataset:{},style:{},attrs:{},kids:[],append(...k){this.kids.push(...k);},replaceChildren(...k){this.kids=k;},setAttribute(k,v){this.attrs[k]=v;}});
 const was=globalThis.document;globalThis.document={createElement:el};
 const all=e=>e.kids.flatMap(k=>typeof k==='object'?[k,...all(k)]:[]);
 try{
  const many=Array.from({length:1100},(_,i)=>({id:2000+i,name:'Model '+i,road:{key:'h100-'+i,name:'Model '+i,short:'Model '+i,series:'100% 限定',physicalSku:'SKU'+i,hundredReleaseYear:1997+(i%12),paint:'#fff'}}));
  const catalog=makeGarageCatalog(many),selection=new Set();
  let me=TEAMS[0];const box=el(),sync=guestPicker(box,()=>me,{catalog,selection}),chips=()=>all(box).filter(k=>k.dataset.key),lit=()=>chips().filter(b=>b.attrs['aria-pressed']==='true');
  const more=all(box).find(k=>k.className==='guest guests-more'),search=all(box).find(k=>k.attrs['aria-label']==='搜索同场名车'),next=all(box).find(k=>k.attrs['aria-label']==='同场名车下一页');
  assert.equal(chips().length,5,'only the folded visible cars are mounted');
  more.onclick();assert.equal(chips().length,24,'bounded page of 1100 cars');assert.equal(more.attrs['aria-expanded'],'true');
  next.onclick();assert.ok(chips().every(b=>Number(b.dataset.key.split('-')[1])>=0));assert.equal(chips().length,24);
  for(let i=0;i<7;i++)chips().find(b=>b.attrs['aria-pressed']!=='true'&&!b.disabled).onclick();
  assert.equal(rivalCars(catalog,selection,me).length,7);assert.equal(lit().length,7);
  const remaining=chips().find(b=>b.attrs['aria-pressed']==='false');assert.ok(remaining.disabled);
  search.value='SKU1099';search.oninput();assert.equal(chips().length,8,'seven pinned choices and one matching result');
  assert.ok(chips().some(b=>b.dataset.key==='h100-1099'));assert.equal(lit().length,7);
  lit()[0].onclick();const target=chips().find(b=>b.dataset.key==='h100-1099');assert.equal(target.disabled,false);target.onclick();
  assert.equal(lit().length,7);assert.ok(rivalCars(catalog,selection,me).some(t=>t.id===3099));
  more.onclick();assert.equal(lit().length,7);assert.ok(chips().length<=12);
  me=many[1099];sync();const own=chips().find(b=>b.dataset.key===me.road.key);assert.ok(own.disabled&&own.attrs['aria-pressed']==='false');assert.equal(rivalCars(catalog,selection,me).length,6);
  // The driver's old selection may be retained while another rival fills its
  // place; switching driver never lights eight cars, and the waiting one can
  // be removed instead of a hidden, permanently stuck selection.
  more.onclick();search.value='SKU1098';search.oninput();chips().find(b=>b.dataset.key==='h100-1098').onclick();
  assert.equal(selection.size,8);me=TEAMS[0];sync();assert.equal(lit().length,7);const waiting=chips().find(b=>b.title.includes('保留但'));assert.ok(waiting&&!waiting.disabled);waiting.onclick();assert.equal(selection.size,7);
  search.value='not in catalog';search.oninput();assert.equal(lit().length,7);
  assert.equal(seriesOf(many[0]),'hundred');assert.ok(matchesCatalog(catalog.entries[1099].text,'ＳＫＵ１０９９ 100%'));assert.equal(catalog.entries.length,1100);
 }finally{globalThis.document=was;}
});
test('road car off the track: gravel slows it, reverse gear backs it out, the marshals put it back',()=>{
 const g=makeRace(monza,ROAD_TEAMS[2],{mode:'race',laps:2,grid:1,seed:2});const inp={steer:0,launch:false};
 while(g.t<6){inp.launch=g.count<=0;step(g,inp);}
 // Steer hard right into the run-off until the car is stuck or stopped.
 let t=0;inp.steer=1;while(t<12&&!(g.off&&g.v<3)){step(g,inp);t+=1/120;}
 assert.ok(g.off||g.wall,'left the road');
 inp.steer=0;inp.brake=1;inp.throttle=0;for(let i=0;i<240;i++)step(g,inp);
 assert.equal(g.rgear,true,'reverse engaged');
 for(let i=0;i<120;i++)step(g,inp);assert.ok(g.rev,'rolling backwards');
 // Wait for the recovery offer and take it.
 inp.brake=0;inp.throttle=null;for(let i=0;i<120*5&&!g.recover;i++)step(g,{steer:0});
 if(g.recover){step(g,{recover:true});assert.ok(!g.off);}
});
function box(v,skip){
 const lo=[1e9,1e9,1e9],hi=[-1e9,-1e9,-1e9];
 for(let k=0;k<v.length;k+=STRIDE){if(skip&&skip(v,k))continue;for(let a=0;a<3;a++){lo[a]=Math.min(lo[a],v[k+a]);hi[a]=Math.max(hi[a],v[k+a]);}}
 return [lo,hi];
}
test('road car meshes: valid, real length/width/height/wheelbase, symmetric, wheels flagged, five detail levels',()=>{
 for(const c of ROAD_TEAMS.map(t=>t.road)){
  for(const k of ['paint','trim','wheel'])assert.match(c[k],/^#[0-9a-f]{6}$/,c.key+' '+k);
  const m=[2,1,0,-1].map(d=>buildRoadCar(c,d));
  const close=buildRoadCar(c,3);
  assert.ok(close.i.length>m[0].i.length&&close.i.length/3<=(c.open&&c.key!=='mustang'?80000:67000)&&close.v.length/STRIDE<(c.open&&c.key!=='mustang'?52000:45000),c.key+' studio mesh budget');
  for(const {v,i} of [close,...m]){
   assert.equal(v.length%STRIDE,0);assert.equal(i.length%3,0);
   const n=v.length/STRIDE;for(const x of i)assert.ok(x<n);for(const x of v)assert.ok(Number.isFinite(x));
   for(let k=0;k<n;k++){const o=k*STRIDE+3;assert.ok(Math.abs(Math.hypot(v[o],v[o+1],v[o+2])-1)<1e-3,'unit normals');}
  }
  assert.ok(m[0].i.length>m[1].i.length&&m[1].i.length>m[2].i.length*1.5&&m[2].i.length>m[3].i.length,'detail levels get lighter');
  assert.ok(m[0].i.length/3<=32000&&m[0].v.length/STRIDE<=22000,c.key+' close mesh budget');
  assert.ok(m[1].i.length/3<12000,c.key+' race LOD triangle budget '+m[1].i.length/3);
  const [flo,fhi]=box(m[3].v);assert.ok(Math.abs((fhi[0]-flo[0])-c.dims.width)<.08,c.key+' width '+(fhi[0]-flo[0]));
  for(const mesh of [close,...m.slice(0,2)]){
   const [lo,hi]=box(mesh.v); // (the knobbly treads of the Rockster, the G 63 and the Hummers bite into the ground)
   if(c.id===6067)assert.ok(hi[0]+lo[0]<-.035&&hi[0]+lo[0]>-.075,c.key+' documented original left-side black ladder');else if(c.id===6108)assert.ok(hi[0]+lo[0]>.010&&hi[0]+lo[0]<.055,c.key+' original asymmetric passenger door handle');else assert.ok(Math.abs(hi[0]+lo[0])<.01,c.key+' symmetric');
   // Fixed physical accessories (HHG50 surfboard/flag) extend beyond the road-car body;
   // validate their documented display bounding box separately from the vehicle specification.
   assert.ok(Math.abs((hi[2]-lo[2])-(c.studioLength??c.dims.length))<.06,c.key+' length '+(hi[2]-lo[2]));
   assert.ok(lo[1]>=(['rockster','g63','w200','wagon','raptor','mb44','thunder','steampunk','texas','bajabug','100-b2256-silver-blue','100-b2256-white-red','silverado','cabbin','100-26796','100-56577-orange','100-56577-silver'].includes(c.key)?-.013:-.001)&&Math.abs(hi[1]-(c.studioHeight??c.dims.height))<.08,c.key+' height '+hi[1]);
   let f=0,r=0,fz=0,rz=0,spokes=0,blur=0;
   for(let k=0;k<mesh.v.length;k+=STRIDE){
    const w=mesh.v[k+16],raw=Math.floor(w+1e-4),id=raw===41&&[6067,6068,6108].includes(c.id)?1:raw===50&&[6090,6102].includes(c.id)?2:raw,sub=Math.round((w-raw)*10)%5; // (+.5: a wheel of the truck that twists)
    if(id===2){f++;fz+=mesh.v[k+2];}if(id===1){r++;rz+=mesh.v[k+2];}
    if(id===1||id===2){if(sub===1)spokes++;if(sub===2)blur++;}
   }
   assert.ok(f>200&&r>200,c.key+' wheels');
   assert.ok(spokes>0&&blur>0,c.key+' spokes give way to a blur disc');
   // (Open Fire's front axles are a pair: their mean stands .45 behind the first)
   assert.ok(Math.abs((rz/r-fz/f)-c.dims.wheelbase+(c.key==='openfire'?.45:0))<.03,c.key+' wheelbase '+(rz/r-fz/f));
   const kinds=new Set();for(let k=9;k<mesh.v.length;k+=STRIDE)kinds.add(mesh.v[k]);
   // The 1934 Bugatti Type 59 HNJ62 physical edition has no road headlamps or tail lamps.
   // The original US 6215 Corvette has unpainted zinc cast tail lamps, not red luminous lenses.
   // Pro Mod 54528, Top Fuel Firebird 54533 and exact Go-Mad/Mongoose 54507/54543 physical shells (and 53543 Hard Knocks with nine dark rear holes) have no painted conventional tail lamps.
   for(const k of [K.COLOR,...([2019,2495,5015,5016,5018,5019,5020,5021,6091,6097,6104,6105,6113,6115].includes(c.id)?[]:[K.GLASS]),K.RUBBER,K.METAL,...([2217,2226,2230,2235,2244,2384,2397,2398,2467,2493,2495,2496,4019,5015,5016,5018,5019,5020,5021,6004,6020,6021,6022,6023,6024,6025,6026,6027,6040,6045,6046,6047,6048,6049,6050,6051,6052,6053,6054,6055,6056,6057,6058,6059,6060,6061,6062,6063,6064,6065,6066,6067,6068,6069,6070,6072,6073,6074,6075,6076,6077,6078,6079,6080,6081,6082,6083,6084,6085,6086,6087,6088,6089,6090,6091,6092,6093,6094,6095,6096,6097,6098,6099,6100,6101,6102,6103,6104,6105,6106,6107,6108,6109,6110,6111,6112,6113,6114,6115,6116,6117,6118].includes(c.id)?[]:[K.LIGHT])])assert.ok(kinds.has(k),c.key+' material '+k);
   if([2019,2495,5015,5016,5018,5019,5020,5021,6091,6097,6104,6105].includes(c.id))assert.ok(!kinds.has(K.GLASS),'documented bare or opaque castings have no glass');
   if([2226,2230,2235,2244,2384,2397,2398,2467,2493,2495,2496,4019,5015,5016,5018,5019,5020,5021,6004,6020,6021,6022,6023,6024,6025,6026,6027,6040,6045,6046,6047,6048,6049,6050,6051,6052,6053,6054,6055,6056,6057,6058,6059,6060,6061,6062,6063,6064,6065,6066,6067,6068,6069,6070,6072,6073,6074,6075,6076,6077,6078,6079,6080,6081,6082,6083,6084,6085,6086,6087,6088,6089,6090,6091,6092,6093,6094,6095,6096,6097,6098,6099,6100,6101,6102,6103,6104,6105,6106,6107,6108,6109,6110,6111,6112,6113,6114,6115,6116,6117,6118].includes(c.id))assert.ok(!kinds.has(K.LIGHT),c.key+' no fictitious road lamps');
   assert.ok(![K.PAINT,K.ACCENT,K.POD,K.REAR,K.FRONT,K.COVER,K.HELMET,K.SCREEN].some(k=>kinds.has(k)),'no F1 livery materials');
   const eye=roadEye(c);assert.ok(eye[1]>.8&&eye[1]<c.dims.height+.1&&eye[2]>lo[2]&&eye[2]<hi[2]);
  }
 }
});
test('Code Red: two wheel sets, a hinged lid over a real bay, and no hinge on lower LODs',()=>{
 const spec=ROAD_CARS.find(c=>c.key==='mustang');
 const {S,z0,rF,rR,WB}=roadGeometry(spec);
 // From the side, the RLC tyres span just over a quarter of the wheelbase.
 for(const r of [rF,rR])assert.ok(2*r/WB>.26&&2*r/WB<.29);
 const spokes=[];
 for(const slate of [false,true]){
  const {v,i}=buildRoadCar(spec,3,slate);
  assert.ok(v.length/STRIDE<45000&&i.length<=67000*3);
  let moving=0,wheel=0,engine=0;
  for(let k=0;k<v.length;k+=STRIDE){
   const flag=v[k+16],z=v[k+2]-z0,y=v[k+1];
   if(Math.abs(flag-2.1)<.001)wheel++;
   if(flag===7.5){
    moving++;
    assert.ok(Math.abs(v[k+15]-z0-S.hood.end)<1e-5);
    assert.ok(v[k+13]===0);
    assert.ok(z>S.hood.start-.02&&z<S.hood.end+.02);
   }else if(Math.abs(v[k])<.43&&z>.42&&z<1.38&&y>.58){
    // No closed deck can overlap the engine when the other triangles lift.
    assert.ok(y<.89,'fixed part above the bay');
    if(v[k+9]===K.METAL)engine++;
   }
  }
  assert.ok(moving>900&&engine>200);
  spokes.push(wheel);
  for(let p=0;p<i.length;p+=3){
   const hinged=j=>v[i[p+j]*STRIDE+16]===7.5;
   // A missing flank index used to turn into vertex zero on upload, pulling
   // triangles across the wheelbase even though every index was in range.
   for(let j=0;j<3;j++){
    const a=i[p+j]*STRIDE,b=i[p+(j+1)%3]*STRIDE;
    assert.ok(Math.abs(v[a+2]-v[b+2])<spec.dims.wheelbase*.65,'no face bridges distant body sections');
   }
   assert.ok(hinged(0)===hinged(1)&&hinged(1)===hinged(2),'hinge never stretches a face');
  }
  for(const d of [-1,0,1,2]){
   const mesh=buildRoadCar(spec,d,slate);
   for(let k=16;k<mesh.v.length;k+=STRIDE)assert.notEqual(mesh.v[k],7.5);
  }
 }
 assert.ok(spokes[0]>spokes[1]);
 const g=makeRace(monza,ROAD_TEAMS.find(t=>t.road.key==='mustang'),{mode:'race'});
 assert.doesNotMatch(compare(g,[]),/官方/);
});

test('RLC cars: bonnets, doors and bodies come away whole, over something modelled behind them',()=>{
 assert.deepEqual(ROAD_CARS.filter(c=>c.open&&!['100% 限定','本站原创','展会限定','Elite 64 限定','Designer 联名','Vintage 经典红线','员工限定'].includes(c.series)).map(c=>c.key),ROAD_CARS.filter(c=>c.rlc).map(c=>c.key));
 // The hinge of each car (shaders.js: 7 across the car, 8 upright, 9 lengthwise, 12 across but standing off the car, 14 straight up, 18 the leaves of a bonnet that folds along its middle) and a box [x, y, d] low, high
 // in which the open car must show parts that stay behind.
 const axis={rwb:7,r34:7,gasser:8,d510:7,countach:7,sl300:9,dragbus:7,s2000:7,e30:8,nsx:7,golf:7,r32:7,z240:7,targa:7,s1:7,k720:7,j2000:7,demon:7,f100:7,cobra:7,javelin:8,fleetline:7,bronco:8,huayra:7,p312:7,rockster:7,nova:7,p959:7,ht:7,fd:7,f499:7,p4:7,supra:7,itr:7,e36:7,etype:7,e46:7,gt40:7,charger:7,cobrar:7,typhoon:7,ss454:7,sr5:7,brookwood:7,miura:7,fox93:7,cuda:7,tradesman:8,jesko:12,mcf1:13,ss69:7,boss302:7,g63:7,impala:7,monte:7,c10:14,w200:7,wagon:18,lincoln:8,kawabug:7,s964:7,mangusta:9,snova:8,camaro67:7,vette:7,bosshoss:8,willys:7,ford32:8,delivery:8,fleetside:7,hauler:8,grosser:8,eldorado:7,mb44:10,thunder:10,tvbat:7,mustang67:7,steampunk:10,customvw:10,texas:7,tbird:7,cougar:7,silhouette:7,cheetah:7,firebird:7,barracuda:7,kingkuda:8,heavychevy:8,tntbird:8,lightfire:8,torino:8,goat64:8,champ63:8,gmc64:7,gt293:7,longgone:7,convoy:7,dairy:7,fury58:8,elcamino:8,airflow:7,greenwood:7,haulflame:7,dodge330:8,silverado:7,bucket:8,maxitaxi:8,rocketoil:7,customamx:7,firebirdfc:7,galaxie:7,mustang69:7,mustang92:7,k917:7,dragbug:10,honkytonk:7,passion:7,mark3:7,otto:7,vision:7,dumper:7,maverick:7,hornet:7,merc:7,woody31:7,gtx71:7,irocz:7,cyclone65:8,dragger:8,dmc:9,mightymav:7,panel55:7,dodgevan:8,mobster:7,dragtruck:7,bird57:7,milkvan:8,hiway:8,mini01:7,towncar:9,busted:7,bandit:7,hotheap:7,coe50:7,camarofc:7,bigf1:7,olds442:7,dart68:7,ssexpress:7,gtowagon:7,chevy57:7,vicky32:7,coupe36:7,olds67:7,chargerfc:7,showoff:8,wrecker:10,surfpickup:7,bajabruiser:8,ttotaller:7,ambulance:7,noodlist:7,goat73:7,rodger:8,pinto:8,turbine:7,icet:7,supervan:8,mixer:7,jcar:1.6,larger:3.0,buick57:3.4,cord:3.4,cougar68:2.8,chevy56:2.6,rocketbye:3.0,vette62:1.8,superbee:2.2,monte70:2.4,gangster:2.4,vwfast:1.6,gremlin:2.6,falcon64:2.3,nomad:3.0,dbldemon:2.6,scoolbus:5.0,funnymoney:5.0,goat67:2.2,redbaron:2.6,sugarcad:2.4,pitcrew:2.0,jcar:7,larger:8,buick57:7,cord:7,cougar68:7,chevy56:7,rocketbye:7,vette62:7,superbee:7,monte70:7,gangster:7,vwfast:7,gremlin:8,falcon64:7,nomad:7,dbldemon:7,scoolbus:7,funnymoney:7,goat67:7,redbaron:7,sugarcad:7,pitcrew:7,tribaby:7,duster:7,camino80:7,bonerod:7,camaro70:7,decovan:7,eldo59:7,coe38:8,weevil:10,nitty:8,openfire:8,chief:7,towtruck:7,racetruck:7,ramptruck:7,vendtruck:9,signtruck:7,goat69:7,hotbird:7,samba:8,mustang65:7,bird69:7,torino70:7,sandcrab:7,ghia:7,whipcream:7,nomad56:7,flashsider:8,purple:7,amazoom:7,whip2:7,runner70:7,superbird:7,gt350:7,camino68:7,sled49:7,byefocal:7,motorhome:8,beachtoo:7,coach63:7,woody37:7,merc51:7,nova68:7,buick50:7,barracudafc:7,imp70:7,bugopen:7,sofine51:7,deora2:7,deliv34:7,vette65:7,charger67:7,vette63:7,window34:7,blown34:8,coupe40:7,bajavan:8,packard:9,charger71:7,panel56:7,woody40:7,bajabug:10,swoop:7,hypermite:10,apache58:7,shoebox:7,eviltwin:7,surfcrate:7,twinmill:7,muttmobile:7,tbucket:7,watson:7,deora:7,wagoneer:7,blazer70:7,truck56:7,caddyfc:7,challfc:7,chevelle69:7,challenger70:7,charger70:7,svo84:7,wagon510:7,power70:7,kafer:7,koolkombi:7,turbinetime:7,deville63:7,nomad57:7,chevy55:7,regal87:7,escalade:7,londoncab:7,aok:7,pickup29:7,goldenarrow:7,sentinel:7,patriot:7,cabbin:7,raptor:7,f40:7,'22b':7};
 const under={rwb:[[-.4,.5,3.5],[.4,.8,4.05]],r34:[[-.4,.5,.3],[.4,.8,1.2]],gasser:[[-.7,.45,1.6],[.7,.9,2.6]],d510:[[-.4,.45,.3],[.4,.76,1.1]],
  countach:[[-.65,.18,1.5],[.65,.6,2.5]],sl300:[[-.58,.28,1.6],[.58,.7,2.6]],dragbus:[[-.5,.3,.6],[.5,1,3.6]],s2000:[[-.4,.4,.5],[.4,.78,1.25]],
  e30:[[-.66,.26,1.6],[.66,.95,2.5]],nsx:[[-.4,.5,2.93],[.4,.83,3.38]],golf:[[-.4,.4,.26],[.4,.78,.75]],
  r32:[[-.4,.5,.42],[.4,.76,1.1]],z240:[[-.38,.45,.45],[.38,.76,1.2]],targa:[[-.38,.42,3.3],[.38,.68,3.7]],
  s1:[[-.45,.5,.5],[.5,.8,1.25]],k720:[[-.6,.05,2.70],[.6,.65,4.45]],j2000:[[-.5,.12,.6],[.5,.65,1.4]],
  demon:[[-.5,.5,.4],[.5,.82,1.2]],f100:[[-.4,.45,.2],[.4,.78,1.1]],cobra:[[-.36,.45,.5],[.36,.8,1.35]],
  javelin:[[-.68,.6,1.7],[.68,1.15,2.7]],fleetline:[[-.5,.1,.3],[.5,.6,4.2]],bronco:[[-.7,.55,1.5],[.7,1.2,2.5]],
  huayra:[[-.4,.3,3.3],[.4,.75,4.2]],p312:[[-.4,.3,2.65],[.4,.7,3.7]],rockster:[[-.6,.7,2.4],[.6,1.2,3.6]],
  nova:[[-.5,.3,.3],[.5,.82,1.3]],p959:[[-.6,.48,3.45],[.6,.86,4.0]],ht:[[-.45,.4,.3],[.45,.74,1.0]],fd:[[-.5,.35,.2],[.5,.76,1.2]],f499:[[-.6,.12,3.0],[.6,.66,4.1]],p4:[[-.4,.3,2.6],[.4,.66,3.7]],
  supra:[[-.5,.45,.4],[.5,.78,1.4]],itr:[[-.5,.35,.25],[.5,.72,1.15]],e36:[[-.5,.42,.3],[.5,.76,1.1]],etype:[[-.35,.3,.6],[.35,.8,1.7]],e46:[[-.5,.42,.35],[.5,.76,1.15]],gt40:[[-.4,.3,2.65],[.4,.85,3.3]],charger:[[-.5,.42,.4],[.5,.78,1.3]],cobrar:[[-.5,.42,.4],[.5,.79,1.3]],
  typhoon:[[-.55,.45,.25],[.55,.88,.98]],ss454:[[-.65,.42,.25],[.65,.88,1.2]],sr5:[[-.62,.64,.15],[.62,1.08,.95]],brookwood:[[-.60,.35,.15],[.60,.85,1.08]],
  miura:[[-.5,.3,2.9],[.5,.75,3.9]],fox93:[[-.5,.42,.4],[.5,.76,1.2]],cuda:[[-.5,.42,.4],[.5,.80,1.25]],tradesman:[[-.88,.3,1.5],[.88,1.6,4.3]],jesko:[[-.6,.16,1.6],[.6,.7,2.6]],
  impala:[[-.5,.1,.3],[.5,.6,4.6]],monte:[[-.5,.1,.3],[.5,.6,4.6]],
  c10:[[-.60,.25,.3],[.60,.80,4.6]],w200:[[-.60,.9,.25],[.60,1.40,1.05]],wagon:[[-.27,1.04,.37],[.27,1.42,.95]],lincoln:[[-.84,.27,1.75],[.84,.83,3.55]],kawabug:[[-.31,.27,3.27],[.31,.68,3.50]],s964:[[-.45,.40,3.3],[.45,.80,3.8]],mangusta:[[-.40,.30,2.65],[.40,.83,3.6]],snova:[[-.60,.38,1.40],[.60,.95,2.75]],camaro67:[[-.60,.40,.3],[.60,.90,1.4]],vette:[[-.42,.32,.55],[.42,.76,1.5]],bosshoss:[[-.60,.31,1.70],[.60,.85,2.85]],willys:[[-.4,.5,.4],[.4,1.15,1.25]],ford32:[[-.5,.40,1.5],[.5,1.02,2.5]],delivery:[[-.70,.46,2.1],[.70,1.66,4.56]],fleetside:[[-.74,.50,2.85],[.74,.96,4.55]],hauler:[[-.70,.45,.40],[.70,1.10,1.60]],grosser:[[-.80,.25,1.60],[.80,.90,3.60]],eldorado:[[-.60,.42,.4],[.60,.92,1.5]],mb44:[[-.6,.9,1.1],[.6,2.1,2.7]],thunder:[[-.5,.5,.3],[.5,1.2,2.2]],mustang67:[[-.5,.42,.4],[.5,.82,1.2]],steampunk:[[-.30,1.10,3.1],[.30,1.90,5.5]],kingkuda:[[-.74,.30,1.50],[.74,.90,3.15]],tntbird:[[-.76,.32,1.64],[.76,.98,3.42]],towtruck:[],racetruck:[],ramptruck:[],vendtruck:[],signtruck:[],goat69:[],hotbird:[],samba:[],mustang65:[],bird69:[],torino70:[],sandcrab:[],ghia:[],whipcream:[],nomad56:[],flashsider:[],purple:[],amazoom:[],whip2:[],runner70:[],superbird:[],gt350:[],camino68:[],sled49:[],byefocal:[],motorhome:[],beachtoo:[],coach63:[],woody37:[],imp70:[[-.5,.33,1.6],[.5,1.0,3.3]],chevelle69:[[-.5,.40,.4],[.5,.85,1.35]],challenger70:[[-.5,.40,.4],[.5,.85,1.35]],charger70:[[-.5,.57,.4],[.5,1.02,1.35]],patriot:[[-.5,.40,.3],[.5,.86,1.40]],sentinel:[[-.55,.25,2.85],[.55,.86,4.15]],goldenarrow:[[-.62,.20,1.45],[.62,.86,3.05]],pickup29:[[-.56,.55,2.45],[.56,2.10,3.90]],aok:[[-.44,.55,1.9],[.44,1.30,3.30]],londoncab:[[-.45,.45,.3],[.45,1.02,1.35]],escalade:[[-.6,.70,.3],[.6,1.26,1.10]],regal87:[[-.5,.40,.4],[.5,.86,1.45]],chevy55:[[-.5,.40,.4],[.5,1.02,1.45]],nomad57:[[-.5,.40,.4],[.5,.86,1.60]],deville63:[[-.5,.40,.4],[.5,.86,1.60]],turbinetime:[[-.5,.5,.3],[.5,1.2,1.3]],koolkombi:[[-.6,.40,1.7],[.6,1.3,2.85]],kafer:[[-.31,.27,3.27],[.31,.68,3.50]],power70:[[-.55,.95,.3],[.55,1.60,1.30]],wagon510:[[-.5,.40,.3],[.5,.75,1.1]],svo84:[[-.5,.42,.4],[.5,.76,1.2]],challfc:[[-.4,.14,.9],[.4,.95,3.4]],caddyfc:[[-.4,.14,.9],[.4,.95,3.4]],truck56:[[-.45,.42,.3],[.45,1.14,1.18]],blazer70:[[-.55,.55,.3],[.55,1.20,1.25]],wagoneer:[[-.55,.85,.3],[.55,1.50,1.40]],deora:[[-.80,.44,.40],[.80,1.25,1.76]],watson:[[-.36,.25,.77],[.36,.80,1.74]],tbucket:[[-.46,.60,2.62],[.46,.90,3.06]],muttmobile:[[-.66,.50,2.3],[.66,1.20,3.8]],twinmill:[[-.60,.28,2.1],[.60,.90,3.1]],surfcrate:[[-.62,.15,1.9],[.62,.90,3.7]],eviltwin:[[-.55,.75,.3],[.55,1.85,.95]],shoebox:[[-.55,.45,.3],[.55,1.10,.90]],apache58:[[-.55,.45,.3],[.55,1.20,1.05]],hypermite:[[-.36,.30,.25],[.36,1.32,.93]],swoop:[[-.50,.42,3.35],[.50,.80,4.2]],bajabug:[[-.36,.45,.25],[.36,.98,.95]],woody40:[[-.36,.50,.30],[.36,1.15,1.25]],panel56:[[-.55,.45,.3],[.55,1.40,1.3]],charger71:[[-.6,.40,.4],[.6,.90,1.5]],packard:[[-.28,.50,.9],[.28,1.12,2.1]],bajavan:[[-.90,.85,2.6],[.90,2.30,4.6]],coupe40:[[-.4,.42,3.05],[.4,.90,3.95]],blown34:[[-.5,.40,1.5],[.5,1.02,2.5]],window34:[[-.4,.56,2.98],[.4,1.00,3.60]],vette63:[[-.5,.35,.40],[.5,.86,1.5]],charger67:[[-.5,.40,.4],[.5,.86,1.40]],vette65:[[-.5,.35,.40],[.5,.86,1.4]],deliv34:[[-.32,.44,.62],[.32,1.12,1.46]],deora2:[[-.6,.45,1.7],[.6,.90,3.25]],sofine51:[[-.6,.35,.35],[.6,.96,1.5]],bugopen:[[-.31,.27,3.27],[.31,.68,3.50]],barracudafc:[[-.4,.14,.9],[.4,.95,3.4]],buick50:[[-.6,.35,.35],[.6,.96,1.5]],nova68:[[-.5,.40,.30],[.5,.90,1.10]],merc51:[[-.6,.35,.35],[.6,.96,1.5]],woody37:[[-.36,.44,.38],[.36,1.0,1.46]],coach63:[[-.5,.40,.4],[.5,.86,1.60]],beachtoo:[[-.6,.45,2.6],[.6,1.4,3.9]],motorhome:[[-1,.6,1.2],[.9,2.1,5.9]],byefocal:[[-.5,.38,.4],[.5,.76,1.70]],sled49:[[-.35,.50,.4],[.35,.90,1.10]],camino68:[[-.5,.40,.4],[.5,.82,1.30]],gt350:[[-.5,.40,.4],[.5,.82,1.25]],superbird:[[-.5,.40,.4],[.5,.82,1.80]],runner70:[[-.5,.40,.4],[.5,.82,1.40]],whip2:[[-.55,.27,1.70],[.55,.80,2.70]],amazoom:[[-.5,.40,.35],[.5,.90,1.00]],purple:[[-.5,.48,.4],[.5,1.00,1.15]],flashsider:[[-.78,.24,1.24],[.78,1.00,2.45]],nomad56:[[-.5,.48,.4],[.5,1.00,1.25]],whipcream:[[-.47,.33,1.45],[.47,1.00,2.70]],ghia:[[-.42,.34,.3],[.42,.80,1.05]],sandcrab:[[-.46,.28,2.45],[.46,.80,3.00]],torino70:[[-.5,.40,.4],[.5,.82,1.40]],bird69:[[-.5,.40,.4],[.5,.82,1.30]],mustang65:[[-.5,.40,.4],[.5,.82,1.25]],samba:[[-.70,.45,1.40],[.70,1.10,3.0]],hotbird:[[-.5,.38,.4],[.5,.82,1.45]],goat69:[[-.5,.40,.4],[.5,.85,1.35]],signtruck:[[-.70,1.09,1.60],[.70,2.02,4.0]],vendtruck:[[-.70,1.15,1.60],[.70,1.95,4.0]],ramptruck:[[-.45,1.10,1.60],[.45,1.60,2.60]],racetruck:[[-.45,1.10,1.60],[.45,1.60,2.60]],towtruck:[[-.78,1.05,1.60],[.78,1.35,4.10]],chief:[[-.5,.40,.4],[.5,.85,1.35]],openfire:[[-.68,.46,2.34],[.68,1.10,3.65]],nitty:[[-.74,.30,1.52],[.74,.96,3.28]],weevil:[[-.45,.40,.10],[.45,.95,.95]],coe38:[[-.95,.78,2.3],[.95,2.75,8.6]],eldo59:[[-.60,.42,.4],[.60,.92,1.4]],decovan:[[-.70,.48,2.6],[.70,1.45,4.55]],camaro70:[[-.5,.32,.3],[.5,.85,1.35]],bonerod:[[-.35,.45,.70],[.35,.95,1.33]],camino80:[[-.5,.32,.3],[.5,.85,1.30]],duster:[[-.5,.40,.3],[.5,.95,1.30]],tribaby:[[-.45,.42,2.68],[.45,.95,3.75]],pitcrew:[[-.4,.55,3.0],[.4,1.05,4.0]],sugarcad:[[-.5,.46,.35],[.5,.96,1.40]],redbaron:[[-.40,.36,1.5],[.40,1.0,2.5]],goat67:[[-.5,.40,.3],[.5,.88,1.30]],funnymoney:[[-.5,.25,1.4],[.5,1.30,3.4]],scoolbus:[[-.5,.28,1.6],[.5,1.30,3.6]],dbldemon:[[-.5,.33,1.6],[.5,1.0,3.3]],nomad:[[-.5,.46,.5],[.5,1.0,1.40]],falcon64:[[-.5,.40,.4],[.5,.86,1.30]],gremlin:[[-.68,.46,1.44],[.68,1.10,2.75]],vwfast:[[-.55,.33,.2],[.55,.72,1.10]],gangster:[[-.5,.40,.5],[.5,.90,1.50]],monte70:[[-.5,.40,.5],[.5,.86,1.56]],superbee:[[-.5,.40,.4],[.5,.84,1.30]],vette62:[[-.42,.36,.4],[.42,.78,1.26]],rocketbye:[[-.48,.40,.9],[.48,1.02,1.86]],chevy56:[[-.5,.50,.4],[.5,1.0,1.36]],cougar68:[[-.5,.40,.4],[.5,.92,1.34]],cord:[[-.42,.46,.64],[.42,1.20,1.66]],buick57:[[-.5,.40,.4],[.5,.92,1.34]],larger:[[-.74,.30,1.62],[.74,.94,3.20]],jcar:[[-.45,.3,.4],[.45,.88,1.6]],mixer:[[-.95,.5,.5],[.95,1.9,1.6]],supervan:[[-.80,.46,.80],[.80,1.10,1.85]],icet:[[-.60,.32,1.62],[.60,.96,3.00]],turbine:[[-.62,.30,1.90],[.62,1.14,3.02]],pinto:[[-.68,.38,1.40],[.68,1.08,2.60]],rodger:[[-.74,.42,2.00],[.74,1.12,3.35]],goat73:[[-.58,.50,2.46],[.58,.86,3.17]],noodlist:[[-.6,.30,1.4],[.6,.93,2.25]],ambulance:[[-.6,.36,1.4],[.6,1.05,4.0]],ttotaller:[[-.5,.40,1.4],[.5,1.0,2.9]],bajabruiser:[[-.74,.45,1.45],[.74,1.10,2.56]],surfpickup:[[-.60,.35,1.9],[.60,1.00,3.8]],wrecker:[[-.60,.40,2.4],[.60,1.45,4.5]],showoff:[[-.74,.27,2.02],[.74,.90,3.48]],chargerfc:[[-.4,.14,.9],[.4,.95,3.4]],olds67:[[-.5,.36,.4],[.5,.80,1.38]],coupe36:[[-.4,.56,2.85],[.4,.90,3.6]],vicky32:[[-.5,.45,1.7],[.5,1.2,2.9]],chevy57:[[-.5,.50,.4],[.5,1.0,1.36]],gtowagon:[[-.5,.28,.3],[.5,.72,1.34]],ssexpress:[[-.5,.36,.4],[.5,.80,1.42]],dart68:[[-.5,.36,.35],[.5,.80,1.30]],olds442:[[-.5,.36,.4],[.5,.80,1.46]],bigf1:[[-.5,2.25,.9],[.5,3.0,1.78]],camarofc:[[-.4,.14,.9],[.4,.95,3.4]],coe50:[[-.40,.40,3.05],[.40,.88,3.75]],hotheap:[[-.30,.50,2.3],[.30,.86,3.0]],bandit:[[-.50,.25,1.75],[.50,.95,2.7]],busted:[[-.40,.60,.55],[.40,1.40,1.5]],towncar:[[-.30,.50,1.0],[.30,1.25,2.4]],mini01:[[-.5,.38,.25],[.5,.76,.85]],hiway:[[-1.05,1.15,2.3],[1.05,2.90,6.70]],milkvan:[[-.70,.42,2.1],[.70,1.50,3.86]],bird57:[[-.5,.40,.4],[.5,.78,1.2]],dragtruck:[[-.5,.40,1.2],[.5,1.20,3.8]],mobster:[[-.44,.44,1.9],[.44,1.10,3.66]],dodgevan:[[-.80,.25,1.40],[.80,1.60,3.70]],panel55:[[-.5,.70,.4],[.5,1.08,1.1]],mightymav:[[-.5,.40,.4],[.5,.78,1.2]],dmc:[[-.66,.18,1.5],[.66,.75,2.7]],dragger:[[-.70,.24,1.75],[.70,1.05,3.0]],cyclone65:[[-.74,.55,1.45],[.74,1.24,3.0]],irocz:[[-.5,.30,.4],[.5,.72,1.45]],gtx71:[[-.5,.36,.4],[.5,.80,1.50]],woody31:[[-.56,.60,1.6],[.56,1.62,3.8]],merc:[[-.45,.45,.4],[.45,.95,1.32]],hornet:[[-.45,.45,.4],[.45,.95,1.32]],maverick:[[-.5,.36,.4],[.5,.76,1.32]],dumper:[[-.95,.5,.5],[.95,1.9,1.6]],vision:[[-.6,.30,1.7],[.6,1.0,2.7]],otto:[[-.5,.36,.5],[.5,.76,1.45]],mark3:[[-.5,.38,.5],[.5,.78,1.45]],passion:[[-.42,.3,.35],[.42,.95,1.2]],honkytonk:[[-.5,.3,1.9],[.5,1.1,3.2]],dragbug:[[-.4,.3,.15],[.4,.76,.85]],k917:[[-.45,.2,2.45],[.45,.72,3.25]],mustang92:[[-.5,.42,.4],[.5,.76,1.2]],mustang69:[[-.5,.42,.4],[.5,.82,1.3]],galaxie:[[-.5,.38,.4],[.5,.78,1.35]],firebirdfc:[[-.4,.14,.9],[.4,.95,3.4]],customamx:[[-.5,.42,.4],[.5,.80,1.25]],rocketoil:[[-.8,1.0,2.0],[.8,2.3,4.4]],maxitaxi:[[-.75,.27,1.60],[.75,.96,3.30]],bucket:[[-.75,.40,1.53],[.75,1.05,2.78]],silverado:[[-.55,1.10,.35],[.55,1.59,1.2]],dodge330:[[-.75,.25,1.59],[.75,.96,3.60]],haulflame:[[-.93,.64,4.30],[.93,1.96,5.60]],greenwood:[[-.40,.30,.45],[.40,.80,1.50]],airflow:[[-.45,.30,.45],[.45,.95,1.70]],elcamino:[[-.75,.22,1.42],[.75,.94,2.84]],fury58:[[-.76,.22,1.32],[.76,.94,3.25]],dairy:[[-.5,.45,2.9],[.5,1.2,4.6]],convoy:[[-.4,.6,.5],[.4,1.2,1.4]],longgone:[[-.5,.5,.3],[.5,1.2,1.3]],gt293:[[-.45,.40,3.3],[.45,.82,3.8]],gmc64:[[-.70,.46,2.42],[.70,1.60,4.50]],champ63:[[-.74,.24,1.11],[.74,1.00,2.39]],goat64:[[-.74,.26,1.42],[.74,.96,3.25]],torino:[[-.77,.27,1.60],[.77,.96,3.50]],lightfire:[[-.70,.28,1.96],[.70,1.0,3.34]],cabbin:[[-.75,1.05,2.2],[.75,2.1,5.5]],heavychevy:[[-.74,.28,1.56],[.74,.90,3.10]],barracuda:[[-.55,.38,.40],[.55,.88,1.20]],firebird:[[-.55,.38,.40],[.55,.90,1.55]],cheetah:[[-.65,.54,3.60],[.65,.98,4.28]],silhouette:[[-.62,.36,2.0],[.62,1.45,3.2]],cougar:[[-.55,.42,.35],[.55,.85,1.25]],tbird:[[-.60,.45,.35],[.60,.90,1.35]],texas:[[-.55,.95,.35],[.55,1.42,1.2]],customvw:[[-.45,.40,.10],[.45,.95,.95]],tvbat:[[-.45,.42,.5],[.45,.88,1.7]],raptor:[[-.60,.95,.25],[.60,1.54,1.05]],
  mcf1:[[-.7,.16,1.5],[.7,.86,2.8]],ss69:[[-.5,.42,.4],[.5,.80,1.25]],boss302:[[-.5,.42,.4],[.5,.82,1.3]],g63:[[-.5,.9,.25],[.5,1.36,1.1]],
  f40:[[-.6,.2,3.0],[.6,.78,4.2]],'22b':[[-.45,.4,.3],[.45,.78,1.2]]};
 for(const spec of ROAD_CARS.filter(c=>c.rlc&&c.open&&c.key!=='mustang')){
  const {key}=spec,{z0}=roadGeometry(spec),{v,i}=buildRoadCar(spec,3),[lo,hi]=under[key],flag=axis[key]+.5;
  const turn=spec.open.angle,seen=[0,0];let moving=0,behind=0,paint=0;
  for(let k=0;k<v.length;k+=STRIDE){
   assert.ok(v.slice(k,k+STRIDE).every(Number.isFinite),key);
   const p=[v[k],v[k+1],v[k+2]-z0];
   if(v[k+16]>6){
    // (the drag hatchback opens in two halves, its body only a little and the other way: ids 10 and 7)
    if(key==='j2000')assert.ok(v[k+16]===10.5||Math.abs(v[k+16]-7.072)<1e-6,key+' hinge');
    // (the C-10 goes straight up, and its bonnet opens on the way)
    else if(key==='c10')assert.ok(v[k+16]===flag||v[k+16]===flag+1,key+' hinge');
    // (the 1952 truck twists: what is ahead of the joint is on 16, what is behind it, with the shaft that reaches forward, on 17)
    else if(key==='wagon')assert.ok(v[k+16]===flag||v[k+16]===16.5&&p[2]<2.4||v[k+16]===17.5&&p[2]>2.05,key+' hinge');
    // (the Miura's nose and tail turn opposite ways, and so do the two leaves in the vans' sides and the four doors)
    else if(['miura','tradesman','lincoln','dodgevan','samba'].includes(key))assert.ok(v[k+16]===flag||v[k+16]===flag+3,key+' hinge');
    else assert.equal(v[k+16],flag,key+' hinge');
    moving++;if(v[k+9]===K.COLOR)paint++;
    // (the strip where the tail doors of the two vans meet laps over the middle)
    // The hinges of the two doors lie on their own sides, and what moves ends up higher or further out. (10: across the car, a windscreen or a cab that tips forward)
    if(flag>8&&flag!==10.5&&key!=='c10'&&(key!=='wagon'||v[k+16]===flag)){assert.ok(p[0]*v[k+13]>(['tradesman','delivery','milkvan','bajavan'].includes(key)?-.01:key==='wagon'?-1e-6:0),key+' hinge side');seen[(['wagon','delivery','milkvan','bajavan'].includes(key)?v[k+13]:p[0])>0?1:0]++;}
    const [a,b,c]=[p[0]-v[k+13],p[1]-v[k+14],v[k+2]-v[k+15]],s=Math.sin(v[k+16]>10?-turn:turn);
    if(key==='gasser'||key==='e30')assert.ok(s*c>-.12,key+' swings outwards');
    // (the hauler's ramp tips about a pin in its middle: what lies behind that goes down; the tanker's shell tips on its nose, and the cab at its front goes forward)
    // (the glass roof of each Whip Creamer slides back along a wide bend whose middle lies under the road)
    if(key==='whipcream'||key==='whip2')assert.ok(c*Math.cos(turn)+b*s>c+.9&&Math.abs(b*Math.cos(turn)-c*s-b)<.4,key+' slides back');
    else if(axis[key]===7&&Math.abs(c)>(key==='rocketoil'?1.5:.5))assert.ok(key==='cabbin'&&c>0?b*Math.cos(turn)-c*s<b:b*Math.cos(turn)-c*s>b,key+' lifts');
    if(key==='sl300'&&Math.abs(a)>.3)assert.ok(b*Math.cos(turn)+Math.abs(a)*s>b,key+' lifts');
   }
   if((v[k+16]<.5||key==='c10'&&v[k+16]===14.5&&v[k+9]!==K.COLOR||key==='wagon'&&v[k+16]===16.5)&&p.every((x,j)=>x>=lo[j]&&x<=hi[j]))behind++;
  }
  // (the Kool Kombi's upper tail door stands open for good, over the boards: only the lower half moves)
  assert.ok(moving>(key==='koolkombi'?1000:1500)&&paint>300&&behind>900,key+' '+[moving,paint,behind]);
  // (the van has a pair of doors in its right side alone)
  if(key==='tradesman')assert.ok(seen[1]>seen[0]&&seen[0]>300,key+' doors '+seen);
  else if(['dodgevan','samba','motorhome'].includes(key))assert.ok(seen[0]===0&&seen[1]>1500,key+' doors '+seen);
  else if(flag>8&&flag!==10.5&&key!=='c10')assert.ok(Math.abs(seen[0]-seen[1])<(key==='bajavan'?.08:.01)*seen[0],key+' both doors '+seen);
  for(let p=0;p<i.length;p+=3){
   const [a,b,c]=[0,1,2].map(j=>v.slice(i[p+j]*STRIDE+13,i[p+j]*STRIDE+17).join());
   if([0,1,2].some(j=>v[i[p+j]*STRIDE+16]>6))assert.ok(a===b&&b===c,key+' no face spans the shut line');
  }
  for(const d of [-1,0,1,2]){const mesh=buildRoadCar(spec,d);for(let k=16;k<mesh.v.length;k+=STRIDE)assert.ok(mesh.v[k]<6);}
 }
});

test('伏牛 OXBOW: the truck that stands up is cut into whole parts, in the studio mesh alone',()=>{
 const c=ROAD_CARS.find(c=>c.key==='oxbow'),{z0}=roadGeometry(c),{v,i}=buildRoadCar(c,3),count={};
 assert.ok(c.open.robot&&!c.rlc);assert.equal(seriesOf({road:c}),'own');
 assert.ok(Math.abs(z0+2.36)<1e-9,'robo() in shaders.js has the place of the bumper written into it');
 for(let k=0;k<v.length;k+=STRIDE){
  const w=v[k+16],id=Math.floor(w+.02);count[id]=(count[id]||0)+1;
  if(id===1||id===2)assert.ok(w-id>.45,'a wheel goes with its limb'); 
  else if(id!==3){assert.ok(id>=30&&id<=38&&w===id+.5,'part '+w);assert.ok([-1,0,1].includes(v[k+13])&&Math.abs(v[k+15]-z0)<1e-5);if(v[k+13]&&Math.abs(v[k])>.02)assert.equal(Math.sign(v[k]),v[k+13],'side of part '+id);}
 }
 for(const id of [1,2,30,31,32,33,34,35,36,37,38])assert.ok(count[id]>150,'part '+id+' '+count[id]);
 for(let k=0;k<i.length;k+=3){const [a,b,d]=[0,1,2].map(j=>v.slice(i[k+j]*STRIDE+13,i[k+j]*STRIDE+17).join());assert.ok(a.split(',')[3]===b.split(',')[3]&&b===d||Math.floor(v[i[k]*STRIDE+16])<4,'no face spans two parts');}
 for(const d of [-1,0,1,2]){const m=buildRoadCar(c,d);for(let k=16;k<m.v.length;k+=STRIDE)assert.ok(m.v[k]<6);}
});

test('race weekend pace grid: a road car is scored by its own pace, behind the F1 field',()=>{
 for(const rt of ROAD_TEAMS)for(const seed of [1,5])assert.equal(gridOrder(monza,rt,{grid:'pace',seed}).at(-1),-1,rt.name);
 assert.notEqual(gridOrder(monza,TEAMS[0],{grid:'pace',seed:1}).at(-1),-1,'a top F1 team is not last');
});

// Orthographic depth from the rear. A pipe can have the correct dimensions but be
// completely buried behind the bumper, even though the mesh passes all bounds checks.
function rearSurface({v,i},x,y){
 let depth=-Infinity,kind=null;
 for(let t=0;t<i.length;t+=3){
  const a=i[t]*STRIDE,b=i[t+1]*STRIDE,c=i[t+2]*STRIDE;
  const bx=v[b]-v[a],by=v[b+1]-v[a+1],cx=v[c]-v[a],cy=v[c+1]-v[a+1];
  const det=bx*cy-by*cx;
  if(Math.abs(det)<1e-10)continue;
  const dx=x-v[a],dy=y-v[a+1],u=(dx*cy-dy*cx)/det,w=(bx*dy-by*dx)/det;
  if(u<0||w<0||u+w>1)continue;
  const z=(1-u-w)*v[a+2]+u*v[b+2]+w*v[c+2];
  if(z>depth){depth=z;kind=v[a+9];}
 }
 return kind;
}
test('garage: visible exhaust rims and open centres on the chase-facing bumper',()=>{
 const outlets={
  f40:[[-.11,.222,.05],[0,.222,.041],[.11,.222,.05]],
  quattro:[[-.574,.236,.033],[-.497,.236,.033]],
  '22b':[[-.45,.215,.052]],
  mustang:[-.703,-.565,.565,.703].map(x=>[x,.232,.061]),
  amg:[-.685,-.545,.545,.685].map(x=>[x,.292,.056]),
  rwb:[-.40,0,.40].map(x=>[x,.236,.05]),
  r34:[[-.47,.208,.062]],
  gasser:[], // its headers end behind the front wheels
  d510:[[-.40,.222,.040]],
  countach:[-.235,-.115,.115,.235].map(x=>[x,.272,.044]),
  sl300:[[-.42,.262,.034]],
  dragbus:[-.20,.20].map(x=>[x,.42,.064]),
  s2000:[-.45,.45].map(x=>[x,.232,.054]),
  e30:[-.505,-.410].map(x=>[x,.205,.034]),
  nsx:[-.5,.5].map(x=>[x,.245,.052]),
  golf:[[-.470,.212,.034]],
  r32:[[-.500,.196,.056]],z240:[[-.560,.372,.042],[-.235,.372,.042]],targa:[[-.585,.178,.036],[-.505,.178,.036]],
  fox93:[[-.560,.286,.036],[.560,.286,.036]],miura:[],cuda:[],tradesman:[],jesko:[],impala:[],monte:[],c10:[],w200:[],wagon:[],lincoln:[],kawabug:[],'veneno-nft':[],s964:[-.115,.115].map(x=>[x,.196,.040]),mangusta:[-.370,-.290,.290,.370].map(x=>[x,.250,.032]),snova:[-.200,.200].map(x=>[x,.372,.036]),camaro67:[-.420,.420].map(x=>[x,.300,.030]),vette:[-.560,.560].map(x=>[x,.455,.044]),bosshoss:[-.420,.420].map(x=>[x,.360,.036]),willys:[-.300,.300].map(x=>[x,.365,.034]),ford32:[],delivery:[],fleetside:[],grosser:[],eldorado:[],raptor:[],mb44:[],thunder:[],mustang67:[],steampunk:[],customvw:[],texas:[],tbird:[],cougar:[],silhouette:[],cheetah:[],firebird:[],barracuda:[],kingkuda:[],heavychevy:[],tntbird:[],lightfire:[],torino:[],goat64:[],champ63:[],gmc64:[],longgone:[],convoy:[],dairy:[],fury58:[],elcamino:[],airflow:[],greenwood:[],haulflame:[],dodge330:[],silverado:[],bucket:[],maxitaxi:[],rocketoil:[],customamx:[],firebirdfc:[],galaxie:[],mustang69:[],dragbug:[],honkytonk:[],passion:[],mark3:[],otto:[],vision:[],dumper:[],maverick:[],hornet:[],merc:[],woody31:[],gtx71:[],irocz:[],cyclone65:[],dragger:[],dmc:[],mightymav:[],panel55:[],dodgevan:[],mobster:[],dragtruck:[],bird57:[],milkvan:[],hiway:[],mini01:[],towncar:[],busted:[],bandit:[],hotheap:[],coe50:[],camarofc:[],bigf1:[],olds442:[],dart68:[],ssexpress:[],gtowagon:[],chevy57:[],vicky32:[],coupe36:[],olds67:[],chargerfc:[],showoff:[],wrecker:[],surfpickup:[],bajabruiser:[],ttotaller:[],ambulance:[],noodlist:[],goat73:[],rodger:[],pinto:[],turbine:[],icet:[],supervan:[],mixer:[],jcar:[],larger:[],buick57:[],cord:[],cougar68:[],chevy56:[],rocketbye:[],vette62:[],superbee:[],monte70:[],gangster:[],vwfast:[],gremlin:[],falcon64:[],nomad:[],dbldemon:[],scoolbus:[],funnymoney:[],goat67:[],redbaron:[],sugarcad:[],pitcrew:[],tribaby:[],duster:[],camino80:[],bonerod:[],camaro70:[],decovan:[],eldo59:[],coe38:[],weevil:[],nitty:[],openfire:[],chief:[],towtruck:[],racetruck:[],ramptruck:[],vendtruck:[],signtruck:[],goat69:[],hotbird:[],samba:[],mustang65:[],bird69:[],torino70:[],sandcrab:[],ghia:[],whipcream:[],nomad56:[],flashsider:[],purple:[],amazoom:[],whip2:[],runner70:[],superbird:[],gt350:[],camino68:[],sled49:[],byefocal:[],motorhome:[],beachtoo:[],coach63:[],woody37:[],merc51:[],nova68:[],buick50:[],barracudafc:[],imp70:[],bugopen:[],sofine51:[],deora2:[],deliv34:[],vette65:[],charger67:[],vette63:[],window34:[],blown34:[],coupe40:[],bajavan:[],packard:[],charger71:[],panel56:[],woody40:[],bajabug:[],swoop:[],hypermite:[],apache58:[],shoebox:[],eviltwin:[],surfcrate:[],twinmill:[],muttmobile:[],tbucket:[],watson:[],deora:[],wagoneer:[],blazer70:[],truck56:[],caddyfc:[],challfc:[],chevelle69:[],challenger70:[],charger70:[],k917:[-.395,-.300,.300,.395].map(x=>[x,Math.abs(x)<.35?.300:.330,.036]),power70:[],kafer:[],koolkombi:[],turbinetime:[],deville63:[],nomad57:[],chevy55:[],regal87:[],escalade:[],londoncab:[],aok:[],pickup29:[],goldenarrow:[],sentinel:[],patriot:[],wagon510:[],svo84:[[-.460,.246,.034],[.460,.246,.034]],mustang92:[[-.460,.246,.034],[.460,.246,.034]],gt293:[-.400,.400].map(x=>[x,.215,.046]),cabbin:[],tvbat:[],hauler:[-.290,.290].map(x=>[x,.150,.036]),mcf1:[-.245,-.130,.130,.245].map(x=>[x,.388,.030]),ss69:[],boss302:[],g63:[],s1:[[.230,.392,.044]],k720:[],j2000:[],demon:[],f100:[],cobra:[],javelin:[],fleetline:[],bronco:[],huayra:[],p312:[],rockster:[],nova:[-.100,.100].map(x=>[x,.262,.048]),p959:[-.330,-.250,.250,.330].map(x=>[x,.268,.031]),ht:[],fd:[[-.385,.232,.040],[-.300,.232,.040]],f499:[],p4:[-.250,-.150,.150,.250].map(x=>[x,.330,.036]),supra:[[-.500,.300,.054]],itr:[[.375,.190,.050]],e36:[[-.640,.268,.048],[-.515,.268,.048]],etype:[-.062,.062].map(x=>[x,.375,.030]),e46:[-.440,-.330,.330,.440].map(x=>[x,.212,.040]),gt40:[-.088,.088].map(x=>[x,.440,.076]),charger:[-.560,.560].map(x=>[x,.318,.040]),cobrar:[],typhoon:[],ss454:[.560,.640].map(x=>[x,.196,.032]),sr5:[],brookwood:[], // (the Demon's are square, the Cobra's run along the sills) the truck's pipe ends under the bed, the drag car's behind the front wheels
 };
 for(const spec of ROAD_CARS){
  const positions=outlets[spec.key]??[];if(!positions.length)continue; // no rear outlet assertion for this casting
  for(const lod of [3,2,1,0]){
   const mesh=buildRoadCar(spec,lod);
   for(const [x,y,r] of positions){
    const tag=spec.key+' LOD '+lod+' outlet at '+x;
    assert.equal(rearSurface(mesh,x+r*.88,y+.05*r),K.METAL,tag);
    if(spec.key==='mustang')assert.equal(rearSurface(mesh,x+.05*r,y+.88*r),K.METAL,tag+' clear of diffuser');
    assert.equal(rearSurface(mesh,x+.03*r,y+.04*r),K.COLOR,tag+' open centre');
   }
  }
 }
});
test('WebGL1 garage uses the same body and wheel positions, without the speed blur layer',async()=>{
 const {roadShape}=await import('../public/f1/src/view-lite.js?v=66');
 for(const spec of ROAD_CARS){
  const a=roadShape(spec),{v,i}=buildRoadCar(spec,0);
  let n=0;
  for(const vertex of i){
   const k=vertex*STRIDE;
   if([1.2,2.2].includes(Math.round(v[k+16]*10)/10))continue;
   for(let j=0;j<3;j++)assert.equal(a[n++],v[k+j],spec.key);
   for(let j=0;j<3;j++){const c=a[n++];assert.ok(c>=0&&c<=1);}
  }
  assert.equal(a.length,n);
  assert.ok(n<i.length*6);
 }
});

test('a car with folds along its flank keeps the rows below them in both close meshes',()=>{
 for(const key of ['k720','brookwood'])for(const lod of [3,2]){
  const c=ROAD_CARS.find(c=>c.key===key),{v}=buildRoadCar(c,lod),y=[];
  for(let i=0;i<v.length;i+=STRIDE)if(Math.abs(v[i])>c.dims.width*.44&&Math.abs(v[i+2])<.6&&v[i+3]*v[i]>.8*Math.abs(v[i]))y.push(v[i+1]);
  // (a shut line alone puts a few vertices there)
  assert.ok(y.filter(h=>h>.22&&h<.52).length>=20,`${key} detail ${lod} has a lower flank`);
 }
});
test('shadow offset points out of the painted rear bumper at every detail level',()=>{
 for(const spec of ROAD_CARS){
  // 54528 lightless drag chute/wheelie assembly has its own stricter real-part rear-face test.
  if(spec.id===2217)continue;
  // (the Firebirds of 1968: a plated bumper and a black panel over it fill the middle of the tail)
  const plated=[2015,2259,2260].includes(spec.id)||[2330,2331].includes(spec.id); // (the desert Beetles end in a bare engine)
  // (on a car with a low tail the deck, which faces up, starts below .68 m; one on stilts has its tail above that)
  const {L,z0,S}=roadGeometry(spec),paint=lin(spec.paint),top=Math.min(Math.max(.68,S.sill+.30),S.body.at(-1)[1]-.01);
  for(const lod of [3,2,1,0,-1]){
   const {v,i}=buildRoadCar(spec,lod);
   // Actual physical editions can end in bare zinc, a sculptural double
   // shell or a separate rounded bumper rather than flat original paint.
   // Inspect the real referenced exterior faces instead of passing an
   // empty paint-color selection or treating inner return normals as outer.
   // Original 6400 Red Baron ends in its exposed fixed plated axle and
   // engine casting, not a fictitious conventional painted rear bumper.
   // Original 6402 has a separate open rear step, not a conventional bumper.
   // The original Light My Firebird rear ends in a full zinc cast panel,
   // not an invented painted bumper. Verify actual referenced outward faces.
   if(spec.id===6097){const f=lod===3?7:0,rear=[...new Set(i)].map(j=>j*STRIDE).filter(k=>Math.floor(v[k+16]+1e-5)===f&&v[k+2]-z0>L-.16&&Math.abs(v[k])<.94&&v[k+1]>.52&&v[k+1]<.83&&v[k+9]===K.COLOR);assert.ok(rear.length>15&&rear.filter(k=>v[k+5]>.4).length>8,spec.key+' real original yellow cast back panel '+lod);continue;}
   if(spec.id===6099){const flag=lod===3?58:0,orange=lin('#f59b21'),rear=[...new Set(i)].map(j=>j*STRIDE).filter(k=>Math.floor(v[k+16]+1e-5)===flag&&v[k+2]-z0>L-.15&&v[k+1]>.51&&orange.every((n,j)=>Math.abs(v[k+6+j]-n)<1e-5));assert.ok(rear.length>15&&rear.filter(k=>v[k+5]>.35).length>=8,spec.key+' authentic orange sliding rear panel '+lod);continue;}
   if(spec.id===6109){const rear=[...new Set(i)].map(j=>j*STRIDE).filter(k=>v[k+16]===0&&v[k+2]-z0>L-.10&&v[k+1]>.30&&[K.COLOR,K.METAL].includes(v[k+9])&&v[k+5]>.35);assert.ok(rear.length>=12,spec.key+' original cast rear red marks/zinc bumper '+lod);continue;}
   if([6115,6116].includes(spec.id)){const f=lod===3?71:0,rear=[...new Set(i)].map(j=>j*STRIDE).filter(k=>Math.floor(v[k+16])===f&&v[k+2]-z0>L-.10&&v[k+1]>.45&&v[k+9]===K.COLOR&&v[k+5]>.35);assert.ok(rear.length>=12,spec.key+' real original wedge rear shell '+lod);continue;}
   if(spec.id===6113){const f=lod===3?68:0,rear=[...new Set(i)].map(j=>j*STRIDE).filter(k=>Math.floor(v[k+16])===f&&v[k+2]-z0>L-.10&&v[k+1]>.45&&[K.COLOR,K.METAL].includes(v[k+9])&&v[k+5]>.35);assert.ok(rear.length>=12,spec.key+' original fixed vault relief on actual opening rear body '+lod);continue;}
   if(spec.id===6112){const rear=[...new Set(i)].map(j=>j*STRIDE).filter(k=>v[k+16]===0&&v[k+2]-z0>L-.10&&v[k+1]>.25&&[K.COLOR,K.METAL].includes(v[k+9])&&v[k+5]>.35);assert.ok(rear.length>=8,spec.key+' actual fixed cast rear red fascia and zinc bumper '+lod);continue;}
   if(spec.id===6110){const f=lod===3?7:0,rear=[...new Set(i)].map(j=>j*STRIDE).filter(k=>Math.floor(v[k+16]+1e-5)===f&&v[k+2]-z0>L-.09&&v[k+1]>1.10&&v[k+9]===K.COLOR&&v[k+5]>.35);assert.ok(rear.length>=4,spec.key+' original actual scoop back wall '+lod);continue;}
   if(spec.id===6107){const rear=[...new Set(i)].map(j=>j*STRIDE).filter(k=>v[k+16]===0&&v[k+2]-z0>L-.15&&v[k+1]>.25&&v[k+9]===K.METAL&&v[k+5]>.35);assert.ok(rear.length>12,spec.key+' original symmetrical rear radiator and zinc bumper '+lod);continue;}
   if(spec.id===6108){const f=lod===3?42:0,rear=[...new Set(i)].map(j=>j*STRIDE).filter(k=>Math.floor(v[k+16]+1e-5)===f&&v[k+2]-z0>L-.35&&v[k+5]>.25);assert.ok(rear.filter(k=>v[k+9]===K.COLOR).length>15&&rear.filter(k=>v[k+9]===K.GLASS).length>15,spec.key+' actual molded white rear wall and blue wrap bay window '+lod);continue;}
   if(spec.id===6105){const rear=[...new Set(i)].map(j=>j*STRIDE).filter(k=>v[k+16]===0&&v[k+2]-z0>L-.18&&v[k+1]>.40&&v[k+9]===K.COLOR&&v[k+5]>.35);assert.ok(rear.length>=8,spec.key+' actual rear cast and molded chute panel '+lod);continue;}
   if(spec.id===6106){const rear=[...new Set(i)].map(j=>j*STRIDE).filter(k=>v[k+16]===0&&v[k+2]-z0>L-.10&&v[k+1]>.36&&[K.COLOR,K.METAL].includes(v[k+9])&&v[k+5]>.35);assert.ok(rear.length>=12,spec.key+' original HK rear panel and zinc bumper '+lod);continue;}
   if(spec.id===6104){const rear=[...new Set(i)].map(j=>j*STRIDE).filter(k=>v[k+16]===0&&v[k+2]-z0>L-.14&&v[k+1]>.37&&v[k+9]===K.COLOR&&v[k+5]>.35);assert.ok(rear.length>=12,spec.key+' original blue parcel panel and air mail sticker '+lod);continue;}
   if(spec.id===6100){const rear=[...new Set(i)].map(j=>j*STRIDE).filter(k=>v[k+16]===0&&v[k+2]-z0>L-.12&&v[k+1]>.40&&v[k+9]===K.COLOR&&v[k+5]>.35);assert.ok(rear.length>=8,spec.key+' actual rounded blue cast rear and painted lamps '+lod);continue;}
   if([6098,6103].includes(spec.id)){const rear=[...new Set(i)].map(j=>j*STRIDE).filter(k=>v[k+16]===0&&v[k+2]-z0>4.08&&Math.abs(v[k])<.90&&v[k+1]>.96&&v[k+9]===K.COLOR&&v[k+5]>.35);assert.ok(rear.length>=8,spec.key+' original fixed white/yellow platform rear '+lod);continue;}
   if(spec.id===6095){const rear=[...new Set(i)].map(j=>j*STRIDE).filter(k=>v[k+16]===0&&v[k+2]-z0>L-.32&&Math.abs(v[k])<.90&&v[k+1]>.45&&v[k+1]<.98&&v[k+9]===K.METAL);assert.ok(rear.length>=8&&rear.filter(k=>v[k+5]>.4).length>=4,spec.key+' authentic low exposed zinc rear crosspiece '+lod);continue;}
   if(spec.id===6096){const rear=[...new Set(i)].map(j=>j*STRIDE).filter(k=>v[k+16]===0&&v[k+2]-z0>4.20&&Math.abs(v[k])<.80&&v[k+1]>.29&&v[k+1]<.52&&[K.COLOR,K.METAL].includes(v[k+9]));assert.ok(rear.length>20&&rear.filter(k=>v[k+5]>.4).length>=8,spec.key+' original outward zinc lower rear face '+lod);continue;}
   if(spec.id===6093){const rear=[...new Set(i)].map(j=>j*STRIDE).filter(k=>v[k+16]===0&&v[k+2]-z0>L-.16&&Math.abs(v[k])<.89&&v[k+1]>.37&&v[k+1]<.75&&v[k+9]===K.METAL);assert.ok(rear.length>=10&&rear.filter(k=>v[k+5]>.25).length>=6,spec.key+' actual original cast zinc tail normals '+lod);continue;}
   if(spec.id===6094){const rear=[...new Set(i)].map(j=>j*STRIDE).filter(k=>v[k+16]===0&&v[k+2]-z0>L-.07&&Math.abs(v[k])<.76&&v[k+1]>.30&&v[k+1]<.69&&v[k+9]===K.METAL);assert.ok(rear.length>=6&&rear.filter(k=>v[k+5]>.4).length>=6,spec.key+' original rear zinc panel normals '+lod);continue;}
   if(spec.id===6091){const rear=[...new Set(i)].map(j=>j*STRIDE).filter(k=>v[k+16]===0&&v[k+2]-z0>L-.06&&Math.abs(v[k])<.83&&v[k+1]>.35&&v[k+5]>.45&&v[k+9]===K.COLOR);assert.ok(rear.length>=6,spec.key+' actual painted kennel back panel '+lod);continue;}
   if(spec.id===6092){const rear=[...new Set(i)].map(j=>j*STRIDE).filter(k=>v[k+16]===0&&v[k+2]-z0>L-.16&&Math.abs(v[k])<.60&&v[k+1]>.81&&v[k+9]===K.METAL);assert.ok(rear.length>=35&&rear.filter(k=>v[k+5]>.15).length>=8,spec.key+' original ten visible rear zinc pipe ends '+lod);continue;}
   if([6090,6102].includes(spec.id)){
    const bar=[...new Set(i)].map(j=>j*STRIDE).filter(k=>v[k+16]===0&&v[k+2]-z0>6.02&&v[k+2]-z0<=6.25&&Math.abs(v[k])>.19&&Math.abs(v[k])<.33);
    assert.ok(bar.filter(k=>v[k+9]===K.GLASS).length>=32&&bar.filter(k=>v[k+9]===K.METAL).length>=16,spec.key+' original clear stabilizer tires and zinc hubs '+lod);continue;}
   if([6087,6088].includes(spec.id)){
    const rear=[...new Set(i)].map(j=>j*STRIDE).filter(k=>v[k+16]===0&&v[k+2]-z0>L-.35&&Math.abs(v[k])<.82&&v[k+1]>.25&&v[k+5]>.35);
    assert.ok(rear.filter(k=>v[k+9]===K.METAL).length>=8&&rear.filter(k=>v[k+9]===K.COLOR).length>=10,spec.key+' original zinc and colored rear panels '+lod);continue;}
   if([6085,6086].includes(spec.id)){const d0=spec.id===6085?3.90:4.13,rear=[...new Set(i)].map(j=>j*STRIDE).filter(k=>v[k+16]===0&&v[k+2]-z0>d0&&Math.abs(v[k])<.82&&v[k+1]>.30&&v[k+1]<(spec.id===6085?.95:1.07)&&[K.COLOR,K.METAL].includes(v[k+9])&&v[k+5]>.40);
    const painted=rear.filter(k=>paint.every((q,j)=>Math.abs(v[k+6+j]-q)<1e-5));assert.ok(rear.length>=(spec.id===6085?22:40)&&painted.length>=(spec.id===6085?18:12),spec.key+' actual original rear cast panel normals '+lod);continue;}
   if(spec.id===6082){const rear=[...new Set(i)].map(j=>j*STRIDE).filter(k=>v[k+16]===0&&v[k+2]-z0>L-.13&&Math.abs(v[k])<.80&&v[k+1]>.30&&v[k+1]<.50&&v[k+9]===K.METAL);assert.ok(rear.length>=30&&rear.filter(k=>v[k+5]>.4).length>=8,spec.key+' original zinc rear bumper '+lod);continue;}
   if([6069,6070].includes(spec.id)){const rear=[...new Set(i)].map(j=>j*STRIDE).filter(k=>v[k+16]===0&&v[k+2]-z0>L-.20&&Math.abs(v[k])<.80&&v[k+1]>.32&&v[k+1]<.92&&v[k+9]===K.METAL);assert.ok(rear.length>=50&&rear.filter(k=>v[k+5]>.45).length>=(spec.id===6069?40:10),spec.key+' outward physical zinc rear casting '+lod);continue;}
   if([6067,6068].includes(spec.id)){const f=lod===3?42:0,rear=[...new Set(i)].map(j=>j*STRIDE).filter(k=>Math.floor(v[k+16]+1e-5)===f&&v[k+2]-z0>7.27&&Math.abs(v[k])<.78&&v[k+1]>.30&&v[k+1]<.65&&v[k+9]===K.METAL),panel=[...new Set(i)].map(j=>j*STRIDE).filter(k=>Math.floor(v[k+16]+1e-5)===f&&v[k+2]-z0>L-.15&&Math.abs(v[k])<.96&&v[k+1]>.45&&v[k+1]<2.63&&v[k+9]===K.COLOR&&v[k+5]>.45);assert.ok(rear.length>=20&&rear.filter(k=>v[k+5]>.4).length>=4&&panel.length>=(lod>=1?14:8),spec.key+' real original trailer rear casting and panels '+lod+' '+[rear.length,panel.length]);continue;}
   if([6065,6066,6084].includes(spec.id)){const rear=[...new Set(i)].map(j=>j*STRIDE).filter(k=>v[k+16]===0&&v[k+2]-z0>6.25&&Math.abs(v[k])<.68&&v[k+1]>.55&&v[k+1]<1.10&&v[k+9]===K.METAL);assert.ok(rear.length>=18&&rear.filter(k=>v[k+5]>.4).length>=12,spec.key+' outward original short zinc rear casting '+lod);continue;}
   if([6063,6064].includes(spec.id)){const rear=[...new Set(i)].map(j=>j*STRIDE).filter(k=>v[k+16]===0&&v[k+2]-z0>L-.25&&Math.abs(v[k])<.76&&v[k+1]>.40&&v[k+1]<.80&&v[k+9]===K.METAL);assert.ok(rear.length>=18&&rear.filter(k=>v[k+5]>.45).length>=8,spec.key+' outward original zinc base '+lod);continue;}
   if(spec.id===6061){const rear=[...new Set(i)].map(j=>j*STRIDE).filter(k=>v[k+16]===0&&v[k+2]-z0>L-.13&&Math.abs(v[k])<.68&&v[k+1]>.35&&v[k+1]<.55&&v[k+9]===K.METAL);assert.ok(rear.length>=20&&rear.filter(k=>v[k+5]>.45).length>=10,spec.key+' actual outward zinc lower rear '+lod);continue;}
   if([6059,6060,6089,6101].includes(spec.id)){const f=lod===3?7:0,rear=[...new Set(i)].map(j=>j*STRIDE).filter(k=>Math.floor(v[k+16]+1e-5)===f&&v[k+2]-z0>L-.13&&Math.abs(v[k])<.65&&v[k+1]>.39&&v[k+1]<.75&&v[k+9]===K.COLOR),outer=rear.filter(k=>!rear.some(j=>Math.abs(v[j]-v[k])<.025&&Math.abs(v[j+1]-v[k+1])<.025&&v[j+2]>v[k+2]+.012));assert.ok(outer.length>=12&&outer.filter(k=>v[k+5]>.4).length>=10,spec.key+' outward original rear shell '+lod);continue;}
   if(spec.id===6057){const rear=[...new Set(i)].map(j=>j*STRIDE).filter(k=>v[k+16]===0&&v[k+2]-z0>L-.13&&Math.abs(v[k])<.55&&v[k+1]>.35&&v[k+1]<.8&&v[k+9]===K.METAL);assert.ok(rear.length>=35&&rear.filter(k=>v[k+5]>.45).length>=20,spec.key+' outward zinc rear panel '+lod);continue;}
   if(spec.id===6048){const rear=[...new Set(i)].map(j=>j*STRIDE).filter(k=>Math.abs(v[k])<.48&&v[k+2]-z0>3.65&&v[k+1]>.15&&v[k+1]<.42&&v[k+16]===0&&paint.every((q,j)=>Math.abs(v[k+6+j]-q)<1e-5));assert.ok(rear.length>=40&&rear.filter(k=>v[k+5]>.48).length>=8,spec.key+' outward real open rear step '+lod);continue;}
   if(spec.id===6046){
    const rear=[...new Set(i)].map(j=>j*STRIDE).filter(k=>Math.abs(v[k])<.30&&v[k+2]-z0>2.64&&v[k+1]>.15&&v[k+1]<.80&&v[k+16]===0&&[K.COLOR,K.METAL].includes(v[k+9])&&v[k+11]>.70&&v[k+5]>.35&&Math.abs(v[k+4])<.90);
    assert.ok(rear.length>15,spec.key+' actual plated outward rear chassis '+lod);continue;
   }
   if([5014,5015,5020,5021,6028].includes(spec.id)){
    const samples=[...new Set(i)].map(j=>j*STRIDE).filter(k=>Math.abs(v[k])<=.01&&v[k+2]>=z0+L-.16&&v[k+1]>=.265&&v[k+1]<=top&&Math.abs(v[k+4])<=.9);
    if(spec.id===5014){
     // HPJ29 Bonsai physical patina body has a distinct silver half-round bumper.
     const zinc=lin('#c5c6bf'),bumper=samples.filter(k=>v[k+9]===K.METAL&&zinc.every((c,j)=>Math.abs(v[k+6+j]-c)<1e-5));
     assert.ok(bumper.length>=6&&bumper.every(k=>v[k+5]>.5),spec.key+' zinc bumper outward normals '+lod);
    }else{
     // Eroded sculpture returns and the original Vicky's round bumper
     // contain legitimate forward-facing inner surfaces. Pick the external
     // rear envelope at each height, with a 7mm tolerance for triangulation.
     const outer=samples.filter(k=>!samples.some(j=>Math.abs(v[j+1]-v[k+1])<.021&&v[j+2]>v[k+2]+.007));
     assert.ok(outer.length>=(spec.id===6028?1:5)&&outer.every(k=>v[k+5]>.49),spec.key+' outer rear envelope normals '+lod);
    }
    continue;
   }
   let count=0;
   for(let k=0;k<v.length;k+=STRIDE){
    if(Math.abs(v[k])>.01||v[k+2]<z0+L-.16||v[k+1]<.265||v[k+1]>top)continue;
    if(!paint.every((c,j)=>Math.abs(v[k+6+j]-c)<1e-5))continue;
    if(Math.abs(v[k+4])>.9)continue; // (top and underside of a bumper that stands off the body)
    assert.ok(v[k+5]>.5,spec.key+' outward normal on rear face');
    count++;
   }
   // 2 Jet Z ends in its open jet-tank/engine assembly, not a conventional painted bumper; a turbine and a black grille fill the tail of the TV car; the recovery truck's hook and the hauler's ramp hang behind their beds, the two tractors and the box lorry end in a bar of another colour and the tipper and the mixer in a frame of their own colour; the bubble car's deck ends high above a cast panel, the hot rod's well ahead of its back tyre, the Victoria's ahead of the bar across its; the Mountain Goat carries its tank there; the tail of the ice wagon is a cast pan; the van and the pickup of 1929 end in a gate that opens and in a bed; the duck's tail of the 1941 drag coupes is cut away below, and the desert truck's bed is open at the back.
   if(!['nft-hnv33','tvbat','steampunk','cabbin','longgone','convoy','silhouette','cheetah','firebird','lightfire','dumper','hiway','towncar','bandit','hotheap','vicky32','100-54517','100-b2253-blue','100-b2253-red','hundred-54525','100-29687-woody-red','100-29687-woody-blue','dbldemon','scoolbus','funnymoney','redbaron','100-53815-red-baron','ttotaller','goat73','icet','mixer','chevy56','whipcream','whip2','woody37','woody40','bajabug','swoop','hypermite','surfcrate','twinmill','turbinetime','aok','pickup29','cv-l7871','cv-l7873','cv-22246','100-56573-green','100-56573-yellow','100-23787'].some(k=>[like(spec),spec.key].includes(k))&&!plated)assert.ok(count>0,spec.key+' bumper samples');
  }
 }
});


test('studio glass has its own triangles, with seats behind the screen and an unpainted cabin floor',()=>{
 for(const car of ROAD_CARS)for(const detail of [2,3]){
  const {z0,H,S}=roadGeometry(car),{a,b,d}=S.cabin;
  // NFT fantasy castings may have an external blower taller than their roof.
  const cabinTop=car.id>=901&&S.roof?Math.min(H,Math.max(...S.roof.map(row=>row[1]))):H;
  const {v,i}=buildRoadCar(car,detail);
  const seats=[0,0],panes=[0,0,0,0];let deck=0,wheel=0;
  for(let k=0;k<v.length;k+=STRIDE){
   const x=v[k],y=v[k+1],z=v[k+2]-z0,kind=v[k+9];
   if(v[k+16]===3||[2248,2251].includes(car.id)&&detail===3&&v[k+16]===22.5){
    if(car.id===6017)assert.ok(Math.abs(Math.abs(v[k+13])-.475)<1e-5,car.key+' two original steering pivots');else assert.equal(Math.sign(v[k+13])+0,S.central||['rocketbye','nft-hnv35','nft-hnv33','id-fxb45','id-fxb47','id-gml25','id-hbg23','id-hbg29','id-hbg27','hypermite','watson','100-57341','100-53571-pure-hell','100-53571-winged-express'].includes(car.key)?0:S.rhd||car.key==='nft-hww91'||['22b','r34','r32','p312','ht','fd','itr','etype','gt40','k917'].includes(car.key)?1:-1); // (the McLaren F1's driver sits in the middle)
    wheel++;
   }
   if(kind===K.COLOR&&v[k+12]>1.01&&Math.abs(x)<.52&&z>a&&z<d)deck++;
   if((kind===K.COLOR&&v[k+10]>.44||[2316,2319,2320,2321].includes(car.id)&&kind===K.METAL&&Math.abs(v[k+16]-3.1)<.001)&&z>b&&z<d-(S.cabin.open?0:.25)&&y>(S.cabin.open?S.cabin.open.bare?.45:.6:cabinTop-(S.cabin.low||0)-(S.rake<0?.26:.21))&&Math.abs(x)>.21&&Math.abs(x)<.48)seats[+(x>0)]++;
  }
  // These real adjustable chassis tip the steering-wheel pivot with the front body.
  if(detail===3&&car.physicalAdjustment==='front-rear-chassis'&&![2248,2251].includes(car.id))for(let k=0;k<v.length;k+=STRIDE){
   if(v[k+16]!==22.5)continue;
   assert.equal(Math.sign(v[k+13])+0,S.central?0:S.rhd?1:-1,car.key+' adjustable steering wheel');
   wheel++;
  }
  for(let k=0;k<i.length;k+=3){
   const t=i[k]*STRIDE;
   if(v[t+9]!==K.GLASS)continue;
   for(let j=1;j<3;j++)assert.equal(v[i[k+j]*STRIDE+9],K.GLASS);
   const x=v[t+3],z=v[t+5];
   if(Math.abs(x)>.7)panes[+(x>0)]++;
   else if(Math.abs(z)>.15)panes[2+Number(z>0)]++;
  }
  // (the four low trucks' and cars', the 1952 truck's and the Rockster's steering wheels tip up with their bodies in the studio; the coupe with the carbon spine has bodywork
  // for a rear window, the open prototype nothing but a curved screen)
  // The two narrow fantasy formula bodies have one central bucket instead of
  // two seats; verify its geometry via the centre of the cockpit and wheel flag.
  let centralSeat=0;
  if(['nft-hnv35','nft-hnv33','id-fxb45','id-fxb47','id-gml25','id-hbg23','id-hbg29','id-hbg27','hypermite','watson','100-57341','100-53571-pure-hell','100-53571-winged-express'].includes(car.key))for(let k=0;k<v.length;k+=STRIDE){
   const d0=v[k+2]-z0;
   if(v[k+9]===K.COLOR&&v[k+10]>.60&&Math.abs(v[k])<.17&&Math.abs(d0-S.seat)<.24&&v[k+1]>.38)centralSeat++;
  }
  const custom=centralSeat>30&&['nft-hnv35','nft-hnv33','id-fxb45','id-fxb47','id-gml25','id-hbg23','id-hbg29','id-hbg27','hypermite','watson','100-57341','100-53571-pure-hell','100-53571-winged-express'].includes(car.key);
  const seatOK=custom||seats.every(n=>n>(S.cabin.open?.bare?15:30));
  // US 6220 Custom Volkswagen: original single center seat and steering.
  if(car.id===6008){let center=0,other=0;const fabric=lin('#ded2b0');
   for(let k=0;k<v.length;k+=STRIDE){const x=v[k],dd=v[k+2]-z0;
    if(v[k+16]===3)assert.equal(v[k+13],0);
    if(v[k+9]===K.COLOR&&v[k+16]===0&&fabric.every((n,j)=>Math.abs(n-v[k+6+j])<1e-5)&&dd>1.83&&dd<2.60&&v[k+1]>.60){if(Math.abs(x)<.30)center++;else other++;}}
   assert.ok(S.central&&S.cabin.solo&&wheel>60&&center>80&&other===0&&panes.every(n=>n>40),car.key+' actual central seat and real glazing '+[wheel,center,other,panes]);continue;
  }
  // Both exact 1999 Porsche open roadsters have low seats and a single
  // windscreen, no full side or rear glass. Keep their genuine wheel, low
  // bucket shapes and floor, rather than adding fake glazing to fit a coupe.
  if(['100-19486-boxster','100-19486-550'].includes(car.key)){
   assert.ok(wheel>100&&seats.every(n=>n>20)&&deck>30&&panes[0]===0&&panes[1]===0&&panes[2]>40&&panes[3]===0,car.key+' physical open cockpit');continue;
  }
  // Exact J2815 Ford roadster is an open two-place bench with a separate
  // single front windscreen, no side/rear windows or fictitious movable roof.
  if(car.key==='hundred-j2815'){
   assert.ok(!car.open&&S.cabin.open&&wheel>60&&seats.every(n=>n>15)&&panes[0]===0&&panes[1]===0&&panes[2]>40&&panes[3]===0,car.key+' physical open bench and windscreen');
   continue;
  }
  // The exact Microbus has its low front seats and steering on the
  // fixed chassis beneath the lifting shell, and no rear cab windows.
  // road100-mid-b.test.mjs verifies both fixed seats, cargo tray and hinge.
  if(car.key==='hundred-54513'){
   for(let k=0;k<v.length;k+=STRIDE)if(v[k+16]===3)assert.ok(Math.abs(v[k+13]+.36)<1e-5&&Math.abs(v[k+14]-1.09303)<1e-5&&Math.abs(v[k+15]-z0-.585)<1e-5,car.key+' fixed front steering pivot');
   assert.ok(car.open&&wheel>100&&panes[0]>250&&panes[1]>250&&panes[2]>400&&panes[3]===0,car.key+' actual low cab with opaque cargo rear');continue;
  }
  // Mantaray has one left-offset driver bubble. The dedicated mid-b
  // regression verifies the real seat, lack of a passenger, and fixed floor.
  if(car.key==='hundred-54536'){
   for(let k=0;k<v.length;k+=STRIDE)if(v[k+16]===3)assert.ok(Math.abs(v[k+13]+.20)<1e-5&&Math.abs(v[k+14]-.90)<1e-5&&Math.abs(v[k+15]-z0-2.64)<1e-5,car.key+' offset steering pivot');
   assert.ok(!car.open&&wheel>100&&panes.every(n=>n>100),car.key+' physical asymmetric single-seat bubble');continue;
  }
  // The funny cars of 2014 and 2012: one bucket in the middle of the frame, which stays on the ground while the shell and its glass tip up.
  if(['firebirdfc','camarofc','chargerfc','barracudafc','caddyfc','challfc','100-snake-17824','hundred-54511','100-54543','100-54533','100-mongoose-16452','100-54655-design-center'].includes(car.key)){
   const bucket=lin('#26282c');let centre=0,beside=0;
   for(let k=0;k<v.length;k+=STRIDE){const x=v[k],flag=v[k+16];
    if(flag===0&&v[k+9]===K.COLOR&&bucket.every((q,j)=>Math.abs(q-v[k+6+j])<1e-5)&&Math.abs(v[k+2]-z0-S.seat)<.4)Math.abs(x)<.25?centre++:beside++;
    if(detail===3&&v[k+9]===K.GLASS)assert.equal(flag,7.5,car.key+' glass moves with the shell');
   }
   assert.ok(S.cabin.solo&&S.central&&wheel>100&&centre>80&&beside===0&&panes.every(n=>n>40),car.key+' one driver in the middle '+centre+' '+beside+' '+panes);
   continue;
  }
  // Exact 54517 Tudor Sedan: one left driver bucket and chrome hoop, not
  // a fabricated passenger seat.
  if(car.id===2224){
   const isSedan=car.id===2224,bucket=lin(isSedan?'#1a1b1c':'#222427');let seats=[0,0],center=0,hoop=0;
   for(let k=0;k<v.length;k+=STRIDE){const x=v[k],y=v[k+1],dd=v[k+2]-z0,flag=v[k+16],kind=v[k+9];
    if(flag===3)assert.ok(Math.abs(v[k+13]-(isSedan?-.255:0))<1e-5);
    if(flag===0&&kind===K.COLOR&&bucket.every((q,j)=>Math.abs(q-v[k+6+j])<1e-5)&&Math.abs(dd-S.seat)<.4&&y>.34&&y<.94){seats[+(x>0)]++;if(Math.abs(x)<.26)center++;}
    if(dd>S.seat+.15&&dd<S.seat+.60&&y>.71&&kind===K.METAL)hoop++;
    if(!isSedan&&detail===3&&kind===K.GLASS)assert.equal(flag,7.5,car.key+' glass moves with full shell');
   }
   assert.ok(S.cabin.solo&&wheel>100,car.key+' documented single driver');
   if(isSedan)assert.ok(seats[0]>80&&seats[1]===0&&hoop>60&&panes.every(n=>n>40),car.key+' left bucket & hoop '+[seats,hoop,panes]);
   else assert.ok(S.central&&center>100&&panes.every(n=>n>100),car.key+' fixed central bucket and glass');
   continue;
  }
  // Actual 54520 Belly Tank has a single centered driver.
  // Their independently tested true center seat, steering and chassis floor
  // are not two raised road-car buckets; all common glass material checks above remain.
  if(car.id===2213){
   assert.ok(S.central&&S.cabin.solo&&wheel>100&&panes[0]>140&&panes[1]>140&&panes[2]>180&&panes[3]>400,car.key+' physical central drag cockpit');
   continue;
  }
  // 29215 red/white So-Cal has the real low raked, open-back clear screen.
  if(car.id===2497){assert.ok(S.central&&S.cabin.solo&&wheel>100&&panes[0]+panes[1]+panes[2]+panes[3]>200,car.key+' low clear screen and central steering');assert.ok(v.every(Number.isFinite));continue;}
  // 54522 is the real low topless '40 Ford. Dedicated mid-c test checks both
  // red/ivory seats, fixed floor, genuine steering and separately molded glazing.
  if(car.id===2215){
   assert.ok(S.cabin.open&&wheel>100&&panes[2]>=80&&panes[3]===0,car.key+' physical topless Ford');continue;
  }
  // The G7407 Jack Baldwin race Camaro has a single left-hand bucket,
  // real roll cage and red woven driver's net, rather than a passenger seat.
  if(car.key==='hundred-g7407'){
   const fabric=lin('#242529'),redNet=[lin('#c52124'),lin('#d52628')];const buckets=[0,0];let net=0,cage=0;
   for(let k=0;k<v.length;k+=STRIDE){
    const [x,y,z]=v.slice(k,k+3),dd=z-z0,kind=v[k+9],flag=v[k+16];
    if(flag===3)assert.ok(Math.abs(v[k+13]+.31)<1e-5&&Math.abs(v[k+14]-.94)<1e-5&&Math.abs(v[k+15]-z0-2.13)<1e-5,car.key+' real left steering pivot');
    if(kind===K.COLOR&&fabric.every((c,j)=>Math.abs(c-v[k+6+j])<1e-5)&&dd>2.38&&dd<3.02&&y>.66)buckets[+(x>0)]++;
    if(x<-.50&&y>.85&&dd>2.23&&dd<2.84&&redNet.some(t=>t.every((c,j)=>Math.abs(c-v[k+6+j])<1e-5)))net++;
    if(kind===K.METAL&&Math.abs(x)>.40&&y>.68&&dd>2.02&&dd<3.34)cage++;
   }
   assert.ok(S.cabin.solo&&buckets[0]>80&&buckets[1]===0&&wheel>100&&deck>100&&net>50&&cage>40&&panes.every(n=>n>40),car.key+' physical left race bucket and safety cage');
   continue;
  }
  // Creature shells have a molded central canopy, no conventional steering wheel or two-seat cabin.
  // Assert the actual physical cockpit layout rather than adding a fictitious passenger seat.
  if(['id-fxb09','id-fxb10','id-fxb11','id-gjp00'].includes(car.key)){
   assert.equal(wheel,0,car.key+' no steering wheel in the physical creature shell');
   assert.deepEqual(seats,[0,0]);assert.ok(deck>100);
   assert.deepEqual(panes,[0,0,detail===2?256:624,0],car.key+' central canopy');continue;
  }
  // The Arachnorod has an exposed central engine and red aft molded canopy;
  // the physical toy has no conventional visible cockpit under that bubble.
  if(['id-fxb12','id-gtd67'].includes(car.key)){
   const ruby=lin(car.key==='id-gtd67'?'#d7b832':'#b30a20');let redCanopy=0;
   for(let k=0;k<v.length;k+=STRIDE)if(v[k+9]===K.GLASS&&v[k+2]-z0>2.7&&ruby.every((x,j)=>Math.abs(v[k+6+j]-x)<1e-5))redCanopy++;
   assert.equal(wheel,0);assert.deepEqual(seats,[0,0]);assert.ok(deck>100&&redCanopy>100,car.key+' exposed motor aft canopy');
   assert.deepEqual(panes,[0,0,detail===2?256:624,0]);continue;
  }
  // The four armored Batmobile castings have an armored central capsule with
  // narrow glazing, not transparent conventional two-seat car interiors.
  if(['id-fxb24','id-fxb26','id-fxb27','id-fxb28','id-gtd61','id-hbf92'].includes(car.key)){
   let armor=0;for(let k=0;k<v.length;k+=STRIDE){const zz=v[k+2]-z0;if(v[k+9]===K.COLOR&&Math.abs(v[k])<.30&&zz>a&&zz<d&&v[k+1]>.7)armor++;}
   assert.ok(S.cabin.closed&&S.cabin.solo&&wheel===0&&deck>300&&panes[0]>250&&panes[1]>250&&panes[2]>500&&panes[3]===0&&armor>600,car.key+' closed armored capsule');continue;
  }
  // Bruce Meyer Gallery's actual 1952 Indy cast has a solid white cowl,
  // not fictitious glazing, and the dragster has one clear low windscreen.
  if([2495,2496].includes(car.id)){
   const fabric=lin(car.id===2495?'#b92d32':'#17191c');let center=0,other=0;
   assert.ok(S.central&&S.cabin.solo&&!car.open&&wheel>100);
   for(let k=0;k<v.length;k+=STRIDE){let dd=v[k+2]-z0;if(v[k+16]===3){assert.equal(v[k+13],0);assert.ok(Math.abs(v[k])<.16);}
    if(v[k+9]===K.COLOR&&v[k+16]===0&&fabric.every((n,j)=>Math.abs(n-v[k+6+j])<1e-6)&&Math.abs(dd-S.seat)<.39&&v[k+1]>.48){if(Math.abs(v[k])<.28)center++;else other++;}}
   assert.ok(center>40&&other===0,car.key+' single fixed race bucket');
   if(car.id===2495)assert.deepEqual(panes,[0,0,0,0],car.key+' real opaque cowl');else assert.ok(panes[0]===0&&panes[1]===0&&panes[2]>100&&panes[3]===0,car.key+' one clear windshield');
   continue;
  }
  // Bugatti Type 59 HNJ62 is a single-seat period racer with an offset
  // right-hand wooden wheel, one small aero screen and detachable engine hood.
  if(car.id===4019){const fabric=lin('#955429');let center=0,others=0;
   for(let k=0;k<v.length;k+=STRIDE){const x=v[k],y=v[k+1],dd=v[k+2]-z0;if(v[k+16]===3)assert.ok(Math.abs(v[k+13]-.15)<1e-5);if(v[k+9]===K.COLOR&&fabric.every((q,j)=>Math.abs(q-v[k+6+j])<1e-6)&&dd>2.30&&dd<2.8&&y>.43){if(Math.abs(x)<.27)center++;else others++;}}
   assert.ok(S.rhd&&S.cabin.solo&&car.open&&wheel>100&&center>100&&others===0&&panes[0]===0&&panes[1]===0&&panes[2]+panes[3]>40,car.key+' physical single-seat racer '+[wheel,center,others,panes]);continue;}
  // 29703 physical funny car has one fixed central racing bucket and printed rear lights; no hinge is claimed.
  if(car.key==='100-29703-chi-town'){
   const bucket=lin('#222427');let central=0,passengers=0;
   assert.ok(S.cabin.solo&&!car.open);
   for(let k=0;k<v.length;k+=STRIDE){const x=v[k],dd=v[k+2]-z0;
    if(v[k+9]===K.COLOR&&bucket.every((c,j)=>Math.abs(c-v[k+6+j])<1e-6)&&Math.abs(dd-S.seat)<.38&&v[k+1]>.34){assert.equal(v[k+16],0);if(Math.abs(x)<.26)central++;else passengers++;}
    if(v[k+16]===3){assert.equal(v[k+13],0);assert.ok(Math.abs(v[k+14]-.75)<1e-5);}
   }
   assert.ok(wheel>100&&central>50&&passengers===0&&panes.every(n=>n>40),car.key+' fixed single racer cockpit');continue;
  }
  // HPJ32/HPJ28 are opaque Silkstone sculptures with no transparent
  // glazing, visible cabin steering, or artificial opening parts.
  if([5015,5016,5018,5019,5020,5021].includes(car.id)){
   const palette=({5015:['#a77c76','#bf918a','#d6aaa2','#ead0c7','#f0d9d2'],5016:['#6c9ba9','#87b2bd','#abcbd3','#c4dfe1','#e4eef0'],5018:['#aaa9a5','#c6c5bd','#e0ded7','#b5b4ad','#f1eee7'],5019:['#747a77','#969b98','#c6cbc6','#a8ada9','#e0e1dc'],5020:['#15181a','#24292b','#3e4545','#515959','#737b7b'],5021:['#956137','#c17938','#dbac62','#b9894a','#7c553a']}[car.id]).map(lin);let crystal=0,body=0;
   for(let k=0;k<v.length;k+=STRIDE){if(v[k+9]===K.COLOR&&v[k+16]===0){body++;if(palette.some(c=>c.every((q,j)=>Math.abs(q-v[k+6+j])<1e-5)))crystal++;}}
   assert.ok(!car.open&&wheel===0&&panes.every(n=>n===0)&&body>500&&crystal>100,car.key+' physical opaque sculpture '+[wheel,panes,body,crystal]);continue;
  }
  // HPJ29 is the physical Bonsai Speedster: two low indigo fabric buckets
  // and a separate clear open windshield, not a tall modern cockpit.
  if(car.id===5014){
   const fabric=[lin('#1b3660'),lin('#416b9c'),lin('#6184b2'),lin('#d5e0da')],molded=[0,0];let shelf=0,glass=0;
   for(let k=0;k<v.length;k+=STRIDE){const x=v[k],y=v[k+1],d0=v[k+2]-z0,flag=v[k+16];if(flag===3)assert.ok(Math.abs(v[k+13]+.28)<1e-5);if(v[k+9]===K.GLASS){assert.equal(flag,0);assert.ok(d0<1.92);glass++;}if(flag===0&&v[k+9]===K.COLOR&&fabric.some(c=>c.every((q,j)=>Math.abs(q-v[k+6+j])<1e-5))){if(d0>1.70&&d0<2.4&&Math.abs(x)>.07&&Math.abs(x)<.55&&y>.42)molded[+(x>0)]++;if(d0>2.40&&d0<2.79&&y>.68)shelf++;}}
   assert.ok(S.cabin.solo&&S.cabin.open.opaqueCowl&&!car.open&&wheel>60&&molded.every(n=>n>60)&&glass>100&&shelf>50,car.key+' genuine indigo cockpit '+[wheel,molded,glass,shelf]);continue;
  }
  // MoMA JGL49 is a genuine topless roadster. Its official open-hood photograph
  // shows a left wooden steering wheel, two pale upholstered seats and a single
  // clear windshield; no fictitious side or rear glazing.
  if(car.id===5005){assert.ok(S.cabin.open&&wheel>100&&seats.every(n=>n>30)&&panes[0]===0&&panes[1]===0&&panes[2]>100&&panes[3]===0,car.key+' physical roadster cockpit');continue;}
  // Low period two-piece molded seats are documented on the MoMA 911
  // and the 1968 original Redlines (rather than high modern racing buckets).
  // Check the actual upholstered meshes, steering, glass and roof clearance.
  if([5007,6002,6003,6004,6012,7005].includes(car.id)){
   const fabric=lin(S.trimming[0]),molded=[0,0],tall=[0,0];
   for(let k=0;k<v.length;k+=STRIDE){const x=v[k],y=v[k+1],dd=v[k+2]-z0;if(v[k+16]===0&&v[k+9]===K.COLOR&&fabric.every((q,j)=>Math.abs(q-v[k+6+j])<1e-6)&&Math.abs(dd-S.seat)<.44&&Math.abs(x)>.12&&Math.abs(x)<.62){molded[+(x>0)]++;if(y>cabinTop-.045)tall[+(x>0)]++;}}
   const glazing=S.cabin.sideOpen?panes[0]===0&&panes[1]===0&&panes[2]>40&&panes[3]>40:panes.every(n=>n>40);
   assert.ok(S.cabin.periodSeat&&wheel>100&&deck>100&&molded.every(n=>n>60)&&tall.every(n=>n===0)&&glazing,car.key+' period seats '+molded+' roof '+tall+' panes '+panes);continue;
  }
  // Original US Ford J-Car's low black molded RHD bucket seats and opaque rear shell.
  if(car.id===6011){
   const fabric=lin(S.trimming[0]),molded=[0,0],tall=[0,0];for(let k=0;k<v.length;k+=STRIDE){const x=v[k],y=v[k+1],dd=v[k+2]-z0;if(v[k+16]===0&&v[k+9]===K.COLOR&&fabric.every((q,j)=>Math.abs(q-v[k+6+j])<1e-6)&&Math.abs(dd-S.seat)<.44&&Math.abs(x)>.12&&Math.abs(x)<.62){molded[+(x>0)]++;if(y>cabinTop-.045)tall[+(x>0)]++;}}
   assert.ok(S.rhd&&S.cabin.periodSeat&&S.cabin.closed&&wheel>100&&deck>100&&molded.every(n=>n>60)&&tall.every(n=>n===0)&&panes[0]>40&&panes[1]>40&&panes[2]>40&&panes[3]===0,car.key+' molded RHD seats '+[molded,tall,panes]);continue;
  }
  // 6261 Splittin' Image has two fully independent original cockpits.
  if(car.id===6017){
   const fabric=lin('#392b22'),pivots=[0,0],molded=[0,0],glass=[0,0];
   for(let k=0;k<v.length;k+=STRIDE){const x=v[k],d0=v[k+2]-z0,flag=v[k+16];
    if(flag===3)pivots[+(v[k+13]>0)]++;
    if(v[k+9]===K.GLASS){assert.equal(flag,0);if(Math.abs(x)>.13)glass[+(x>0)]++;}
    if(flag===0&&v[k+9]===K.COLOR&&fabric.every((q,j)=>Math.abs(q-v[k+6+j])<1e-5)&&Math.abs(d0-S.seat)<.60&&Math.abs(x)>.17)molded[+(x>0)]++;
   }
   assert.ok(S.cabin.solo&&S.cabin.open.opaqueCowl&&!car.open&&pivots.every(n=>n>60)&&molded.every(n=>n>60)&&glass.every(n=>n>100),car.key+' two original independent cockpits '+[pivots,molded,glass]);continue;
  }
  // Original 1970 physical Grand Prix pair: 312P has a low U-shaped
  // blue wind deflector and two molded seats; 917 has the tapering rear
  // glass on the opening engine cover, not modern tall race seats.
  if([6041,6042].includes(car.id)){
   const fabric=lin(car.id===6041?'#1b1d1e':'#ece8d7'),molded=[0,0],tall=[0,0];let glazed=0,movedGlass=0;
   for(let k=0;k<v.length;k+=STRIDE){const x=v[k],y=v[k+1],d0=v[k+2]-z0;
    if(v[k+9]===K.GLASS){glazed++;if(v[k+16]>=7&&v[k+16]<8)movedGlass++;}
    if(v[k+16]===0&&v[k+9]===K.COLOR&&fabric.every((q,j)=>Math.abs(q-v[k+6+j])<1e-5)&&Math.abs(d0-S.seat)<.45&&Math.abs(x)>.12&&Math.abs(x)<.60){molded[+(x>0)]++;if(y>cabinTop-.04)tall[+(x>0)]++;}
   }
   assert.ok(S.rhd&&car.open&&wheel>100&&molded.every(n=>n>60)&&tall.every(n=>n===0),car.key+' physically low paired seats');
   if(car.id===6041){assert.ok(S.cabin.open.opaqueCowl&&panes[2]>100&&panes[3]===0&&glazed>100&&movedGlass===0,car.key+' actual fixed open wind deflector');}
   else {assert.ok(S.cabin.rearTaper&&panes.every(n=>n>40)&&glazed>500,car.key+' actual tapered rear window');assert.equal(movedGlass>0,detail===3);}
   continue;
  }
  // Original US Can-Am castings have true shallow RHD molded seats and
  // a short U-shaped transparent windshield, not a two-door coupe cabin.
  if([6020,6021].includes(car.id)){
   const fabric=lin(S.trimming?.[0]|| (car.id===6020?'#392a24':'#222622')),molded=[0,0],glass=[0,0],cx=car.id===6020?.28:.245;
   for(let k=0;k<v.length;k+=STRIDE){const x=v[k],y=v[k+1],d0=v[k+2]-z0,flag=v[k+16];if(flag===3)assert.ok(Math.abs(v[k+13]-cx)<1e-5);if(v[k+9]===K.GLASS){assert.equal(flag,0);glass[+(x>0)]++;}if(flag===0&&v[k+9]===K.COLOR&&fabric.every((q,j)=>Math.abs(q-v[k+6+j])<1e-5)&&Math.abs(d0-S.seat)<.44&&Math.abs(x)>.12&&y>.40)molded[+(x>0)]++;}
   assert.ok(S.rhd&&S.cabin.solo&&S.cabin.open.opaqueCowl&&car.open&&wheel>60&&molded.every(n=>n>60)&&glass.every(n=>n>60),car.key+' two molded seats and fixed U-shaped screen '+[wheel,molded,glass]);continue;
  }
  // US Mark IV and HK Lola: original low RHD pair of molded period seats
  // and an opaque metal rear engine cover. No elevated modern seat backs.
  if([6022,6023].includes(car.id)){
   const fabric=lin(S.trimming[0]),molded=[0,0],tall=[0,0];
   for(let k=0;k<v.length;k+=STRIDE){const x=v[k],y=v[k+1],d0=v[k+2]-z0;if(v[k+16]===0&&v[k+9]===K.COLOR&&fabric.every((q,j)=>Math.abs(q-v[k+6+j])<1e-5)&&Math.abs(d0-S.seat)<.46&&Math.abs(x)>.12&&Math.abs(x)<.62){molded[+(x>0)]++;if(y>cabinTop-.04)tall[+(x>0)]++;}}
   assert.ok(S.rhd&&S.cabin.periodSeat&&S.cabin.closed&&car.open&&wheel>100&&deck>60&&molded.every(n=>n>60)&&tall.every(n=>n===0)&&panes[0]>40&&panes[1]>40&&panes[2]>40&&panes[3]===0,car.key+' period molded RHD seats '+[wheel,deck,molded,tall,panes]);continue;
  }
  // HK 1969 Grand Prix cars: real one-seat open cockpit, short blue wrap screen.
  // A Shelby is left-offset, the three others are centered. No extra passenger
  // bucket to satisfy a generic two-seat road car heuristic.
  if([6024,6025,6026,6027].includes(car.id)){
   const tint=lin('#4b92b8'),fabric=lin(S.trimming[0]),cx=car.id===6027?-.235:0;let seat=0,other=0,window=0;
   for(let k=0;k<v.length;k+=STRIDE){const x=v[k],y=v[k+1],d0=v[k+2]-z0,flag=v[k+16];
    if(flag===3)assert.ok(Math.abs(v[k+13]-cx)<1e-5,car.key+' physical driver pivot');
    if(v[k+9]===K.GLASS){assert.equal(flag,0);assert.ok(tint.every((t,j)=>Math.abs(v[k+6+j]-t)<1e-5));window++;}
    if(flag===0&&v[k+9]===K.COLOR&&fabric.every((q,j)=>Math.abs(q-v[k+6+j])<1e-5)&&Math.abs(d0-S.seat)<.6&&y>.35){if(Math.abs(x-cx)<.27)seat++;else other++;}
   }
   assert.ok(S.cabin.solo&&S.cabin.open.opaqueCowl&&!car.open&&wheel>60&&window>80&&seat>60&&other===0,car.key+' exact single seat and blue wrap glass '+[wheel,window,seat,other]);continue;
  }
  // The original 1968 fixed bubble domes: two molded cream seats, opaque-free
  // curved glass and either a period control stick or an actual steering wheel.
  if([6014,6015].includes(car.id)){
   const fabric=lin('#e0d2ac'),molded=[0,0];let glassCount=0,glassMove=0;
   for(let k=0;k<v.length;k+=STRIDE){const x=v[k],y=v[k+1],dd=v[k+2]-z0;if(v[k+9]===K.GLASS){glassCount++;if(v[k+16]>=6)glassMove++;}if(v[k+16]===0&&v[k+9]===K.COLOR&&fabric.every((q,j)=>Math.abs(q-v[k+6+j])<1e-6)&&Math.abs(dd-S.seat)<.48&&Math.abs(x)>.12&&Math.abs(x)<.62&&y>.43)molded[+(x>0)]++;}
   assert.ok(S.cabin.solo&&S.cabin.open.opaqueCowl&&!car.open&&wheel>(car.id===6014?30:60)&&molded.every(n=>n>60)&&glassCount>150&&glassMove===0,car.key+' fixed dome '+[wheel,molded,glassCount,glassMove]);continue;
  }
  // US Python's exact cream molded buckets with small headrests and clear rear glazing.
  if(car.id===6013){
   const fabric=lin('#e0d4b5'),molded=[0,0],tall=[0,0];for(let k=0;k<v.length;k+=STRIDE){const x=v[k],y=v[k+1],dd=v[k+2]-z0;if(v[k+16]===0&&v[k+9]===K.COLOR&&fabric.every((q,j)=>Math.abs(q-v[k+6+j])<1e-6)&&Math.abs(dd-S.seat)<.47&&Math.abs(x)>.12&&Math.abs(x)<.62){molded[+(x>0)]++;if(y>cabinTop-.045)tall[+(x>0)]++;}}
   assert.ok(S.cabin.solo&&wheel>60&&deck>100&&molded.every(n=>n>60)&&tall.every(n=>n===0)&&panes.every(n=>n>40),car.key+' molded seats '+[wheel,deck,molded,tall,panes]);continue;
  }
  // The original US 6207 and 6218 have molded ivory two-part seats
  // and a matching wheel, with no fictitious glass in the open sides.
  if([6009,6010].includes(car.id)){
   const fabric=lin('#e1d2b0'),molded=[0,0],tall=[0,0];for(let k=0;k<v.length;k+=STRIDE){const x=v[k],y=v[k+1],dd=v[k+2]-z0;if(v[k+16]===0&&v[k+9]===K.COLOR&&fabric.every((q,j)=>Math.abs(q-v[k+6+j])<1e-6)&&Math.abs(dd-S.seat)<.46&&Math.abs(x)>.12&&Math.abs(x)<.62){molded[+(x>0)]++;if(y>cabinTop-.045)tall[+(x>0)]++;}}
   assert.ok(S.cabin.solo&&wheel>60&&deck>100&&molded.every(n=>n>60)&&tall.every(n=>n===0)&&panes[0]===0&&panes[1]===0&&panes[2]>40&&panes[3]>40,car.key+' molded cream seats '+[wheel,deck,molded,tall,panes]);continue;
  }
  // Physical 00002 employee 1999 Ford panel: explicitly plated gold
  // seats/interior and yellow windows on the original loose model, not
  // the tall modern fabric seats of an ordinary vehicle.
  if(car.id===7010){
   const gold=lin('#bc8e42'),molded=[0,0];let yellow=0;
   for(let k=0;k<v.length;k+=STRIDE){const x=v[k],y=v[k+1],d0=v[k+2]-z0;
    if(v[k+16]===0&&v[k+9]===K.METAL&&gold.every((c,j)=>Math.abs(c-v[k+6+j])<1e-5)&&Math.abs(d0-S.seat)<.52&&Math.abs(x)>.12&&Math.abs(x)<.58&&y>.55&&y<1.50)molded[+(x>0)]++;
    if(v[k+9]===K.GLASS&&v[k+16]===0&&v[k+6]>v[k+8]*3&&v[k+11]>.8)yellow++;
   }
   assert.ok(wheel>60&&molded.every(n=>n>100)&&panes[0]>40&&panes[1]>40&&panes[2]>40&&panes[3]===0&&yellow>100,car.key+' genuine gold interior and yellow glazing '+[wheel,molded,panes,yellow]);continue;
  }
  // Original 1970 Seasider is an open-side pickup cabin. Validate its
  // correctly molded low seats and two real glazed end panes; rear boat
  // remains independent rather than replacing the rear windshield.
  // Original 6405 uses open side windows and light molded seats, not the
  // modern retool's four glass surfaces and taller fabric seat cushions.
  // These original two-seat concept castings have their own glazing: the
  // Jack Rabbit uses a front wraparound angular windshield with open rear,
  // and Swingin' Wing uses two independent closed pods, no rear windshield.
  // Period 1970 castings: Mantis has two clear movable halves, Tri-Baby
  // has pointed side/forward glazing and no rear screen, both Spoilers
  // have open sides and two low original molded period seats.
  // These original period interiors have low seats and real open side
  // glazing. Light My Firebird is an actual open convertible, with only
  // its small original windshield and two light molded seats.
  if([6067,6068,6095].includes(car.id)){const fabric=lin('#272b29'),molded=[0,0],glass=[0,0];for(let k=0;k<v.length;k+=STRIDE){const x=v[k],dd=v[k+2]-z0,f=Math.floor(v[k+16]+1e-5);if(f===0&&v[k+9]===K.COLOR&&fabric.every((q,j)=>Math.abs(q-v[k+6+j])<1e-5)&&Math.abs(dd-S.seat)<.5&&Math.abs(x)>.13&&Math.abs(x)<.72&&v[k+1]>.94)molded[+(x>0)]++;if(v[k+9]===K.GLASS){assert.equal(f,0);glass[+(x>0)]++;}}assert.ok(wheel>100&&molded.every(n=>n>100)&&glass.every(n=>n>200)&&panes[0]>200&&panes[1]>200&&panes[2]>300&&panes[3]===0,car.key+' authentic fixed panoramic tractor cab '+[wheel,molded,glass,panes]);continue;}
  if([6065,6066].includes(car.id)){const fabric=lin('#ddd5ba'),molded=[0,0],glass=[0,0];for(let k=0;k<v.length;k+=STRIDE){const x=v[k],dd=v[k+2]-z0,f=Math.floor(v[k+16]+1e-5);if(f===0&&v[k+9]===K.COLOR&&fabric.every((q,j)=>Math.abs(q-v[k+6+j])<1e-5)&&Math.abs(dd-S.seat)<.5&&Math.abs(x)>.13&&Math.abs(x)<.72&&v[k+1]>.87)molded[+(x>0)]++;if(v[k+9]===K.GLASS){assert.equal(f,0);glass[+(x>0)]++;}}assert.ok(wheel>100&&molded.every(n=>n>100)&&glass.every(n=>n>100)&&panes[0]>40&&panes[1]>40&&panes[2]>150&&panes[3]>20,car.key+' original tall panoramic cab with molded cream seats '+[wheel,molded,glass,panes]);continue;}
  if([6063,6064].includes(car.id)){const fabric=lin('#ede4c6'),molded=[0,0],glass=[0,0];let movedGlass=0;for(let k=0;k<v.length;k+=STRIDE){const x=v[k],dd=v[k+2]-z0,f=Math.floor(v[k+16]+1e-5);if(f===0&&v[k+9]===K.COLOR&&fabric.every((q,j)=>Math.abs(q-v[k+6+j])<1e-5)&&Math.abs(dd-S.seat)<.5&&Math.abs(x)>.09&&Math.abs(x)<.67&&v[k+1]>.75)molded[+(x>0)]++;if(v[k+9]===K.GLASS){glass[+(x>0)]++;if(f===7)movedGlass++;}}assert.ok(wheel>100&&molded.every(n=>n>100)&&glass.every(n=>n>50)&&panes[0]>40&&panes[1]>40&&panes[2]>80,car.key+' exact molded cab interior and blue glazing '+[wheel,molded,glass,panes]);if(car.id===6063)assert.ok(panes[3]===0&&movedGlass===0);else{assert.ok(panes[3]>20);assert.equal(movedGlass>0,detail===3);}continue;}
  if([6061,6062].includes(car.id)){const seat=[0,0],gl=[0,0],fabric=lin('#252923');let center=0,other=0,moved=0;for(let k=0;k<v.length;k+=STRIDE){const x=v[k],dd=v[k+2]-z0,f=Math.floor(v[k+16]+1e-5);if(v[k+9]===K.GLASS){gl[+(x>0)]++;if(f===9)moved++;}if(f===0&&v[k+9]===K.COLOR&&fabric.every((q,j)=>Math.abs(q-v[k+6+j])<1e-5)&&Math.abs(dd-S.seat)<.60&&Math.abs(x)<.58&&v[k+1]>.38){seat[+(x>0)]++;if(Math.abs(x)<.28)center++;else other++;}}assert.ok(S.cabin.solo&&wheel>100&&gl.every(n=>n>100)&&seat.every(n=>n>60),car.key+' original physical low molded cockpit '+[wheel,gl,seat]);if(car.id===6061){assert.ok(S.cabin.open.opaqueCowl&&panes[0]>100&&panes[1]>100&&panes[2]>100&&panes[3]===0&&moved===0);}else{assert.ok(S.central&&center>120&&other<40&&panes[0]+panes[1]>60&&panes[2]>100&&panes[3]>100,car.key+' single central seat and actual closed canopy '+[center,other,panes]);assert.equal(moved>0,detail===3);}continue;}
  if([6059,6060,6089,6101].includes(car.id)){const plastic=lin('#202322'),cast=lin('#c4c7c0');let seat=0,cage=0,engine=0,prop=0,glass=0;for(let k=0;k<v.length;k+=STRIDE){const dd=v[k+2]-z0,x=Math.abs(v[k]),y=v[k+1],f=Math.floor(v[k+16]+1e-5),kind=v[k+9],color=c=>c.every((n,j)=>Math.abs(v[k+6+j]-n)<1e-5);if(kind===K.GLASS){assert.equal(f,detail===3?7:0);glass++;}if(f===0&&kind===K.COLOR&&color(plastic)&&x<.21&&dd>2.6&&dd<3.35&&y>.43)seat++;if(f===0&&kind===K.COLOR&&color(plastic)&&x>.20&&dd>2.4&&dd<3.7&&y>.73)cage++;if(f===0&&kind===K.METAL&&color(cast)&&dd>1.23&&dd<2.1&&y>.34)engine++;if(f===10)prop++;}assert.ok(S.central&&S.cabin.solo&&S.cabin.sideOpen&&wheel>=75&&seat>15&&cage>20&&engine>100&&glass>100&&panes[0]===0&&panes[1]===0&&panes[2]>100&&panes[3]>100,car.key+' physical original single bucket and cage '+[wheel,seat,cage,engine,glass,panes]);assert.equal(prop>0,detail===3);continue;}
  if([6056,6057,6058].includes(car.id)){const fabric=lin(car.trim),molded=[0,0],glass=[0,0];for(let k=0;k<v.length;k+=STRIDE){const x=v[k],dd=v[k+2]-z0;if(v[k+16]===0&&v[k+9]===K.COLOR&&fabric.every((q,j)=>Math.abs(q-v[k+6+j])<1e-5)&&Math.abs(dd-S.seat)<.65&&Math.abs(x)>.08&&Math.abs(x)<.58&&v[k+1]>.31)molded[+(x>0)]++;if(v[k+9]===K.GLASS)glass[+(x>0)]++;}assert.ok(wheel>100&&molded.every(n=>n>(car.id===6057?100:60))&&glass.every(n=>n>(car.id===6057?25:100)),car.key+' original low molded seats and glazing '+[molded,glass]);if(car.id===6057)assert.ok(S.cabin.open.bare&&panes[3]===0);else assert.ok(S.cabin.sideOpen&&panes[0]===0&&panes[1]===0&&panes[2]>100&&panes[3]>100);continue;}
  if([6052,6053,6054,6055].includes(car.id)){const fabric=lin(car.trim),molded=[0,0],glass=[0,0];for(let k=0;k<v.length;k+=STRIDE){const x=v[k],dd=v[k+2]-z0;if(v[k+16]===0&&v[k+9]===K.COLOR&&fabric.every((q,j)=>Math.abs(q-v[k+6+j])<1e-5)&&Math.abs(dd-S.seat)<.6&&Math.abs(x)>.08&&Math.abs(x)<.58&&v[k+1]>.31)molded[+(x>0)]++;if(v[k+9]===K.GLASS)glass[+(x>0)]++;}assert.ok(wheel>100&&molded.every(n=>n>60)&&glass.every(n=>n>100),car.key+' original low pair of seats and glazing '+[molded,glass]);if(car.id===6053)assert.ok(S.cabin.closed&&panes[0]>100&&panes[1]>100&&panes[2]>100&&panes[3]===0);if([6054,6055].includes(car.id))assert.ok(S.cabin.sideOpen&&panes[0]===0&&panes[1]===0&&panes[2]>100&&panes[3]>100);continue;}
  if([6050,6051].includes(car.id)){const fabric=lin(car.trim),molded=[0,0],glass=[0,0];for(let k=0;k<v.length;k+=STRIDE){const x=v[k],dd=v[k+2]-z0;if(v[k+16]===0&&v[k+9]===K.COLOR&&fabric.every((q,j)=>Math.abs(q-v[k+6+j])<1e-5)&&dd>1.75&&dd<2.55&&Math.abs(x)>.08&&Math.abs(x)<.58&&v[k+1]>.31)molded[+(x>0)]++;if(v[k+16]===0&&v[k+9]===K.GLASS)glass[+(x>0)]++;}assert.ok(S.cabin.open.opaqueCowl&&wheel>100&&molded.every(n=>n>=100)&&glass.every(n=>n>150),car.key+' genuine low pair of seats and clear original glazing '+[molded,glass]);continue;}
  if(car.id===6049){const fabric=lin('#e0d9b9'),molded=[0,0];for(let k=0;k<v.length;k+=STRIDE){const x=v[k],dd=v[k+2]-z0;if(v[k+16]===0&&v[k+9]===K.COLOR&&fabric.every((q,j)=>Math.abs(q-v[k+6+j])<1e-5)&&Math.abs(dd-S.seat)<.55&&Math.abs(x)>.08&&Math.abs(x)<.58&&v[k+1]>.4)molded[+(x>0)]++;}assert.ok(S.cabin.sideOpen&&S.cabin.periodSeat&&wheel>60&&molded.every(n=>n>=60)&&panes[0]===0&&panes[1]===0&&panes[2]>100&&panes[3]>100,car.key+' original two low seats and open side glazing '+[molded,panes]);continue;}
  if(car.id===6047){
   const fabric=lin('#252529'),molded=[0,0];
   for(let k=0;k<v.length;k+=STRIDE){const x=v[k],dd=v[k+2]-z0;
    if(v[k+16]===0&&v[k+9]===K.COLOR&&fabric.every((q,j)=>Math.abs(q-v[k+6+j])<1e-5)&&Math.abs(dd-S.seat)<.45&&Math.abs(x)>.12&&Math.abs(x)<.60)molded[+(x>0)]++;
   }
   assert.ok(S.cabin.sideOpen&&S.cabin.periodSeat&&wheel>60&&deck>100&&molded.every(n=>n>60)&&panes[0]===0&&panes[1]===0&&panes[2]>100&&panes[3]>100,car.key+' actual low original open-side cabin '+[wheel,deck,molded,panes]);continue;
  }
  // Original 1969 US customs and HK European sedans use low molded
  // period seats. Preserve their distinct paired cushions and backrests,
  // exact chosen material, actual steering wheel and full glasshouse.
  if([6032,6033,6034,6035,6037,6038,6039,6071].includes(car.id)){
   const fabric=lin(S.trimming[0]),molded=[0,0],backs=[0,0],cushions=[0,0];
   for(let k=0;k<v.length;k+=STRIDE){const x=v[k],y=v[k+1],dd=v[k+2]-z0;
    if(v[k+16]===0&&v[k+9]===K.COLOR&&fabric.every((q,j)=>Math.abs(q-v[k+6+j])<1e-5)&&Math.abs(dd-S.seat)<.45&&Math.abs(x)>.12&&Math.abs(x)<.65&&y>.40){const s=+(x>0);molded[s]++;if(y>.74)backs[s]++;if(y<.61)cushions[s]++;}
   }
   assert.ok(S.cabin.periodSeat&&wheel>60&&deck>100&&molded.every(n=>n>=80)&&backs.every(n=>n>=12)&&cushions.every(n=>n>=50)&&panes.every(n=>n>40),car.key+' exact period seats '+[wheel,deck,molded,backs,cushions,panes]);continue;
  }
  // H6498 Passion Too uses the original low white upholstered cushions and
  // backrests under its short fitted convertible roof, not modern tall race
  // seats. Check their exact material, both distinct sides, cushions, backs,
  // steering wheel and all four real glass groups in both studio meshes.
  if(car.id===7015){
   const fabric=lin('#e5dfcf'),seats=[0,0],backs=[0,0],cushions=[0,0];
   for(let k=0;k<v.length;k+=STRIDE){const x=v[k],y=v[k+1],dd=v[k+2]-z0;
    if(v[k+16]===0&&v[k+9]===K.COLOR&&fabric.every((q,j)=>Math.abs(q-v[k+6+j])<1e-5)&&Math.abs(dd-S.seat)<.45&&Math.abs(x)>.12&&Math.abs(x)<.65&&y>.40){
     const s=+(x>0);seats[s]++;if(y>.75)backs[s]++;if(y<.61)cushions[s]++;
    }
   }
   assert.ok(S.cabin.periodSeat&&wheel>60&&deck>100&&seats.every(n=>n>=80)&&backs.every(n=>n>=12)&&cushions.every(n=>n>=50)&&panes.every(n=>n>40),car.key+' exact period white seats '+[wheel,deck,seats,backs,cushions,panes]);continue;
  }
  if([6072,6073,6074,6075,6076,6077,6078,6079].includes(car.id)){const fabric=lin(S.trimming[0]),molded=[0,0],backs=[0,0],cushions=[0,0];for(let k=0;k<v.length;k+=STRIDE){const x=v[k],y=v[k+1],dd=v[k+2]-z0;if(v[k+16]===0&&v[k+9]===K.COLOR&&fabric.every((q,j)=>Math.abs(q-v[k+6+j])<1e-5)&&Math.abs(dd-S.seat)<.60&&Math.abs(x)>.08&&Math.abs(x)<.65&&y>.34){const s=+(x>0);molded[s]++;if(y>.65)backs[s]++;if(y<.60)cushions[s]++;}}// The transparent Bye Focal cover has separate lateral lens facets before the cabin. Count only actual cabin triangles.
   let cabinPanes=panes;if(car.id===6078){cabinPanes=[0,0,0,0];for(let j=0;j<i.length;j+=3){const k=i[j]*STRIDE,d0=v[k+2]-z0;if(v[k+9]!==K.GLASS||d0<S.cabin.a-.06||d0>S.cabin.d+.06)continue;const x=v[k+3],z=v[k+5];if(Math.abs(x)>.7)cabinPanes[+(x>0)]++;else if(Math.abs(z)>.15)cabinPanes[2+Number(z>0)]++;}assert.ok(panes[0]>40&&panes[1]>40,'actual molded clear hood facets');}
   const panesOK=S.cabin.sideOpen?cabinPanes[0]===0&&cabinPanes[1]===0&&cabinPanes[2]>40&&cabinPanes[3]>40:cabinPanes.every(n=>n>40);assert.ok(S.cabin.periodSeat&&wheel>60&&deck>100&&molded.every(n=>n>=80)&&backs.every(n=>n>=25)&&cushions.every(n=>n>=50)&&panesOK,car.key+' exact original low cockpit '+[wheel,deck,molded,backs,cushions,panes]);continue;}
  if(car.id===6080){
   const domes=[0,0],actual=[0,0],cushions=[0,0],backrests=[0,0],fabric=lin('#242925');
   for(let k=0;k<v.length;k+=STRIDE){const x=v[k],y=v[k+1],d0=v[k+2]-z0,q=Number(x>0);
    if(v[k+9]===K.GLASS&&d0>=1.47&&d0<=2.88&&Math.abs(x)>.04){domes[q]++;if(y>.93)actual[q]++;}
    if(v[k+9]===K.COLOR&&v[k+16]===0&&Math.abs(x)>.12&&Math.abs(x)<.57&&d0>1.75&&d0<2.51&&fabric.every((n,j)=>Math.abs(n-v[k+6+j])<1e-5)){if(y<.71)cushions[q]++;if(y>.73)backrests[q]++;}
   }
   assert.ok(wheel>60&&domes.every(n=>n>130)&&actual.every(n=>n>35)&&cushions.every(n=>n>50)&&backrests.every(n=>n>20),car.key+' two real bubble windows with two molded seat backs and one steering wheel '+[wheel,domes,actual,cushions,backrests]);continue;
  }
  if(car.id===6081){
   const benches=[0,0],cushions=[0,0],backrests=[0,0],fabric=[.026,.030,.026];let front=0;
   for(let k=0;k<v.length;k+=STRIDE){const x=v[k],y=v[k+1],d0=v[k+2]-z0,q=Number(x>0);
    if(v[k+9]===K.GLASS&&d0>1.90&&d0<2.20&&y>1.10)front++;
    if(v[k+9]===K.COLOR&&v[k+16]===0&&Math.abs(x)>.08&&Math.abs(x)<.60&&d0>2.22&&d0<3.65&&fabric.every((n,j)=>Math.abs(n-v[k+6+j])<1e-5)){benches[q]++;if(y<.69)cushions[q]++;if(y>.75)backrests[q]++;}
   }
   assert.ok(wheel>60&&front>40&&benches.every(n=>n>80)&&cushions.every(n=>n>35)&&backrests.every(n=>n>25),car.key+' authentic removable-roof period benches and real front screen '+[wheel,front,benches,cushions,backrests]);continue;
  }
  if(car.id===6082){
   let roof=0,front=0,rear=0;const benches=[0,0],fabric=lin('#34372c');
   for(let k=0;k<v.length;k+=STRIDE){const x=v[k],y=v[k+1],d0=v[k+2]-z0,q=Number(x>0);
    if(v[k+9]===K.GLASS){if(y>2.0&&d0>2.0&&d0<3.4)roof++;if(d0<1.82&&y>1.2)front++;if(d0>3.55&&y>1.45)rear++;}
    if(v[k+9]===K.COLOR&&v[k+16]===0&&Math.abs(x)>.10&&Math.abs(x)<.60&&d0>1.8&&d0<3.51&&y>.46&&fabric.every((n,j)=>Math.abs(n-v[k+6+j])<1e-5))benches[q]++;
   }
   assert.ok(wheel>60&&roof>100&&front>70&&rear>70&&benches.every(n=>n>80),car.key+' real roof/windscreen/rear glass and molded benches '+[wheel,roof,front,rear,benches]);continue;
  }
  if([6085,6086].includes(car.id)){const fabric=lin(car.trim),molded=[0,0],backs=[0,0];let front=0,glassCount=0;
   for(let k=0;k<v.length;k+=STRIDE){const x=v[k],y=v[k+1],d0=v[k+2]-z0,q=Number(x>0);
    if(v[k+9]===K.GLASS){glassCount++;if(d0<S.cabin.b+.20&&y>.80&&v[k+11]>.8)front++;}
    if(v[k+9]===K.COLOR&&v[k+16]===0&&Math.abs(x)>.10&&Math.abs(x)<.60&&Math.abs(d0-S.seat)<.60&&y>.35&&fabric.every((n,j)=>Math.abs(n-v[k+6+j])<1e-5)){molded[q]++;if(y>.7)backs[q]++;}
   }
   assert.ok(wheel>60&&front>70&&glassCount>130&&molded.every(n=>n>100)&&backs.every(n=>n>=15),car.key+' exact real original open cabin/white buckets with clear physical glazing '+[wheel,front,glassCount,molded,backs]);continue;
  }
  if(car.id===6097){let seat=0,glass=0,orange=0;for(let k=0;k<v.length;k+=STRIDE){const d=v[k+2]-z0;if(v[k+9]===K.GLASS)glass++;if(v[k+9]===K.COLOR&&v[k+16]===0&&d>2.96&&d<3.50&&Math.abs(v[k])<.31&&v[k+1]>.40&&[.022,.023,.026].every((n,j)=>Math.abs(n-v[k+6+j])<1e-5))seat++;if(v[k+16]===0&&[.86,.20,.006].every((n,j)=>Math.abs(n-v[k+6+j])<1e-5))orange++;}
   assert.ok(wheel>90&&seat>90&&orange>100&&glass===0,car.key+' open no-glass original bus windows, original black single seat and orange molded scoop '+[wheel,seat,orange,glass]);continue;}
  if(car.id===6118){const metal=lin('#d6d9d2');let seat=0,glass=0,ring=0;for(let k=0;k<v.length;k+=STRIDE){const d=v[k+2]-z0,f=Math.floor(v[k+16]),x=v[k];if(v[k+9]===K.GLASS){assert.equal(f,0);glass++;}if(f===(detail===3?72:0)&&d>1.60&&d<2.34&&x>.16&&x<.70&&v[k+1]>.55&&metal.every((n,j)=>Math.abs(v[k+6+j]-n)<1e-5))seat++;if(f===72&&d>1.67&&d<1.79&&x>.30&&x<.54&&v[k+1]>.65&&v[k+1]<.84)ring++;}assert.ok((detail===3?ring>80:wheel>60)&&seat>90&&glass>100,car.key+' original single sliding zinc cockpit and fixed blue screen '+[wheel,ring,seat,glass]);continue;}
  if([6115,6116].includes(car.id)){const fabric=lin('#232521');let seat=0,frontClear=0,other=0;for(let k=0;k<v.length;k+=STRIDE){const d=v[k+2]-z0,f=Math.floor(v[k+16]);if(v[k+9]===K.GLASS){if(f===2&&Math.abs(d-S.front)<.16)frontClear++;else other++;}if(v[k+16]===0&&v[k+9]===K.COLOR&&d>4.02&&d<4.71&&Math.abs(v[k])<.24&&v[k+1]>.48&&fabric.every((n,j)=>Math.abs(v[k+6+j]-n)<1e-5))seat++;}assert.ok(wheel>60&&seat>90&&other===0&&(car.id===6115?frontClear===0:frontClear>50),car.key+' actual black open cockpit and original edition-specific front wheels '+[wheel,seat,frontClear,other]);continue;}
  if(car.id===6113){const fabric=lin('#252622');let seat=0,glass=0;for(let k=0;k<v.length;k+=STRIDE){const d=v[k+2]-z0;if(v[k+9]===K.GLASS)glass++;if(v[k+16]===0&&v[k+9]===K.COLOR&&d>2.26&&d<2.95&&Math.abs(v[k])<.26&&v[k+1]>.56&&fabric.every((n,j)=>Math.abs(v[k+6+j]-n)<1e-5))seat++;}assert.ok(wheel>60&&seat>90&&glass===0,car.key+' original black seat and unglazed open armored windows '+[wheel,seat,glass]);continue;}
  if(car.id===6114){const fabric=lin('#e5ddc6'),seats=[0,0],glass=[0,0];let wings=0;for(let k=0;k<v.length;k+=STRIDE){const d=v[k+2]-z0,x=v[k],f=Math.floor(v[k+16]);if(v[k+9]===K.GLASS){assert.ok(f===0||detail===3&&f===70);glass[+(x>0)]++;if(f===70)wings++;}if(v[k+16]===0&&v[k+9]===K.COLOR&&d>1.75&&d<2.43&&Math.abs(x)>.1&&Math.abs(x)<.48&&v[k+1]>.51&&fabric.every((n,j)=>Math.abs(v[k+6+j]-n)<1e-5))seats[+(x>0)]++;}assert.ok(wheel>60&&seats.every(n=>n>80)&&glass.every(n=>n>100)&&(detail===3?wings>150:wings===0),car.key+' original light twin seats, fixed windscreen and moving blue side glazing '+[wheel,seats,glass,wings]);continue;}
  if(car.id===6111){const fabric=lin('#cdbc9d');let seat=0,glass=0;for(let k=0;k<v.length;k+=STRIDE){const d=v[k+2]-z0;if(v[k+9]===K.GLASS){assert.equal(v[k+16],0);glass++;}if(v[k+16]===0&&v[k+9]===K.COLOR&&d>1.08&&d<1.70&&Math.abs(v[k])<.22&&v[k+1]>.58&&fabric.every((n,j)=>Math.abs(v[k+6+j]-n)<1e-5))seat++;}assert.ok(wheel>60&&seat>90&&glass>100,car.key+' original single seat and fixed blue nose canopy '+[wheel,seat,glass]);continue;}
  if(car.id===6112){const fabric=lin('#292b29'),seats=[0,0],glass=[0,0];for(let k=0;k<v.length;k+=STRIDE){const d=v[k+2]-z0,x=v[k];if(v[k+9]===K.GLASS){assert.equal(Math.floor(v[k+16]),detail===3?66:0);glass[+(x>0)]++;}if(v[k+16]===0&&v[k+9]===K.COLOR&&d>1.64&&d<2.4&&Math.abs(x)>.08&&Math.abs(x)<.50&&v[k+1]>.52&&fabric.every((n,j)=>Math.abs(v[k+6+j]-n)<1e-5))seats[+(x>0)]++;}assert.ok(wheel>60&&seats.every(n=>n>80)&&glass.every(n=>n>(detail===3?90:50)),car.key+' actual dark twin seats and opening glass '+[wheel,seats,glass]);continue;}
  if(car.id===6109){const fabric=lin('#554333'),molded=[0,0],glass=[0,0];for(let k=0;k<v.length;k+=STRIDE){const d=v[k+2]-z0,x=v[k];if(v[k+9]===K.GLASS){assert.equal(v[k+16],0);glass[+(x>0)]++;}if(v[k+16]===0&&v[k+9]===K.COLOR&&d>2.30&&d<3.1&&Math.abs(x)>.10&&Math.abs(x)<.51&&v[k+1]>.58&&fabric.every((n,j)=>Math.abs(v[k+6+j]-n)<1e-5))molded[+(x>0)]++;}assert.ok(wheel>60&&molded.every(n=>n>80)&&glass.every(n=>n>100),car.key+' original HK fixed small windows and dark seats '+[wheel,molded,glass]);continue;}
  if(car.id===6107){const fabric=lin('#554333'),molded=[0,0],glass=[0,0];for(let k=0;k<v.length;k+=STRIDE){const d=v[k+2]-z0,x=v[k],f=Math.floor(v[k+16]+1e-5);if(v[k+9]===K.GLASS){assert.equal(f,0);glass[+(d>2)]++;}if(f===0&&v[k+9]===K.COLOR&&d>1.60&&d<2.4&&Math.abs(x)>.08&&Math.abs(x)<.52&&v[k+1]>.90&&fabric.every((n,j)=>Math.abs(v[k+6+j]-n)<1e-5))molded[+(x>0)]++;}assert.ok(wheel>60&&molded.every(n=>n>50)&&glass.every(n=>n>100),car.key+' original paired windscreens and brown molded seat '+[wheel,molded,glass]);continue;}
  if(car.id===6108){const dark=lin('#272b29'),camper=lin('#65b3d6'),seats=[0,0];let cab=0,trailer=0,interior=0;for(let k=0;k<v.length;k+=STRIDE){const d=v[k+2]-z0,x=v[k],f=Math.floor(v[k+16]+1e-5);if(v[k+9]===K.GLASS){if(d<1.7&&f===0)cab++;else if(d>2.38&&f===(detail===3?42:0))trailer++;else assert.fail('original windows on separate connected assemblies');}if(v[k+9]===K.COLOR&&f===0&&d>.75&&d<1.35&&Math.abs(x)>.12&&Math.abs(x)<.64&&v[k+1]>.97&&dark.every((n,j)=>Math.abs(v[k+6+j]-n)<1e-5))seats[+(x>0)]++;if(f===(detail===3?42:0)&&v[k+9]===K.COLOR&&camper.every((n,j)=>Math.abs(v[k+6+j]-n)<1e-5)&&d>2.5)interior++;}assert.ok(wheel>75&&seats.every(n=>n>80)&&cab>300&&trailer>100&&interior>150,car.key+' separate true cab seats, camper blue panes and molded interior '+[wheel,seats,cab,trailer,interior]);continue;}
  if(car.id===6105){const dark=lin('#262827');let seat=0,glass=0;for(let k=0;k<v.length;k+=STRIDE){const d=v[k+2]-z0;if(v[k+9]===K.GLASS)glass++;if(v[k+16]===0&&v[k+9]===K.COLOR&&d>3.02&&d<3.88&&Math.abs(v[k])<.26&&v[k+1]>.58&&dark.every((n,j)=>Math.abs(n-v[k+6+j])<1e-5))seat++;}assert.ok(wheel>75&&glass===0&&seat>100,car.key+' original no-glass molded black seat insert '+[wheel,glass,seat]);continue;}
  if(car.id===6106){const dark=lin('#513d2b'),seats=[0,0],glass=[0,0];for(let k=0;k<v.length;k+=STRIDE){const d=v[k+2]-z0,x=v[k];if(v[k+9]===K.GLASS){assert.equal(v[k+16],0);glass[+(x>0)]++;}if(v[k+16]===0&&v[k+9]===K.COLOR&&d>2.35&&d<3.55&&Math.abs(x)>.10&&Math.abs(x)<.65&&v[k+1]>.58&&dark.every((n,j)=>Math.abs(n-v[k+6+j])<1e-5))seats[+(x>0)]++;}assert.ok(wheel>75&&seats.every(n=>n>100)&&glass.every(n=>n>100),car.key+' HK blue window insert and actual dark molded seats '+[wheel,seats,glass]);continue;}
  if(car.id===6104){const white=lin('#eee8d2'),seat=[0,0];let glasses=0;for(let k=0;k<v.length;k+=STRIDE){const x=v[k],d=v[k+2]-z0;if(v[k+9]===K.GLASS)glasses++;if(v[k+9]===K.COLOR&&v[k+16]===0&&d>2.55&&d<3.30&&Math.abs(x)<.44&&v[k+1]>.60&&white.every((n,j)=>Math.abs(n-v[k+6+j])<1e-5))seat[+(x>0)]++;}assert.ok(wheel>75&&seat.every(n=>n>80)&&glasses===0,car.key+' open original molded white single seat and no fictional glass '+[wheel,seat,glasses]);continue;}
  if([6099,6100].includes(car.id)){const fabric=lin(car.trim),seats=[0,0],glass=[0,0];for(let k=0;k<v.length;k+=STRIDE){const d=v[k+2]-z0,x=v[k],f=Math.floor(v[k+16]+1e-5);if(v[k+9]===K.GLASS){assert.equal(f,0);glass[+(x>0)]++;}if(v[k+9]===K.COLOR&&f===0&&Math.abs(d-S.seat)<.58&&Math.abs(x)>.10&&Math.abs(x)<.64&&v[k+1]>.55&&fabric.every((n,j)=>Math.abs(n-v[k+6+j])<1e-5))seats[+(x>0)]++;}
   assert.ok(wheel>60&&seats.every(n=>n>80)&&glass.every(n=>n>100),car.key+' actual molded two seats and fixed original blue canopy '+[wheel,seats,glass]);continue;}
  if([6098,6103].includes(car.id)){const dark=lin(car.id===6103?'#e7dfc6':'#252823'),seats=[0,0],glass=[0,0];for(let k=0;k<v.length;k+=STRIDE){const d=v[k+2]-z0,x=v[k],f=Math.floor(v[k+16]+1e-5);if(v[k+9]===K.GLASS){assert.equal(f,0);glass[+(x>0)]++;}if(v[k+9]===K.COLOR&&f===0&&Math.abs(d-S.seat)<.55&&Math.abs(x)>.10&&Math.abs(x)<.68&&v[k+1]>.75&&dark.every((n,j)=>Math.abs(n-v[k+6+j])<1e-5))seats[+(x>0)]++;}
   assert.ok(wheel>60&&seats.every(n=>n>80)&&glass.every(n=>n>30)&&panes[2]>70&&panes[3]===0,car.key+' actual dark molded cab seats and fixed blue wraparound windshield '+[wheel,seats,glass,panes]);continue;}
  if(car.id===6096){let clear=0,other=0,seat=0;for(let k=0;k<v.length;k+=STRIDE){const d=v[k+2]-z0;if(v[k+9]===K.GLASS){if(d>.29&&d<1.88&&v[k+16]===0)clear++;else other++;}
   if(v[k+9]===K.COLOR&&v[k+16]===0&&d>1.05&&d<1.81&&Math.abs(v[k])<.25&&v[k+1]>.46&&[.72,.70,.60].every((n,j)=>Math.abs(n-v[k+6+j])<.0001))seat++;}
   assert.ok(wheel>90&&seat>100&&clear>500&&other===0,car.key+' original fixed blue canopy and single molded champagne seat '+[wheel,seat,clear,other]);continue;}
  if(car.id===6094){const fabric=lin('#e9e5d4');let seat=0,glass=0,other=0;for(let k=0;k<v.length;k+=STRIDE){const d=v[k+2]-z0;
   if(v[k+9]===K.GLASS){if(d>.85&&d<2.64&&v[k+16]===0)glass++;else other++;}
   if(v[k+9]===K.COLOR&&v[k+16]===0&&Math.abs(v[k])<.23&&d>1.65&&d<2.32&&v[k+1]>.50&&fabric.every((n,j)=>Math.abs(n-v[k+6+j])<1e-5))seat++;}
   assert.ok(seat>100&&glass>140&&other===0&&wheel>40,car.key+' authentic single molded white seat, fork steering and wraparound blue panes '+[seat,glass,other,wheel]);continue;}
  if(car.id===6091){const dog=lin('#f3f0de'),dark=lin('#252421'),pets=[0,0],seats=[0,0];let roof=0,glass=0;
   for(let k=0;k<v.length;k+=STRIDE){const d=v[k+2]-z0,x=v[k],f=Math.floor(v[k+16]+1e-5);if(v[k+9]===K.GLASS)glass++;
    if(v[k+9]===K.COLOR&&f===0&&d>3.08&&d<4.21&&dog.every((n,j)=>Math.abs(n-v[k+6+j])<1e-5))pets[Number(x>0)]++;
    if(v[k+9]===K.COLOR&&f===0&&d>2.36&&d<2.94&&dark.every((n,j)=>Math.abs(n-v[k+6+j])<1e-5))seats[Number(x>0)]++;
    if(v[k+9]===K.COLOR&&f===(detail===3?46:0)&&d>2.1&&d<4.24&&v[k+1]>.92&&lin('#eee9d7').every((n,j)=>Math.abs(n-v[k+6+j])<1e-5))roof++;}
    assert.ok(pets.every(n=>n>140)&&seats.every(n=>n>100)&&roof>100&&glass===0&&wheel===0,car.key+' two fixed original molded dogs and black seat insert under removable white roof '+[pets,seats,roof,glass,wheel]);continue;}
  if(car.id===6092){const white=lin('#eee8d7'),seats=[0,0];let clear=0,other=0;for(let k=0;k<v.length;k+=STRIDE){const d=v[k+2]-z0;
    if(v[k+9]===K.GLASS){if(d>1.44&&d<2.83&&v[k+16]===0)clear++;else other++;}
    if(v[k+9]===K.COLOR&&v[k+16]===0&&d>1.96&&d<2.55&&white.every((n,j)=>Math.abs(n-v[k+6+j])<1e-5))seats[Number(v[k]>0)]++;}
   assert.ok(seats.every(n=>n>100)&&clear>180&&other===0,car.key+' two original white molded seats behind actual US clear canopy '+[seats,clear,other]);continue;}
  if([6090,6102].includes(car.id)){const white=lin('#eee9d3');let driver=0,glass=0,frontClear=0,other=0;for(let k=0;k<v.length;k+=STRIDE){const d=v[k+2]-z0,f=Math.floor(v[k+16]+1e-5);
   if(v[k+9]===K.GLASS){if(d>6.01&&d<6.25&&Math.abs(v[k])>.19&&v[k+16]===0)glass++;else if(d>.20&&d<.57&&Math.abs(v[k])>.30&&Math.abs(v[k])<.42&&f===(detail===3?50:2))frontClear++;else other++;}
   if(v[k+9]===K.COLOR&&f===(detail===3?49:0)&&d>4.54&&d<5.14&&Math.abs(v[k])<.23&&v[k+1]>.55&&white.every((n,j)=>Math.abs(n-v[k+6+j])<1e-5))driver++;}
   assert.ok(driver>100&&glass>150&&frontClear>100&&other===0&&wheel===0,car.key+' real molded white driver, clear front and stabilizer wheels, no fictional cockpit glass '+[driver,glass,frontClear,other,wheel]);continue;}
  if(car.id===6087){const ice=[0,0],g=lin('#86c936');let other=0;for(let k=0;k<v.length;k+=STRIDE){if(v[k+9]!==K.GLASS)continue;const d=v[k+2]-z0;if(d>=2.94&&d<=3.37&&v[k+16]===0&&g.every((n,j)=>Math.abs(n-v[k+6+j])<1e-5))ice[Number(v[k]>0)]++;else other++;}
   const seats=[0,0];let floor=0;for(let k=0;k<v.length;k+=STRIDE){const d=v[k+2]-z0;if(v[k+9]!==K.COLOR||v[k+16]!==0)continue;if(d>2.07&&d<2.79&&v[k+1]>.37&&[.028,.017,.011].every((n,j)=>Math.abs(n-v[k+6+j])<1e-5))seats[Number(v[k]>0)]++;if(d>1.60&&d<3.31&&Math.abs(v[k+1]-.33)<.002&&[.026,.016,.011].every((n,j)=>Math.abs(n-v[k+6+j])<1e-5))floor++;}
   assert.ok(ice.every(n=>n>100)&&other===0&&wheel>60&&seats.every(n=>n>80)&&floor>=6,car.key+' original green ice blocks, brown seats and dark floor, no fictitious glass '+[ice,other,wheel,seats,floor]);continue;}
  if(car.id===6088){let glass=0,other=0;for(let k=0;k<v.length;k+=STRIDE){if(v[k+9]!==K.GLASS)continue;const d=v[k+2]-z0;if(d>3.0&&d<4.08&&v[k+16]===0)glass++;else if(d>.20&&d<.57&&Math.abs(v[k])>.30&&Math.abs(v[k])<.42&&f===(detail===3?50:2))frontClear++;else other++;}
   assert.ok(glass>500&&other===0&&wheel===0&&seats.every(n=>n===0)&&centralSeat===0,car.key+' original rear blue shell, no invented cockpit '+[glass,other,wheel,seats,centralSeat]);continue;}
  // The real Bone Shaker has open side windows, a separate chopped roof and
  // only a front windscreen. Validate the real cockpit, not fictitious glass.
  const bone=['100-54548','100-53540-bizarro','nft-hlp65','id-fxb50','id-fxb42','id-fxb18','id-fxb19','id-gjp06','id-gwt05','id-hbf90','id-hbf91','id-hbg09','id-hbg30'].includes(car.key);
  const paneOK=S.cabin.sideOpen?panes[0]===0&&panes[1]===0&&panes[2]>40&&panes[3]>40:car.id===2019?panes.every(n=>n===0):bone?panes[0]===0&&panes[1]===0&&panes[2]>40&&panes[3]===0:panes.every((n,j)=>n>40||(S.cabin.open||S.cabin.closed)&&j===3||S.cabin.open?.bare&&j<2||['cv-h9267','vette65','bugopen','id-fxb49','merc','bird57','vintage-6252-us-purple','eldo59','sled49','100-56593-magenta','100-56593-yellow','100-85628','100-b2265-black','100-b2265-red','100-27835-cad59-drop','100-b2278-blue','100-b2278-magenta','100-56589-black','100-56589-silver','100-19028-c53','100-22053-blue','100-22053-yellow','100-b2264-blue','100-b2264-red','100-corvette-c5-22056-silver','100-20440-c98','100-19486-boxster','100-57348','100-53810-series1'].includes(car.key)&&j<2); // (the open Corvettes of 1953 and 1998, the SR-2, the Boxster and the Series 1 have a screen and no vents; the open Barracudas and Mustangs, the chopped Mercury, the finned convertible of 1959, the 1957 two-seater and the open Corvettes of 1958 have a low screen and no quarter lights)
  assert.ok((wheel>60||['fleetline','rockster','impala','monte','c10','wagon','thunder','oxbow'].includes(like(car))&&detail===3)&&(deck>100||S.cabin.open)&&seatOK&&paneOK,car.key+' wheel '+wheel+' seats '+seats+' centre '+centralSeat+' panes '+panes);
 }
});

test('track limits judge a road car by its own pace: a cut corner costs 3 s, a clean lap nothing',()=>{
 for(const t of [monza,spa]){
  let im=0;for(let i=0;i<t.vmax.length;i++)if(t.vmax[i]<t.vmax[im])im=i;
  const sA=im*t.delta,side=Math.sign(t.layout.lineK[im]);
  for(const team of ROAD_TEAMS){
   const c=makeRace(t,team,{mode:'trial'});Object.assign(c,{count:0,s:sA-40,x:0,v:0,yaw:0,r:0,started:true});
   while(c.s<sA+40){const q=pose(t,c.s),i=Math.floor(c.s/t.delta)%t.p.length;c.x=side>0?q.r+1.4:-q.l-1.4;c.yaw=c.r=0;c.v=c.prof.limit[i]*1.25;step(c,{});}
   const l=lineAt(t,c.s);c.x=l.x;c.yaw=Math.atan(l.dx);for(let n=0;c.lim&&n<2400;n++)step(c,{});
   assert.equal(c.penalty,3,team.road.key+' cutting at 1.25x its own corner speed');
   const g=makeRace(t,team,{mode:'trial'});for(let n=0;!g.done&&n<120*400;n++)step(g,{steer:0,launch:g.count<=0});
   assert.ok(g.done&&g.penalty===0,team.road.key+' clean lap: +'+g.penalty+' s');
  }
 }
});

// Photo-derived casting landmarks are deliberately approximate, not factory
// dimensional claims. Protect the proportions that distinguish these physical
// NFT castings from the road-car blueprints and from similarly named donors.
test('NFT Garage physical casting proportions follow reference side views',()=>{
 const refs={112:.557,900:.549,911:.58,912:.63,913:.80,914:.65,915:.57,916:.66,917:.63,918:.60,919:.64,920:.62,
  924:.66,926:.566,929:.615,931:.544,932:.62,934:.639,935:.76,937:.62,938:.574,941:.667,942:.623,943:.636};
 for(const [id,ratio] of Object.entries(refs)){
  const t=ROAD_TEAMS.find(t=>t.id===+id);
  assert.ok(t,'physical SKU ID '+id);
  const G=roadGeometry(t.road),actual=G.WB/G.L;
  // Conservative ±4 percentage points accommodates image perspective, small
  // aero extremities beyond the shell, and clearance on lifted castings.
  assert.ok(Math.abs(actual-ratio)<.041,t.road.key+' photo wheelbase fraction '+actual);
 }
 const v=roadGeometry(ROAD_TEAMS.find(t=>t.id===900).road);
 assert.ok(Math.abs(v.S.front/v.L-.247)<.025);
 assert.ok(v.rR>v.rF*1.10,'actual HXV27 has a visibly larger rear tire');
 const s=roadGeometry(ROAD_TEAMS.find(t=>t.id===112).road);
 assert.ok(Math.abs(s.S.front/s.L-.210)<.025);
 const panel=roadGeometry(ROAD_TEAMS.find(t=>t.id===925).road);assert.ok(Math.abs(panel.S.front/panel.L-.12)<.03);
 const kenmeri=ROAD_TEAMS.find(t=>t.id===957).road;
 assert.equal(kenmeri.dims.wheelbase,2.610,'HYT31 is KPGC110, not KPGC10');
 assert.equal(kenmeri.dims.length,4.46);
});

test('NFT Porsche shells clear both wheel wells, with the right profiles and rotating fan',async()=>{
 const {nftStudioFit}=await import('../public/f1/src/view.js');
 // Axle positions and tyre diameters relative to length, estimated from
 // the HRX26, HWW86 and HWW91 side photographs (see docs/nft-porsche.md).
 for(const [id,front,back,diamF,diamR] of [[921,.23,.76,.16,.167],[930,.22,.69,.15,.17],[936,.17,.75,.15,.16]]){
  const car=roadTeam(id).road,{S,L,WB,rF,rR,zf,zr,trackF,wF}=roadGeometry(car);
  const actual=[S.front/L,(S.front+WB)/L,2*rF/L,2*rR/L];
  [front,back,diamF,diamR].forEach((v,i)=>assert.ok(Math.abs(actual[i]-v)<.02,car.key+' side profile '+i));
  if(id!==921){
   assert.ok(S.hem(L,S.sill)>.4,car.key+' upswept tail');
   assert.ok(nftStudioFit(car,1).back>1&&nftStudioFit(car,2).shift>0,car.key+' long-tail framing');
  }
  for(const lod of [2,3]){
   const {v}=buildRoadCar(car,lod);
   let vanes=0;
   const clearance=[0,0];
   for(let j=0;j<v.length;j+=STRIDE){
    const x=v[j],y=v[j+1],z=v[j+2],flag=v[j+16];
    // The inner edge of the arch liner is at y = 2r + clearance.
    // Sample the actual enamel surface one column inboard at the axle.
    if(x<=S.well&&x>S.well-.09&&v[j+12]>1.01&&v[j+4]>0){
     if(Math.abs(z-zf)<.001)clearance[0]=Math.max(clearance[0],y-2*rF-S.clearance);
     if(Math.abs(z-zr)<.001)clearance[1]=Math.max(clearance[1],y-2*rR-S.clearance);
    }
    if(id===936&&x>trackF/2+wF/2+.007&&Math.abs(flag-2.1)<.001){
     const radius=Math.hypot(y-rF,z-zf);
     if(radius>.14&&radius<.2)vanes++;
    }
   }
   if(id===936)assert.ok(vanes>=18*4,'extractor vanes on the rotating front wheel');
   assert.ok(clearance.every(h=>h>.012),car.key+' wheel liners below the shell '+clearance);
  }
 }
});

// Measured physical SKU side profiles, independent of the full-size road-car
// specifications: use the complete casting length including bumpers/wings.
// Each interval admits image perspective and the actual non-sheet-metal extent.
test('NFT casting type accuracy: Quattro box fenders and Aston Martin distinct silhouettes',()=>{
 const near=(actual,target,tol,label)=>assert.ok(Math.abs(actual-target)<=tol,`${label}: ${actual} vs physical photo ${target}`);
 const of=id=>{const team=roadTeam(id);assert.ok(team,`missing ${id}`);return {car:team.road,geo:roadGeometry(team.road)};};
 const a=of(939),g=a.geo,s=g.S;
 near(g.WB/a.car.dims.length,.565,.018,'JCX83 axle span');
 near(s.front/a.car.dims.length,.218,.015,'JCX83 front overhang');
 near(g.H/a.car.dims.length,.351,.018,'JCX83 roof height');
 near(2*g.rF/a.car.dims.length,.171,.015,'JCX83 wheel diameter');
 near(s.cabin.a/g.L,.347,.018,'JCX83 windshield foot');
 const roof=s.roof.filter(([d])=>d>=2.03&&d<=2.94).map(([d,h])=>h);
 assert.ok(roof.length>=3&&Math.max(...roof)-Math.min(...roof)<.012,'Quattro flat roof plateau');
 // The physically protruding box flares are wider than the door pressing;
 // generic oval fenders on a common sedan profile cannot satisfy this.
 const f=s.body.find(([d])=>Math.abs(d-s.front)<.03);
 const door=s.body.filter(([d])=>d>1.75&&d<2.6);
 assert.ok(f&&door.length&&f[3]-Math.max(...door.map(row=>row[3]))>.055,'Quattro front box flare wider than door');
 for(const [id,wb,h,a0,d0] of [[922,.568,.253,.356,.883],[929,.612,.280,.23,.80]]){
  const {car,geo:{S,L,H,WB}}=of(id),total=car.dims.length;
  near(WB/total,wb,.023,car.key+' axle span');near(H/total,h,.018,car.key+' height');
  near(S.cabin.a/total,a0,.025,car.key+' windshield');near(S.cabin.d/total,d0,.033,car.key+' greenhouse end');
  if(id===922){near(L/total,.91,.025,'Vulcan red metal shell excluding distinct overhanging wing');}
  else assert.ok(L/total>.97,'Valhalla short rear deck without outboard Vulcan wing');
 }
 for(const id of [112,909]){const {car,geo:{S,L}}=of(id);near(S.cabin.a/L,.392,.025,car.key+' S2000 long bonnet');near(S.cabin.d/L,.86,.028,car.key+' S2000 hardtop');}
});

test('JHG80 exact molded single exhaust, dark red optics, smoke glass and white enamel rims',()=>{
 const c=roadTeam(950).road,G=roadGeometry(c),glass=lin('#514b40'),white=lin('#fffaf6'),dark=lin('#641017');
 assert.ok(c.collection.includes('JHG80')&&!c.open&&c.sources.some(([label])=>label==='实物后侧与轮圈'));
 let prev=0;
 for(const lod of [-1,0,1,2,3]){
  const {v,i}=buildRoadCar(c,lod);let panes=0,rims=0,lamps=0,outL=0,outR=0,wing=0,rearPaint=0;
  const paint=lin(c.paint),top=Math.min(Math.max(.68,G.S.sill+.30),G.S.body.at(-1)[1]-.01);
  for(let k=0;k<v.length;k+=STRIDE){
   const x=v[k],y=v[k+1],z=v[k+2]-G.z0,kind=v[k+9],flag=v[k+16],color=a=>a.every((n,j)=>Math.abs(v[k+6+j]-n)<1e-4);
   assert.ok(Number.isFinite(x)&&Number.isFinite(y)&&Number.isFinite(z));
   assert.ok(Math.abs(Math.hypot(v[k+3],v[k+4],v[k+5])-1)<1e-4, 'unit normals');
   if(kind===K.GLASS&&v[k+11]>.8&&color(glass))panes++;
   if(flag>=1&&flag<3&&kind===K.COLOR&&color(white))rims++;
   if(kind===K.LIGHT&&z>4.35&&y>.55&&y<.82&&color(dark))lamps++;
   if(z>G.L-.06&&y>.13&&y<.32&&Math.abs(Math.abs(x)-.61)<.10&&kind===K.METAL){if(x<0)outL++;else outR++;}
   if(flag===0&&z>4.10&&y>1.12)wing++;
   if(Math.abs(x)<=.01&&z>=G.L-.16&&y>=.265&&y<=top&&color(paint)&&Math.abs(v[k+4])<=.9){assert.ok(v[k+5]>.5);rearPaint++;}
  }
  assert.ok(panes>0&&rims>20&&lamps>=56&&outL>0&&outR===0&&wing>40&&rearPaint>0,'physical parts at LOD '+lod);
  if(lod===1)assert.ok(i.length>prev*1.5);prev=i.length;
  assert.ok(i.length/3<=(lod===3?67000:lod===2?32000:lod===1?11999:Infinity));
 }
});
// Photo-led fifth pass: dyed warm smoke is physical SKU-local at each LOD.
test('NFT three priority castings retain distinct smoke glazing and exact accessories',()=>{
 const marked={'nft-hrx24':'#37342d','nft-hww84':'#3e3b35','nft-jcx83':'#635b4e'};
 for(const [key,hex] of Object.entries(marked))for(const lod of [-1,0,1,2,3]){
  const car=ROAD_CARS.find(c=>c.key===key),{v}=buildRoadCar(car,lod),col=lin(hex);let n=0;
  for(let k=0;k<v.length;k+=STRIDE)if(v[k+9]===K.GLASS){n++;assert.ok(v[k+11]>.8&&col.every((x,j)=>Math.abs(v[k+6+j]-x)<1e-5),key+' smoke pane at LOD '+lod);}
  assert.ok(n>0,key+' has real transparent panels');
 }
 for(const key of ['veneno-nft','nft-hxn08','nft-hrx22','nft-jcx84'])for(const lod of [1,3]){
  const {v}=buildRoadCar(ROAD_CARS.find(c=>c.key===key),lod);for(let k=0;k<v.length;k+=STRIDE)if(v[k+9]===K.GLASS)assert.ok(v[k+11]<=.8,key+' unchanged glazing');
 }
 const g=roadGeometry(roadTeam(929).road);// Physical orthographic-ish HWW84 side photo: door/window divider at ~59% of casting length (2.6–2.85 m equivalent).
 assert.ok(g.S.cabin.door>2.60&&g.S.cabin.door<2.85&&g.S.cabin.quarter>g.S.cabin.door+.12&&!g.S.cabin.pillarless,'HWW84 has real black side-window divider in physical location');
});
test('NFT studio fits tall lifted castings without changing RLC or low-car views',async()=>{
 const {nftStudioFit}=await import('../public/f1/src/view.js');
 assert.deepEqual(nftStudioFit(roadTeam(100).road,1),{back:1,aim:0,shift:0});
 assert.deepEqual(nftStudioFit(roadTeam(939).road,1),{back:1,aim:0,shift:0});
 const truck=roadTeam(920).road,r=nftStudioFit(truck,1);
 assert.ok(r.back>1.4&&r.aim>.30,'lifted Silverado requires both backoff and higher aim');
 assert.equal(nftStudioFit(truck,4).aim,0,'overhead remains centered');
 assert.ok(nftStudioFit(roadTeam(917).road,1).back>=1.10,'long Huayra physical casting is not cropped');
 const twin=nftStudioFit(roadTeam(903).road,2);
 assert.ok(twin.back>1.05&&twin.shift<-.25,'Twin Mill extended nose is recentered');
});

test('100% long collector side shots keep full silhouette margins',async()=>{
 const {nftStudioFit}=await import('../public/f1/src/view.js');
 for(const c of ROAD_CARS.filter(c=>c.series==='100% 限定')){
  const fit=nftStudioFit(roadTeam(c.id).road,2);
  assert.ok(fit.back>=c.dims.length/4.45,c.key+' side casting framing');
 }
 assert.ok(nftStudioFit(roadTeam(2001).road,2).back>nftStudioFit(roadTeam(2001).road,1).back);
});

test('garage GPU asset cache evicts the least recently used car and disposes resources once',async()=>{
 const {boundedCache}=await import('../public/f1/src/roadcache.js?v=1');const disposed=[];const cache=boundedCache(12,item=>disposed.push(item));
 for(let i=0;i<12;i++)cache.set(i,{id:i});for(let i=0;i<8;i++)assert.equal(cache.get(i).id,i);
 cache.set(12,{id:12});assert.equal(cache.size,12);assert.deepEqual(disposed.map(x=>x.id),[8]);
 for(let i=13;i<16;i++)cache.set(i,{id:i});assert.deepEqual(disposed.map(x=>x.id),[8,9,10,11]);
 for(let i=0;i<8;i++)assert.equal(cache.get(i).id,i,'active eight road cars remain cached');
 assert.equal(cache.get(8),undefined);assert.equal(cache.set(16,{id:16}).id,16);assert.equal(cache.size,12);
});

// The complete physical-release catalog reserves stable IDs; each published
// batch has a separate explicit list so unreleased model files cannot be hidden
// behind the catalog's eventual total or accidentally masquerade as released.
test('Hot Wheels id independent series preserves physical editions, complete reservation and published batch',()=>{
 const catalog=JSON.parse(readFileSync(new URL('../docs/id-garage.json',import.meta.url),'utf8'));
 const published=JSON.parse(readFileSync(new URL('../docs/id-garage-published.json',import.meta.url),'utf8'));
 assert.equal(catalog.length,137);assert.equal(new Set(catalog.map(c=>c.model_id)).size,137);
 assert.equal(new Set(catalog.map(c=>c.key)).size,137);assert.equal(new Set(catalog.map(c=>c.physicalEdition)).size,137);
 for(const [year,count] of [[2018,1],[2019,55],[2020,30],[2021,39],[2022,12]])assert.equal(catalog.filter(c=>c.idReleaseYear===year).length,count);
 for(const sku of ['FXB53','GFP20'])assert.equal(catalog.filter(c=>c.physicalSku===sku).length,2,sku+' two physical cars in same retail set');
 assert.equal(catalog.find(c=>c.model_id===1199).physicalSku,null,'prelaunch gift has no verified retail SKU');
 const actual=ROAD_CARS.filter(c=>c.key.startsWith('id-'));
 assert.deepEqual(actual.map(c=>c.id).sort((a,b)=>a-b),published.slice().sort((a,b)=>a-b));
 for(const c of actual){const r=catalog.find(x=>x.model_id===c.id);assert.ok(r,c.key);for(const k of ['key','code','idReleaseYear','physicalSku','physicalEdition'])assert.equal(c[k],r[k],c.key+' '+k);assert.equal(c.series,'id 限定');assert.ok(!c.rlc,'ID is not RLC');assert.equal(ROAD_PAINT[c.key].id,c.id);assert.ok(ROAD_PAINT[c.key].atlas?.half>=2.4);assert.equal(ROAD_PAINT[c.key].finishes[0].art,1,'actual physical finish first');}
});

test('Hot Wheels id creature body construction follows the physical casting',()=>{
 for(const c of ROAD_CARS.filter(c=>c.id>=1206&&c.id<=1208))for(const detail of [2,3]){
 const {z0}=roadGeometry(c),{v}=buildRoadCar(c,detail);
 const color=(k,hex)=>lin(hex).every((a,j)=>Math.abs(v[k+6+j]-a)<1e-5);
 const n=f=>{let p=0;for(let k=0;k<v.length;k+=STRIDE)if(f(v[k],v[k+1],v[k+2]-z0,k))p++;return p};
 let counts;
 if(c.id===1206)counts=[n((x,y,d,k)=>Math.abs(x)<.25&&y>1.55&&d>1&&d<3.3&&color(k,'#e75a16')),n((x,y,d,k)=>Math.abs(x)<.24&&y>.85&&y<1.3&&d>1.3&&d<3.2&&color(k,'#e75a16'))];
 if(c.id===1207)counts=[n((x,y,d,k)=>Math.abs(x)<.16&&y>1.30&&d>2.3&&d<3.9&&color(k,c.paint)),n((x,y,d,k)=>Math.abs(x)<.38&&y>.79&&y<1.10&&d>1.6&&d<2.5&&color(k,'#e6d93c')),n((x,y,d,k)=>Math.abs(x)>.60&&y>.18&&y<.6&&d<1&&color(k,c.paint))];
 if(c.id===1208)counts=[n((x,y,d,k)=>Math.abs(x)<.14&&y>1.15&&d>1.65&&d<2.6&&color(k,c.paint)),n((x,y,d,k)=>Math.abs(x)<.14&&y>1.15&&d>3.8&&d<4.6&&color(k,c.paint)),n((x,y,d,k)=>Math.abs(x)>.62&&y<.48&&y>.08&&d>1.25&&d<3.1&&color(k,'#26e1df'))];
 assert.ok(counts.every((x,j)=>x>((c.id===1207&&j===1||c.id===1208&&j<2)?12:30)),c.key+' sculpted creature parts');
 }
});

// The library grows by hundreds of physical editions. Loading its metadata
// must not calibrate any parked vehicle, and selected physics is memoized.
test('garage metadata leaves unselected road physics lazy and selected physics identical',async()=>{
 const [{ROAD_TEAMS:teams,roadTeam:find,physics:compute},{ROAD_CARS:specs}]=await Promise.all([import('../public/f1/src/roadcar.js?lazy-test'),import('../public/f1/src/garage-data.js?v=54')]);
 assert.ok(teams.every(t=>typeof Object.getOwnPropertyDescriptor(t.road,'phys').get==='function'));
 for(const t of [teams[0],teams.at(-1)]){
  assert.equal(find(t.id),t);const p=t.road.phys;assert.equal(p,t.road.phys);
  assert.deepEqual(p,compute(specs.find(c=>c.key===t.road.key)));
 }
 assert.equal(teams.filter(t=>typeof Object.getOwnPropertyDescriptor(t.road,'phys').get==='function').length,teams.length-2);
});

// Physical HBG16 991 cast wing/optics are different from NFT HRX26's 997.
test('HBG16 991 curved optics and rigid wing use the documented id casting',()=>{
 const c=roadTeam(1429).road,G=roadGeometry(c);assert.equal(c.physicalSku,'HBG16');assert.equal(c.paint,'#aab923');assert.ok(!c.open);
 const targetGlass=lin('#252626');
 for(const d of [-1,0,1,2,3]){
  const {v,i}=buildRoadCar(c,d);assert.ok(i.length/3<=[3500,7500,11999,32000,67000][d+1]);
  let glass=0;const lenses=[0,0],roots=[0,0];
  for(let j=0;j<v.length;j+=STRIDE){const x=v[j],y=v[j+1],z=v[j+2]-G.z0,k=v[j+9];
   if(k===K.GLASS){glass++;assert.ok(targetGlass.every((a,b)=>Math.abs(v[j+6+b]-a)<1e-5)&&v[j+11]>.8);}
   if(k===K.COLOR&&Math.abs(x)>.42&&Math.abs(x)<.76&&z>.21&&z<.65&&y>.45&&v[j+6]<.04)lenses[x>0?1:0]++;
   if(k===K.COLOR&&Math.abs(x)>.43&&Math.abs(x)<.57&&z>3.70&&z<4.13&&y>.89&&y<1.30)roots[x>0?1:0]++;
  }
  assert.ok(glass>0);assert.ok(lenses.every(n=>n>10),'both fender optics at '+d);assert.ok(roots.every(n=>n>8),'both cast roots at '+d);
 }
});

// Four fantasy physical releases have oversized rear tires, not ordinary
// road-car wheel ratios. Verify the approximate photographed silhouette.
test('Hot Wheels id 2021 oversized tyres preserve the physical toy silhouette',()=>{
 for(const [key,photo] of Object.entries({'id-hbg17':.275,'id-hbg20':.195,'id-hbg23':.191,'id-hbg29':.330})){
  const c=ROAD_CARS.find(c=>c.key===key),r=wheelRadius(c.tyres.rear,c.tyres.rimR);
  assert.ok(Math.abs(2*r/c.dims.length-photo)<.027,key+' physical rear tyre/body ratio');
 }
});

// FLC15 rear wing is part of a rigid cast shell, not a hovering generic bar.
test('Audi R8 id FLC15 physical rear roots and wheel/body detail stay edition-local',()=>{
 const black=roadTeam(1236).road,silver=roadTeam(1414).road;assert.equal(black.physicalSku,'FXB39');assert.equal(silver.physicalSku,'HBF98');assert.equal(black.trim,'#a62b30');assert.ok(!black.open&&!silver.open);
 const floor=lin('#991c2b');
 for(const c of [black,silver]){
  const G=roadGeometry(c);for(const lod of [-1,0,1,2,3]){
   const {v,i}=buildRoadCar(c,lod),roots=[0,0];let redFloor=0;assert.ok(i.length/3<=[3500,7500,11999,32000,67000][lod+1]);
   for(let j=0;j<v.length;j+=STRIDE){
    const x=v[j],y=v[j+1],z=v[j+2]-G.z0;
    if(Math.abs(x)>.41&&Math.abs(x)<.57&&z>3.73&&z<4.16&&y>.89&&y<1.31&&v[j+16]===0)roots[x>0?1:0]++;
    if(v[j+4]<-.55&&v[j+1]<.251&&v[j+16]===0&&floor.every((a,k)=>Math.abs(v[j+6+k]-a)<1e-5))redFloor++;
   }
   assert.ok(roots.every(n=>n>8),c.key+' supports '+lod);
   assert.equal(redFloor>0,c===black,c.key+' exact base color '+lod);
  }
 }
});

// Targeted V4 side-view measurements: preserve the casting's characteristic
// tyre stagger and roof/shoulder proportions, not the original road car's CAD.
test('NFT fourth pass retains physical wheel and shoulder proportions',()=>{
 const of=id=>roadGeometry(roadTeam(id).road),near=(v,t,tol,label)=>assert.ok(Math.abs(v-t)<tol,label+' '+v);
 const f=of(915);near(2*f.rF/f.L,.14,.017,'HNV36 front tyre/L');near(2*f.rR/f.L,.16,.017,'HNV36 rear tyre/L');
 const h=of(917);near(h.WB/h.L,.63,.035,'HPM55 axle span/L');
 const id=of(1403);near(id.L,4.605,.01,'GTD64 boxed edition keeps its separately validated length');near(id.WB/id.L,.662,.025,'GTD64 axle span');
 const p=of(920);assert.ok((p.S.cabin.d-p.S.cabin.a)/p.L>.35,'Silverado actual extended cabin');
 const w=of(926);near(w.WB/w.L,.566,.025,'HWW85 axle span/L');near(w.H/w.L,.46,.025,'HWW85 roof/L');
 const a=of(929),crest=Math.max(...a.S.body.filter(([d])=>d>a.L*.65&&d<a.L*.87).map(row=>row[2]));near((a.H-crest)/a.L,.06,.022,'HWW84 rear haunch vs roof');
 const k=of(931);near(k.H/k.L,.25,.025,'HXN06 low canopy');
 const r=of(948);near(2*r.rR/r.L,.22,.025,'HXN09 oversized tyre/L');
});

// The dyed-glass shader uses the vertex material opt-in, not the RGB value
// alone. Each physical 2020 Chase edition must retain its specific glazing at
// every LOD without changing the separately released, untinted 2019 donors.
test('Hot Wheels id 2020 Chase glazing uses the visible, edition-local shader opt-in',()=>{
 const cases={'id-gjp02':['#9f9358','id-fxb30'],'id-gjp03':['#a7b4bd','id-fxb25'],'id-gjp04':['#60829c','id-fxb34']};
 for(const [key,[hex,donorKey]] of Object.entries(cases))for(const lod of [-1,0,1,2,3]){
  const color=lin(hex),c=ROAD_CARS.find(x=>x.key===key),donor=ROAD_CARS.find(x=>x.key===donorKey);
  const {v}=buildRoadCar(c,lod),stock=buildRoadCar(donor,lod).v;
  let dyed=0,glass=0;
  for(let k=0;k<v.length;k+=STRIDE)if(v[k+9]===K.GLASS){glass++;if(color.every((x,j)=>Math.abs(v[k+6+j]-x)<1e-5)&&v[k+11]>.8)dyed++;}
  assert.ok(glass>0&&dyed===glass,key+' LOD '+lod+' dyed '+dyed+'/'+glass);
  for(let k=0;k<stock.length;k+=STRIDE)if(stock[k+9]===K.GLASS)assert.ok(stock[k+11]<=.8,donorKey+' ordinary glazing unchanged');
 }
});

test('100% first physical edition roster stays exact with distinct set components',()=>{
 const manifest=JSON.parse(readFileSync(new URL('../docs/hw100-wave1.json',import.meta.url),'utf8'));
 assert.equal(manifest.roster.length,24);
 const actual=ROAD_CARS.filter(c=>c.series==='100% 限定');
 assert.ok(actual.length>=24);
 const byId=new Map(actual.map(c=>[c.id,c]));
 for(const r of manifest.roster){
  const c=byId.get(r.id);assert.ok(c,'missing original '+r.id);
  assert.deepEqual([c.key,c.physicalSku,c.physicalEdition,c.hundredReleaseYear,c.year,!!c.open],[r.key,r.sku,r.edition,r.toyYear,r.vehicleYear,r.opens]);
  assert.equal(ROAD_PAINT[c.key].finishes[0].name,r.originalFinish);
  assert.equal(c.estimated,true,'physics estimates must stay labelled '+c.key);
  assert.ok(c.sources.length>=2,c.key+' requires model-specific evidence');
 }
 const base=manifest.roster.map(x=>byId.get(x.id));
 assert.equal(new Set(base.map(c=>c.physicalEdition)).size,24);
 assert.equal(base.filter(c=>c.physicalSku==='16452').length,2);
 assert.equal(base.filter(c=>c.physicalSku==='19486').length,3);
 assert.equal(base.filter(c=>c.open).length,15);
});

// Every real 100% opener is a separate rigid painted section over the fixed chassis.
test('100% actual opening parts are isolated to hero meshes and never split a triangle',()=>{
 for(const c of ROAD_CARS.filter(c=>c.series==='100% 限定')){
  const {v,i}=buildRoadCar(c,3);let moving=0,paint=0,lift=0,raised=0,link=0,steering=0,wheels=0;
  const suspension=c.physicalAdjustment==='front-rear-chassis',detached=['removable-hood','removable-roof'].includes(c.physicalAdjustment),z0=roadGeometry(c).z0;
  const accepted=suspension?[19.5,20.5,22.5]:detached?[21.5]:[7.5];
  for(let k=0;k<v.length;k+=STRIDE){const f=v[k+16];
   if(Math.floor(f)===1||Math.floor(f)===2)wheels++;
   if(f<=6)continue;
   assert.ok(accepted.includes(f),c.key+' correct documented moving mode '+f);moving++;if(v[k+9]===K.COLOR)paint++;
   if(suspension){if(f===19.5){raised++;assert.equal(v[k+13],0,c.key+' no moving axle anchor');assert.equal(v[k+14],0);assert.ok(Math.abs(v[k+15])<1e-5||Math.abs(v[k+15]-z0)<1e-5);}else if(f===20.5){link++;assert.ok(Math.abs(v[k+1]-v[k+14])<.28,c.key+' short suspension link');}else{steering++;assert.ok(v[k+13]<0,c.key+' steering stays in cabin');}}
   else if(detached){assert.equal(v[k+13],0);assert.equal(v[k+14],0);assert.ok(Math.abs(v[k+15]-z0)<1e-5);lift++;}
   else {const y=v[k+1]-v[k+14],z=v[k+2]-v[k+15],a=c.open.angle;if(Math.abs(z)>.25&&y*Math.cos(a)-z*Math.sin(a)>y+.03)lift++;}
  }
  if(c.open){
   assert.ok(c.id===2606?moving>800&&paint>800:moving>1500&&paint>1000,c.key+' actual moving painted shell '+[moving,paint]);
   if(suspension)assert.ok(raised>1500&&link>40&&steering>60&&wheels>100,c.key+' raised body, anchored wheels, links and cabin '+[raised,link,steering,wheels]);
   else assert.ok(lift>(c.id===2606?300:500),c.key+' panel is actually lifted '+lift);
  }else assert.equal(moving,0,c.key+' no invented opener');
  for(let k=0;k<i.length;k+=3){const q=[i[k],i[k+1],i[k+2]].map(x=>x*STRIDE);if(q.some(x=>v[x+16]>6)){const a=q.map(x=>v.slice(x+13,x+17).join());assert.equal(a[0],a[1],c.key);assert.equal(a[1],a[2],c.key);}}
  for(const d of [-1,0,1,2]){const m=buildRoadCar(c,d);for(let k=16;k<m.v.length;k+=STRIDE)assert.ok(m.v[k]<6,c.key+' moving detail on road mesh');}
 }
});

// The highest part of each distinct hood scoop must actually move with the opening
// panel; flagging only the big body shell can otherwise leave a floating air intake.
test('100% collector hood scoop crests remain attached to the hinged panel',()=>{
 for(const id of [2600,2602,2603,2604,2605]){
  const c=roadTeam(id).road,{z0}=roadGeometry(c),{v}=buildRoadCar(c,3);
  // (where the crest stands on each lid)
  const [d0,d1]={2600:[.72,1.20],2602:[.45,1.00],2603:[.72,1.32],2604:[.72,1.32],2605:[1.36,1.56]}[id],scoop=k=>Math.abs(v[k])<.3&&v[k+2]-z0>d0&&v[k+2]-z0<d1;
  let peak=-Infinity;for(let k=0;k<v.length;k+=STRIDE)if(scoop(k))peak=Math.max(peak,v[k+1]);
  let count=0;for(let k=0;k<v.length;k+=STRIDE)if(scoop(k)&&v[k+1]>peak-.02){assert.equal(v[k+16],7.5,c.key+' scoop vertex stays behind');count++;}
  assert.ok(count>=10,c.key+' sculpted scoop crest');
 }
});

test('100% 917 KH rear lamps move with the actual removable rear body',()=>{
 const c=roadTeam(2052).road,{z0,L}=roadGeometry(c),{v}=buildRoadCar(c,3);
 let lamps=0;for(let k=0;k<v.length;k+=STRIDE)if(v[k+9]===K.LIGHT&&v[k+2]-z0>L-.3&&v[k+6]>2*v[k+7]&&v[k+6]>2*v[k+8]){
  assert.equal(v[k+16],7.5,'lamp must not float in space with rear clip open');lamps++;
 }
 assert.ok(lamps>100,'rear lamp surfaces remain present');
});

// Actual Chromium V2 inspection caught a wide fixed black plate protruding
// from the XKSS nose. Keep the engine floor behind the visible rounded nose.
test('100% XKSS fixed chassis floor remains inside tapered nose',()=>{
 const c=roadTeam(2055).road,{z0}=roadGeometry(c),{v}=buildRoadCar(c,3);
 let offending=0;
 for(let j=0;j<v.length;j+=STRIDE){
  const [x,y,z,nx,ny,nz,r,g,b]=v.slice(j,j+9);
  if(z-z0<.05&&y<.25&&Math.abs(x)>.3&&r<.035&&g<.035&&b<.035)offending++;
 }
 assert.equal(offending,0,'fixed underfloor must not protrude before the rounded nose');
});

// Bed wheel tubs must cover the actual rear tread envelope while retaining
// a recessed cargo tray and flat body rails. Check all real LOD meshes.
test('100% El Camino rear tyres remain below a recessed closed inner bed',()=>{
 const c=roadTeam(2601).road;
 const {zr,rR}=roadGeometry(c);
 const paint=lin(c.paint);
 for(const lod of [-1,0,1,2,3]){
  const {v,i}=buildRoadCar(c,lod);
  const triangles=[];
  let peak=-Infinity,floor=Infinity,railMax=-Infinity;
  for(let j=0;j<i.length;j+=3){
   const points=i.slice(j,j+3).map(n=>n*STRIDE);
   const tx=Array.from(points,k=>v[k]),ty=Array.from(points,k=>v[k+1]),tz=Array.from(points,k=>v[k+2]);
   if(!Array.from(points).every(k=>v[k+16]===0&&v[k+9]===K.COLOR&&paint.every((a,j)=>Math.abs(v[k+6+j]-a)<1e-5))) continue;
   if(Math.min(...ty)<.5||Math.max(...tz)<zr-.5||Math.min(...tz)>zr+.5) continue;
   for(const k of points){if(Math.abs(v[k+2]-zr)>.2)continue;const x=Math.abs(v[k]);if(x<.45)floor=Math.min(floor,v[k+1]);if(x>.88){railMax=Math.max(railMax,v[k+1]);}peak=Math.max(peak,v[k+1]);}
   // Intersect an orthographic vertical ray against the actual triangulated fixed, painted surface;
   // ignore degenerate side walls (no vertical projection).
   const [ax,bx,cx]=tx,[az,bz,cz]=tz,den=(bz-cz)*(ax-cx)+(cx-bx)*(az-cz);
   if(Math.abs(den)<1e-8)continue;
   triangles.push({tx,ty,tz,den,mx:Math.min(...tx),Mx:Math.max(...tx),mz:Math.min(...tz),Mz:Math.max(...tz)});
  }
  const surface=(x,z)=>{let top=-Infinity;
   for(const {tx:[ax,bx,cx],ty:[ay,by,cy],tz:[az,bz,cz],den,mx,Mx,mz,Mz} of triangles){
    if(x<mx-1e-6||x>Mx+1e-6||z<mz-1e-6||z>Mz+1e-6)continue;
    const a=((bz-cz)*(x-cx)+(cx-bx)*(z-cz))/den,b=((cz-az)*(x-cx)+(ax-cx)*(z-cz))/den,d=1-a-b;
    if(a>=-1e-5&&b>=-1e-5&&d>=-1e-5)top=Math.max(top,a*ay+b*by+d*cy);
   }return top;
  };
  let bad=0,num=0;
  // Actual moving rear tyre vertices from the five LOD builds, not an untested radius approximation.
  for(let j=0;j<v.length;j+=STRIDE){
   const x=v[j],y=v[j+1],z=v[j+2];if(Math.floor(v[j+16]+1e-5)!==1||v[j+9]!==K.RUBBER||y<rR+.03)continue;
   num++;const gap=surface(x,z)-y;if(gap<.008)bad++;
  }
  assert.ok(num>=20,'real rear tread test samples');
  assert.equal(bad,0,'rear tyre must not breach the closed inner tub');
  assert.ok(floor<.73,'a real cargo tray must remain recessed');
  assert.ok(peak<.97&&railMax<.95,'no wheel humps higher than outer rails');
 }
});

// J2807: the fixed dark wheel-well liner (not just its moving tyre) must remain
// hidden by the recessed painted tray. Reproduce the showroom camera projections
// for top, rear, front and mirror top, plus a near-vertical control at every LOD.
test('100% El Camino cargo tray occludes fixed arch liners from actual showroom eyes',()=>{
 const car=roadTeam(2601).road,{zr}=roadGeometry(car);
 const eye=(a,R,h,z)=>{const back=car.dims.length/5.05;return [Math.sin(a)*R*back,h*Math.sqrt(back),z-Math.cos(a)*R*back]};
 const eyes=[eye(1.402,4.4,7.35,.04),eye(Math.PI-.54,6.08,1.45,.89),eye(.82,7.95,1.71,.06),[0,30,zr],[-4.5178,7.501,-.7299]];
 const sub=(a,b)=>a.map((x,i)=>x-b[i]),cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]],dot=(a,b)=>a.reduce((r,x,i)=>r+x*b[i],0);
 function hit(e,p,t){
  const d=sub(p,e),[a,b,c]=t,ed1=sub(b,a),ed2=sub(c,a),h=cross(d,ed2),det=dot(ed1,h);
  if(Math.abs(det)<1e-8)return Infinity;
  const f=1/det,s=sub(e,a),u=f*dot(s,h);
  if(u< -1e-6||u>1.000001)return Infinity;
  const q=cross(s,ed1),v=f*dot(d,q);
  if(v< -1e-6||u+v>1.000001)return Infinity;
  const l=f*dot(ed2,q);return l>0.00001?l:Infinity;
 }
 const project=(e,p)=>{const t=(.75-e[1])/(p[1]-e[1]);return [e[0]+(p[0]-e[0])*t,e[2]+(p[2]-e[2])*t];};
 for(const lod of [-1,0,1,2,3]){
  const {v,i}=buildRoadCar(car,lod),shell=[],samples=[];
  for(let k=0;k<i.length;k+=3){
   const idx=Array.from(i.slice(k,k+3),j=>j*STRIDE),a=idx[0],points=idx.map(j=>Array.from(v.slice(j,j+3))),z=points.map(p=>p[2]),y=points.map(p=>p[1]);
   // Include the fixed black grille wheel-well liner: its exposed mesh has the same dotted shader as the defect.
   const tyre=Math.floor(v[a+16]+.02)===1&&v[a+9]===K.RUBBER;
   const liner=v[a+16]===0&&v[a+9]===K.COLOR&&v[a+10]>.83&&Math.max(...z)>zr-.7&&Math.min(...z)<zr+.7;
   if(tyre||liner){
    const ctr=points[0].map((_,j)=>(points[0][j]+points[1][j]+points[2][j])/3);
    for(const p of [...points,ctr])if(p[1]>.45)samples.push({p,tyre,liner});
   }else if(v[a+16]===0&&v[a+9]===K.COLOR&&v[a+10]<.83&&Math.max(...z)>zr-.7&&Math.min(...z)<zr+.7&&Math.max(...y)>.45) shell.push(points);
  }
  let rays=0;
  for(const [view,e] of eyes.entries()){
   const bounds=shell.map(t=>{const ps=t.map(p=>project(e,p));return {t,minX:Math.min(...ps.map(p=>p[0])),maxX:Math.max(...ps.map(p=>p[0])),minZ:Math.min(...ps.map(p=>p[1])),maxZ:Math.max(...ps.map(p=>p[1]))};});
   let examined=0,tyres=0,liners=0,uncovered=0;
   for(const {p,tyre,liner} of samples){
    const [x,z]=project(e,p);
    // The exterior sides and wheels are meant to remain visible. Only rays traversing
    // the shallow cargo tray inboard of the upper body rail are disallowed.
    if(Math.abs(x)>=.84||z<=zr-.48||z>=zr+.48)continue;
    examined++;const visible=!bounds.some(({t,minX,maxX,minZ,maxZ})=>x>=minX-1e-6&&x<=maxX+1e-6&&z>=minZ-1e-6&&z<=maxZ+1e-6&&hit(e,p,t)<.9999);
    if(visible){uncovered++;if(tyre)tyres++;if(liner)liners++;}
   }
   rays+=examined;
   assert.equal(uncovered,0,'fixed liner and tyre may not appear through the tray '+lod+' '+view+' (tyres '+tyres+', liners '+liners+')');
  }
  assert.ok(rays>100,'test actual projected tray rays');
 }
});

// All six Kalifornia Kustoms rocker mouldings are on sheet metal, not
// across a wheel opening. Test the actual chrome ribbon triangles at each LOD.
test('100% redrawn castings: the older file of such a car never brings its first mesh back',async()=>{
 const {loadCars}=await import('../public/f1/src/roadload.js?v=41');
 // 2009 shares its first file with 2012, which has been redrawn: it is asked for last
 const car=roadTeam(2012).road,before=buildRoadCar(car,0).v.length;await loadCars([roadTeam(2012)]);await loadCars([roadTeam(2009)]);
 assert.equal(buildRoadCar(car,0).v.length,before);assert.equal(roadGeometry(car).S.front,.93);
});
test('100% late rocker mouldings never span a visible wheel opening',()=>{
 const heights=new Map([['H2988',.71],['J2807',.22],['J2811',.295],['J2814',.335],['J2818',.27],['J2819',.73]]);
 for(const id of [2600,2601,2602,2603,2604,2605]){
  const c=roadTeam(id).road;
  const y=heights.get(c.physicalSku),{zf,zr,rF,rR,S}=roadGeometry(c);
  for(const lod of [-1,0,1,2,3]){
   const {v,i}=buildRoadCar(c,lod);let count=0,bad=0;
   for(let k=0;k<i.length;k+=3){
    const q=Array.from(i.slice(k,k+3),j=>j*STRIDE);
    if(!q.every(j=>v[j+16]===0&&v[j+9]===K.METAL&&Math.abs(v[j+10]-.1)<1e-5&&v[j+11]===1&&v[j+12]===0&&Math.abs(v[j])>.55&&Math.abs(v[j+1]-y)<.025))continue;
    const lo=Math.min(...q.map(j=>v[j+2])),hi=Math.max(...q.map(j=>v[j+2]));
    // Exclude the separate nose/rear bumper, well outside the axles.
    if(hi<zf-rF-.1||lo>zr+rR+.1)continue;
    count++;
    for(const [z,r] of [[zf,rF],[zr,rR]])if(hi>z-r-.02&&lo<z+r+.02)bad++;
   }
   // (from far away these thin strips are left out)
   assert.ok(count>=(lod>0?4:0),c.key+' LOD '+lod+' retain visible centre rocker chrome');
   assert.equal(bad,0,c.key+' LOD '+lod+' rocker chrome crosses actual tyre clearance');
  }
 }
});
test('100% mid Elwoody and Torino side chrome never spans a visible wheel opening',()=>{
 for(const id of [2201,2205]){
  const c=roadTeam(id).road,{zf,zr,rF,rR,z0,S}=roadGeometry(c);
  for(const lod of [-1,0,1,2,3]){
   const {v,i}=buildRoadCar(c,lod);let count=0,bad=0;
   for(let k=0;k<i.length;k+=3){
    const q=Array.from(i.slice(k,k+3),j=>j*STRIDE);
    const low=id===2201?.18:.190,high=id===2201?.80:.240;
    if(!q.every(j=>v[j+16]===0&&v[j+9]===K.METAL&&Math.abs(v[j+10]-.1)<1e-5&&v[j+11]===1&&v[j+12]===0&&Math.abs(v[j])>.65&&v[j+1]>low&&v[j+1]<high&&v[j+2]>z0+.35&&v[j+2]<z0+(id===2201?3.62:4.9)))continue;
    count++;
    for(const [axle,r] of [[zf,rF],[zr,rR]]){
     // Check actual triangle edges (not just vertices): a coarse LOD chord
     // must not cross the wheel disc or its clearance.
     for(let j=0;j<3;j++){
      const a=q[j],b=q[(j+1)%3],x=v[a+2]-axle,y=v[a+1]-r,dx=v[b+2]-v[a+2],dy=v[b+1]-v[a+1],n=dx*dx+dy*dy;
      const t=n?Math.max(0,Math.min(1,-(x*dx+y*dy)/n)):0;
      if(Math.hypot(x+dx*t,y+dy*t)<r+.007)bad++;
     }
    }
   }
   assert.ok(count>=(lod>(id===2201?-1:0)?4:0),c.key+' '+lod+' must retain visible chrome');
   assert.equal(bad,0,c.key+' '+lod+' chrome overlaps a wheel disc');
  }
 }
});

test('100% 1999 550 and XKSS: nothing fixed to the body stands in a tyre at any LOD',()=>{
 // (both have bodies of their own now, without the strip and the seam that once cut into the tyres: so look at every triangle that does not turn with a wheel)
 for(const id of [2051,2055]){const c=roadTeam(id).road,G=roadGeometry(c);
  for(const lod of [3,2,1,0,-1]){const {v,i}=buildRoadCar(c,lod);let fixed=0,bad=0;
   for(let k=0;k<i.length;k+=3){const q=[i[k]*STRIDE,i[k+1]*STRIDE,i[k+2]*STRIDE];if(!q.every(j=>v[j+16]===0||v[j+16]>=7))continue;fixed++;
    for(const [a,b,d] of [[1/3,1/3,1/3],[.8,.1,.1],[.1,.8,.1],[.1,.1,.8]]){const p=[0,1,2].map(m=>v[q[0]+m]*a+v[q[1]+m]*b+v[q[2]+m]*d);
     for(const [z,r,t,w] of [[G.zf,G.rF,G.trackF,G.wF],[G.zr,G.rR,G.trackR,G.wR]]){const h=Math.hypot(p[1]-r,p[2]-z);if(Math.abs(Math.abs(p[0])-t/2)<w/2-.02&&h<r-.015&&h>r-.07)bad++;}}
   }
   assert.ok(fixed>400,c.key+' '+lod);assert.equal(bad,0,c.key+' '+lod+' body or trim intersects tyre');
  }
 }
});

test('100% CADZZilla front chrome spear begins behind the wheel opening',()=>{
 const spec=roadTeam(2000).road,G=roadGeometry(spec),chrome=lin('#e3e3df');
 for(let lod=-1;lod<=3;lod++){
  const {v,i}=buildRoadCar(spec,lod);let wrong=0,door=0;
  const pos=k=>Array.from(v.slice(k*STRIDE,k*STRIDE+3));
  const isSpear=k=>{const n=k*STRIDE;return v[n+9]===K.METAL&&Math.abs(v[n+10]-.1)<1e-5&&Math.abs(v[n+11]-1)<1e-5&&v[n+16]===0&&chrome.every((x,j)=>Math.abs(v[n+6+j]-x)<1e-5);};
  // Sample actual mesh triangles; the original bright chrome door spear must stay.
  for(let j=0;j<i.length;j+=3){const a=[i[j],i[j+1],i[j+2]];if(!a.every(isSpear))continue;
   const [p,q,r]=a.map(pos);
   for(let ii=0;ii<=12;ii++)for(let jj=0;jj<=12-ii;jj++){
    const f=ii/12,t=jj/12,[x,y,z]=p.map((s,k)=>s+(q[k]-s)*f+(r[k]-s)*t),d=z-G.z0;
    if(Math.abs(x)<G.trackF/2+G.wF/2-.02||y<.43||y>.57)continue;
    if(d>G.S.front+.50&&d<3.35)door++;
    if(Math.hypot(y-G.rF,z-G.zf)<G.rF-.015)wrong++;
   }
  }
  assert.equal(wrong,0,'CADZZilla front wheel opening has fixed chrome across tire, LOD '+lod);
  assert.ok(door>0,'CADZZilla correct side spear lost, LOD '+lod);
 }
});
test('convention cars: a show, a role and a finish of their own, under one heading a year, and what opens is hinged',()=>{
 const own=ROAD_CARS.filter(c=>c.series==='展会限定'),all=ROAD_CARS.filter(c=>c.conv),catalog=makeGarageCatalog(ROAD_TEAMS);
 assert.ok(own.length>=17&&all.length>own.length);
 for(const c of all){
  assert.match(c.conv.show,/^[LN]\d\d$/,c.key);assert.match(c.conv.label,/^(199[89]|20[0-2]\d) (洛杉矶收藏家大会|全美收藏家年会)（第 \d+ 届） · \S/,c.key);
  assert.equal(seriesOf({road:c}),'conv');assert.equal(catalog.byKey.get(c.key).label,'风火轮 展会 · '+c.conv.year);
  assert.ok(matchesCatalog(catalog.byKey.get(c.key).text,'展会 '+c.conv.year),c.key+' is found by its show');
 }
 assert.equal(new Set(own.map(c=>c.key)).size,own.length,'no car twice');
 // (two cars of one show may share a number, and a few were never given one)
 const seen=new Set();for(const c of own){const e=c.sku+'|'+c.name;assert.ok(!seen.has(e),c.key+' told apart from the other '+c.sku);seen.add(e);}
 for(const c of own){
  assert.ok(c.sku?new RegExp('^cv-'+c.sku.toLowerCase()+'[a-z]?$').test(c.key):/^cv-[a-z0-9-]+$/.test(c.key),c.key);assert.ok(c.id>3000&&c.id<4000);assert.ok(ROAD_CARS.some(b=>b.key===c.conv.mesh)||c.conv.mesh==='cvbus');
  const moved=lod=>{const {v}=buildRoadCar(c,lod);let n=0;for(let k=16;k<v.length;k+=STRIDE)if(v[k]>6)n++;return n;};
  if(c.open)assert.ok(moved(3)>50,c.key+' opens');else assert.equal(moved(3),0,c.key);
  assert.equal(moved(1),0,c.key+' is shut on the track');
 }
});
