// 2026 standard launch schemes, not one-off race liveries. Compact, original
// wordmark art; official photos are references, never downloaded by the game.
export const NUMBER_SOURCE='https://www.formula1.com/en/latest/article/all-the-2026-f1-driver-numbers-confirmed-in-full.5rh7o9mPntG7NerzVk9onc';
const white='#f6f7fa',ink='#10151f';
const rows=[
 // Model, number, driver, code, main/secondary/trim, front/rear wing, finish (roughness, metallic flake),
 // number ink, sidepod / rear wing / engine cover wordmarks, helmet colours.
 ['MCL40',1,'Lando Norris','NOR','#ff8000','#1d2128','#2fd0c5','#1d2128','#ff8a12',.2,.05,ink,['Mastercard',white],['McLaren',ink],['Gemini',white],['#d8f30b','#14161a']],
 ['W17',63,'George Russell','RUS','#a9b4bd','#0f1318','#00d2be','#a9b4bd','#11161c',.22,.5,ink,['PETRONAS',white],['PETRONAS',white],['Mercedes',ink],['#16181d','#2b7fff']],
 ['RB22',3,'Max Verstappen','VER','#2347a8','#121c45','#ffcc17','#1a3272','#1a3272',.17,.32,white,['ORACLE',white],['Red Bull',white],['Red Bull','#ff273c'],['#ff7a1a','#1d2f7a']],
 ['SF-26',16,'Charles Leclerc','LEC','#ee1c2e','#fbf7f2','#ffd400','#15161b','#15161b',.2,.06,white,['UniCredit',white],['IBM',white],['hp','#0096d6'],['#e3101c','#1b3c8c']],
 ['VCARB 03',30,'Liam Lawson','LAW','#f2f5fb','#1238b8','#2a6bff','#19243d','#151b2b',.24,.04,ink,['VISA','#102451'],['Cash App',white],['Red Bull','#f3273a'],['#f4f4f4','#121212']],
 ['VF-26',87,'Oliver Bearman','BEA','#f0f0f3','#16171c','#e0242f','#1b1d24','#d01f2e',.26,.04,ink,['HAAS','#15171c'],['HAAS',white],['TGR',white],['#ff2c2c','#141414']],
 ['FW48',55,'Carlos Sainz','SAI','#1b4fe3','#0e1424','#7cc8ff','#f1f5fb','#f1f5fb',.2,.14,white,['KOMATSU','#152a73'],['Atlassian','#1b4fe3'],['Atlassian','#1b4fe3'],['#d4002a','#ffcf1a']],
 ['AMR26',14,'Fernando Alonso','ALO','#00705f','#0b2621','#cdf23c','#0b3f36','#00705f',.27,.18,white,['aramco',white],['Valvoline',white],['MAADEN',white],['#1e3f9a','#ffd200']],
 ['R26',27,'Nico Hülkenberg','HUL','#b4b9bf','#121418','#f5312a','#b4b9bf','#121418',.26,.45,'#e82a24',['Revolut',ink],['Audi','#ff3b30'],['Audi','#ff3b30'],['#f2f2f2','#1aa34a']],
 ['MAC-26',77,'Valtteri Bottas','BOT','#eeeeec','#121417','#9aa0a8','#121417','#121417',.22,.1,ink,['TWG','#121417'],['Cadillac',white],['Cadillac',white],['#2a6dd8','#f2f2f2']],
 ['A526',10,'Pierre Gasly','GAS','#1a63c9','#f39ac2','#f07bb1','#141b2e','#f39ac2',.22,.15,white,['BWT',white],['BWT','#13265b'],['ALPINE',white],['#1f3e8a','#f2f2f2']],
];
export const LIVERIES=Object.freeze(Object.fromEntries(rows.map(([model,number,driver,code,main,secondary,trim,front,wing,rough,metal,numberInk,pod,rear,cover,helmet],id)=>
 [model,Object.freeze({id,number,driver,code,main,secondary,trim,front,wing,rough,metal,numberInk,pod,rear,cover,helmet})])));
// Each team's tyre compound for the grid (soft / medium / hard sidewall colours).
export const COMPOUNDS=['#e8262b','#f5c400','#eeeeee'];

// Decal atlas, one 1024x512 canvas per team. [x, y, w, h] in pixels; each rectangle has the same
// aspect as the patch of bodywork the shader projects it onto (see mark() in shaders.js).
export const ATLAS=Object.freeze({W:1024,H:512,
 number:[832,0,192,384],pod:[0,0,832,144],cover:[0,144,576,144],rearPlate:[576,144,256,144],
 rear:[0,288,640,84],nose:[640,288,192,64],mirror:[640,352,160,56],frontPlate:[0,372,256,104],
 halo:[256,372,384,40],code:[256,412,384,72],tyre:[832,384,192,28]});

export function decals(l,canvas=document.createElement('canvas')){
 canvas.width=ATLAS.W;canvas.height=ATLAS.H;
 const c=canvas.getContext('2d');
 if(!c) return canvas;
 // Text fitted to a box: height bh (font size), squeezed to bw, never stretched beyond 1.5x.
 function text(word,cx,cy,bw,bh,fill,{italic=false,stroke=null,weight=900}={}){
  c.save();c.font=(italic?'italic ':'')+weight+' '+bh+'px Arial,Helvetica,sans-serif';c.textAlign='center';c.textBaseline='middle';
  const w=c.measureText(word).width||1;c.translate(cx,cy+bh*.04);c.scale(Math.min(bw/w,1.5),1);
  if(stroke){c.lineJoin='round';c.lineWidth=stroke[1];c.strokeStyle=stroke[0];c.strokeText(word,0,0);}
  c.fillStyle=fill;c.fillText(word,0,0);c.restore();
 }
 const circle=(x,y,r,col)=>{c.fillStyle=col;c.beginPath();c.arc(x,y,r,0,Math.PI*2);c.fill();};
 // Simplified geometric marks for the existing partners, drawn into a box centred on (x, y).
 function logo([word,fill],x,y,bw,bh){
  // Short marks (a roundel, rings, a badge) may fill the height; wordmarks are fitted to the width.
  const u=/^(hp|Audi|TGR|IBM)$/.test(word)?Math.min(bh*1.1,bw/2.4):Math.min(bh,bw/6.2);
  if(word==='hp'){circle(x,y,u*.46,fill);text('hp',x,y,u*.8,u*.56,white,{italic:true});return;}
  if(word==='Audi'){
   const r=Math.min(u*.42,bw/7.4);c.strokeStyle=fill;c.lineWidth=r*.24;
   for(let i=0;i<4;i++){c.beginPath();c.arc(x+(i-1.5)*r*1.45,y,r,0,Math.PI*2);c.stroke();}return;
  }
  if(word==='IBM'){
   c.save();c.beginPath();const h=u*.7;for(let j=-h/2;j<h/2;j+=h/8)c.rect(x-bw/2,y+j,bw,h/14);c.clip();
   text('IBM',x,y,Math.min(bw*.9,u*3.4),h,fill);c.restore();return;
  }
  if(word==='Gemini'){
   const w=Math.min(bw*.92,u*5.2),sx=x-w/2+u*.3,s=u*.32;
   c.fillStyle='#a8c7ff';c.beginPath();c.moveTo(sx,y-s);c.quadraticCurveTo(sx+s*.15,y-s*.15,sx+s,y);c.quadraticCurveTo(sx+s*.15,y+s*.15,sx,y+s);
   c.quadraticCurveTo(sx-s*.15,y+s*.15,sx-s,y);c.quadraticCurveTo(sx-s*.15,y-s*.15,sx,y-s);c.fill();
   text(word,x+u*.45,y,w-u*1.1,u*.62,fill);return;
  }
  if(word==='Red Bull'&&fill!==white){
   circle(x,y,u*.42,'#ffcc17');
   text(word,x,y,Math.min(bw*.95,u*6),u*.66,fill,{italic:true,stroke:[white,u*.07]});return;
  }
  if(word==='Mastercard'){
   const w=Math.min(bw*.94,u*6.2),lx=x-w/2+u*.45,r=u*.3;
   circle(lx,y,r,'#ea001b');circle(lx+r*1.2,y,r,'#f6a600');
   c.fillStyle='#ff5f00';c.beginPath();c.ellipse(lx+r*.6,y,r*.36,r*.78,0,0,Math.PI*2);c.fill();
   text('mastercard',x+u*.55,y,w-u*1.4,u*.58,fill);return;
  }
  if(word==='Valvoline'){
   const w=Math.min(bw*.94,u*5.8),vx=x-w/2+u*.3,h=u*.3;
   c.fillStyle='#075dae';c.beginPath();c.moveTo(vx-h,y-h);c.lineTo(vx-h*.3,y-h);c.lineTo(vx+h*.35,y+h*.6);c.lineTo(vx,y+h);c.fill();
   c.fillStyle='#ef3340';c.beginPath();c.moveTo(vx,y+h);c.lineTo(vx+h*.95,y-h);c.lineTo(vx+h*1.6,y-h);c.lineTo(vx+h*.7,y+h);c.fill();
   text(word,x+u*.5,y,w-u*1.2,u*.6,fill,{italic:true});return;
  }
  if(word==='aramco'){
   const w=Math.min(bw*.94,u*5.4),sx=x-w/2,s=u*.56;
   const gr=c.createLinearGradient(sx,y+s/2,sx+s,y-s/2);gr.addColorStop(0,'#0077ba');gr.addColorStop(1,'#6fcc2d');
   c.fillStyle=gr;c.fillRect(sx,y-s/2,s,s);
   text(word,x+s*.6,y,w-s*1.3,u*.66,fill);return;
  }
  if(word==='TGR'){
   const h=u*.62,w=h*1.5;c.fillStyle='#121212';c.fillRect(x-w,y-h/2,w,h);c.fillStyle='#e4142a';c.fillRect(x,y-h/2,w,h);
   text('G',x-w/2,y,w*.8,h*.86,white,{italic:true});text('R',x+w/2,y,w*.8,h*.86,white,{italic:true});return;
  }
  text(word,x,y,bw*.94,u*(word.length<5?.74:.62),fill,{italic:/VISA|HAAS|Cadillac|Red Bull|McLaren|BWT/.test(word)});
 }
 const box=(k,f)=>{const [x,y,w,h]=ATLAS[k];f(x+w/2,y+h/2,w-16,h-16);};
 const light=l.numberInk===white,outline=light?ink:white;
 // Nose number: the nose is narrow, so the numerals are tall; they read from the front.
 box('number',(x,y,w,h)=>text(String(l.number),x,y+h*.02,w,h*.6,l.numberInk,{italic:true,stroke:[outline,h*.025]}));
 box('pod',(x,y,w,h)=>logo(l.pod,x,y,w,h*.82));
 box('cover',(x,y,w,h)=>logo(l.cover,x,y,w,h*.8));
 box('rear',(x,y,w,h)=>logo(l.rear,x,y,w,h*.9));
 // Endplates carry the car number over the team's own mark.
 box('rearPlate',(x,y,w,h)=>{text(String(l.number),x,y-h*.2,w*.5,h*.46,l.numberInk===ink?white:l.numberInk,{italic:true,stroke:[ink,h*.02]});logo(l.cover,x,y+h*.3,w,h*.34);});
 box('frontPlate',(x,y,w,h)=>logo(l.pod,x,y,w,h*.6));
 box('nose',(x,y,w,h)=>logo(l.cover,x,y,w,h*.85));
 box('mirror',(x,y,w,h)=>logo(l.rear,x,y,w,h*.8));
 box('halo',(x,y,w,h)=>text(l.driver.split(' ').at(-1).toUpperCase(),x,y,w*.8,h*.86,light?white:ink,{weight:800}));
 // Driver code and number on the chassis side, like the TV graphics.
 box('code',(x,y,w,h)=>{c.fillStyle=light?white:ink;c.fillRect(x-w*.36,y-h*.42,w*.02,h*.84);
  text(l.code+'  '+l.number,x+w*.04,y,w*.66,h*.72,light?white:ink,{italic:true});});
 box('tyre',(x,y,w,h)=>text('FORMULA 26',x,y,w,h*.9,'#f2f2f2',{weight:800}));
 return canvas;
}
