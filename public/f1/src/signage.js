// Trackside signage: original fictional sponsors plus the site's own marks, drawn into one
// canvas atlas at track load. Pure data at module level (Node tests import the cell table);
// only drawSigns() touches the DOM. Boards are designed like real sponsor boards: one strong
// colour field, a geometric logo and a clean wordmark. No real third-party brands.
import {TEAMS} from './sim.js?v=10';
import {LIVERIES} from './liveries.js?v=2';

// [wordmark, field, ink, accent, logo, style, tagline]
export const BRANDS=[
 ['VELTRIX','#4a1fa6','#ffffff','#ff4f8b','arcs','sans','5G EVERYWHERE'],
 ['HELIOR','#ffd21f','#0f1d33','#0f1d33','sun','sans','CLEAN POWER'],
 ['ALTIMÈRE','#0d2b20','#dcc27c','#dcc27c','dial','serif','GENÈVE · 1897'],
 ['AEROVANCE','#f4f6f8','#0b3a8c','#e2231a','wing','italic','FLY FURTHER'],
 ['PAYLUME','#0a0f1d','#ffffff','#19e3b1','orbit','sans','INSTANT PAYMENTS'],
 ['NIMBUSCORE','#1463ff','#ffffff','#9fd0ff','hex','sans','CLOUD · AI'],
 ['PETRAXA','#c8102e','#ffffff','#ffcc00','drop','italic','RACE FUELS'],
 ['KESTREL','#26282c','#ffb000','#ffb000','chev','wide','GLOBAL FREIGHT'],
 ['ZEFIRO','#00b4ff','#0a1a3a','#ffffff','bolt','italic','ENERGY DRINK'],
 ['HALDEN','#003b5c','#ffffff','#56c1e8','shield','serif','INSURANCE'],
 ['PACEFORM','#0b0b0d','#ffffff','#ff5a00','stripes','italic','PERFORMANCE WEAR'],
 ['ALPENTA','#e9f5fc','#0068b5','#0068b5','peak','sans','SPRING WATER'],
 ['SILIQA','#101820','#00e0ff','#00e0ff','chip','wide','SEMICONDUCTORS'],
 ['AURORA BANCA','#7d1435','#f2e5c6','#f2e5c6','sunrise','serif','PRIVATE BANKING'],
 ['CHASE','#ff7a00','#ffffff','#2c1a0e','orange','sans','橘宝快逃'],
 ['FORMULA 26','#0b0b10','#ffffff','#ff7a00','f26','italic','GRAND PRIX'],
].map(([name,field,ink,accent,logo,style,tag],id)=>({id,name,field,ink,accent,logo,style,tag}));
const CIRCUIT_NAMES={Monza:'MONZA',Silverstone:'SILVERSTONE',Shanghai:'SHANGHAI',Spa:'SPA-FRANCORCHAMPS',MFG:'MFG   /   TOP 15'};

// Atlas layout in pixels of the 2048 master (the mid/low tiers draw the same layout at half size).
// Each cell keeps a gutter of its own background so mip levels never bleed into a neighbour.
export const ATLAS_BASE=2048,GUTTER=6;
const cells=[],add=(x,y,w,h)=>cells.push([x,y,w,h])-1;
const grid=(n,cols,x0,y0,w,h)=>Array.from({length:n},(_,k)=>add(x0+(k%cols)*w,y0+Math.floor(k/cols)*h,w,h));
const TILE_NAMES=[...Array.from({length:20},(_,k)=>'c'+(k+1)),...Array.from({length:16},(_,k)=>'p'+(k+1)),
 'b300','b200','b100','b50','pit80','pitIn','pitOut','lpOff','lpGreen','lpYellow','fin','chq'];
export const SIGN={
 board:grid(16,4,0,0,512,128),          // 4:1 billboards and banners
 wide:grid(16,4,0,512,512,64),          // ~10:1 wall panels and bridge banners
 led:grid(8,4,0,768,512,64),            // LED perimeter boards (dark field, emissive)
 tile:Object.fromEntries(grid(TILE_NAMES.length,16,0,896,128,128).map((id,k)=>[TILE_NAMES[k],id])),
 team:grid(12,4,0,1280,512,64),         // garage fascia per team (+ paddock)
 name:Object.fromEntries(grid(4,2,0,1472,1024,128).map((id,k)=>[Object.keys(CIRCUIT_NAMES)[k],id])),
 tower:add(0,1728,128,320),             // timing tower, emissive
 belt:grid(8,3,128,1728,512,64),        // tyre-wall conveyor belt covers
 hoarding:grid(2,1,1664,1728,384,128),  // grandstand roof fascia
};
SIGN.name.MFG=add(128,1920,1024,128);
// Content rectangles (inside the gutter), normalised 0..1, indexed by cell id.
export const CELLS=cells.map(([x,y,w,h])=>[(x+GUTTER)/ATLAS_BASE,(y+GUTTER)/ATLAS_BASE,(w-2*GUTTER)/ATLAS_BASE,(h-2*GUTTER)/ATLAS_BASE]);

const lin=h=>{const v=parseInt(h.slice(1),16);return [(v>>16)/255,(v>>8&255)/255,(v&255)/255].map(c=>c**2.2);};
const mixc=(a,b,t)=>a.map((x,i)=>x+(b[i]-x)*t);
const lum=h=>{const c=lin(h);return .2126*c[0]+.7152*c[1]+.0722*c[2];};
// Approximate average colour of a cell (linear): what a board fades to once it is too small to read.
export function signAvg(id){
 const b=BRANDS.find(b=>SIGN.board[b.id]===id||SIGN.wide[b.id]===id);
 if(b)return mixc(lin(b.field),lin(b.ink),SIGN.board[b.id]===id?.2:.16);
 const L=SIGN.led.indexOf(id);if(L>=0)return mixc(lin('#06070a'),lin([BRANDS[L*2%16].field,BRANDS[L*2%16].accent].find(h=>lum(h)>.22)||'#ffffff'),.14);
 const B=SIGN.belt.indexOf(id);if(B>=0)return lin('#1d1e21');
 const T=SIGN.team.indexOf(id);if(T>=0)return T<11?lin(teamField(T)):lin('#202228');
 if(id===SIGN.tower)return lin('#121418');
 if(SIGN.hoarding.includes(id))return lin('#0b0b10');
 if(Object.values(SIGN.name).includes(id))return lin('#f2f2f2');
 const k=Object.keys(SIGN.tile).find(k=>SIGN.tile[k]===id)||'';
 return /^c/.test(k)?lin('#20283a'):/^p/.test(k)?lin('#f08a24'):/^lp/.test(k)?lin('#101114'):lin('#e8e8e4');
}

// Garage colour per team: the darker livery colour, unless the team's darker one is a pastel.
export function teamField(t){const L=LIVERIES[Object.keys(LIVERIES)[t]];return lum(L.secondary)<.2?L.secondary:L.main;}
// ---- drawing (browser only) ----
export function drawSigns(size=2048,canvas=document.createElement('canvas')){
 canvas.width=canvas.height=size;
 const c=canvas.getContext('2d');if(!c)return canvas;
 const k=size/ATLAS_BASE;c.scale(k,k);
 const SANS='Arial,Helvetica,"Liberation Sans",sans-serif',SERIF='Georgia,"Times New Roman","Liberation Serif",serif';
 // CJK text only if a font for it exists (CI machines may lack one): a missing glyph has the tofu width.
 c.font='40px sans-serif';
 const cjk=Math.abs(c.measureText('橘宝快逃').width-c.measureText('\u{10FFFD}\u{10FFFD}\u{10FFFD}\u{10FFFD}').width)>4;
 const font=(st,px)=>(st==='italic'?'italic 900 ':st==='serif'?'700 ':'900 ')+px+'px '+(st==='serif'?SERIF:SANS);
 // Text fitted into a box (squeezed, never stretched), optional letter spacing.
 function text(s,x,y,bw,px,fill,st='sans',{align='center',track=0}={}){
  c.save();c.font=font(st,px);c.textBaseline='middle';c.fillStyle=fill;
  const chars=[...s],ws=chars.map(ch=>c.measureText(ch).width),tw=ws.reduce((a,b)=>a+b,0)+track*px*(chars.length-1);
  const sx=Math.min(1,bw/Math.max(tw,1));
  c.translate(align==='left'?x:align==='right'?x-tw*sx:x-tw*sx/2,y+px*.04);c.scale(sx,1);
  if(!track){c.textAlign='left';c.fillText(s,0,0);}else{let p=0;chars.forEach((ch,i)=>{c.fillText(ch,p,0);p+=ws[i]+track*px;});}
  c.restore();return tw*sx;
 }
 const poly=(pts,fill)=>{c.fillStyle=fill;c.beginPath();pts.forEach(([x,y],i)=>i?c.lineTo(x,y):c.moveTo(x,y));c.closePath();c.fill();};
 const disc=(x,y,r,fill)=>{c.fillStyle=fill;c.beginPath();c.arc(x,y,r,0,Math.PI*2);c.fill();};
 const ring=(x,y,r,w,col,a0=0,a1=Math.PI*2)=>{c.strokeStyle=col;c.lineWidth=w;c.beginPath();c.arc(x,y,r,a0,a1);c.stroke();};
 // Geometric logos inside a square of side s centred on (x, y).
 function logo(b,x,y,s,col=b.accent,ink=b.ink,bg=b.field){
  const r=s/2;c.save();c.lineCap='round';c.lineJoin='round';
  switch(b.logo){
   case 'arcs':disc(x-r*.55,y+r*.55,r*.16,col);for(let i=1;i<=3;i++)ring(x-r*.55,y+r*.55,r*.38*i,r*.17,col,-Math.PI/2,0);break;
   case 'sun':disc(x,y,r*.46,col);for(let i=0;i<12;i++){const a=i*Math.PI/6;c.strokeStyle=col;c.lineWidth=r*.12;c.beginPath();c.moveTo(x+Math.cos(a)*r*.62,y+Math.sin(a)*r*.62);c.lineTo(x+Math.cos(a)*r*.9,y+Math.sin(a)*r*.9);c.stroke();}break;
   case 'dial':ring(x,y,r*.78,r*.1,col);for(let i=0;i<12;i++){const a=i*Math.PI/6,l=i%3?.08:.18;c.strokeStyle=col;c.lineWidth=r*.07;c.beginPath();c.moveTo(x+Math.cos(a)*r*(.62-l),y+Math.sin(a)*r*(.62-l));c.lineTo(x+Math.cos(a)*r*.62,y+Math.sin(a)*r*.62);c.stroke();}
    c.lineWidth=r*.09;c.beginPath();c.moveTo(x,y);c.lineTo(x+r*.3,y-r*.3);c.moveTo(x,y);c.lineTo(x,y-r*.5);c.stroke();disc(x,y,r*.08,col);break;
   case 'wing':for(let i=0;i<3;i++){const o=i*r*.42,w=r*(1.7-i*.35);poly([[x-r+o*.6,y+r*.55-o],[x-r+o*.6+w,y+r*.55-o-r*.18],[x-r+o*.6+w+r*.25,y+r*.55-o-r*.42],[x-r+o*.6+r*.25,y+r*.55-o-r*.24]],i===1?ink:col);}break;
   case 'orbit':c.save();c.translate(x,y);c.rotate(-.5);c.scale(1,.42);ring(0,0,r*.85,r*.3,col);c.restore();disc(x+r*.45,y-r*.32,r*.2,ink);break;
   case 'hex':{const h=(rr,f,w)=>{c.beginPath();for(let i=0;i<6;i++){const a=i*Math.PI/3+Math.PI/6;c.lineTo(x+Math.cos(a)*rr,y+Math.sin(a)*rr);}c.closePath();if(f){c.fillStyle=f;c.fill();}else{c.strokeStyle=col;c.lineWidth=w;c.stroke();}};h(r*.82,null,r*.16);h(r*.36,col);break;}
   case 'drop':c.fillStyle=col;c.beginPath();c.moveTo(x,y-r*.92);c.bezierCurveTo(x+r*.25,y-r*.4,x+r*.7,y-r*.05,x+r*.7,y+r*.3);c.arc(x,y+r*.3,r*.7,0,Math.PI);c.bezierCurveTo(x-r*.7,y-r*.05,x-r*.25,y-r*.4,x,y-r*.92);c.fill();disc(x-r*.22,y+r*.32,r*.17,bg);break;
   case 'chev':for(let i=0;i<2;i++){const o=(i-.5)*r*.7;poly([[x+o-r*.42,y-r*.75],[x+o-r*.05,y-r*.75],[x+o+r*.4,y],[x+o-r*.05,y+r*.75],[x+o-r*.42,y+r*.75],[x+o+r*.02,y]],col);}break;
   case 'bolt':poly([[x+r*.15,y-r*.95],[x-r*.55,y+r*.12],[x-r*.05,y+r*.12],[x-r*.25,y+r*.95],[x+r*.55,y-r*.2],[x+r*.05,y-r*.2]],col);break;
   case 'shield':poly([[x-r*.7,y-r*.8],[x+r*.7,y-r*.8],[x+r*.7,y+r*.05],[x,y+r*.9],[x-r*.7,y+r*.05]],col);poly([[x-r*.12,y-r*.8],[x+r*.12,y-r*.8],[x+r*.12,y+r*.78],[x,y+r*.9],[x-r*.12,y+r*.78]],bg);break;
   case 'stripes':for(let i=0;i<2;i++){const o=i*r*.62;poly([[x-r*.9+o,y+r*.7],[x-r*.45+o,y+r*.7],[x+r*.1+o,y-r*.7],[x-r*.35+o,y-r*.7]],col);}break;
   case 'peak':poly([[x-r*.95,y+r*.6],[x-r*.2,y-r*.75],[x+r*.25,y+r*.05],[x+r*.45,y-r*.3],[x+r*.95,y+r*.6]],col);poly([[x-r*.2,y-r*.75],[x-r*.42,y-r*.35],[x-r*.2,y-r*.45],[x,y-r*.38]],bg);break;
   case 'chip':c.strokeStyle=col;c.lineWidth=r*.1;c.strokeRect(x-r*.5,y-r*.5,r,r);c.fillStyle=col;c.fillRect(x-r*.22,y-r*.22,r*.44,r*.44);
    for(let i=0;i<4;i++){const o=(i-1.5)*r*.26;for(const [dx,dy] of [[o,-.78],[o,.62],[-.78,o/r],[.62,o/r]])c.fillRect(x+(dx===o?o-r*.04:dx*r),y+(dy===o/r?o-r*.04:dy*r),dx===o?r*.08:r*.16,dx===o?r*.16:r*.08);}break;
   case 'sunrise':c.save();c.beginPath();c.rect(x-r,y-r,s,r*1.05);c.clip();disc(x,y+r*.05,r*.5,col);for(let i=0;i<7;i++){const a=Math.PI+i*Math.PI/6;c.strokeStyle=col;c.lineWidth=r*.08;c.beginPath();c.moveTo(x+Math.cos(a)*r*.62,y+r*.05+Math.sin(a)*r*.62);c.lineTo(x+Math.cos(a)*r*.92,y+r*.05+Math.sin(a)*r*.92);c.stroke();}c.restore();c.fillStyle=col;c.fillRect(x-r*.95,y+r*.15,r*1.9,r*.1);break;
   case 'orange':disc(x,y+r*.12,r*.72,ink);disc(x-r*.22,y-r*.08,r*.16,'rgba(255,255,255,.45)');c.fillStyle='#3d8f2a';c.beginPath();c.ellipse(x+r*.25,y-r*.68,r*.34,r*.14,-.5,0,Math.PI*2);c.fill();break;
   case 'f26':for(let i=0;i<3;i++)for(let j=0;j<3;j++){c.fillStyle=(i+j)%2?bg:ink;c.fillRect(x-r*.75+i*r*.5,y-r*.75+j*r*.5,r*.5,r*.5);}c.strokeStyle=ink;c.lineWidth=r*.06;c.strokeRect(x-r*.75,y-r*.75,r*1.5,r*1.5);break;
  }
  c.restore();
 }
 const tagOf=b=>b.tag==='橘宝快逃'&&!cjk?'RUN FOR IT':b.tag;
 const tagStyle=b=>b.tag==='橘宝快逃'?'sans':b.style==='serif'?'serif':'sans';
 // A sponsor board: background bleeds into the gutter; content laid out in the inner box.
 function board(id,b,kind){
  const [X,Y,W,H]=cells[id],x=X+GUTTER,y=Y+GUTTER,w=W-2*GUTTER,h=H-2*GUTTER;
  const led=kind==='led',belt=kind==='belt',field=led?'#06070a':belt?'#1a1b1e':b.field;
  c.fillStyle=field;c.fillRect(X,Y,W,H);
  c.save();c.beginPath();c.rect(x,y,w,h);c.clip();
  if(b.name==='CHASE'&&!led&&!belt){c.fillStyle='rgba(255,255,255,.12)';poly([[x+w*.62,y],[x+w,y],[x+w,y+h],[x+w*.5,y+h]],'rgba(0,0,0,.12)');}
  if(b.name==='FORMULA 26'&&!led&&!belt)for(let i=0;i<3;i++)poly([[x+w*(.78+i*.06),y],[x+w*(.81+i*.06),y],[x+w*(.75+i*.06),y+h],[x+w*(.72+i*.06),y+h]],i===1?b.accent:'#e8e8e8');
  if(b.name==='AEROVANCE'&&!led&&!belt)poly([[x+w*.42,y+h],[x+w,y+h*.8],[x+w,y+h*.9],[x+w*.62,y+h]],b.accent);
  if(b.name==='HALDEN'&&!led&&!belt){c.fillStyle=b.accent;c.fillRect(x,y+h*.88,w,h*.12);}
  // LED and belt prints are light-on-black: use the brand's most luminous colour.
  const bright=[b.field,b.accent,b.ink].find(h=>lum(h)>.22)||'#ffffff';
  const ink=led||belt?bright:b.ink,acc=led||belt?([b.accent,b.field,b.ink].find(h=>lum(h)>.22)||'#ffffff'):b.accent;
  if(kind==='board'){
   const s=h*.78;logo(b,x+h*.62,y+h/2,s,acc,ink,field);
   const tx=x+h*1.2,tw=w-h*1.35-(b.name==='FORMULA 26'?w*.3:0);
   const px=h*(b.name.length>9?.4:.48);
   text(b.name,tx,y+h*.42,tw,px,ink,b.style,{align:'left',track:b.style==='wide'?.18:b.style==='serif'?.08:0});
   text(tagOf(b),tx+2,y+h*.79,tw*.8,h*.15,ink,tagStyle(b),{align:'left',track:.12});
  }else{
   const reps=belt?2:1;
   for(let r=0;r<reps;r++){
    const cx=x+w*(r+.5)/reps,ww=w/reps,s=h*.82,lw=s*1.15;
    const pxs=h*(b.name.length>9?.56:.66);
    c.save();c.font=font(b.style,pxs);const tw=Math.min(ww*.8-lw,c.measureText(b.name).width*(b.style==='wide'?1.18:1));c.restore();
    const left=cx-(lw+tw)/2;
    logo(b,left+s*.5,y+h/2,s,acc,ink,field);
    text(b.name,left+lw,y+h*.5,tw,pxs,ink,b.style,{align:'left',track:b.style==='wide'?.18:b.style==='serif'?.06:0});
   }
  }
  if(led){c.fillStyle='rgba(0,0,0,.35)';for(let i=0;i<w;i+=4)c.fillRect(x+i,y,1,h);for(let j=0;j<h;j+=4)c.fillRect(x,y+j,w,1);}
  c.restore();
 }
 for(const b of BRANDS){board(SIGN.board[b.id],b,'board');board(SIGN.wide[b.id],b,'wide');}
 SIGN.led.forEach((id,i)=>board(id,BRANDS[i*2%16],'led'));
 SIGN.belt.forEach((id,i)=>board(id,BRANDS[[0,6,9,15,4,12,1,14][i]],'belt'));
 // Tiles: braking boards, corner and marshal-post numbers, pit-lane signs, light panels.
 const tile=(name,f)=>{const [X,Y,W,H]=cells[SIGN.tile[name]],x=X+GUTTER,y=Y+GUTTER,w=W-2*GUTTER;f(X,Y,W,H,x,y,w);};
 for(let n=1;n<=20;n++)tile('c'+n,(X,Y,W,H,x,y,w)=>{c.fillStyle='#ffffff';c.fillRect(X,Y,W,H);c.fillStyle='#1b2338';c.fillRect(x+4,y+4,w-8,w-8);
  text('TURN',x+w/2,y+w*.2,w*.7,w*.15,'#ffffff','sans',{track:.15});text(String(n),x+w/2,y+w*.6,w*.8,w*.56,'#ffffff');});
 for(let n=1;n<=16;n++)tile('p'+n,(X,Y,W,H,x,y,w)=>{c.fillStyle='#f08a24';c.fillRect(X,Y,W,H);c.fillStyle='#ffffff';c.fillRect(x+6,y+6,w-12,w-12);
  text('POST',x+w/2,y+w*.22,w*.6,w*.14,'#d0601a','sans',{track:.15});text(String(n),x+w/2,y+w*.6,w*.8,w*.5,'#1a1a1a');});
 for(const d of [300,200,100,50])tile('b'+d,(X,Y,W,H,x,y,w)=>{c.fillStyle='#f4f4f0';c.fillRect(X,Y,W,H);c.fillStyle='#14161a';c.fillRect(x,y,w,6);c.fillRect(x,y+w-6,w,6);
  text(String(d),x+w/2,y+w/2,w*.86,w*.6,'#111216');});
 tile('pit80',(X,Y,W,H,x,y,w)=>{c.fillStyle='#ffffff';c.fillRect(X,Y,W,H);ring(x+w/2,y+w/2,w*.4,w*.13,'#d4141c');text('80',x+w/2,y+w/2,w*.5,w*.38,'#111');});
 tile('pitIn',(X,Y,W,H,x,y,w)=>{c.fillStyle='#ffffff';c.fillRect(X,Y,W,H);text('PIT',x+w/2,y+w*.3,w*.8,w*.3,'#111');poly([[x+w*.2,y+w*.55],[x+w*.62,y+w*.55],[x+w*.62,y+w*.45],[x+w*.85,y+w*.68],[x+w*.62,y+w*.91],[x+w*.62,y+w*.81],[x+w*.2,y+w*.81]],'#111');});
 tile('pitOut',(X,Y,W,H,x,y,w)=>{c.fillStyle='#16181c';c.fillRect(X,Y,W,H);text('PIT',x+w/2,y+w*.28,w*.8,w*.26,'#ffffff');text('EXIT',x+w/2,y+w*.6,w*.8,w*.26,'#ffffff');c.fillStyle='#e01a1a';c.fillRect(x,y+w*.82,w,w*.1);});
 for(const [n,col] of [['lpOff',null],['lpGreen','#1fff5a'],['lpYellow','#ffd000']])tile(n,(X,Y,W,H,x,y,w)=>{c.fillStyle='#0c0d10';c.fillRect(X,Y,W,H);
  for(let i=0;i<8;i++)for(let j=0;j<8;j++){const on=col&&(i<2||i>5||j<2||j>5||(n==='lpYellow'&&Math.abs(i-j)<2));disc(x+w*(i+.5)/8,y+w*(j+.5)/8,w*.045,on?col:'#23262c');}});
 tile('fin',(X,Y,W,H,x,y,w)=>{for(let i=0;i<8;i++)for(let j=0;j<8;j++){c.fillStyle=(i+j)%2?'#111':'#f4f4f4';c.fillRect(X+i*W/8,Y+j*H/8,W/8,H/8);}});
 tile('chq',(X,Y,W,H,x,y,w)=>{c.fillStyle='#f4f4f4';c.fillRect(X,Y,W,H);for(let i=0;i<4;i++)for(let j=0;j<4;j++)if((i+j)%2){c.fillStyle='#111';c.fillRect(x+i*w/4,y+j*w/4,w/4,w/4);}});
 // Garage fascia: team colours with the team name, as above a real pit box.
 const models=Object.keys(LIVERIES);
 SIGN.team.forEach((id,t)=>{
  const [X,Y,W,H]=cells[id],x=X+GUTTER,y=Y+GUTTER,w=W-2*GUTTER,h=H-2*GUTTER;
  if(t>=TEAMS.length){c.fillStyle='#202228';c.fillRect(X,Y,W,H);text('FORMULA 26 · PADDOCK',x+w/2,y+h/2,w*.8,h*.5,'#ffffff','sans',{track:.1});return;}
  const L=LIVERIES[models[t]],field=teamField(t),fg=lum(field)>.3?'#111318':'#ffffff',chip=lum(L.main)>.3&&field!==L.main?L.main:L.trim;
  c.fillStyle=field;c.fillRect(X,Y,W,H);c.fillStyle=chip;c.fillRect(x,y,h*1.4,h);c.fillStyle=fg;c.fillRect(x+h*1.4,y,h*.1,h);
  text(String(L.number),x+h*.7,y+h/2,h*1.2,h*.62,lum(chip)>.3?'#111318':'#ffffff','italic');
  text(TEAMS[t].name.toUpperCase(),x+h*1.8,y+h/2,w-h*2,h*.56,fg,'sans',{align:'left',track:.08});
 });
 for(const [key,id] of Object.entries(SIGN.name)){
  const [X,Y,W,H]=cells[id],x=X+GUTTER,y=Y+GUTTER,w=W-2*GUTTER,h=H-2*GUTTER;
  c.fillStyle='#f2f2f2';c.fillRect(X,Y,W,H);c.fillStyle='#0b0b10';c.fillRect(x,y+h*.78,w,h*.22);
  text(CIRCUIT_NAMES[key],x+w/2,y+h*.4,w*.92,h*.5,'#0b0b10','sans',{track:.1});
  text(key==='MFG'?'JAPAN ROAD SERIES':'FORMULA 26 GRAND PRIX',x+w/2,y+h*.89,w*.6,h*.15,'#ffffff','sans',{track:.2});
 }
 // Timing tower: positions with driver codes, as an LED pylon.
 {
  const [X,Y,W,H]=cells[SIGN.tower],x=X+GUTTER,y=Y+GUTTER,w=W-2*GUTTER,h=H-2*GUTTER;
  c.fillStyle='#08090c';c.fillRect(X,Y,W,H);
  text('FORMULA 26',x+w/2,y+h*.04,w*.9,h*.035,'#ff7a00','italic');
  const order=[0,2,3,1,6,7,10,4,5,8];
  order.forEach((t,r)=>{const L=LIVERIES[models[t]],yy=y+h*(.1+r*.088);c.fillStyle='#16181d';c.fillRect(x+2,yy,w-4,h*.078);
   c.fillStyle=L.main;c.fillRect(x+2,yy,6,h*.078);
   text(String(r+1),x+w*.18,yy+h*.039,w*.2,h*.05,'#ffd21f');text(L.code,x+w*.6,yy+h*.039,w*.5,h*.05,'#ffffff');});
 }
 SIGN.hoarding.forEach((id,i)=>{const [X,Y,W,H]=cells[id],x=X+GUTTER,y=Y+GUTTER,w=W-2*GUTTER,h=H-2*GUTTER;
  c.fillStyle='#0b0b10';c.fillRect(X,Y,W,H);
  if(i===0){text('FORMULA',x+w*.06,y+h*.5,w*.5,h*.42,'#ffffff','italic',{align:'left'});text('26',x+w*.62,y+h*.5,w*.3,h*.62,'#ff7a00','italic',{align:'left'});}
  else{logo(BRANDS[14],x+h*.55,y+h/2,h*.8);text(cjk?'CHASE · 橘宝快逃':'CHASE',x+h*1.1,y+h/2,w-h*1.3,h*.46,'#ff7a00','sans',{align:'left'});}});
 return canvas;
}
