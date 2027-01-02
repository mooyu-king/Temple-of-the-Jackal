(()=>{'use strict';
const css=":host{display:block;isolation:isolate;color-scheme:light;--font:-apple-system,BlinkMacSystemFont,\"Segoe UI\",system-ui,sans-serif;--ink:#22243a;--sub:#635e74;--soft:#ebe8f6;--acc:#6041dd;--on:#fff;--bg:#fff;font:500 15px/1.35 var(--font);letter-spacing:normal;text-align:left;font-variant-numeric:tabular-nums;container-type:inline-size}\n*{box-sizing:border-box} [hidden]{display:none!important}\n.app{color:var(--ink);background:var(--bg);padding:14px;border:1px solid color-mix(in srgb,var(--sub) 26%,transparent);box-shadow:0 18px 44px #16122d21;border-radius:26px}\n.s14{--bg:#201f23;--soft:#373336;--ink:#fff8dd;--sub:#d5c7ae;--acc:#ffcd71;--on:#30220e;color-scheme:dark}\n.s8{--bg:#131d32;--soft:#26344c;--ink:#f6faff;--sub:#bac6db;--acc:#83edce;--on:#0b2834;color-scheme:dark}\n.s54{--soft:#e0f3f0;--ink:#133d45;--sub:#45656c;--acc:#00695e}\n.s55{--soft:#f1eafe;--ink:#26144f;--sub:#63577c;--acc:#6940e7}\nbutton,a,select{font:inherit;min-width:0;min-height:44px;color:inherit;background:var(--soft);border-radius:13px;outline-offset:2px;font-size:14px;font-weight:720;line-height:1.14;cursor:pointer;-webkit-tap-highlight-color:transparent;transition:transform .15s,background .15s,box-shadow .15s;text-decoration:none;padding:7px 10px;touch-action:manipulation}\nbutton,a{display:inline-flex;justify-content:center;align-items:center;gap:7px;text-align:center;border:1px solid transparent}\nbutton:disabled{opacity:.49;cursor:default}button:active:not(:disabled),a:active{transform:scale(.96)}\n@media(hover:hover){button:hover:not(:disabled),a:hover{box-shadow:inset 0 0 0 2px var(--acc)}}\n:focus-visible{outline:3px solid var(--acc);outline-offset:3px}\nsvg{width:19px;height:19px;flex:none;display:block}\n.primary,.tabs button[aria-pressed=true]{background:var(--acc);color:var(--on)}\n.square{width:44px;flex:none}\n.bar,.track,.score,.recap,.receipt,.points,.score b,#timeline{display:flex;align-items:center;gap:10px}\n.bar{margin-bottom:14px}.tabs,.pair,.tools{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px}\n.tabs{width:min(54%,416px);padding:4px;border-radius:16px;background:var(--soft);gap:3px}\n.tabs button{background:transparent;padding-inline:5px}\n.dailyNote{margin-left:auto;font-weight:650;color:var(--sub);font-size:13px}\n#language{width:106px;flex:none;color:var(--acc);border-color:#ffcd7145;white-space:nowrap}\n.main{display:grid;grid-template-columns:minmax(0,1.17fr) minmax(0,1fr);gap:clamp(14px,3cqw,32px);align-items:center}\n.board{position:relative;overflow:hidden;box-shadow:0 3px 12px #170c3017;border-radius:18px;background:#221f24;color:#fff}\n.view{display:grid;position:relative;aspect-ratio:1;place-items:center;overflow:hidden}\ncanvas{width:100%;height:auto;display:block}\n.view.crop{cursor:grab}.crop canvas{touch-action:none}.cropView{position:absolute;inset:0;pointer-events:none}\n.hud{display:grid;grid-template-columns:.84fr 1fr 1.2fr .86fr;background:#231f27;font-size:clamp(15px,2.5cqw,21px);line-height:1.2;min-height:54px;padding:9px 0 10px;text-align:center}\n.hud small{display:block;font-size:11px;letter-spacing:1px;color:#ffdc91;font-weight:750;text-transform:uppercase;margin-bottom:3px}.hud div+div{border-left:1px solid #ffffff24}.hud b{white-space:nowrap}\n.rail{padding:4px 10px 0 0;min-width:0}\n#panel{display:grid;gap:clamp(10px,1.6cqw,16px)}\n.score{justify-content:space-between;font-size:15px;font-weight:750}.score b{color:var(--acc);gap:6px}\n.question{font-weight:820;font-size:clamp(18px,2.7cqw,28px);letter-spacing:-.035em;line-height:1.17}\n.choices{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px}\n.answer{position:relative;overflow:hidden;padding:0;border-radius:16px;aspect-ratio:1.34;box-shadow:inset 0 0 0 1px #0001;border:0}\n.answer img{width:100%;height:100%;object-fit:cover}\n.answer i{position:absolute;top:6px;left:6px;width:25px;height:25px;background:#17132cdf;color:white;border-radius:8px;display:grid;place-items:center;font-style:normal;font-size:13px}\n.answer[aria-pressed=true]{outline:3px solid var(--acc);outline-offset:2px}\n.answer[aria-pressed=true] i{background:var(--acc);color:var(--on)}\n.answer[aria-pressed=true]:after{content:\"✓\";position:absolute;right:7px;bottom:7px;width:28px;height:28px;line-height:28px;border-radius:50%;font-size:19px;color:var(--on);background:var(--acc)}\n.points{gap:4px}.points span,.receipt span{font-size:13px;background:var(--soft);flex:1;border-radius:7px;text-align:center;padding:5px 0;font-weight:680}.points .here{background:var(--acc);color:var(--on)}.points .past{text-decoration:line-through;opacity:.56}\n#note,.rangeText{font-size:13px;color:var(--sub);font-weight:560;overflow-wrap:anywhere}#note{min-height:18px;text-align:center;margin-top:8px}\n#timeline{margin-top:12px}.track{flex:1}.rangeText{width:114px;text-align:center}\ninput[type=range]{appearance:auto;accent-color:var(--acc);height:44px;min-width:0;width:100%;cursor:pointer;margin:0}\n.recap img{width:34%;border-radius:16px}.recap{padding:12px;border-radius:18px;background:var(--soft);gap:14px}\np{margin:0;color:var(--sub);font-size:14px;text-align:justify;text-align-last:start}\n.tools label,label{display:grid;gap:6px;color:var(--sub);font-size:13px;font-weight:650}\nselect{width:100%;border:0;color:var(--ink)}\n.checkpoints{display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:5px}\n.checkpoints button{padding:3px;font-size:13px;flex-direction:column;gap:2px}.checkpoints svg{width:15px;height:15px}\n#percent{font-size:34px;font-weight:780}progress{width:100%;accent-color:var(--acc)}\n#result{margin-top:14px;padding:12px;background:var(--soft);border-radius:18px}\nvideo{display:block;width:100%;max-height:59dvh;background:#131021;border-radius:14px;margin-bottom:10px}\n.s54 .main{grid-template-columns:minmax(0,1fr) minmax(0,1.17fr)}.s54 .board{order:2}.s54 .rail{padding:4px 0 0 10px}\n.s55 .answer{border-radius:24px}.s55 .points span{border-radius:20px}\n:host([data-expanded]){position:relative;z-index:2147483645}\n.app.expanded{position:fixed;margin:0;inset:0;z-index:9999;overflow:auto;overscroll-behavior:contain;border-radius:0;width:100%;height:100dvh;padding:16px max(12px,(100vw - 930px)/2);box-shadow:none}\n.app.expanded .bar{position:sticky;top:0;z-index:2;background:var(--bg)}\n@container(max-width:740px){\n #language{width:88px;font-size:13px}\n .app{padding:10px;border-radius:20px}.dailyNote{display:none}\n .bar{margin-bottom:10px;gap:6px}.tabs{flex:1;width:auto}.rail,.s54 .rail{padding:0}\n button,a,.tabs button{font-size:13px;padding-inline:5px;gap:4px} .rangeText{width:96px}\n .choices{gap:8px}.answer{aspect-ratio:1.55}.hud{padding:6px 0;min-height:46px}.hud small{letter-spacing:.4px;font-size:10px}\n #timeline{margin-top:7px}.score{font-size:13px}\n}\n@container(max-width:600px){\n #language{width:80px;font-size:12px}\n .main,.s54 .main{grid-template-columns:100%;gap:12px}.s54 .board{order:0}\n .board{width:min(100%,420px);margin:auto;border-radius:14px}\n #panel{gap:10px}.choices{grid-template-columns:repeat(4,minmax(0,1fr));gap:7px}\n .answer,.s55 .answer{aspect-ratio:1;border-radius:12px}\n .answer i{top:3px;left:3px;width:19px;height:19px;font-size:11px;border-radius:6px}\n .answer[aria-pressed=true]:after{width:22px;height:22px;line-height:22px;font-size:15px;right:3px;bottom:3px}\n .bar button svg{width:16px;height:16px}.tabs button{font-size:12px}.hud{font-size:16px}\n #note{font-size:12px}.question{font-size:18px}.rangeText{display:none}\n .score+.question{margin-top:-4px}.points span{font-size:12px;padding:4px 0}\n}\n@container(max-width:455px){\n .s14 .tabs button{flex-direction:column;gap:2px;padding:2px 1px}\n}\n@container(max-width:360px){\n .s14 .tabs button{font-size:11px;line-height:1.05;gap:1px;padding-block:0}\n #language{width:73px;padding-inline:2px}\n}\n@media (orientation:portrait),(min-height:541px){\n @container(max-width:600px){\n  .board{display:grid;grid-template-columns:minmax(0,1fr) clamp(68px,21cqw,82px);align-items:center}\n  .hud{height:100%;grid-template-columns:1fr;grid-template-rows:repeat(4,1fr);padding:0 4px;min-height:0;font-size:clamp(13px,4.1cqw,17px)}\n  .hud div{display:grid;align-content:center}.hud div+div{border-left:0;border-top:1px solid #ffffff24}\n  .hud small{letter-spacing:0;margin-bottom:2px}.hud #dims{font-size:clamp(11px,3.3cqw,14px);letter-spacing:-.45px}\n }\n}\n@media(orientation:landscape) and (max-height:540px){\n .app,.app.expanded{padding:6px 12px}.bar{margin-bottom:5px}.bar .dailyNote{display:none}.bar .tabs{flex:1}\n .main,.s54 .main{grid-template-columns:minmax(0,min(44%,69dvh)) minmax(0,1fr);gap:12px}.s54 .board{order:0}\n .view{max-width:60dvh;margin:auto}.hud{min-height:39px;padding:4px 0;font-size:13px}.hud small{font-size:9px;letter-spacing:0}\n .choices{grid-template-columns:repeat(4,minmax(0,1fr));gap:6px}.choices .answer{aspect-ratio:auto;height:clamp(54px,22dvh,100px)}.answer i{font-size:10px;top:3px;left:3px;width:17px;height:17px}\n #panel{gap:6px}.question{font-size:16px}.score{font-size:13px}.rail{padding:0}.points span{padding:2px 0}\n #timeline{margin-top:2px}#note{margin-top:3px;font-size:11px}.recap img{max-width:18dvh}\n}\n@media(prefers-reduced-motion:reduce){*{transition:none!important}}\n.narrow{background:none;border-color:var(--soft);min-height:44px}.narrow[aria-pressed=true]{background:var(--soft);color:var(--acc)}.eliminated img{opacity:.3;filter:grayscale(1)}.eliminated:after{content:\"×\";position:absolute;inset:0;display:grid;place-items:center;font-size:44px;font-weight:800;color:#fff;text-shadow:0 1px 7px #000}\n.points small{display:block;font-size:10px;font-weight:500}\n.palette{display:flex;gap:4px}.palette i{border-radius:8px;flex:1;height:17px;box-shadow:0 0 0 1px #2314390f}\n@container(min-width:741px){.s8 .answer{aspect-ratio:1.48}.s8 #panel{gap:10px}}\n@media(max-height:760px) and (orientation:portrait){.board{max-width:300px}}\n@media(max-height:490px) and (orientation:landscape){.narrow{font-size:12px}#note:empty{display:none}}\n\n";
// All cuts bisect one full source band. Coordinates are integer multiples of 1/128.
const stops = [3,6,14,30,62], points=[100,85,70,50,35]
const cutList=[{cols:[0,128],rows:[0,128],count:1,axis:0,where:0}]
for (let size=1;size<=64;size*=2) for (const axis of [0,1]) {
  for(let k=0;k<size;k++){
    const last=cutList.at(-1),cols=last.cols.slice(),rows=last.rows.slice(),where=(2*k+1)*64/size
    ;(axis?rows:cols).splice(2*k+1,0,where)
    cutList.push({cols,rows,count:(cols.length-1)*(rows.length-1),axis,where})
  }
}
const cuts=cutList
const clamp=(v,lo=0,hi=1)=>Math.min(hi,Math.max(lo,v))
const canvas=(w,h=w)=>Object.assign(document.createElement('canvas'),{width:w,height:h})
// Integral planes keep untouched blocks bit-identical, even during asymmetric splits.
function picture(image,x=.5,y=.5,zoom=1){
  const raw=canvas(1024),c=raw.getContext('2d'),w=image.naturalWidth||image.width,h=image.naturalHeight||image.height
  const side=Math.min(w,h)/zoom
  c.fillStyle='#fff6e3';c.fillRect(0,0,1024,1024)
  c.imageSmoothingQuality='high'
  c.drawImage(image,x*(w-side),y*(h-side),side,side,0,0,1024,1024)
  const p=c.getImageData(0,0,1024,1024).data
  const sums=new Uint32Array(129*129*3)
  for(let j=0;j<1024;j++)for(let i=0;i<1024;i++){
    const a=4*(j*1024+i),b=3*(((j>>3)+1)*129+1+(i>>3))
    sums[b]+=p[a];sums[b+1]+=p[a+1];sums[b+2]+=p[a+2]
  }
  for(let j=1;j<=128;j++)for(let i=3;i<387;i++){
    const k=j*387+i;sums[k]+=sums[k-3]+sums[k-387]-sums[k-390]
  }
  let last=-1
  const buf=new Float32Array(128*128*7)
  function tiles(n){
    if(last===n)return buf
    const {cols,rows}=cuts[n];let o=0
    for(let j=1;j<rows.length;j++)for(let i=1;i<cols.length;i++){
      const l=cols[i-1],r=cols[i],t=rows[j-1],b=rows[j],dx=r-l,dy=b-t
      buf[o++]=(l+r)/256-.5;buf[o++]=(t+b)/256-.5;buf[o++]=dx/256;buf[o++]=dy/256
      for(let k=0;k<3;k++)buf[o++]=(sums[b*387+3*r+k]-sums[b*387+3*l+k]-sums[t*387+3*r+k]+sums[t*387+3*l+k])/(255*64*dx*dy)
    }
    last=n;return buf
  }
  return {raw,tiles}
}
// A frame always belongs to the last cut actually touching the board.
function timeline(hold=0){
  let frames=[]
  const repeat=(n,total)=>{for(let j=0;j<total;j++)frames.push([n,0,0,0])}
  repeat(0,15)
  for(let i=1;i<=254;i++){
    const len=i<=6?20:i<=14?12:i<=30?7:i<=62?4:i<=126?3:2
    const hit=Math.floor(len*.5)
    for(let j=0;j<len;j++){
      frames.push([j<hit?i-1:i,i,j<hit?j/hit*.5:.5+.5*(j-hit)/(len-hit),0])
    }
    if(i===hold)repeat(i,60)
  }
  repeat(254,20)
  for(let i=1;i<=24;i++)frames.push([254,0,0,i/24])
  for(let i=0;i<60;i++)frames.push([254,0,0,1])
  return frames
}

// Orthographic-like physical camera. x and y lie along the board and z is height.
// Box faces and blade geometry use the same world units, lens, and blade plane.
const camera = `
uniform vec4 blade;
uniform float touch;
uniform float finish;
uniform float height;
vec4 project(vec3 p){
  float st=.40*(1.-finish), ct=sqrt(1.-st*st);
  float depth=p.y*st+p.z*ct;
  float lens=1.-.245*depth*(1.-finish);
  return vec4((vec2(p.x, -p.y*ct+p.z*st)-vec2(0.,.009*(1.-finish)))*1.72,-depth,lens);
}
float bladeShadow(vec3 p){
  float slope=mix(.47,-.38,blade.x), h=max(0.,blade.z-p.z);
  float d=mix(p.x,p.y,blade.x)-blade.y;
  float width=.042+.07*h;
  float v=smoothstep(-width,width*.5,d-h*abs(slope))*(1.-smoothstep(width*.8,width*2.2,d-h*abs(slope)));
  return (v*.27+.14*exp(-abs(d)*62.))*blade.w;
}`
const floorVS=`#version 300 es
precision highp float;
${camera}
out vec2 uv;
void main(){
 uv=vec2((gl_VertexID<<1)&2,gl_VertexID&2)*2.-1.;
 gl_Position=project(vec3(uv,0.));
}`
const floorFS=`#version 300 es
precision highp float;
${camera}
in vec2 uv;
uniform sampler2D wood;
uniform sampler2D photo;
out vec4 outColor;
void main(){
 vec3 c=texture(wood,uv*.72+.5).rgb;
 vec2 q=abs(uv-vec2(.42,.56)*height)-.498;
 float d=length(max(q,vec2(0.)))+min(max(q.x,q.y),0.);
 float ao=length(max(abs(uv)-.499,vec2(0.)));
 float oc=.33*(1.-smoothstep(-.018,.018,d))+.34*exp(-ao*58.);
 c*=1.025-.19*dot(uv,uv)-oc*(1.-finish*.5)-bladeShadow(vec3(uv,0.));
 if(finish>.65 && max(abs(uv.x),abs(uv.y))<=.5)c=mix(c,texture(photo,uv+.5).rgb,smoothstep(.65,1.,finish));
 outColor=vec4(c,1.);
}`
const jellyVS=`#version 300 es
precision highp float;
${camera}
layout(location=0) in vec3 corner;
layout(location=1) in vec4 cell;
layout(location=2) in vec3 tint;
out vec3 world;
out vec3 col;
out vec2 local;
out vec2 halfExtent;
out float vertical;
void main(){
 float r=min(cell.z,cell.w);
 float gap=min(.0029,r*.043)*(1.-finish);
 vec2 ext=cell.zw-gap;
 float dist=abs(mix(cell.x,cell.y,blade.x)-blade.y);
 float amount=touch*(1.-smoothstep(r*.88,r*1.9,dist));
 float direction=sign(mix(cell.x,cell.y,blade.x)-blade.y);
 vec2 push=vec2(1.-blade.x,blade.x)*direction*amount*min(.006,r*.11);
 float z=height*corner.z*(1.-amount*.16);
 local=corner.xy*ext;halfExtent=ext;vertical=corner.z;
 world=vec3(cell.xy+local+push,z);col=tint;
 gl_Position=project(world);
}`
const jellyFS=`#version 300 es
precision highp float;
${camera}
in vec3 world;
in vec3 col;
in vec2 local;
in vec2 halfExtent;
in float vertical;
uniform sampler2D photo;
out vec4 outColor;
float rect(vec2 p,vec2 size,float r,float f){
 vec2 q=abs(p)-size+r;
 return 1.-smoothstep(r-f,r+f,length(max(q,0.))+min(max(q.x,q.y),0.));
}
void main(){
 float u=min(halfExtent.x,halfExtent.y);
 float r=min(.032,u*.34)*(1.-finish);
 vec2 a=abs(local)-halfExtent+r;
 vec2 v=max(a,0.);
 float d=r-length(v)-min(max(a.x,a.y),0.);
 vec3 c=col;
 float detail=smoothstep(.002,.025,u);
 float light=1.;
 if(vertical<.99998){
   if(max(abs(local.x)-halfExtent.x+r,abs(local.y)-halfExtent.y+r)>0.&&min(halfExtent.x-abs(local.x),halfExtent.y-abs(local.y))<.00001&&min(halfExtent.x-abs(local.x),halfExtent.y-abs(local.y))+max(halfExtent.x-abs(local.x),halfExtent.y-abs(local.y))<r*.78)discard;
   c*=mix(.41,.79,vertical);
 }else{
   if(d<-.00001)discard;
   float f=min(.023,u*.29);
   float k=1.-smoothstep(.0,f,d);
   vec2 norm=normalize(v+vec2(.000001))*sign(local);
   float lighting=dot(norm,vec2(-.6,-.8));
   float rim=exp(-abs(d-f*.43)*6.5/f);
   light=1.+(.2*lighting*k-.26*k+.15*rim)*(.46+.54*detail);
   c*=light;
   vec2 st=local/halfExtent;
   float gloss=rect(st-vec2(-.42,-.77),vec2(.29,.047),.046,.018)
             +.63*rect(st-vec2(-.783,-.50),vec2(.037,.125),.035,.016)
             +.27*rect(st-vec2(.5,.755),vec2(.22,.028),.028,.02);
   float shine=.95*gloss+.38*pow(max(lighting,0.),2.)*rim+.068*max(0.,.55-st.y);
   c=mix(c,vec3(1.,.995,.94),clamp(shine*detail,0.,.96));
   c+=vec3(.015,.01,.005)*rim;
 }
 c*=1.-bladeShadow(world);
 if(finish>0.)c=mix(c,texture(photo,world.xy+.5).rgb,finish);
 outColor=vec4(c,1.);
}`
// Polished bevel, bolster and handle are a separate rigid mesh.
const steelVS=`#version 300 es
precision highp float;
${camera}
layout(location=0) in vec3 pos;
layout(location=1) in vec3 color;
out vec3 col;
out vec3 world;
void main(){
 float h=pos.z;
 float a=pos.x;
 float b=blade.y+pos.y+(blade.x>.5?-1.:1.)*h*(.24+.52*blade.z);
 world=vec3(mix(vec2(b,a),vec2(a,b),blade.x),blade.z+h+.018*a*(1.-touch));
 col=color;
 gl_Position=project(world);
}`
const steelFS=`#version 300 es
precision highp float;
in vec3 col;
in vec3 world;
uniform vec4 blade;
out vec4 outColor;
void main(){
 float a=mix(world.y,world.x,blade.x);
 float l=.05*sin(9.*a-2.)+.20*exp(-abs(a+world.z*.57+.25)*13.)+.10*exp(-abs(a+world.z*.65-.2)*8.);
 outColor=vec4(col+vec3(l-.045)*min(1.,col.r*1.4),blade.w);
}`
function knife(){
  const vertices=[]
  function tri(a,b,c,x,y=x,z=x){vertices.push(...a,...x,...b,...y,...c,...z)}
  function quad(a,b,c,d,x,y=x){tri(a,b,c,x,x,y);tri(c,d,a,y,y,x)}
  const white=[1,1,1],sky=[.81,.90,.96],dark=[.29,.36,.44],edge=[.57,.65,.72]
  // Height profiles follow the curved tip of a chef's knife.
  const spans=[[-.60,.108,.112],[-.57,.073,.119],[-.50,.029,.127],[-.38,.004,.132],[-.25,0,.134],[.47,0,.134],[.5,.017,.125]]
  for(let i=1;i<spans.length;i++){
    const [a,b,c]=spans[i-1],[d,e,f]=spans[i]
    for(const side of [-1,1]){
      const v=(u,t,h)=>[u,side*(.001+.007*h),t]
      const A=h=>v(a,b+(c-b)*h,h),B=h=>v(d,e+(f-e)*h,h)
      quad(A(0),B(0),B(.08),A(.08),dark,white)
      quad(A(.08),B(.08),B(.16),A(.16),white,edge)
      quad(A(.16),B(.16),B(.96),A(.96),edge,sky)
      quad(A(.96),B(.96),B(1),A(1),sky,white)
    }
    quad([a,-.008,c],[d,-.008,f],[d,.008,f],[a,.008,c],sky,white)
  }
  const profile=[[.46,.013,0],[.482,.03,0],[.497,.029,0],[.502,.028,1],[.514,.03,1],[.52,.029,2],[.565,.028,2],[.687,.036,2],[.729,.032,2],[.74,.023,1],[.744,.002,0]]
  for(let k=1;k<profile.length;k++)for(let j=0;j<14;j++){
    const ring=(i,m)=>[profile[i][0],profile[i][1]*Math.sin(m*Math.PI/7),.094+profile[i][1]*Math.cos(m*Math.PI/7)]
    const tint=([sky,[.96,.68,.27],[.027,.295,.265]])[profile[k][2]]
    const color=tint.map(x=>x*(.70+.29*Math.cos((j-1)*Math.PI/7))+(j===1?.2:0))
    quad(ring(k-1,j),ring(k,j),ring(k,j+1),ring(k-1,j+1),color)
  }
  return new Float32Array(vertices)
}
function timber(){
  const s=canvas(896),c=s.getContext('2d')
  let seed=7
  const rand=()=>((seed=seed*16807%2147483647)/2147483647)
  c.fillStyle='#eac18d';c.fillRect(0,0,896,896)
  for(let k=0;k<11;k++){
    c.fillStyle='rgba(255,249,193,'+rand()*.4+')';c.fillRect(k*82,0,82,896)
    c.fillStyle='#61300d26';c.fillRect(k*82,0,1,896)
  }
  for(let i=0;i<9000;i++){
    let x=rand()*900,y=rand()*1300-440
    c.strokeStyle=(rand()>.45?'rgba(122,64,14,':'rgba(255,251,205,')+(rand()*.102)+')'
    c.lineWidth=rand()*1.5;c.beginPath();c.moveTo(x,y)
    c.bezierCurveTo(x+6*Math.sin(x*.06),y+90,x-4*Math.sin(x*.09),y+160,x+rand()*2,y+rand()*460);c.stroke()
  }
  return s
}
function stage(size){
 const surface=canvas(size),g=surface.getContext('webgl2',{alpha:false,antialias:true,preserveDrawingBuffer:true})
 const board=timber()
 if(!g)return software(surface,board)
 function shader(kind,source){
   const s=g.createShader(kind);g.shaderSource(s,source);g.compileShader(s)
   if(!g.getShaderParameter(s,g.COMPILE_STATUS))throw Error(g.getShaderInfoLog(s))
   return s
 }
 const resources=[]
 function program(v,f){
   const p=g.createProgram();g.attachShader(p,shader(g.VERTEX_SHADER,v));g.attachShader(p,shader(g.FRAGMENT_SHADER,f));g.linkProgram(p)
   if(!g.getProgramParameter(p,g.LINK_STATUS))throw Error(g.getProgramInfoLog(p))
   const handles={p,vao:g.createVertexArray()};g.bindVertexArray(handles.vao)
   for(let n of ['blade','touch','height','finish','photo','wood'])handles[n]=g.getUniformLocation(p,n)
   resources.push(handles);return handles
 }
 function buffer(data){
   const b=g.createBuffer();g.bindBuffer(g.ARRAY_BUFFER,b)
   g.bufferData(g.ARRAY_BUFFER,data,typeof data==='number'?g.DYNAMIC_DRAW:g.STATIC_DRAW);return b
 }
 function attr(i,n,stride=0,off=0,div=0){
   g.enableVertexAttribArray(i);g.vertexAttribPointer(i,n,g.FLOAT,false,stride*4,off*4);g.vertexAttribDivisor(i,div)
 }
 function texture(i){
   const t=g.createTexture()
   g.activeTexture(g.TEXTURE0+i);g.bindTexture(g.TEXTURE_2D,t)
   for(let d of [g.TEXTURE_WRAP_S,g.TEXTURE_WRAP_T])g.texParameteri(g.TEXTURE_2D,d,g.CLAMP_TO_EDGE)
   g.texParameteri(g.TEXTURE_2D,g.TEXTURE_MIN_FILTER,g.LINEAR)
 }
 const floor=program(floorVS,floorFS)
 texture(0);g.texImage2D(g.TEXTURE_2D,0,g.RGBA,g.RGBA,g.UNSIGNED_BYTE,board)
 const jelly=program(jellyVS,jellyFS),mesh=[]
 function face(a,b,c,d){mesh.push(...a,...b,...c,...a,...c,...d)}
 const a=[-1,-1,1],b=[1,-1,1],c=[1,1,1],d=[-1,1,1]
 face(a,b,c,d)
 for(let [u,v] of [[b,c],[c,d],[d,a],[a,b]])face(u,v,[v[0],v[1],0],[u[0],u[1],0])
 buffer(new Float32Array(mesh));attr(0,3)
 const instances=buffer(7*4*16384);attr(1,4,7,0,1);attr(2,3,7,4,1)
 texture(1)
 const steel=program(steelVS,steelFS),bladeMesh=knife();buffer(bladeMesh);attr(0,3,6);attr(1,3,6,3)
 let prev=null,num=-1
 g.enable(g.DEPTH_TEST);g.depthFunc(g.LEQUAL)
 g.blendFunc(g.SRC_ALPHA,g.ONE_MINUS_SRC_ALPHA)
 function render(pic,n,cut=0,t=0,reveal=0){
   if(g.isContextLost())throw Error('Graphics context lost')
   const {count}=cuts[n],motion=pose(n,cut,t,reveal)
   if(prev!==pic){g.activeTexture(g.TEXTURE1);g.texImage2D(g.TEXTURE_2D,0,g.RGBA,g.RGBA,g.UNSIGNED_BYTE,pic.raw);prev=pic;num=-1}
   if(n!==num){
     g.bindBuffer(g.ARRAY_BUFFER,instances);g.bufferSubData(g.ARRAY_BUFFER,0,pic.tiles(n),0,count*7);num=n
   }
   function use(m){
     g.useProgram(m.p);g.bindVertexArray(m.vao)
     g.uniform4f(m.blade,motion.axis,motion.where,motion.z,motion.opacity)
     g.uniform1f(m.touch,motion.touch);g.uniform1f(m.height,motion.h);g.uniform1f(m.finish,reveal)
   }
   g.clear(g.COLOR_BUFFER_BIT|g.DEPTH_BUFFER_BIT)
   use(floor);g.uniform1i(floor.wood,0);g.uniform1i(floor.photo,1);g.drawArrays(g.TRIANGLES,0,3)
   if(reveal>=1)return surface
   use(jelly);g.uniform1i(jelly.photo,1);g.drawArraysInstanced(g.TRIANGLES,0,count>4096?6:30,count)
   if(cut&&motion.opacity>0){
     use(steel);g.enable(g.BLEND)
     g.drawArrays(g.TRIANGLES,0,bladeMesh.length/6);g.disable(g.BLEND)
   }
   return surface
 }
 return {render,surface,dispose(){g.getExtension('WEBGL_lose_context')?.loseContext()}}
}
function pose(n,cut,t,reveal){
 const {axis,where}=cuts[cut]
 const h=(.079/(1+Math.sqrt(cuts[n].count)*.088))*(1-reveal)
 const fall=Math.sin(Math.PI*t)**2
 const touch=cut?fall**4-.12*Math.sin(4*Math.PI*t)*fall:0
 return {h,axis,where:where/128-.5,touch,z:h+.245*(1-fall)-.016*fall,opacity:cut?clamp(Math.min(t*7+.37,(1-t)*6)):0}
}


// Low-power fallback uses the same cut data and projects side and top faces in JS.
function software(surface,wood){
 const ctx=surface.getContext('2d'),s=surface.width
 function render(pic,n,cut=0,t=0,reveal=0){
   const {axis,where,z,h,touch,opacity}=pose(n,cut,t,reveal)
   const data=pic.tiles(n)
   ctx.drawImage(wood,0,0,s,s)
   ctx.save();ctx.translate(.5*s,.512*s);ctx.scale(.86*s,.86*s)
   const project=(x,y,b)=>{const k=(1-reveal)*.4,d=1/(1-.24*(y*k+b));return [x*d,(y*Math.sqrt(1-k*k)-k*b)*d]}
   ctx.fillStyle='#63330e5c';ctx.fillRect(-.49,-.49,1.02,1.0)
   for(let i=0;i<cuts[n].count*7;i+=7){
     const [x,y,rx,ry,r,g,b]=data.subarray(i,i+7),gap=Math.min(.0025,rx*.04,ry*.04),d=.33*Math.min(rx,ry,.08)
     const color=(m)=>'rgb('+[r,g,b].map(v=>Math.floor(v*m*255)).join(',')+')'
     const zz=h*(1-(Math.abs((axis?y:x)-where)<(axis?ry:rx)*1.15?touch*.17:0))
     const [l,a]=project(x-rx+gap,y-ry+gap,zz),[right,bot]=project(x+rx-gap,y+ry-gap,zz)
     ctx.fillStyle=color(.56);ctx.beginPath();ctx.roundRect(l,a,right-l,bot-a+zz*.46,d);ctx.fill()
     ctx.fillStyle=color(1);ctx.beginPath();ctx.roundRect(l,a,right-l,bot-a,d);ctx.fill()
     if(rx>.016){
       ctx.strokeStyle='#ffffff55';ctx.lineWidth=d*.21;ctx.stroke()
       ctx.fillStyle='#ffffffbb';ctx.beginPath();ctx.roundRect(l+d*.6,a+d*.43,d*1.7,d*.28,d*.14);ctx.fill()
     }
   }
   if(cut){
     const at=(a,b)=>axis?project(a,where-b*.27,z+b):project(where+b*.36,a,z+b)
     ctx.globalAlpha=opacity
     const start=at(0,0),end=at(0,.13),gr=ctx.createLinearGradient(...start,...end)
     gr.addColorStop(0,'#75838f');gr.addColorStop(.16,'#ffffff');gr.addColorStop(.18,'#a7b0bd');gr.addColorStop(1,'#edf8ff')
     ctx.fillStyle=gr;ctx.beginPath();ctx.moveTo(...at(-.6,.1));for(const pt of [[-.41,0],[.49,0],[.49,.13]])ctx.lineTo(...at(...pt));ctx.fill()
     ctx.strokeStyle='#154842';ctx.lineWidth=.05;ctx.beginPath();ctx.moveTo(...at(.49,.1));ctx.lineTo(...at(.65,.1));ctx.stroke()
   }
   if(reveal){ctx.globalAlpha=reveal;ctx.drawImage(pic.raw,-.5,-.5,1,1)}
   ctx.restore();return surface
 }
 return {surface,render,dispose(){}}
}

// AVC in an ISO base media file. No network, audio tracks, or variable frame timing.
function mp4(samples,config,w,h,fps){
 const u8=(...args)=>new Uint8Array(args)
 const u16=n=>u8(n>>8,n)
 const u32=n=>u8(n>>>24,n>>>16,n>>>8,n)
 const str=s=>new TextEncoder().encode(s)
 const pad=n=>new Uint8Array(n)
 const cat=(...parts)=>{
   const data=pad(parts.reduce((n,x)=>n+x.length,0))
   let i=0;for(const p of parts){data.set(p,i);i+=p.length}
   return data
 }
 const box=(name,...parts)=>{const b=cat(str(name),...parts);return cat(u32(b.length+4),b)}
 const full=(name,...parts)=>box(name,u32(0),...parts)
 const ftyp=box('ftyp',str('isom'),u32(512),str('isomiso2avc1mp41'))
 const matrix=cat(u32(65536),pad(12),u32(65536),pad(12),u32(1<<30))
 const duration=samples.length*1000,clock=cat(pad(8),u32(fps*1000),u32(duration))
 const mvhd=full('mvhd',clock,u32(65536),u16(256),pad(10),matrix,pad(24),u32(2))
 const tkhd=box('tkhd',u32(7),pad(8),u32(1),pad(4),u32(duration),pad(16),matrix,u32(w*65536),u32(h*65536))
 const mdhd=full('mdhd',clock,u16(0x55c4),pad(2))
 const hdlr=full('hdlr',pad(4),str('vide'),pad(12),str('Video'),u8(0))
 const avc1=box('avc1',pad(6),u16(1),pad(16),u16(w),u16(h),u32(0x480000),u32(0x480000),pad(4),u16(1),pad(32),u16(24),u16(65535),box('avcC',config))
 const sizes=samples.map(a=>u32(a.data.length))
 const keys=samples.flatMap((a,i)=>a.key?[u32(i+1)]:[])
 const stbl=box('stbl',full('stsd',u32(1),avc1),full('stts',u32(1),u32(samples.length),u32(1000)),full('stss',u32(keys.length),...keys),
   full('stsc',u32(1),u32(1),u32(samples.length),u32(1)),full('stsz',u32(0),u32(sizes.length),...sizes),full('stco',u32(1),u32(ftyp.length+8)))
 const minf=box('minf',box('vmhd',u32(1),pad(8)),box('dinf',full('dref',u32(1),box('url ',u32(1)))),stbl)
 const movie=box('moov',mvhd,box('trak',tkhd,box('mdia',mdhd,hdlr,minf)))
 const size=samples.reduce((n,s)=>n+s.data.length,0)
 return new Blob([ftyp,u32(size+8),str('mdat'),...samples.map(s=>s.data),movie],{type:'video/mp4'})
}
const sleep=ms=>new Promise(ok=>setTimeout(ok,ms))
async function exportMovie({surface,render,signal,onFrame,frames}){
 const width=surface.width,height=surface.height,fps=30
 const check=()=>{if(signal.aborted)throw new DOMException('Canceled','AbortError')}
 const videoConfig={codec:'avc1.42001f',width,height,bitrate:5600000,framerate:fps,latencyMode:'realtime',avc:{format:'avc'}}
 if(globalThis.VideoEncoder&&globalThis.VideoFrame){
  let enc
  try{
    if(!(await VideoEncoder.isConfigSupported(videoConfig)).supported)throw Error('AVC unavailable')
    let error,config
    const samples=[]
    enc=new VideoEncoder({output(chunk,meta){
      if(meta?.decoderConfig?.description)config=new Uint8Array(meta.decoderConfig.description)
      const data=new Uint8Array(chunk.byteLength);chunk.copyTo(data)
      samples.push({data,key:chunk.type==='key',time:chunk.timestamp})
    },error:e=>{error=e}})
    enc.configure(videoConfig)
    for(let i=0;i<frames.length;i++){
      check()
      if(error)throw error
      render(frames[i])
      const f=new VideoFrame(surface,{timestamp:Math.round(i*1e6/fps),duration:Math.round(1e6/fps)})
      try{enc.encode(f,{keyFrame:i%60===0})}finally{f.close()}
      if(i%4===0){onFrame(i,frames.length);await sleep(0)}
      while(enc.encodeQueueSize>6){check();if(error)throw error;await sleep(6)}
    }
    await enc.flush();check()
    if(config&&samples.length===frames.length&&samples.every((s,i)=>i===0||s.time>samples[i-1].time))return mp4(samples,config,width,height,fps)
  }catch(e){check();console.warn('Using live recorder',e.message)}
  finally{if(enc&&enc.state!=='closed')enc.close()}
 }
 const mime=globalThis.MediaRecorder&&['video/mp4;codecs=avc1.42001f','video/mp4','video/webm;codecs=vp8','video/webm'].find(s=>MediaRecorder.isTypeSupported(s))
 if(!mime||!surface.captureStream)throw Error('No video encoder')
 const stream=surface.captureStream(fps),pieces=[]
 try{
   const rec=new MediaRecorder(stream,{mimeType:mime,videoBitsPerSecond:6200000})
   let failed
   const stopped=new Promise(ok=>{rec.onstop=ok;rec.onerror=()=>{failed=true;ok()}})
   rec.ondataavailable=e=>{if(e.data.size)pieces.push(e.data)}
   rec.start(1000)
   try{
     let start=performance.now()
     for(let i=0;i<frames.length;i++){
       check();if(failed)throw Error('Recorder failed')
       render(frames[i]);if(i%3===0)onFrame(i,frames.length)
       const target=start+1000/fps
       await sleep(Math.max(0,target-performance.now()))
       start=Math.max(target,performance.now()-4)
     }
   }finally{if(rec.state!=='inactive')rec.stop();await stopped}
   if(!pieces.length||failed)throw Error('Empty recording')
   return new Blob(pieces,{type:mime.split(';')[0]})
 }finally{for(const track of stream.getTracks())track.stop()}
}

const icons={
  globe:'M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0M2 12h20M12 2C6.5 7 6.5 17 12 22c5.5-5 5.5-15 0-20Z',
  day:'M4 5h16v16H4z M8 3v4m8-4v4M4 10h16m-12 5 3 3 5-5', movie:'M3 5h18v14H3zM10 9l5 3-5 3z',
  check:'M4 12l5 5L20 6', cut:'M3 15 16 3l3 3L7 18H3zm12-6 6 6m-4-2 3-3',
  next:'M4 12h15m-6-6 6 6-6 6',back:'M20 12H5m6-6-6 6 6 6',play:'M6 4v16l14-8z',pause:'M8 5v14M16 5v14',
  skip:'M4 5v14l12-7zM20 5v14',pic:'M3 4h18v16H3zM3 17l6-6 5 5 3-3 4 4M16 8h.1',
  full:'M9 4H4v5m11-5h5v5M4 15v5h5m6 0h5v-5',close:'M6 6l12 12M6 18 18 6',
  reset:'M3 4v6h6M4 10a8.5 8.5 0 1 1 .6 6', save:'M12 3v12M7 10l5 5 5-5M4 16v5h16v-5',
  trophy:'M6 4h12v6a6 6 0 0 1-12 0zM6 6H2a6 6 0 0 0 5 6m11-6h4a6 6 0 0 1-5 6M12 16v4m-4 1h8',
  share:'M5 10H3v11h18V10h-2M12 15V2m-5 5 5-5 5 5',grid:'M3 3h18v18H3zM12 3v18M3 12h18',
  edit:'M6 2v16h16M2 6h16v16',drop:'M12 2Q5 10 5 15a7 7 0 0 0 14 0Q19 10 12 2Z'
}
const ic=k=>'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="'+icons[k]+'"/></svg>'
const letters='ABCD'
const templeLanguageKey='kiru-language-14'
const dayKey=()=>new Date().toISOString().slice(0,10)
const todayNumber=key=>Math.floor(Date.parse(key+'T00:00:00Z')/864e5)
function question(day,round,seed){
 const g=(day+round*3+seed)%7
 let r=(day*1664525+round*121941+seed*1823)>>>0
 const rand=()=>{r=(Math.imul(1664525,r)+1013904223)>>>0;return r/4294967296}
 const options=[0,1,2,3].map(i=>g*4+i)
 for(let j=3;j>0;j--){const k=Math.floor(rand()*(j+1));[options[j],options[k]]=[options[k],options[j]]}
 const right=g*4+((Math.floor(day/7)+seed+round+g)%4)
 return {options,answer:options.indexOf(right),right}
}
const fmt=n=>n.toLocaleString('en-US')
class KiruGame extends HTMLElement{
 connectedCallback(){
  if(this.active)return
  this.active=true
  this.clean=new AbortController()
  this.start().catch(err=>{console.error(err);if(this.active)this.shadowRoot.innerHTML='<button style="min-height:48px" type="button">↻ Reload game / ゲームを再読み込み</button>';this.shadowRoot.querySelector('button')?.addEventListener('click',()=>location.reload())})
 }
 disconnectedCallback(){
  this.active=false;this.clean.abort();this.abort?.abort();this.stop();this.board?.dispose()
  clearInterval(this.tick);this.release()
 }
 release(){
  if(this.file)URL.revokeObjectURL(this.file)
  this.file=null
 }
 async start(){
   this.idNum=+this.dataset.site
   this.ja=this.idNum===14
   if(this.idNum===14){
     try{this.ja=localStorage.getItem(templeLanguageKey)!=='en'}catch{}
   }
   const l=(en,ja)=>this.ja?ja:en
   this.l=l
   const host=this.shadowRoot||this.attachShadow({mode:'open'}),q=s=>host.querySelector(s);this.q=q
   this.opts={signal:this.clean.signal}
   const b=(id,key,label,cls='',title=label)=>'<button type="button" id="'+id+'" class="'+cls+'" title="'+title+'" aria-label="'+title+'">'+ic(key)+label+'</button>'
   this.btn=b
   this.mode='day';this.day=dayKey();this.history=[];this.level=0;this.selected=-1;this.clock=0;this.crop={x:.5,y:.5,zoom:1}
   this.storeKey='kiru-daily-2-'+this.idNum
   try{
     const state=JSON.parse(localStorage.getItem(this.storeKey))
     if(state?.day===this.day&&Array.isArray(state.history)&&state.history.length<=3&&state.history.every(r=>Number.isInteger(r.level)&&points[r.level]&&Number.isInteger(r.guess)&&r.guess>=-1&&r.guess<4)){
       this.history=state.history;this.done=!!state.done||this.history.length===3
       this.level=Number.isInteger(state.level)&&points[state.level]?state.level:0
     }
   }catch{}
   const control=(id,key,square=false)=>`<button type="button" id="${id}" class="${square?'square':''}">${ic(key)}${square?'':'<span></span>'}</button>`
   host.innerHTML=`<style>${css}</style><div class="app s${this.idNum}">
   <div class="bar"><div class="tabs" role="group">
   ${control('day','day')}${control('make','movie')}</div>
   <span class="dailyNote"></span>${this.idNum===14?control('language','globe'):''}${control('full','full',true)}</div>
   <div class="main">
    <div class="board"><div class="view"><div class="spin">${l('Preparing the board…','準備中…')}</div></div>
    <div class="hud"><div><small></small><b id="cuts">0</b></div><div><small></small><b id="pixels">1</b></div><div><small></small><b id="dims">1 × 1</b></div><div><small></small><b id="delta">+0</b></div></div></div>
    <div class="rail"><div id="panel"></div><div id="note" role="status" aria-live="polite"></div></div>
   </div>
   <div id="timeline"><div class="track">${control('prev','back',true)}<input id="scrub" type="range" min="0" max="254" value="0" step="1">${control('next','next',true)}</div><span class="rangeText"></span></div>
   <input id="pick" hidden type="file" accept="image/jpeg,image/png,image/webp,image/avif">
   <div id="result" hidden><video controls playsinline preload="metadata"></video><div class="pair"><a id="download" class="primary" download>${ic('save')}<span></span></a>${control('dismiss','close')}</div></div>
   </div>`
   this.host=host
   this.localizeControls()
   this.deck=new Image();this.deck.src=this.dataset.deck;await this.deck.decode()
   if(!this.active)return
   this.board=stage(720)
   this.board.surface.setAttribute('aria-label',this.boardLabel)
   this.board.surface.setAttribute('role','img')
   q('.view').replaceChildren(this.board.surface)
   this.round=Math.max(0,this.history.length-(this.done?1:0))
   this.setRound(!this.done&&!this.history.length&&!this.level)
   this.image=this.sprite(({14:14,8:4,54:25,55:9})[this.idNum])
   document.addEventListener('click',e=>{
     const link=e.target.closest?.('[data-kiru-cut]')
     if(!link||this.busy||!this.isConnected)return
     if(this.mode!=='make')this.act('make')
     if(this.cropping)this.makeAction('apply')
     const n=Number(link.dataset.kiruCut)
     if(n>=1&&n<=254)this.single(n)
     this.scrollIntoView({block:'center'})
   },this.opts)
   host.addEventListener('click',e=>{const target=e.target.closest('button');if(target&&!target.disabled)this.act(target.id)},this.opts)
   q('#pick').addEventListener('change',()=>this.pick(),this.opts)
   q('#scrub').addEventListener('input',e=>this.seek(+e.target.value),this.opts)
   host.addEventListener('input',e=>{
     if(e.target.id==='zoom'){this.crop.zoom=+e.target.value;this.drawCrop()}
     if(e.target.id==='hold')this.hold=+e.target.value
     if(e.target.id==='format')this.square=e.target.value==='1'
   },this.opts)
   let start
   const cv=this.board.surface
   cv.addEventListener('pointerdown',e=>{
    if(!this.cropping)return
    cv.setPointerCapture(e.pointerId);start={x:e.clientX,y:e.clientY,original:{...this.crop}}},this.opts)
   cv.addEventListener('pointermove',e=>{
    if(!this.cropping||!start||!cv.hasPointerCapture(e.pointerId))return
    const {width:w,height:h}=this.image,side=Math.min(w,h)/this.crop.zoom
    this.crop.x=clamp(start.original.x-(e.clientX-start.x)*side/cv.clientWidth/Math.max(1,w-side))
    this.crop.y=clamp(start.original.y-(e.clientY-start.y)*side/cv.clientHeight/Math.max(1,h-side))
    this.drawCrop()
   },this.opts)
   host.addEventListener('keydown',e=>{
    if(e.key==='Escape'&&this.expanded){e.stopPropagation();this.act('full')}
    if(/INPUT|SELECT|VIDEO/.test(e.target.tagName)||this.busy||e.altKey||e.ctrlKey||e.metaKey)return
    if(this.mode==='day'&&!this.done&&!this.moving&&/^[1-4]$/.test(e.key)){e.preventDefault();this.act('ans'+(+e.key-1))}
    if(!this.cropping&&(e.key==='ArrowLeft'||e.key==='ArrowRight')){e.preventDefault();this.seek(this.n+(e.key==='ArrowLeft'?-1:1))}
   },this.opts)
   document.addEventListener('keydown',e=>{if(e.key==='Escape'&&this.expanded)this.act('full')},this.opts)
   this.tick=setInterval(()=>this.updateDate(),30000)
   this.updateDate()
 }
 localizeControls(){
   const {q,l}=this
   const label=(id,text,title=text)=>{
     const el=q('#'+id),caption=el.querySelector('span')
     if(caption)caption.textContent=text
     el.title=title
     el.setAttribute('aria-label',title)
   }
   q('.app').lang=l('en','ja')
   q('.tabs').setAttribute('aria-label',l('Mode','モード'))
   label('day',l('Daily challenge','今日の挑戦'))
   label('make',l('Make a video','動画を作る'))
   if(this.idNum===14){
     q('#language').lang=l('ja','en')
     label('language',l('日本語','English'),l('日本語に切り替え','Switch to English'))
   }
   label('full',this.expanded?l('Exit expanded view','閉じる'):l('Expand game','拡大表示'))
   label('prev',l('Previous cut','一つ戻る'))
   label('next',l('Next cut','一つ進む'))
   label('download',l('Save video','動画を保存'))
   label('dismiss',l('Close preview','閉じる'))
   q('#scrub').setAttribute('aria-label',l('Cut number','カット数'))
   const counters={cuts:l('Cuts','カット'),pixels:l('Pixels','ピクセル'),dims:l('Grid','列 × 行'),delta:l('Added','増加')}
   for(const [id,text] of Object.entries(counters))q('#'+id).previousElementSibling.textContent=text
   this.boardLabel=l('3D mosaic on a wooden board','木のまな板に並ぶ立体モザイク')
   this.board?.surface.setAttribute('aria-label',this.boardLabel)
 }
 toggleLanguage(){
   // Keep the board, the current question, the crop and the video elements alive.
   const {q,notice}=this
   const progress=q('progress')?.value
   this.ja=!this.ja
   try{localStorage.setItem(templeLanguageKey,this.ja?'ja':'en')}catch{}
   this.localizeControls()
   this.refresh()
   this.hud(this.n)
   if(progress!==undefined)this.setProgress(progress)
   if(notice)this.notify(...notice)
 }
 updateDate(){
   const l=this.l
   this.q('.dailyNote').textContent=this.mode==='day'?(this.practice?l('Practice','練習'):this.day+' · UTC'):l('On this device','端末内で処理')
   if(dayKey()!==this.day&&this.done&&!this.busy&&!this.moving&&!this.q('#fresh')&&this.mode==='day')this.q('#note').innerHTML=this.btn('fresh','day',l('Play the new day','新しい日題へ'))
 }
 sprite(index,size=512){
   const c=canvas(size)
   c.getContext('2d').drawImage(this.deck,index%4*512,Math.floor(index/4)*512,512,512,0,0,size,size)
   return c
 }
 persist(){
   if(this.practice)return
   try{localStorage.setItem(this.storeKey,JSON.stringify({day:this.day,history:this.history,done:this.done,level:this.level}))}catch{}
 }
 setRound(animate=false){
   this.task=question(todayNumber(this.day),this.round,this.idNum)
   this.daily=picture(this.sprite(this.task.right))
   this.choices=this.task.options.map(k=>this.sprite(k,226).toDataURL('image/webp',.94))
   this.max=this.done?254:stops[this.level];this.selected=-1;this.excluded=new Set();this.eliminating=false
   this.refresh()
   if(animate)this.sweep(0,3,false);else this.draw(this.max,0,0,this.done?1:0)
 }
 stop(){
   cancelAnimationFrame(this.frame);this.moving=false;this.clock++
 }
 draw(n,cut=0,t=0,reveal=0){
   this.n=n;this.reveal=reveal
   const pic=this.mode==='day'?this.daily:this.personal
   this.board.render(pic,n,cut,t,reveal)
   this.hud(n)
 }
 hud(n){
   const q=this.q,l=this.l,{count,cols,rows}=cuts[n],add=count-(cuts[n-1]?.count??1)
   q('#cuts').textContent=n;q('#pixels').textContent=fmt(count)
   q('#delta').textContent='+'+add;q('#dims').textContent=(cols.length-1)+' × '+(rows.length-1)
   q('#scrub').value=n;q('#scrub').max=this.max
   q('#prev').disabled=n===0||this.busy;q('#next').disabled=n===this.max||this.busy
   q('.rangeText').textContent=n+' / '+this.max+' '+l('cuts','カット')
   if(this.idNum===55&&this.mode==='day'&&q('.palette')){
     const data=this.daily.tiles(n)
     q('.palette').innerHTML=Array.from({length:Math.min(7,cols.length-1)},(_,i)=>'<i style="background:rgb('+Array.from(data.slice(i*7+4,i*7+7),v=>Math.round(v*255)).join(',')+')"></i>').join('')
   }
 }
 say(text){this.q('#note').textContent=text}
 notify(en,ja=en){this.notice=[en,ja];this.say(this.l(en,ja))}
 sweep(a,b,showEnd){
   this.stop()
   const seq=[],small=matchMedia('(prefers-reduced-motion: reduce)').matches
   const fast=b-a>70
   let dt=0
   for(let n=a+1;n<=b;n++){
     const ms=fast?(n<=14?88:n<=32?45:n<=64?26:9):n<=3?440:n<=6?305:n<=14?176:n<=30?103:62
     seq.push([dt,n,ms]);dt+=ms
   }
   if(small||!seq.length){this.draw(b,0,0,showEnd?1:0);this.refresh();return}
   this.moving=true;this.draw(a);this.refresh()
   let start=null,i=0
   const step=time=>{
     if(start===null)start=time
     const elapsed=time-start
     while(i<seq.length&&elapsed>=seq[i][0]+seq[i][2])i++
     if(i<seq.length){
       const [s,n,d]=seq[i],t=(elapsed-s)/d
       this.draw(t<.5?n-1:n,n,t,0)
     }else if(showEnd&&elapsed<dt+520)this.draw(b,0,0,clamp((elapsed-dt)/520))
     else{this.moving=false;this.draw(b,0,0,showEnd?1:0);this.refresh();return}
     this.frame=requestAnimationFrame(step)
   }
   this.frame=requestAnimationFrame(step)
 }
 seek(n){
   if(this.busy||this.cropping)return
   const moving=this.moving
   if(moving)this.stop()
   this.draw(clamp(n,0,this.max))
   if(moving)this.refresh()
 }
 single(n){
   this.stop()
   if(matchMedia('(prefers-reduced-motion: reduce)').matches){this.draw(n);this.refresh();return}
   const start=performance.now()
   const step=t=>{
     const pos=clamp((t-start)/420)
     if(pos>=1){this.moving=false;this.draw(n);this.refresh();return}
     this.draw(pos<.5?n-1:n,n,pos)
     this.frame=requestAnimationFrame(step)
   }
   this.moving=true;this.refresh();this.frame=requestAnimationFrame(step)
 }
 refresh(){
  const {q,l,btn:b,mode,history,level,done,task}=this,day=mode==='day'
  for(const id of ['day','make']){q('#'+id).setAttribute('aria-pressed',String(id===mode));q('#'+id).disabled=!!this.busy}
  q('#timeline').hidden=!!this.cropping;q('#scrub').disabled=!!this.busy
  const score=history.reduce((sum,item)=>sum+item.score,0)
  const head='<div class="score"><span>'+l('Round ','第 ')+(this.round+1)+(this.ja?' 問':'')+' / 3</span><b>'+ic('trophy')+score+' / 300</b></div>'
  const progress=stops.map((cut,i)=>'<span class="'+(i===level?'here':i<level?'past':'')+'">'+(this.idNum===54?'<small>'+cut+' cuts</small>':'')+points[i]+'</span>').join('')
  const result=history[this.round],over=history.length===3&&done
  this.notice=null
  this.say('')
  let out=''
  if(day&&!done){
   out=head+'<div class="question">'+l('Which picture is hidden?','隠れている絵はどれ？')+'</div><div class="choices">'+this.choices.map((url,i)=>'<button type="button" class="answer" id="ans'+i+'" aria-label="'+l('Picture ','候補 ')+letters[i]+'" aria-pressed="false"><img alt="" src="'+url+'"><i>'+letters[i]+'</i></button>').join('')+'</div>'+
    '<div class="points" aria-label="'+l('Points by stage','段階ごとの得点')+'">'+progress+'</div>'+
    '<div class="pair">'+(this.moving?b('end','skip',l('Finish cut','早送り')):level===4?b('pass','skip',l('Give up','答えを見る')):b('more','cut',l('Cut to ','次は ')+stops[level+1]+l('',' 刀')))+
    b('lock','check',l('Lock · ','決定 · ')+points[level]+l(' pts',' 点'),'primary')+'</div>'
  }else if(day){
    const good=result.score>0
    out=head+'<div class="question">'+(good?l('Correct! +','正解！ +')+result.score:l('Answer · ','正解 · ')+letters[task.answer])+'</div>'+
    '<div class="recap"><img src="'+this.choices[task.answer]+'" alt="'+l('Correct picture','正解の絵')+'"><div><b>'+letters[task.answer]+' · '+stops[level]+l(' cuts',' 刀')+'</b><p>'+l('Your pick ','選択 ')+(letters[result.guess]||'—')+' · '+fmt(cuts[stops[level]].count)+l(' pixels',' ピクセル')+'</p></div></div>'+
    '<div class="receipt">'+history.map((x,i)=>'<span>'+l('Q','問')+(i+1)+' · '+x.score+'</span>').join('')+'</div>'+
    '<div class="pair">'+(this.moving?b('end','skip',l('Reveal','早送り')):b('review','reset',l('My cut','回答時の絵')))+(over?b('share','share',l('Share score','結果を共有'),'primary'):b('advance','next',l('Next round','次の問題'),'primary'))+'</div>'+
    (over?'<div class="pair">'+b('practice','reset',l('Practice','練習'))+b('video','movie',l('Make a clip','動画を作る'))+'</div>':'')
  }else out=this.makePanel()
  q('#panel').innerHTML=out
  if(day&&!done){
   q('#lock').disabled=this.selected<0||this.moving
   for(let i=0;i<4;i++){const btn=q('#ans'+i);btn.disabled=this.moving;btn.setAttribute('aria-pressed',String(this.selected===i));btn.classList.toggle('eliminated',this.excluded.has(i))}
   if(this.idNum===8&&!this.moving){
     q('#panel').insertAdjacentHTML('beforeend',b('narrow',this.eliminating?'check':'close',this.eliminating?'Finish crossing out':'Cross out pictures','narrow'))
     q('#narrow').setAttribute('aria-pressed',String(this.eliminating))
   }
   if(this.idNum===55){
     q('#panel').insertAdjacentHTML('beforeend','<div class="palette" aria-label="Top row colors"></div>')
     this.hud(Math.min(this.n||0,this.max))
   }
   this.say(this.moving?l('Slicing…','カット中…'):level===4?l('Last clue. One guess.','最後のヒントです。'):l('Next clue costs ','次のヒントは −')+(points[level]-points[level+1])+l(' points.',' 点。'))
  }else if(day)this.say(over?l('Total ','合計 ')+score+l(' of 300 · New pictures at 00:00 UTC',' / 300 · 毎日 UTC 0時に更新'):l('Scrub to compare the hidden picture.','スライダーで各カットを確認できます。'))
  this.updateDate()
 }
 act(id){
   const {q,l}=this
   if(id==='language'&&this.idNum===14){this.toggleLanguage();return}
   if(id==='full'){
     this.expanded=!this.expanded
     const app=q('.app')
     this.toggleAttribute('data-expanded',this.expanded)
     if(this.expanded)this.style.minHeight=this.offsetHeight+'px'
     else this.style.removeProperty('min-height')
     app.classList.toggle('expanded',this.expanded)
     if(typeof app.showPopover==='function'){
       if(this.expanded){app.setAttribute('popover','manual');app.showPopover()}
       else{app.hidePopover();app.removeAttribute('popover')}
     }
     const btn=q('#full');btn.innerHTML=ic(this.expanded?'close':'full')
     btn.title=this.expanded?l('Exit expanded view','閉じる'):l('Expand game','拡大表示')
     btn.setAttribute('aria-label',btn.title);btn.focus({preventScroll:true});return
   }
   if(this.busy){if(id==='cancel')this.abort?.abort();return}
   if(id==='fresh'){location.reload();return}
   if(id==='next'||id==='prev'){if(id==='next'&&this.n<this.max)this.single(this.n+1);else this.seek(this.n-1);return}
   if(id==='day'||id==='make'||id==='video'){
     if(this.mode===id)return
     if(this.mode==='make')this.lastMaker=this.n
     this.stop();this.hideClip();this.cropping=false;this.cropView?.remove();q('.view').classList.remove('crop')
     this.mode=id==='day'?'day':'make'
     if(this.mode==='day')this.setRound()
     else{this.max=254;if(!this.personal)this.personal=picture(this.image);this.draw(this.lastMaker??14);this.refresh()}
     return
   }
   if(id==='end'){this.stop();this.draw(this.max,0,0,this.done?1:0);this.refresh();return}
   if(this.mode==='make'){this.makeAction(id);return}
   if(this.moving){if(this.done)this.stop();else return}
   if(!this.done){
     if(id==='narrow'){this.eliminating=!this.eliminating;this.refresh();return}
     if(/^ans[0-3]$/.test(id)){
       const item=+id.slice(-1)
       if(this.eliminating){
         if(this.excluded.has(item))this.excluded.delete(item)
         else if(this.excluded.size<3){this.excluded.add(item);if(item===this.selected)this.selected=-1}
         this.refresh();return
       }
       this.excluded.delete(item);q('#'+id).classList.remove('eliminated')
       this.selected=+id.slice(-1)
       for(let i=0;i<4;i++)q('#ans'+i).setAttribute('aria-pressed',String(this.selected===i))
       q('#lock').disabled=false;return
     }
     if(id==='more'&&this.level<4){
       this.eliminating=false;this.level++;this.max=stops[this.level];this.persist();this.sweep(this.n,this.max,false)
     }
     if((id==='lock'&&this.selected>=0)||(id==='pass'&&this.level===4)){
       const guess=id==='pass'?-1:this.selected
       this.history.push({guess,level:this.level,score:guess===this.task.answer?points[this.level]:0})
       this.done=true;this.max=254;this.persist();this.sweep(this.n,254,true)
     }
     return
   }
   if(id==='advance'||id==='practice'){
      if(id==='practice'){this.history=[];this.practice=true}
      this.round=this.history.length;this.level=0;this.done=false;this.persist();this.setRound(true)
   }else if(id==='review'){
      if(this.n===stops[this.level])this.draw(254,0,0,1)
      else this.draw(stops[this.level])
   }else if(id==='share'){
      const text='Kiru Mosaic · '+this.day+' · '+this.history.map(x=>x.score?stops[x.level]:'×').join(' / ')+' · '+this.history.reduce((sum,x)=>sum+x.score,0)+'/300 '+location.origin+'/kiru-mosaic/'
      if(navigator.share)navigator.share({text}).catch(()=>{})
      else navigator.clipboard?.writeText(text).then(()=>this.notify('Score copied','コピーしました')).catch(()=>this.notify(text))
      if(!navigator.share&&!navigator.clipboard)this.notify(text)
   }
 }
 makePanel(){
   const {l,btn:b}=this
   if(this.busy)return '<div class="question">'+l('Making your video','動画を書き出しています')+'</div><div id="percent">0%</div><progress value="0" max="100"></progress><p>'+l('Keep this tab open. Your picture stays on this device.','この画面を開いたままにしてください。写真は端末内で処理します。')+'</p>'+b('cancel','close',l('Cancel','キャンセル'))
   if(this.cropping)return '<div class="question">'+l('Frame your picture','写真の位置を調整')+'</div><p>'+l('Drag the photo to position it. Zoom in to trim the edges.','写真をドラッグして位置と大きさを調整します。')+'</p><label>'+l('Zoom','拡大')+'<input id="zoom" type="range" min="1" max="3" step=".01" value="'+this.crop.zoom+'"></label><div class="pair">'+b('reset','reset',l('Center','中央'))+b('apply','check',l('Use crop','決定'),'primary')+'</div>'
   return '<div class="score"><span>'+l('Video studio','動画スタジオ')+'</span><b>'+l('254 cuts','254 刀')+'</b></div><div class="pair">'+b('upload','pic',l('Choose photo','写真を選ぶ'),'soft')+b('crop','edit',l('Adjust crop','切り抜く'))+'</div>'+
     '<div class="tools"><label>'+l('Format','比率')+'<select id="format"><option value="9" '+(this.square?'':'selected')+'>9 ∶ 16</option><option value="1" '+(this.square?'selected':'')+'>1 ∶ 1</option></select></label>'+
     '<label>'+l('Pause 2s','2 秒停止')+'<select id="hold">'+[0,...stops].map(n=>'<option value="'+n+'" '+(this.hold===n?'selected':'')+'>'+(n?l('Cut ','')+n+l('',' 刀'):l('Off','なし'))+'</option>').join('')+'</select></label></div>'+
     '<div class="checkpoints">'+[3,14,30,62,254].map(n=>b('at'+n,'grid',n,'',l('Cut ','カット ')+n)).join('')+'</div>'+
     '<div class="pair">'+(this.moving?b('pause','pause',l('Pause','一時停止')):b('preview','play',l('Preview','再生')))+b('export','movie',l('Export','書き出す'),'primary')+'</div>'+
     '<p>'+l('Try the sample or use a photo. Export always starts at one pixel.','見本または自分の写真を使えます。動画は必ず1ピクセルから始まります。')+'</p>'
 }
 async pick(){
   const input=this.q('#pick'),f=input.files[0]
   if(!f)return
   input.value=''
   if(!['image/png','image/jpeg','image/webp','image/avif'].includes(f.type)||f.size>32*1024*1024){this.notify('Choose a JPG, PNG, WebP or AVIF up to 32 MB.','32 MB 以下の JPG、PNG、WebP、AVIF を選択してください。');return}
   const url=URL.createObjectURL(f)
   try{
    const image=new Image();image.src=url;await image.decode()
    if(!this.active||this.mode!=='make'||this.busy)return
    this.image=image;this.crop={x:.5,y:.5,zoom:1}
    this.makeAction('crop')
   }catch{this.notify('Cannot open this image. Try another photo.','別の写真を選んでください。')}
   finally{URL.revokeObjectURL(url)}
 }
 drawCrop(){
   const {image,crop}=this
   const w=image.width,h=image.height,side=Math.min(w,h)/crop.zoom
   const ctx=this.cropView.getContext('2d')
   ctx.fillStyle='#fff6e3';ctx.fillRect(0,0,720,720)
   ctx.drawImage(image,crop.x*(w-side),crop.y*(h-side),side,side,0,0,720,720)
   ctx.fillStyle='#ffffffac'
   for(const p of [240,480]){ctx.fillRect(p,0,1,720);ctx.fillRect(0,p,720,1)}
 }
 hideClip(){
   const video=this.q('video')
   if(video.hasAttribute('src')){video.pause();video.removeAttribute('src');video.load()}
   this.q('#result').hidden=true;this.release()
 }
 makeAction(id){
  const q=this.q
  if(id==='dismiss'){this.hideClip();return}
  if(id==='pause'){this.stop();this.refresh();return}
  if(id==='upload'){this.stop();this.refresh();q('#pick').click();return}
  if(id==='crop'){
    this.stop();this.hideClip();this.cropping=true
    this.cropView=canvas(720)
    this.cropView.className='cropView';q('.view').appendChild(this.cropView)
    q('.view').classList.add('crop');this.drawCrop();this.refresh()
  }
  if(id==='reset'){this.crop={x:.5,y:.5,zoom:1};q('#zoom').value=1;this.drawCrop()}
  if(id==='apply'){
    this.cropping=false;q('.view').classList.remove('crop');this.cropView.remove()
    this.personal=picture(this.image,this.crop.x,this.crop.y,this.crop.zoom)
    this.draw(14);this.refresh()
  }
  if(/^at\d+$/.test(id)){this.single(+id.slice(2));return}
  if(id==='preview'||id==='export'){
    this.stop();this.hideClip();this.square=q('#format').value==='1';this.hold=+q('#hold').value
    if(id==='export')this.export()
    else this.preview()
  }
 }
 preview(){
   const seq=timeline(this.hold)
   let j=0,base=0
   this.moving=true;this.refresh()
   const f=t=>{
     if(!base)base=t
     j=Math.floor((t-base)*.03)
     if(j>=seq.length){this.stop();this.draw(254,0,0,1);this.refresh();return}
     this.draw(...seq[j]);this.frame=requestAnimationFrame(f)
   }
   this.frame=requestAnimationFrame(f)
 }
 setProgress(value){
   this.q('#percent').textContent=value+'%'
   this.q('progress').value=value
 }
 async export(){
   const {q}=this
   this.busy=true;this.abort=new AbortController()
   this.refresh();this.hud(0)
   const size=this.square?720:1280,movie=canvas(720,size),ctx=movie.getContext('2d',{alpha:false})
   const frames=timeline(this.hold),signal=this.abort.signal
   const render=frame=>{
      const n=frame[0],count=cuts[n].count
      const board=this.board.render(this.personal,...frame)
      ctx.fillStyle='#181727';ctx.fillRect(0,0,720,size)
      const width=this.square?588:720,top=this.square?84:268
      ctx.drawImage(board,(720-width)/2,top,width,width)
      ctx.textAlign='center';ctx.textBaseline='middle'
      const label=(text,x,y,sz,col)=>{ctx.fillStyle=col;ctx.font='800 '+sz+'px system-ui,sans-serif';ctx.fillText(text,x,y)}
      const cy=this.square?43:164
      label('CUTS',108,cy,26,'#ffcf69');label(String(n),223,cy,this.square?42:59,'white')
      label('PIXELS',427,cy,26,'#ffcf69');label(fmt(count),592,cy,this.square?39:52,'white')
      const text=(cuts[n].cols.length-1)+' × '+(cuts[n].rows.length-1)
      label(text,360,this.square?696:1086,this.square?25:44,'white')
      if(!this.square){
        ctx.fillStyle='#474455';ctx.fillRect(90,1150,540,8)
        ctx.fillStyle='#ffcf69';ctx.fillRect(90,1150,540*n/254,8)
      }
   }
   let completed=false,message=['Export canceled.','書き出しを中止しました。']
   try{
     const blob=await exportMovie({surface:movie,signal,render,frames,onFrame:(i,len)=>{
       if(signal.aborted)return
       const v=Math.floor(i/len*100)
       this.setProgress(v);this.n=frames[i][0];this.hud(this.n)
     }})
     if(signal.aborted)return
     this.file=URL.createObjectURL(blob)
     const video=q('video'),a=q('#download')
     const ext=blob.type.includes('mp4')?'mp4':'webm'
     a.href=this.file;a.download='kiru-mosaic-'+this.day+'.'+ext
     video.style.aspectRatio='720 / '+size
     video.src=this.file
     q('#result').hidden=false
     completed=true
     this.draw(254,0,0,1)
     message=[ext.toUpperCase()+' · 720 × '+size+' · '+(blob.size/1048576).toFixed(1)+' MB']
   }catch(e){
    if(!signal.aborted){console.warn(e);message=['Export failed. Try a current browser with MP4 or WebM support.','動画を作成できませんでした。MP4 または WebM 対応のブラウザでお試しください。']}
   }finally{
     this.busy=false
     if(this.active){
       if(!completed)this.draw(14)
       this.refresh();this.hud(this.n);this.notify(...message)
       // The studio gains height when the progress panel switches back to controls.
       if(completed)requestAnimationFrame(()=>{
         if(!this.active||q('#result').hidden)return
         q('#download').focus({preventScroll:true})
         q('#result').scrollIntoView({block:'end',behavior:'instant'})
       })
     }
   }
 }
}
if(!customElements.get('kiru-puzzle'))customElements.define('kiru-puzzle',KiruGame)


})();