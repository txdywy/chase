// Local reflections for the player's road car. Capture the existing circuit VAOs,
// never the car itself. Alpha is coverage: sky and clouds are evaluated separately
// so they stay sharp on a small cube. The static garage preview reuses all six faces.
const vertex=`#version 300 es
precision highp float;
layout(location=0) in vec3 pos;
layout(location=1) in vec3 normal;
layout(location=2) in vec3 colour;
layout(location=3) in vec4 mat;
layout(location=4) in vec4 extra;
uniform vec3 eye,sun;
uniform int face;
out vec3 albedo;
out vec2 uv;
flat out int kind;
void main(){
 vec3 p=pos-eye;
 // OpenGL cube convention: signed column, row and forward distance for each face.
 vec3 d=face==0?vec3(-p.z,-p.y,p.x):face==1?vec3(p.z,-p.y,-p.x):
        face==2?vec3(p.x,p.z,p.y):face==3?vec3(p.x,-p.z,-p.y):
        face==4?vec3(p.x,-p.y,p.z):vec3(-p.x,-p.y,-p.z);
 gl_Position=vec4(d.xy,1.004*d.z-.401,d.z);
 kind=int(mat.x+.5);uv=extra.xy;
 albedo=colour*(.26+.78*max(dot(normal,sun),0.));
 if(kind==20)albedo=vec3(.13,.19,.24);
}`;
const fragment=`#version 300 es
precision highp float;
in vec3 albedo;
in vec2 uv;
flat in int kind;
uniform sampler2D signs;
out vec4 result;
void main(){
 vec3 c=kind==24?textureLod(signs,uv,3.).rgb:albedo;
 result=vec4(c,1.);
}`;

export function reflectionProbe(gl,program,size){
 const target=gl.TEXTURE_CUBE_MAP,tex=gl.createTexture(),fb=gl.createFramebuffer(),depth=gl.createRenderbuffer();
 gl.activeTexture(gl.TEXTURE6);gl.bindTexture(target,tex);
 gl.texStorage2D(target,1+Math.log2(size),gl.RGBA8,size,size);
 gl.texParameteri(target,gl.TEXTURE_MIN_FILTER,gl.LINEAR_MIPMAP_LINEAR);
 gl.texParameteri(target,gl.TEXTURE_MAG_FILTER,gl.LINEAR);
 gl.bindRenderbuffer(gl.RENDERBUFFER,depth);
 gl.renderbufferStorage(gl.RENDERBUFFER,gl.DEPTH_COMPONENT16,size,size);
 gl.bindFramebuffer(gl.FRAMEBUFFER,fb);
 gl.framebufferRenderbuffer(gl.FRAMEBUFFER,gl.DEPTH_ATTACHMENT,gl.RENDERBUFFER,depth);
 gl.framebufferTexture2D(gl.FRAMEBUFFER,gl.COLOR_ATTACHMENT0,gl.TEXTURE_CUBE_MAP_POSITIVE_X,tex,0);
 const ready=gl.checkFramebufferStatus(gl.FRAMEBUFFER)===gl.FRAMEBUFFER_COMPLETE;
 gl.bindFramebuffer(gl.FRAMEBUFFER,null);gl.bindRenderbuffer(gl.RENDERBUFFER,null);
 gl.activeTexture(gl.TEXTURE0);
 if(!ready){
  gl.deleteFramebuffer(fb);gl.deleteTexture(tex);gl.deleteRenderbuffer(depth);
  return false; // Keep the analytical sky and ground on constrained GPUs.
 }
 const {p,u}=program(vertex,fragment);
 const order=[0,1,4,5,2,3],last=order.map(()=>[Infinity,0,0]);
 let source=null,next=0;
 return function update(world,q,sun,signs,preview){
  const x=q.x,y=q.y+1.05,z=q.z;
  const distance=p=>(x-p[0])**2+(y-p[1])**2+(z-p[2])**2;
  const reset=world!==source||distance(last[next])>45**2&&distance(last[(next+5)%6])>45**2;
  if(!reset&&distance(last[next])<.25)return;
  // One face per moving frame. Restrict the pass to nearby static architecture,
  // barriers, signs and road. No full-scene lighting, vehicle or tree passes.
  const count=reset||preview?6:1;
  source=world;
  gl.bindFramebuffer(gl.FRAMEBUFFER,fb);gl.viewport(0,0,size,size);
  gl.useProgram(p);gl.uniform3f(u.eye,x,y,z);gl.uniform3fv(u.sun,sun);
  gl.activeTexture(gl.TEXTURE3);gl.bindTexture(gl.TEXTURE_2D,signs);gl.uniform1i(u.signs,3);
  gl.clearColor(0,0,0,0);gl.enable(gl.DEPTH_TEST);gl.depthMask(true);
  for(let n=0;n<count;n++){
   const face=order[next],v=last[next];v[0]=x;v[1]=y;v[2]=z;
   next=(next+1)%6;
   gl.framebufferTexture2D(gl.FRAMEBUFFER,gl.COLOR_ATTACHMENT0,gl.TEXTURE_CUBE_MAP_POSITIVE_X+face,tex,0);
   gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);gl.uniform1i(u.face,face);
   for(const ch of world.chunks){
    const dx=ch.x-x,dy=ch.y-y,dz=ch.z-z,r=ch.r;
    if(dx*dx+dy*dy+dz*dz>(r+90)**2)continue;
    const ahead=face<2?dx:face<4?dy:dz;
    if((face%2?-ahead:ahead)<-r)continue;
    gl.bindVertexArray(ch.vao);gl.drawElements(gl.TRIANGLES,ch.leaf,ch.type,0);
   }
  }
  gl.bindFramebuffer(gl.FRAMEBUFFER,null);
  gl.activeTexture(gl.TEXTURE6);gl.generateMipmap(target);gl.activeTexture(gl.TEXTURE0);
 };
}
