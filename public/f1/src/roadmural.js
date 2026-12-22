// The livery of the S2000: a comic-style portrait with her hair streaming back over the door, a feathered
// shoulder, and white scribbles, after the graphics on the casting and the film car. Redrawn here in
// curves from photographs of the casting; no lettering, no makers' marks.
// Metres throughout, like the other artwork (roadpaint.js): z from the middle of the wheelbase, height.
const mix=(a,b,t)=>a+(b-a)*t;
export function valkyrie({c,disc,both,top,X,Y,metre},K){
 // A closed or open Catmull-Rom curve through the points, as Bezier pieces for the canvas.
 const trace=(pts,closed)=>{
  const n=pts.length,at=i=>closed?pts[(i+n)%n]:pts[Math.max(0,Math.min(n-1,i))];
  c.beginPath();c.moveTo(X(pts[0][0]),Y(pts[0][1]));
  for(let i=0;i<(closed?n:n-1);i++){
   const [a,b,d,e]=[at(i-1),at(i),at(i+1),at(i+2)],q=7;
   c.bezierCurveTo(X(b[0]+(d[0]-a[0])/q),Y(b[1]+(d[1]-a[1])/q),X(d[0]-(e[0]-b[0])/q),Y(d[1]-(e[1]-b[1])/q),X(d[0]),Y(d[1]));
  }
  if(closed)c.closePath();
 };
 const pen=(col,w)=>{c.strokeStyle=col;c.lineWidth=w*metre;c.lineCap=c.lineJoin='round';c.stroke();};
 const stroke=(pts,col,w)=>{trace(pts,false);pen(col,w);};
 // A stroke of the brush: a spine that swells to w and runs out to a point at both ends.
 const brush=(spine,w,col)=>{
  const n=spine.length,left=[],right=[];
  spine.forEach(([x,y],i)=>{
   const a=spine[Math.max(0,i-1)],b=spine[Math.min(n-1,i+1)],l=Math.hypot(b[0]-a[0],b[1]-a[1])||1,r=w/2*Math.sin(Math.PI*i/(n-1))**.7;
   left.push([x-(b[1]-a[1])/l*r,y+(b[0]-a[0])/l*r]);right.push([x+(b[1]-a[1])/l*r,y-(b[0]-a[0])/l*r]);
  });
  trace([...left,...right.slice(1,-1).reverse()],true);c.fillStyle=col;c.fill();
 };

 both(()=>{
  // The figure is plotted on a sheet laid over the flank, 680 units to the metre, u towards the nose.
  const P=([u,v])=>[1.2-(u-441)/680,.325+(462-.0637*(u-441)-v)/680],Q=a=>a.map(P);
  const shape=(pts,col,w=.0052)=>{trace(Q(pts),true);c.fillStyle=col;c.fill();if(w)pen(K.ink,w);};
  const ink=(pts,w=.0042,col=K.ink)=>stroke(Q(pts),col,w),dab=(pts,w,col=K.light)=>brush(Q(pts),w,col);
  const ramp=(a,b,...cols)=>{const [p,q]=Q([a,b]),g=c.createLinearGradient(X(p[0]),Y(p[1]),X(q[0]),Y(q[1]));cols.forEach((k,i)=>g.addColorStop(i/(cols.length-1),k));return g;};

  // Scribbles in white, drawn with a loose double line.
  const scribble=(pts,w=.0085)=>{stroke(Q(pts),K.light,w);stroke(Q(pts.map(([u,v],i)=>[u+9*Math.sin(i*1.7+.6),v+8*Math.cos(i*1.3)])),K.light,w*.62);};
  scribble([[690,358],[702,322],[748,330],[758,290],[727,250],[745,212],[790,226],[822,290],[832,318]]);
  scribble([[1405,502],[1416,470],[1480,482],[1562,496],[1550,440],[1508,392],[1525,368],[1580,388],[1652,430],[1642,372],[1584,302],[1570,254],[1600,240],[1650,292],[1700,352],[1786,444]]);
  scribble([[1690,336],[1742,372],[1800,404]],.007);
  scribble([[312,218],[268,190],[222,140],[182,143],[164,180],[198,206],[246,244]]);
  scribble([[200,206],[158,238],[186,282],[216,252],[180,224],[132,258],[150,310],[172,280],[130,268],[108,310],[132,344],[88,350],[126,366]],.006);

  // The parts of the figure, back to front; first all of them once as a white halo.
  // (the tail end hangs a little lower than on the sheet, to stay clear of the window line)
  const droop=([u,v])=>[u,v+16*Math.min(1,Math.max(0,(960-u)/200))];
  const tail=[[284,90],[340,78],[410,66],[470,82],[540,92],[625,68],[690,92],[750,108],[830,104],[930,92],[1000,94],[1062,82],[1112,88],[1130,122],[1050,142],[960,130],[900,150],[830,142],[760,152],[700,160],[640,158],[590,140],[540,128],[480,142],[430,155],[370,140]].map(droop);
  const hooks=[[[782,138],[796,178],[840,206],[826,166],[850,136]],[[872,134],[880,180],[932,200],[988,158],[935,170],[908,150],[914,124]]];
  const mass=[[1028,196],[1040,146],[1090,112],[1150,98],[1220,120],[1254,146],[1286,158],[1312,206],[1306,240],[1286,268],[1274,306],[1254,376],[1236,350],[1216,376],[1150,392],[1086,372],[1050,330],[1046,250]];
  const wing=[[1062,352],[1002,352],[962,312],[900,300],[842,314],[834,338],[772,346],[744,364],[762,376],[734,394],[800,400],[870,404],[950,392],[1040,400],[1100,408],[1108,384]];
  const drape=[[738,392],[702,436],[704,500],[714,542],[782,492],[852,440],[1000,450],[1010,432],[930,404],[800,396]];
  const arm=[[1180,440],[1186,458],[1250,466],[1308,476],[1334,514],[1362,516],[1350,478],[1320,448],[1272,402],[1226,384],[1160,398],[1120,404]];
  c.save();for(const s of [tail,...hooks,mass,wing,arm]){trace(Q(s),true);pen(K.light,.026);}
  stroke(Q([[248,80],[290,91]].map(droop)),K.light,.012);trace(Q([[1050,250],[1010,262],[1030,300],[1064,308]]),true);pen(K.light,.018);c.restore();

  const hair=ramp([1000,90],[1300,300],K.mid,K.deep);
  // feathers hanging from the shoulder, running out into the paint
  shape(drape,ramp([760,390],[740,550],K.mid,K.fade),0);
  for(const [a,b,w] of [[[742,404],[712,520],.020],[[790,412],[730,528],.018],[[846,452],[800,520],.014]])dab([a,[(a[0]+b[0])/2-8,(a[1]+b[1])/2],b],w,K.pale);
  for(const [u,l] of [[770,120],[812,100],[866,84],[896,82],[926,70],[954,56],[978,40]])dab([[u,440],[u-10,440+l*.5],[u-24,440+l]],.011,K.mid);
  ink([[738,392],[702,436],[712,470]],.004);ink([[800,402],[756,452],[716,540]],.0036);ink([[852,440],[790,486],[730,536]],.0036);
  // (a fringe of soft plumes, combed back towards the wheel)
  for(let i=0;i<8;i++){const u=1000-i*24,v=436-i*2,l=34+13*(i%3)+i*3;brush(Q([[u,v],[u-12,v+l*.45],[u-34,v+l]]),.017,K.ink);brush(Q([[u,v+3],[u-11,v+l*.44],[u-30,v+l*.86]]),.0095,i%2?K.pale:K.mid);}

  shape(wing,ramp([900,300],[900,404],K.pale,K.skin,K.mid));
  for(const p of [[[850,330],[905,318],[968,340]],[[790,356],[860,352],[950,372]],[[770,384],[850,380],[930,388]]])dab(p,.013);
  for(const p of [[[836,338],[900,336],[978,362],[1040,366]],[[764,374],[850,366],[960,384]],[[880,302],[930,326],[990,352]],[[800,398],[870,392],[940,396]]])ink(p,.0044);
  dab([[980,356],[1030,372],[1084,392]],.016,K.mid);
  shape(arm,ramp([1180,390],[1350,510],K.skin,K.mid));
  for(let i=0;i<7;i++){const u=1306-i*19,v=462-i*4;brush(Q([[u,v],[u-10,v+9],[u-30,v+15+i%2*4]]),.0125,K.ink);brush(Q([[u,v+1],[u-10,v+9],[u-27,v+14]]),.0065,i%2?K.pale:K.mid);}
  dab([[1222,396],[1272,420],[1316,456]],.010);ink([[1176,436],[1240,436],[1312,462],[1348,508]],.0044);

  // Her hair, tied high and blown straight back.
  shape(tail,ramp([700,60],[700,165],K.pale,K.mid));
  for(const h of hooks)shape(h,K.mid);
  dab([[330,96],[400,92],[470,112],[540,112]].map(droop),.020);dab([[606,96],[640,104],[700,122],[790,124]].map(droop),.017);dab([[800,150],[816,176],[832,196]],.008);dab([[892,140],[904,172],[956,176]],.010);dab([[930,112],[1000,110],[1076,100]],.012);
  for(const p of [[[430,140],[500,124],[580,132],[650,146],[740,140]],[[820,126],[900,112],[990,112],[1060,100]],[[960,130],[1030,116],[1100,104]]])ink(p.map(droop),.0040);
  dab([[350,122],[420,146],[490,132]].map(droop),.012,K.deep);dab([[590,130],[660,152],[760,144]].map(droop),.012,K.deep);
  shape(mass,hair);
  shape([[1036,150],[1062,132],[1086,150],[1070,176],[1042,180]],K.mid,.0040);

  // Face, turned three quarters to the front and looking down past the wheel.
  shape([[1092,214],[1084,290],[1066,332],[1084,374],[1112,396],[1150,400],[1186,388],[1208,362],[1222,322],[1234,286],[1240,228],[1170,204]],K.skin,.0046);
  shape([[1066,332],[1040,384],[1100,408],[1118,396],[1088,376]],K.shade,.0036);
  dab([[1094,250],[1090,310],[1108,372]],.020,K.shade);dab([[1110,384],[1150,394],[1190,382]],.010,K.shade);
  // ear
  shape([[1078,246],[1050,246],[1038,268],[1044,298],[1066,308],[1082,288]],K.skin,.0044);ink([[1066,260],[1050,270],[1056,292]],.0036);
  // near eye: long, half closed, looking down; the far one mostly behind her hair
  const lids=[[1122,314],[1140,302],[1164,297],[1190,304],[1176,316],[1148,321]];
  shape(lids,K.light,0);
  c.save();trace(Q(lids),true);c.clip();
  disc(K.ink,...P([1164,310]),.0170);disc(K.mid,...P([1165,313]),.0105);disc(K.ink,...P([1165,312]),.0050);disc(K.light,...P([1158,306]),.0038);c.restore();
  brush(Q([[1106,322],[1124,310],[1144,298],[1166,294],[1184,299],[1198,308]]),.0125,K.ink);ink([[1116,302],[1140,287],[1168,284],[1190,292]],.0028);ink([[1136,323],[1156,326],[1176,319]],.0026);
  brush(Q([[1112,288],[1136,270],[1164,268],[1192,280]]),.0100,K.ink);
  brush(Q([[1212,306],[1222,301],[1236,308]]),.0100,K.ink);brush(Q([[1208,284],[1222,280],[1238,288]]),.0080,K.ink);
  dab([[1128,328],[1138,340],[1134,354]],.010);
  ink([[1203,318],[1213,340],[1206,348],[1194,346]],.0034);dab([[1198,322],[1204,338]],.006);
  shape([[1164,371],[1178,364],[1188,367],[1200,365],[1194,375],[1178,379]],K.mid,0);ink([[1160,371],[1180,372],[1202,367]],.0032);

  // Fringe: dark hair swept over from the crown in pointed locks, each with its streak of light.
  const root=[1128,120],locks=[[1066,178,1064,250,30,.55,.60],[1092,170,1084,238,32,.95,.85],[1122,166,1112,264,36,.70,.55],[1156,164,1150,236,38,1.05,.90],[1190,166,1196,262,36,.60,.70],[1222,172,1232,238,34,1.00,.80],[1250,186,1262,266,30,.50,.60],[1274,204,1284,262,24,.70,.75]];
  shape([[1046,222],[1056,164],[1106,126],[1170,116],[1240,138],[1282,180],[1292,226],[1262,218],[1180,200],[1090,206]],hair,0);
  for(const [u,v,p,q,w] of locks)shape([[u-w*.62,v],[u,v-14],[u+w*.62,v+2],[p+w*.42,(v+q)/2+6],[p+2,q],[p-w*.34,(v+q)/2+4]],hair,.0034);
  shape([[1056,178],[1100,140],[1170,128],[1240,148],[1284,194],[1262,192],[1180,182],[1090,184]],hair,0);
  for(const [u,v,p,q,w,wide,reach] of locks)for(const [o,k,e] of [[-.24,.34,.92],[.06,.50,1],[.30,.26,.70]])brush(Q([[mix(root[0],u,.60)+o*w*.5,v-20-6*k],[u+o*w,v+2],[mix(u,p,.5)+o*w,mix(v,q,.42*e)],[p+o*w*.5,mix(v,q,reach*e)]]),w*k*wide*.0011,K.light);
  ink([[1062,160],[1120,128],[1196,126],[1268,162]],.0036);ink([[1100,112],[1160,106],[1226,126]],.0032);dab([[1090,136],[1150,116],[1214,124]],.007,K.pale);
  brush(Q([[1118,236],[1100,280],[1072,328],[1034,360],[996,372]]),.020,K.ink);brush(Q([[1116,240],[1098,284],[1070,328],[1036,356]]),.011,K.mid);
  brush(Q([[1284,206],[1288,250],[1268,300],[1258,340],[1252,388]]),.034,K.ink);brush(Q([[1284,214],[1284,252],[1267,296],[1257,348]]),.021,K.mid);dab([[1276,262],[1262,300],[1254,356]],.0095);
  dab([[1300,196],[1300,226],[1290,254]],.0070);

  // The scribble that crosses in front of her.
  scribble([[1030,496],[1040,466],[1090,470],[1152,502],[1132,452],[1104,426],[1124,408],[1160,430],[1192,480],[1242,512]]);

  // Pips: white discs with a black hourglass; and a scatter of dots.
  for(const u of [[40,293],[90,278],[820,243],[978,240],[865,290],[1325,275],[1440,298],[1305,340]]){
   const [x,y]=P(u),r=.0195;disc(K.light,x,y,r);c.beginPath();c.moveTo(X(x-r*.5),Y(y+r*.62));c.lineTo(X(x+r*.5),Y(y+r*.62));c.lineTo(X(x-r*.5),Y(y-r*.62));c.lineTo(X(x+r*.5),Y(y-r*.62));c.closePath();c.fillStyle='#16121a';c.fill();
  }
  for(const u of [[925,280],[945,290],[966,282],[1270,372],[1296,376],[1314,374],[1398,354],[1440,362],[1376,398],[1424,396],[1402,440],[1640,320],[1674,282],[1698,276],[1732,340],[1700,450],[1722,468],[1690,322],[1642,284],[1576,388],[1790,408]])disc(K.light,...P(u),.0088);
 });

 top(()=>{
  const W=K.light,dot=(z,x,r=.010)=>disc(W,z,x,r);
  // A braid of two strands down the middle: along the roof, then over the boot.
  const braid=(a,b,n,amp)=>{
   for(const s of [-1,1])stroke(Array.from({length:n*8+1},(_,i)=>{const t=i/(n*8);return [a+(b-a)*t,s*amp*(1-.25*t)*Math.sin(t*n*Math.PI+.35)];}),W,.0105);
   for(let i=0;i<n;i++){const z=a+(b-a)*(i+.45)/n;dot(z,(i%2?1:-1)*amp*1.45,.0085);dot(z+.022,(i%2?1:-1)*amp*1.75,.006);}
  };
  braid(.46,1.00,7,.050);braid(1.40,1.86,5,.052);
  // The bonnet: a vine that starts as a flame behind the nose and winds back to the screen, a sprig each side.
  for(const [w,p] of [[.030,[[-1.80,.00],[-1.70,.035],[-1.60,.020],[-1.50,.060]]],[.026,[[-1.78,.00],[-1.68,-.030],[-1.58,-.005],[-1.46,-.045]]],[.022,[[-1.70,.055],[-1.60,.070],[-1.50,.035],[-1.42,.055]]]])brush(p,w,W);
  stroke([[-1.52,.02],[-1.44,.075],[-1.36,.050],[-1.38,-.030],[-1.30,-.080],[-1.22,-.030],[-1.26,.045],[-1.18,.085],[-1.10,.035],[-1.13,-.040],[-1.05,-.060],[-.97,-.010],[-.91,.035],[-.84,.000],[-.77,-.025],[-.70,.012],[-.60,.004]],W,.0125);
  stroke([[-1.50,-.03],[-1.42,-.070],[-1.33,-.020],[-1.30,.060],[-1.22,.060],[-1.17,-.010],[-1.10,-.075],[-1.02,-.020],[-1.00,.040],[-.93,.000],[-.86,-.030],[-.78,.020],[-.70,-.010],[-.60,.004]],W,.0090);
  for(const [z,x] of [[-1.46,.115],[-1.40,-.115],[-1.27,.120],[-1.21,-.110],[-1.07,.095],[-1.00,-.090],[-.88,.080],[-.80,-.070]])dot(z,x);
  for(const s of [-1,1]){
   stroke([[-1.10,s*.205],[-1.13,s*.240],[-1.09,s*.270],[-1.04,s*.245],[-1.06,s*.205],[-1.00,s*.180],[-.92,s*.225],[-.84,s*.265],[-.76,s*.225],[-.70,s*.245],[-.60,s*.235]],W,.0115);
   stroke([[-1.04,s*.250],[-.96,s*.265],[-.90,s*.210],[-.82,s*.215],[-.74,s*.255],[-.62,s*.225]],W,.0080);
   for(const [z,x] of [[-1.16,.190],[-1.00,.290],[-.93,.165],[-.80,.300],[-.72,.190]])dot(z,s*x,.0085);
  }
 });
}
