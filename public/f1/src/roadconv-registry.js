// 展会车: the cars made for the Hot Wheels Collectors Convention (Los Angeles, 1998 on) and the Collectors Nationals (2001 on).
// A convention car is a casting that the garage has already, or one drawn for this series, in the artwork, the wheels and the trim of
// its show. This file holds what the car list needs; the artwork and the changes to the mesh are fetched with the car (roadload.js).
// Row: id, key, base (the car whose figures it takes), mesh (whose mesh, if another), name, short, title (its name on the card), show
// (L Los Angeles, N Nationals, and the year), role, sku, made, colour (the finish as the garage calls it), paint, finish (what the paint
// is), ink, trim, wheel, over (figures of its own), src.
import {ROWS} from './roadconv-data.js?v=4';
const LOAD={a:()=>import('./roadconv-a.js?v=2'),b:()=>import('./roadconv-b.js?v=2'),c:()=>import('./roadconv-c.js?v=2'),d:()=>import('./roadconv-d.js?v=1'),
 e:()=>import('./roadconv-e.js?v=1'),f:()=>import('./roadconv-f.js?v=1'),g:()=>import('./roadconv-g.js?v=1'),h:()=>import('./roadconv-h.js?v=1'),
 m:()=>import('./roadconv-m.js?v=1'),n:()=>import('./roadconv-n.js?v=1'),o:()=>import('./roadconv-o.js?v=1'),p:()=>import('./roadconv-p.js?v=1'),
 q:()=>import('./roadconv-q.js?v=1'),r:()=>import('./roadconv-r.js?v=1'),s:()=>import('./roadconv-s.js?v=1'),t:()=>import('./roadconv-t.js?v=1'),u:()=>import('./roadconv-u.js?v=1'),
 v:()=>import('./roadconv-v.js?v=1'),w:()=>import('./roadconv-w.js?v=1'),x:()=>import('./roadconv-x.js?v=1'),y:()=>import('./roadconv-y.js?v=1'),z:()=>import('./roadconv-z.js?v=1'),
 i:()=>import('./roadconv-i.js?v=1'),j:()=>import('./roadconv-j.js?v=1'),k:()=>import('./roadconv-k.js?v=1'),l:()=>import('./roadconv-l.js?v=1'),aa:()=>import('./roadconv-aa.js?v=1')};
export const CONV_FILES=Object.entries(ROWS).map(([k,rows])=>[rows,LOAD[k]]);

// [flake, pearl, clear-coat roughness, satin] of a finish, see roadfinish.js (a satin just below nothing lets the artwork show bare plating): enamels are solid, the others lie over plate.
const COAT={plated:[0,.24,.15,-.001],flake:[.72,.5,.10,-.001],metal:[.45,.3,.10,-.001],pearl:[.20,.6,.10,-.001],gloss:[-1,.10,.09,-.001],satin:[-1,.05,.30,1],chrome:[0,.05,.09,-.001],zamac:[0,.05,.26,-.001]};
const ROLE={1:'大会 1 号车',2:'大会 2 号车',3:'大会 3 号车',4:'大会 4 号车',5:'大会 5 号车',D:'晚宴车',F:'收官车',C:'慈善车',P:'RLC 派对车',H:'官网同场发售',V:'大会车',B:'袋装车',G:'注册礼',S:'双车套装',M:'名人堂车'};
// Cars that the garage had before this series and that are these very castings: key, show, role, number on the card, how many were made.
const HOUSE=`eldorado L21 P GXJ14 0|charger N25 P JCP32 0|delivery N22 P HGK65 0|fleetside L22 P HGK70 0|ht N26 P JKC01 0|fd L26 P JKC06 0|turbinetime N15 D DHC08 1500|wagon510 L15 1 DJX34 0|koolkombi L15 2 DJX35 0|power70 L15 3 DJX36 0|challenger70 N14 3 BLR38 2000
charger70 L14 D BLR44 1500|busted L12 1 X0578 2000|hiway L12 4 X0577 1100|camarofc L12 C X0576 1500|chevy57 N11 3 V0510 2000|coupe36 N11 4 V0513 1200|olds442 L11 P V0525 0
rocketbye N10 P R8424 0|superbee N10 C R8431 2000|weevil N09 P P2201 0|nitty N09 H P2200 7000|camaro70 L09 2 P2196 3000|coe38 L09 H P2202 7000|flashsider N08 4 L8733 3000
whipcream N08 D L8721 0|whip2 N08 D L8721 0|sandcrab N08 P L8697 0|ghia N08 C L8734 3000|signtruck N08 H L8696 3000|purple L08 4 L8740 3000|torino70 L08 5 L8736 2000
goat69 L08 H L8699 3000|gt350 N07 4 L7865 3000|nomad57 L07 3 L7872 3000|motorhome L07 5 L7875 2000|beachtoo L07 C L7876 3000|runner70 L07 H L2118 10000|nova68 N06 1 K3818 3000
buick50 N06 4 K3823 3000|imp70 N06 D K3821 2000|woody37 L06 2 K3828 3000|merc51 L06 4 K3830 3000|bugopen L06 H K3825 10000|deliv34 N05 5 H9269 0|charger67 N05 D H9270 2000
sofine51 L05 2 J7479 3500|deora2 L05 D J7483 2000|blown34 N04 V G9936 0|window34 L04 1 H1524 4000|woody40 N03 4 B8533 4000|hypermite N03 D B8529 2000|swoop L03 3 B9886 5000
bajabug L03 C C1549 4000|chevy55 N02 C - 0|shoebox L02 1 85561 4000|tbucket L02 H 85610 2500`;

// The show a car was made for, in words.
const event=(show,role,sku,made)=>{
 const n=+show.slice(1),year=n>90?1900+n:2000+n,la=show[0]==='L';
 return {show,year,sku:sku==='-'?'':sku,made:+made||0,label:year+(la?' 洛杉矶收藏家大会（第 '+(year-1986)+' 届）':' 全美收藏家年会（第 '+(year-2000)+' 届）')+' · '+ROLE[role]};
};
// Marks the garage's own convention cars, and makes the specification of each of the others from its base's, under its own name.
export function convCars(cars){
 const of=new Map(cars.map(c=>[c.key,c]));
 for(const row of HOUSE.split(/[|\n]/)){const [key,...e]=row.split(' ');of.get(key).conv=event(...e);}
 return CONV_FILES.flatMap(([rows])=>rows).map(r=>{
  const {rlc,sources,hundredReleaseYear,idReleaseYear,physicalSku,physicalEdition,collection,nftDrop,conv,code,...base}=of.get(r.base);
  return {...base,make:base.make.replace(/ · .*/,'')+' · 展会车',...r.over,id:r.id,key:r.key,code:'V'+(r.id-3000).toString(36).toUpperCase().padStart(2,'0'),name:r.name,short:r.short,
   series:'展会限定',conv:{...event(r.show,r.role,r.sku,r.made),mesh:r.mesh||r.base},sku:r.sku,paint:r.paint,trim:r.trim||base.trim,wheel:r.wheel||base.wheel,
   sources:[[(r.from||'164 Custom')+' · '+r.title+(r.sku?'（'+r.sku+'）':''),r.src],...sources.filter(([,u])=>!u.includes('164custom'))]};
 });
}
export const convPaint=()=>Object.fromEntries(CONV_FILES.flatMap(([rows])=>rows).map(r=>[r.key,{id:r.id,number:'CV'+r.id,finish:1999,finishes:[{name:r.colour,ink:r.ink||r.paint,paint:r.paint,coat:r.coat||COAT[r.finish],art:1}]}]));
