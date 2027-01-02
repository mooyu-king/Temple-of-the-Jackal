import * as T from '/rescue/lib/three.module.min.js'
const config={
  "name": "Drag a Zombie Home",
  "slug": "drag-a-zombie-home",
  "kicker": "THREE-SPARK SEAL",
  "intro": "The Warden’s shield falls at three sparks per second. Which single stray can open it? Lead your catches to the green pen.",
  "hint": "Space to pulse or tether · Q to dash",
  "shop": "Lodge",
  "money": "Sparks"
}
// Orthographic diorama. Bake stationary meshes into one vertex-colour batch.
const ui=Object.fromEntries([...document.querySelectorAll('[id]')].map(el=>[el.id,el]))
const renderer=new T.WebGLRenderer({antialias:true,alpha:false})
const canvas=renderer.domElement
canvas.setAttribute('aria-label',config.name+' play field')
canvas.tabIndex=0
ui.stage.prepend(canvas)
const scene=new T.Scene(), cam=new T.OrthographicCamera(-14,14,8,-8,.1,140)
const staticSet=new T.Group(), pi=Math.PI, tau=2*pi
const solids=new Map(), shapes=new Map()
const rand=(()=>{let s=781;return ()=>((s=Math.imul(1664525,s)+1013904223>>>0)/4294967296)})()
const limit=(n,a,b)=>Math.max(a,Math.min(b,n))
const gap=(a,b)=>Math.hypot(a.x-b.x,a.z-b.z)
function group(parent=scene,x=0,y=0,z=0){
  const g=new T.Group()
  parent.add(g);g.position.set(x,y,z);return g
}
function shape(g,c,x,y,z,w,h,d,kind='box'){
  if(!shapes.has(kind)) shapes.set(kind,kind==='box'?new T.BoxGeometry():kind==='cone'?new T.CylinderGeometry(.03,.5,1,7):kind==='ring'?new T.TorusGeometry(.5,.025,5,40):new T.CylinderGeometry(.5,.5,1,kind==='rod'?6:14))
  if(!solids.has(c)) solids.set(c,new T.MeshStandardMaterial({color:c,roughness:.85,flatShading:true}))
  const m=new T.Mesh(shapes.get(kind),solids.get(c))
  m.position.set(x,y,z);m.scale.set(w,h,d);g.add(m);return m
}
const box=shape
const disc=(g,c,x,y,z,w,h,d=w)=>shape(g,c,x,y,z,w,h,d,'disc')
function ring(g,c,x,y,z,d){
  const m=shape(g,c,x,y,z,d,d,d,'ring');m.rotation.x=pi/2;return m
}
const vertexMat=new T.MeshStandardMaterial({vertexColors:true,roughness:.96,flatShading:true})
function bake(root){
  const verts=[],norms=[],colors=[],p=new T.Vector3(),n=new T.Vector3()
  // Each batch has local coordinates, so actors can still move independently.
  for (const child of root.children) {
    child.updateMatrixWorld(true)
    child.traverse(m=>{
      if(!m.isMesh)return
      const geo=m.geometry,a=geo.attributes,mat=new T.Matrix3().getNormalMatrix(m.matrixWorld)
      for(let i=0;i<(geo.index?.count??a.position.count);i++){
        const j=geo.index?geo.index.getX(i):i
        p.fromBufferAttribute(a.position,j).applyMatrix4(m.matrixWorld)
        n.fromBufferAttribute(a.normal,j).applyNormalMatrix(mat)
        verts.push(p.x,p.y,p.z);norms.push(n.x,n.y,n.z)
        const color=m.material.color;colors.push(color.r,color.g,color.b)
      }
    })
  }
  const geo=new T.BufferGeometry()
  for(const [k,v] of [['position',verts],['normal',norms],['color',colors]]) geo.setAttribute(k,new T.Float32BufferAttribute(v,3))
  root.clear();root.add(new T.Mesh(geo,vertexMat))
  return root
}
const shadowMat=new T.MeshBasicMaterial({color:0x101831,transparent:true,opacity:.3,depthWrite:false})
const circle=new T.CircleGeometry(.5,20)
function shadow(g,x,z,w,d=w){
  const m=new T.Mesh(circle,shadowMat)
  g.add(m);m.position.set(x,.055,z);m.rotation.x=-pi/2;m.scale.set(w,d,1);return m
}
const hero=group(),body=group(hero)
const player=hero.position
const tether=new T.Mesh(new T.CylinderGeometry(.052,.052,1,7),new T.MeshBasicMaterial({color:0xffea83}))
scene.add(tether);tether.visible=false
const v1=new T.Vector3(),v2=new T.Vector3(),up=new T.Vector3(0,1,0)
function tie(o,height,length,dt){
  const d=gap(o,player)
  if(d>length){
    const pull=(1-length/d)*(1-Math.exp(-14*dt))
    o.x+=(player.x-o.x)*pull;o.z+=(player.z-o.z)*pull
  }
  v1.set(player.x,height,player.z);v2.set(o.x,.48,o.z)
  tether.position.lerpVectors(v1,v2,.5)
  tether.scale.y=v2.distanceTo(v1)
  tether.quaternion.setFromUnitVectors(up,v2.sub(v1).normalize())
  tether.visible=true
}
const fx=Array.from({length:52},()=>{const m=box(scene,0xffda61,0,0,0,.1,.1,.1);m.visible=false;return {m,t:0}})
let ix=0
function burst(o,c,count=14){
  if(reduced)count=3
  for(let i=0;i<count;i++){
    const f=fx[ix++%fx.length]
    f.m.visible=true;f.m.position.set(o.x,.5,o.z)
    if(!solids.has(c))solids.set(c,new T.MeshBasicMaterial({color:c}))
    f.m.material=solids.get(c)
    f.t=.42+rand()*.35;f.vx=rand()*5-2.5;f.vz=rand()*5-2.5;f.vy=rand()*4+1
  }
}
function label(){
  const el=document.createElement('div');el.className='tag';ui.markers.append(el);return el
}
function mark(el,o,h,text,hot=false,ratio=0){
  const pos=v1.set(o.x,h,o.z).project(cam)
  el.hidden=!text||Math.abs(pos.x)>.98||Math.abs(pos.y)>.96
  if(el.hidden)return
  const content=text+(ratio>0?'<em style="width:'+Math.ceil(100*ratio)+'%"></em>':'')
  if(el.innerHTML!==content)el.innerHTML=content
  el.classList.toggle('hot',hot)
  el.style.left=limit((pos.x+1)*innerWidth/2,40,innerWidth-40)+'px'
  el.style.top=((1-pos.y)*innerHeight/2)+'px'
}
let aspect,viewH,viewW
const tilt=.84, yaw=.107
function resize(){
  aspect=innerWidth/Math.max(1,innerHeight)
  viewH=Math.max(15.5,Math.min(22,27/aspect))
  viewW=viewH*aspect
  if(viewW<16){viewW=16;viewH=16/aspect}
  renderer.setPixelRatio(Math.min(devicePixelRatio,1.7))
  renderer.setSize(innerWidth,innerHeight)
  Object.assign(cam,{top:viewH/2,bottom:-viewH/2,left:-viewW/2,right:viewW/2})
  cam.updateProjectionMatrix()
}
window.addEventListener('resize',resize);resize()
const aim=new T.Vector3()
function camera(){
  const x=limit(player.x,-Math.max(0,13.5-viewW/2),Math.max(0,13.5-viewW/2))
  aim.set(x,.55,0)
  cam.position.set(x+Math.sin(yaw)*Math.cos(tilt)*42,.55+Math.sin(tilt)*42,Math.cos(yaw)*Math.cos(tilt)*42)
  cam.lookAt(aim);cam.updateMatrixWorld()
}
const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches
const keys=new Set()
let mode='intro', stick=null,target=null,moveX=0,moveZ=0, time=0, hold=false, attached=null, noticeTime=0
const record=config.slug+'-run-1'
function notify(text,duration=2){
  ui.notice.textContent=text;noticeTime=duration
}
function load(){
  try{return JSON.parse(localStorage.getItem(record))}catch{return null}
}
function save(){
  try{localStorage.setItem(record,JSON.stringify(snapshot()))}catch{/* Playable with storage disabled. */}
}
function clearInputs(){
  keys.clear();stick=null;target=null;hold=false;ui.pad.firstElementChild.style.transform='';ui.act.classList.remove('on')
}
function dialog(state,title,text,button,tip='',reset=false){
  mode=state;clearInputs();ui.shade.hidden=false;ui.start.disabled=false
  ui.title.textContent=title;ui.desc.textContent=text;ui.start.textContent=button
  ui.tip.textContent=tip;ui.reset.hidden=!reset;ui.offers.replaceChildren()
  ui.series.textContent=config.kicker
  ui.stage.querySelectorAll('header,#moves,#pad').forEach(e=>e.inert=true)
  ui.shade.scrollTop=0
}
function resume(){
  mode='play';ui.shade.hidden=true;ui.stage.querySelectorAll('[inert]').forEach(e=>e.inert=false)
  clearInputs();canvas.focus({preventScroll:true})
}
function pause(){
  if(mode==='play'){save();dialog('pause','Paused',objective(),'Resume',config.hint,true)}
  else if(mode==='pause'||mode==='shop')resume()
}
function win(text){
  save();dialog('win','Shift complete',text+' · '+(creatures.filter(c=>c.home).length===2?'Seal solved · Two catches':'Seal open · Try just two catches'),'Play again','Time · '+Math.floor(time/60)+'m '+Math.floor(time%60)+'s')
}
function store(title,cash,lines){
  dialog('shop',title,cash+' '+config.money,'Back to game','U closes this menu')
  for(const [label,cost,buy] of lines){
    const b=document.createElement('button')
    b.textContent=label+' · '+(cost===Infinity?'Max':cost+' '+config.money.toLowerCase())
    b.disabled=cash<cost
    b.onclick=()=>{buy();save();shop()}
    ui.offers.append(b)
  }
}
ui.pause.onclick=pause;ui.shop.onclick=()=>{if(mode==='play')shop()}
ui.reset.onclick=()=>{
  if(mode==='confirm'){ui.reset.textContent='New run';resume();return}
  dialog('confirm','Start over?','This clears the current run.','Start over','',true)
  ui.reset.textContent='Cancel'
}
ui.start.onclick=()=>{
  if(mode==='intro'&&parent!==window)parent.postMessage(config.slug+'-play',window.origin)
  if(mode==='win'||mode==='confirm'){
    ui.reset.textContent='New run';reset();time=0;attached=null;tether.visible=false;notify('');save()
  }
  resume()
}
function control(e,down){
  const k=e.code
  if(!['ArrowUp','ArrowRight','ArrowDown','ArrowLeft','KeyW','KeyA','KeyS','KeyD','Space','KeyE','KeyQ','KeyU','KeyP','Escape','Enter'].includes(k))return
  if(!down){keys.delete(k);return}
  if(mode!=='play'&&e.target.tagName==='BUTTON'&&['Space','Enter'].includes(k))return
  e.preventDefault()
  if(e.repeat)return
  if(k==='KeyP'||k==='Escape'){if(mode==='confirm'){ui.reset.textContent='New run';resume()}else pause();return}
  if(k==='KeyU'){if(mode==='play')shop();else if(mode==='shop')resume();return}
  if(mode!=='play'){if(k==='Enter'||(mode==='intro'&&k==='Space'))ui.start.click();return}
  keys.add(k)
  if(k==='Space'||k==='KeyE')action()
  if(k==='KeyQ')special()
}
addEventListener('keydown',e=>control(e,true))
addEventListener('keyup',e=>control(e,false))
addEventListener('blur',clearInputs)
document.addEventListener('visibilitychange',()=>{if(document.hidden&&mode==='play')pause()})
function bind(el,fn){
  el.onpointerdown=e=>{if(mode!=='play')return;e.preventDefault();el.setPointerCapture(e.pointerId);el.classList.add('on');if(el===ui.act)hold=true;fn()}
  el.onlostpointercapture=()=>{el.classList.remove('on');if(el===ui.act)hold=false}
  el.onclick=e=>{if(!e.detail&&mode==='play')fn()}
}
bind(ui.act,action);bind(ui.special,special)
function steer(e){
  const b=ui.pad.getBoundingClientRect(),x=e.clientX-b.x-b.width/2,z=e.clientY-b.y-b.height/2
  const d=Math.max(18,Math.hypot(x,z))
  stick={x:x/d,z:z/d}
  ui.pad.firstElementChild.style.transform='translate('+x/d*23+'px,'+z/d*23+'px)'
}
ui.pad.onpointerdown=e=>{ui.pad.setPointerCapture(e.pointerId);steer(e)}
ui.pad.onpointermove=e=>{if(ui.pad.hasPointerCapture(e.pointerId))steer(e)}
ui.pad.onlostpointercapture=()=>{stick=null;ui.pad.firstElementChild.style.transform=''}
function guide(e){
  const dx=(e.clientX/innerWidth-.5)*viewW,dz=(e.clientY/innerHeight-.5)*viewH/Math.sin(tilt)-.55/Math.tan(tilt)
  target={x:aim.x+dx*Math.cos(yaw)+dz*Math.sin(yaw),z:dz*Math.cos(yaw)-dx*Math.sin(yaw)}
}
canvas.onpointerdown=e=>{canvas.setPointerCapture(e.pointerId);guide(e)}
canvas.onpointermove=e=>{if(canvas.hasPointerCapture(e.pointerId))guide(e)}
canvas.onlostpointercapture=()=>{target=null}
function direction(){
  moveX=Number(keys.has('ArrowRight')||keys.has('KeyD'))-Number(keys.has('ArrowLeft')||keys.has('KeyA'))
  moveZ=Number(keys.has('ArrowDown')||keys.has('KeyS'))-Number(keys.has('ArrowUp')||keys.has('KeyW'))
  if(stick){moveX=stick.x;moveZ=stick.z}
  else if(target){moveX=target.x-player.x;moveZ=target.z-player.z;if(gap(target,player)<.2)moveX=moveZ=0}
  const d=Math.hypot(moveX,moveZ)
  if(d>1||target&&d>.25){moveX/=d;moveZ/=d}
}
function text(el,value){if(el.textContent!==value)el.textContent=value}
function run(){
  const previous=load()
  reset(previous?.won?null:previous)
  time=previous&&!previous.won?previous.time||0:0
  scene.add(bake(staticSet))
  renderer.shadowMap.enabled=true
  renderer.shadowMap.type=T.PCFShadowMap
  sun.castShadow=true
  sun.shadow.mapSize.set(1024,1024)
  Object.assign(sun.shadow.camera,{left:-17,right:17,top:16,bottom:-16,near:.25,far:50})
  sun.shadow.camera.updateProjectionMatrix()
  sun.shadow.normalBias=.045
  sun.shadow.bias=-.0007
  scene.traverse(m=>{
    if(m.isMesh&&m.material===vertexMat){m.castShadow=m.receiveShadow=true}
  })
  dialog('intro',config.name,config.intro,previous&&!previous.won?'Continue':'Start game','WASD, arrows or drag to move · '+config.hint,!!previous&&!previous.won)
  let dirty=true,last=performance.now(),saved=time
  new MutationObserver(()=>{dirty=true}).observe(ui.shade,{attributes:true,attributeFilter:['hidden']})
  window.addEventListener('resize',()=>{dirty=true})
  function frame(now){
    requestAnimationFrame(frame)
    let dt=Math.min(.1,Math.max(0,(now-last)/1000));last=now
    if(mode!=='play'&&!dirty)return
    dirty=false
    if(mode==='play'){
      direction()
      while(dt>0&&mode==='play'){
        const step=Math.min(dt,1/60)
        time+=step;dt-=step;tick(step)
        if(noticeTime>0&&(noticeTime-=step)<=0)notify('')
        for(const f of fx)if(f.m.visible){
          const m=f.m;f.t-=step;f.vy-=13*step
          m.position.x+=f.vx*step;m.position.z+=f.vz*step;m.position.y+=f.vy*step
          m.rotation.y+=step*11;m.rotation.x+=step*5;m.visible=f.t>0&&m.position.y>0
        }
      }
      if(Math.abs(time-saved)>4){save();saved=time}
    }
    camera();hud();renderer.render(scene,cam)
  }
  requestAnimationFrame(frame)
  addEventListener('pagehide',()=>{if(mode!=='intro')save()})
}

scene.background=new T.Color(0x15253a)
scene.add(new T.HemisphereLight(0xb3d7ff,0xad95ed,1.64))
const sun=new T.DirectionalLight(0xffedd7,1.85);sun.position.set(-9,15,7);scene.add(sun)
const mint=0x76ffd0,amber=0xffb931,ink=0x1a2543,S=staticSet
box(S,0x243958,0,-.26,0,50,.39,42)
for(let i=0;i<115;i++){
  disc(S,[0x304566,0x263d5c,0x23405b,0x304c63][i%4],rand()*32-16,-.054+rand()*.025,rand()*23-11,1+rand()*3,.055,1+rand()*2)
}
for(let i=0;i<62;i++){
  const x=rand()*25-12.5
  const z=rand()*2.3-1.1+.42*Math.sin(x*.85)
  box(S,i%2?0x596183:0x4a5275,x,.003,z,.43+rand(),.05,.34+rand()*.35).rotation.y=rand()*.5
}
function pine(x,z,h){
  disc(S,0x392f45,x,h*.23,z,.4,h*.46)
  for(let k=0;k<3;k++)shape(S,[0x0d263f,0x104256,0x146369][k],x,h*(.47+.225*k),z,h*(.79-.12*k),h*.65,h*(.79-.12*k),'cone')
  disc(S,0x182e49,x,-.01,z,2.4,.04,1.76)
}
function lamp(x,z){
  box(S,0x332842,x,.78,z,.18,1.52,.2)
  box(S,0xffce52,x,1.64,z,.41,.6,.41)
  box(S,ink,x,1.98,z,.58,.1,.58)
  shape(S,0x84465b,x,2.2,z,.79,.43,.79,'cone')
  const l=new T.PointLight(0xff8833,15,4.5);l.position.set(x,1.44,z);scene.add(l)
}
for(let i=0;i<39;i++){
  const x=rand()*33-16
  pine(x,-7.35-rand()*3,2.75+rand()*4)
  pine(x,8.96+rand()*3,1.46+rand()*2)
}
for(let i=0;i<17;i++)pine(i%2?-13.6:13.36,rand()*15-7.5,2.65+rand()*3)
for(let i=0;i<116;i++){
  const x=rand()*23-11.5,z=(rand()*4.8+1.6)*(i%2?1:-1)
  for(let j=-1;j<=1;j++)shape(S,i%4===0?0x528d84:0x20726d,x+.12*j,.13,z,.14,rand()*.35+.19,.14,'cone').rotation.z=-j*.42
  if(i%5===0)disc(S,0xfda14a,x,.35,z,.22,.14)
}
for(const [x,z] of [[-3,-5.2],[1.5,-3.4],[6.7,-5.42],[8,5.6],[3,4.2],[-4,4.6],[11,-4.7]]){
  const stone=group(S,x,0,z)
  box(stone,0x45517a,0,.21,0,1.35,.38,.86)
  box(stone,0x7a84a9,0,.79,0,.99,1.29,.46)
  disc(stone,0x7a84a9,0,1.39,0,1.01,.46).rotation.x=pi/2
  box(stone,ink,0,1.1,.245,.48,.1,.03)
  box(stone,ink,0,1.1,.246,.1,.59,.03)
  stone.rotation.z=rand()*.3-.15
}
disc(S,0x16635d,-9.5,.039,0,5.25,.05)
ring(S,mint,-9.5,.08,0,5.06)
for(let i=0;i<12;i++){
  const angle=.85+i*(tau-1.7)/11,x=-9.5+Math.cos(angle)*2.52,z=Math.sin(angle)*2.52
  box(S,0x825057,x,.59,z,.33,1.13,.33)
  box(S,mint,x,1.17,z,.37,.16,.37)
  if(i<11)for(const h of [.43,.87]){
    const a=angle+.21
    box(S,0x975f46,-9.5+Math.cos(a)*2.44,h,Math.sin(a)*2.44,.15,.19,1.11).rotation.y=-a
  }
}
for(const x of [-7.42,10.82])for(const z of [-2.18,2.18])lamp(x,z)
for(const k of [-1,1])box(S,mint,-7.4,.088,k*.25,.16,.09,.74).rotation.y=k*.85
// A ranger with a hood, a lantern pack and a forked pulse staff.
shadow(hero,0,0,1.72,1.2)
const coat=0xf86a34
box(body,coat,0,.99,0,.97,.85,.65)
disc(body,0xf98938,0,1.25,0,1.11,.25)
box(body,0xffecb2,0,1.83,0,1.14,.95,.93)
box(body,ink,0,1.79,.43,.89,.54,.19)
for(const x of [-.24,.24])box(body,mint,x,1.79,.54,.11,.22,.08)
box(body,amber,0,2.23,0,1.29,.17,1.03)
box(body,0xffcc52,-.1,2.36,-.08,.7,.16,.66)
box(body,0x163558,0,1,-.43,.75,.76,.33)
box(body,mint,0,1,-.64,.36,.46,.1)
for(const k of [-1,1])box(body,coat,k*.54,1,.14,.26,.55,.39)
const wand=group(hero,.76,1.12,.36)
box(wand,ink,0,0,0,.14,1.79,.14)
ring(wand,mint,0,.95,0,.58).rotation.x=0
disc(wand,amber,0,.94,0,.23,.29)
bake(body)
const boots=[-1,1].map(k=>box(hero,ink,.25*k,.32,0,.37,.64,.46))
const wave=ring(scene,mint,0,.22,0,1);wave.visible=false
const halo=ring(hero,amber,0,.12,0,1.75)
const creatures=[
  ['Sprig',1.62,0,2,1,0x9ff780,0x227c8c],
  ['Moss',4.2,-4.15,3,2,0x5adeb6,0x924b67],
  ['Fang',5.92,3.7,4,3,0x9ff780,0x834dc2],
  ['Warden',10.32,0,9,6,0xb998ff,0x894673]
].map(([name,x,z,max,rate,skin,coat],i)=>{
  const node=group(),torso=group(node),model=group(torso)
  const size=.86+i*.093+(i===3?.19:0)
  shadow(node,0,0,1.63*size,1.26*size)
  box(model,coat,0,.96,0,.89,.85,.61)
  box(model,skin,0,1.71,.09,1.07,.87,.87)
  box(model,ink,0,1.53,.56,.5,.15,.08)
  box(model,0xfff6dd,.12,1.55,.61,.1,.12,.06)
  for(const side of [-1,1]){
    box(model,ink,side*.25,1.86,.54,.27,.25,.08)
    box(model,0xffe577,side*.25,1.87,.59,.15,.11,.02)
    box(model,skin,side*.56,1.06,.37,.28,.28,1.03).rotation.x=-.18
    box(model,ink,side*.23,.32,0,.31,.56,.39)
    box(model,coat,side*.51,1.09,-.04,.33,.39,.46)
    box(model,0x194c4c,side*.29,2.19,0,.31,.27,.33).rotation.z=side*.37
  }
  if(i===3){disc(model,amber,0,2.21,0,1.34,.32)
    for(let k=-1;k<=1;k++)shape(model,amber,k*.43,2.55,.23,.44,.55,.39,'cone')
  }
  bake(model);model.scale.setScalar(size)
  return {name,x,z,max,rate,node,pos:node.position,torso,tag:label(),size}
})
const pen=label(),powers=[1,2,4],prices=[4,15]
let hp,cash,power,shoes,cool,inv,hit,cd,won,dx,dz,dashing
const income=()=>creatures.reduce((sum,c)=>sum+(c.home?c.rate:0),0)
function reset(s){
  player.set(-4.23,0,0);hero.rotation.y=.67
  hp=5;cash=s?.cash??0;power=s?.power??0;shoes=s?.shoes??0
  dashing=cool=hit=cd=inv=0;won=false
  creatures.forEach((c,i)=>{
    c.pos.set(c.x,0,c.z);c.home=false;c.hp=c.max;c.wind=0;c.rest=0;c.wake=0;c.torso.rotation.set(0,0,0)
    if(s?.captured?.includes(i))bank(c)
  })
}
function snapshot(){return {cash,power,shoes,captured:creatures.flatMap((c,i)=>c.home?[i]:[]),time,won}}
function bank(c){
  c.home=true;c.hp=c.max;c.torso.rotation.set(0,0,0);c.node.rotation.y=.4
  const i=creatures.indexOf(c)
  c.pos.set(-10.4+i%2*1.5,0,-.87+Math.floor(i/2)*1.77)
}
function shop(){
  store('Lodge',Math.floor(cash),[
    ['Pulse damage '+powers[power]+(power<2?' → '+powers[power+1]:''),prices[power]??Infinity,()=>{cash-=prices[power++]}],
    ['Tether speed +35%',shoes?Infinity:7,()=>{cash-=7;shoes=1}],
    ['Heal to five hearts',hp<5?3:Infinity,()=>{cash-=3;hp=5}]
  ])
}
const down=()=>creatures.filter(c=>!c.home&&!c.hp&&gap(player,c.pos)<2.85)
  .sort((a,b)=>gap(player,a.pos)-gap(player,b.pos))[0]
function action(){
  if(attached){
    attached.wake=10;attached=null;tether.visible=false;cd=.35
    hold=false;keys.delete('Space');keys.delete('KeyE')
    notify('Released · ten seconds to tether again')
    return
  }
  if(cd>0)return
  const snag=down()
  if(snag){
    attached=snag;snag.wake=0;notify('Lead '+snag.name+' left into the pen');return
  }
  hit=.29;cd=.52;wave.position.set(player.x,.23,player.z)
  for(const c of creatures){
    if(c.home||!c.hp||gap(c.pos,player)>3.15)continue
    if(c===creatures[3]&&income()<3){notify('Warden shield · earn 3 sparks/s');continue}
    c.hp=Math.max(0,c.hp-powers[power]);c.wind=0;c.rest=.27
    burst(c.pos,mint,8)
    if(!c.hp){c.wake=10;notify(c.name+' stunned · move close to tether')}
  }
}
function special(){
  if(cool>0)return
  dx=moveX;dz=moveZ
  if(!dx&&!dz){dx=-1;dz=0}
  dashing=.2;cool=2.6;inv=Math.max(inv,.42)
  burst(player,amber,10)
}
function objective(){
  if(won)return 'Warden secured'
  if(attached)return '◀ Bring '+attached.name+' to the pen'
  if(down())return 'Tether '+down().name
  if(cash>=prices[power])return 'Upgrade pulse · Lodge'
  return income()<3?'Stun a stray · '+income()+'/3 sparks/s':'Capture the Warden'
}
function tick(dt){
  cash+=income()*dt
  cd-=dt;cool-=dt;hit-=dt;inv-=dt;dashing-=dt
  const speed=(attached?(shoes?5.4:4):6.45)
  const vx=dashing>0?dx*15:moveX*speed,vz=dashing>0?dz*15:moveZ*speed
  player.x=limit(player.x+vx*dt,-11.43,11.53);player.z=limit(player.z+vz*dt,-6,6)
  if(vx||vz)hero.rotation.y=Math.atan2(vx,vz)
  boots.forEach((b,i)=>b.position.z=(vx||vz)?Math.sin(time*16+i*pi)*.25:0)
  if((hold||keys.has('Space')||keys.has('KeyE'))&&cd<=0&&!attached)action()
  wave.visible=hit>0
  if(hit>0)wave.scale.setScalar(.5+5.85*(1-hit/.29))
  wand.rotation.x=hit>0?Math.sin(hit/.29*pi)*1.32:0
  halo.visible=inv<=0||Math.floor(time*9)%2===0
  body.position.y=dashing>0?.24:0
  for(const c of creatures){
    const o=c.pos
    if(c.home)continue
    if(!c.hp){
      c.torso.rotation.x=-pi/2;o.y=.52
      if(c===attached){
        tie(o,1,1.6,dt)
        if(gap(o,{x:-9.5,z:0})<2.5){
          bank(c);attached=null;tether.visible=false;burst(o,mint,26);hp=Math.min(hp+1,5)
          notify(c.name+' secured · +'+c.rate+' spark/s')
          if(c===creatures[3]){won=true;win('Warden secured · '+income()+' sparks per second · '+creatures.filter(v=>v.home).length+' captures')}
          save()
        }
      }else if((c.wake-=dt)<=0){o.y=0;c.hp=c.max;c.torso.rotation.x=0}
      continue
    }
    c.rest-=dt
    const d=gap(o,player),locked=c===creatures[3]&&income()<3
    const chase=d<4.85&&!locked&&player.x> -7
    const aim=chase?player:c
    const distance=gap(aim,o)
    if(distance>.05)c.node.rotation.y=Math.atan2(aim.x-o.x,aim.z-o.z)
    if(c.wind>0){
      c.wind-=dt
      if(c.wind<=0){
        if(d<1.91&&inv<=0){
          hp--;inv=.96;burst(player,0xff7858,12)
          if(hp<=0){
            hp=5;inv=2.5;player.set(-8.32,0,0)
            if(attached){attached.wake=10;attached=null;tether.visible=false}
            notify('Back at the pen · your income is safe')
          }
        }
        c.rest=.82
      }
    }else if(c.rest<=0){
      if(chase&&d<1.44)c.wind=.58
      else if(distance>.06){
        const pace=Math.min(distance,(chase?1.64:1.22)*dt)/distance
        o.x+=(aim.x-o.x)*pace;o.z+=(aim.z-o.z)*pace
      }
    }
    c.torso.rotation.x=c.wind>0?-.31:0
    c.torso.rotation.z=reduced?0:Math.sin(time*5+c.x)*.063
  }
}
let lastStatus=''
function publishStatus(){
  if(parent===window)return
  const state={game:config.slug,won,seconds:Math.floor(time),cash:Math.floor(cash),hp,rate:income(),damage:powers[power],shoes,held:creatures.filter(c=>c.home).map(c=>c.name)}
  const next=JSON.stringify(state)
  if(lastStatus!==next){parent.postMessage(state,window.origin);lastStatus=next}
}
function hud(){
  publishStatus()
  text(ui.funds,Math.floor(cash)+' ✦  +'+income()+'/s');text(ui.stat,'♥'.repeat(hp)+'♡'.repeat(5-hp)+'  ×'+powers[power])
  text(ui.goal,objective());text(ui.act,attached?'Drop':down()?'Tether':'Pulse')
  text(ui.special,cool>0?Math.ceil(cool)+'s':'Dash');ui.special.disabled=cool>0
  creatures.forEach(c=>{
    const t=c.home?'':attached===c?'':c.wind>0?'Dodge!':!c.hp?'Tether '+Math.ceil(c.wake)+'s':c===creatures[3]&&income()<3?'Shield · 3/s':c.name
    mark(c.tag,c.pos,c.hp?2.4*c.size+.28:1.35,t,c.wind>0||!c.hp,c.hp/c.max)
  })
  mark(pen,{x:-9.45,z:-2.5},1.3,'Pen · '+income()+'/s',!!attached)
}
run()
