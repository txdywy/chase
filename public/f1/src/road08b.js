// The fire chief's car, one of the 2008 Red Line Club releases: the muscle coupe of road11.js without its spoiler, a beacon on its roof
// between two siren horns. From photographs of the casting and the drawings on its card; no scans, third-party meshes or badges.
import {clubTools} from './roadclub.js?v=5';
import {SHAPES11,WHEELS11,features11,openers11} from './road11.js?v=3';

export const SHAPES08B={chief:{...SHAPES11.olds442,plain:true,cabin:{...SHAPES11.olds442.cabin,low:.165},trimming:['#1d1b1a','#111010']}};
export const WHEELS08B={
 // five bright wedges, broad at the lip, over a dark well
 chief:{count:5,width:.0400,lip:.030,twist:0,caliper:'#1c1d20',dish:.012,polished:true,hub:true,taper:[.60,.95,1.45,2.05],cap:'#d9dcdf'},
};

export function features08b(kit){
 const {C,LENS,CHROME,steel,grid}=kit,{shop}=clubTools(kit),{olds442}=features11(kit),chrome=[steel,CHROME],ink=[.010,.011,.013],satin=C(.42,.1,.35);
 return {
 chief(ctx){
  olds442(ctx);
  const {g,hero,close,hi,far,paint,PAINT,dz}=ctx,{drum,rod,box}=shop(ctx),D=2.640,Y=1.346,n=hero?36:close?22:hi?12:6,P=[paint,PAINT];
  // low pads on the roof: a round one for the beacon, a bar under each horn
  drum([0,Y,D],'y',[[.128,-.010],[.128,.006],[.118,.016],[.0005,.018]],...P,n);
  if(hi)for(const s of [-1,1])box(s*.300,Y+.004,D,.130,.022,.150,...P);
  // the beacon: a plated foot, a clear dome with a reflector standing in it
  drum([0,Y+.014,D],'y',[[.094,-.01],[.094,.012],[.084,.022],[.078,.030]],...chrome,n);
  if(hi)grid(g,[.034,.110].map(h=>[-.040,.040].map(x=>[x,Y+h,dz(D)])),...chrome);if(hi)grid(g,[.034,.110].map(h=>[.040,-.040].map(x=>[x,Y+h,dz(D)])),...chrome);
  drum([0,Y+.014,D],'y',(hi?[[.076,.028],[.074,.075],[.066,.108],[.048,.130],[.024,.141],[.0005,.144]]:[[.076,.028],[.060,.110],[.0005,.144]]),[.78,.85,.90],LENS,n);
  if(far)return;
  // a siren horn each side, in the car's own colour, its bright mouth to the front, a bracket under it
  for(const s of [-1,1]){const p=[s*.300,Y+.076,D];
   drum(p,'z',hi?[[.056,-.150],[.062,-.146],[.060,-.125],[.040,-.080],[.034,-.020],[.036,.060],[.030,.085],[.0005,.092]]:[[.060,-.148],[.036,-.06],[.034,.06],[.0005,.09]],...P,hero?22:close?14:8);
   drum(p,'z',[[.0005,-.090],[.022,-.092],[.050,-.142],[.057,-.151]],...chrome,hero?22:close?14:8);
   if(hi)drum(p,'z',[[.0005,-.146],[.016,-.144],[.018,-.100]],ink,satin,hero?14:8);
   if(hi)rod([[s*.300,Y+.02,D-.02],[s*.300,Y+.050,D-.02]],.016,...chrome,close?10:5);}
 },
 };
}

export function openers08b(kit,api){return {chief:openers11(kit,api).olds442};}

// What this file adds to the garage (roadload.js fetches it when one of its cars is wanted).
export const pack={shapes:SHAPES08B,wheels:WHEELS08B,features:features08b,openers:openers08b};
