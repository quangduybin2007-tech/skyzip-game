const $=s=>document.querySelector(s),canvas=$('canvas'),modal=$('dialog'),navy='#172955'
let c=canvas.getContext('2d',{alpha:false,desynchronized:true})
let mistakes=0,proximity=0,flash=0,grace=0,catchTime=0,cause=0,guardLane=0
const ROLL=.58
const scenery=document.createElement('canvas')
let skyTime=-1
function backdrop(){
 if(skyTime<0||t-skyTime>.055){
  let main=c
  if(scenery.width!==canvas.width||scenery.height!==canvas.height){
   scenery.width=canvas.width;scenery.height=canvas.height
  }
  c=scenery.getContext('2d')
  c.setTransform(main.getTransform())
  sky()
  c=main;skyTime=t
 }
 c.drawImage(scenery,0,0,w,h)
}
function trees(){
 for(let i=10;i>=-2;i--)for(let s of [-1,1]){
  let z=i*7+3+(s+1)*1.55-d%7
  if(z< -5.8||Math.abs(X(2.36,z)-w/2)>w/2+u*k(z)*.8)continue
  at(X(2.36*s,z),Y(z),k(z)*u/100,()=>{
   oval('#495582',0,6,67,17);oval('#53ba76',0,-2,69,16)
   let id=i+Math.floor(d/7),wind=Math.sin(t*1.9+id*1.7+s)
   c.scale(1,.92+.15*Math.sin(id*16+s))
   c.rotate(.023*wind)
   box('#794733',-9,-102,18,103,5);box('#ac633c',-7,-80,6,74)
   for(let j=0;j<3;j++){
    c.rotate(.012*Math.sin(t*2.6+id+j*.5));let y=-44-j*39,r=62-j*11
    poly('#116861',-r,y,0,y-91,r,y,0,y+14)
    poly(j===2?'#87de58':'#34bf72',-r,y,0,y-91,0,y+6)
    poly('#128563',0,y+6,0,y-91,r,y);poly('#0b554c55',0,y-91,r,y,r*.54,y+6)
   }
  })
 }
}
const trainDepth=z=>z+6*Math.tanh(z/17)
function train(l,z,id,passed){
 const nose=trainDepth(z),near=-6.95,span=7
 if(nose>83||nose+span<=near)return
 const theme=(Math.floor(id*7)+l)&1
 const paint=theme?'#f84e31':'#067cba',trim=theme?'#ffb43a':'#34eed9'
 const phase=id*.7+l*3
 c.save()
 c.globalAlpha=Math.min(1,(83-nose)/13)
 if(l===0&&nose< -1.6)c.globalAlpha*=Math.max(.18,1+(nose+1.6)/3.2)*Math.min(1,Math.max(0,(nose+8)))
 if(passed)c.globalAlpha*=Math.max(0,1-(d-passed)/3)*.65
 if(c.globalAlpha<.015){c.restore();return}
 const ground=(a,b,left,right,f)=>{
  if(b<=near)return
  strip(f,l+left,l+right,Math.max(a,near),b)
 }
 ground(nose-.2,nose+span,-.51,.51,'#14264a50')
 for(let s of [-1,1]){
  ground(nose-.85,nose+span,s*.33-.036,s*.33+.036,'#435679')
  ground(nose-.85,nose+span,s*.33-.016,s*.33+.016,'#cef7ff')
 }
 if(nose>near+.3&&nose<36){
  for(let s of [-1,1]){
   let a=Math.max(near,nose-2.3),b=nose
   let g=shade(Y(b),Y(a),'#fff9a580','#fff1a200')
   poly(g,X(l+s*.28-.05,b),Y(b),X(l+s*.28+.05,b),Y(b),X(l+s*.28+.25,a),Y(a),X(l+s*.28-.25,a),Y(a))
  }
 }
 for(let j=1;j>=0;j--){
  let a=nose+j*3.57,b=a+3.43
  if(b<=near)continue
  let sway=.012*Math.sin(t*4+phase-j*.72)
  let bob=.009*Math.sin(t*6.2+phase-j*.93)
  const side=(p,s)=>X(l+s*.449+sway,p),height=(p,y)=>Y(p)-(y+bob)*u*k(p)
  const roof=(p,v,y,r,f)=>{
   if(v<=near)return
   p=Math.max(near,p)
   poly(f,X(l-r+sway,p),height(p,y),X(l+r+sway,p),height(p,y),X(l+r+sway,v),height(v,y),X(l-r+sway,v),height(v,y))
  }
  if(j===0&&b>near){
   roof(b,b+.17,1.24,.38,'#2a3553')
   if(l){
    let e=-Math.sign(l),m=Math.max(b,near)
    poly('#223041',side(m,e),height(m,.14),side(b+.17,e),height(b+.17,.14),side(b+.17,e),height(b+.17,1.25),side(m,e),height(m,1.25))
   }
  }
  roof(a,b,1.38,.448,'#b2c6de')
  roof(a+.15,b-.15,1.39,.34,'#e4eef6')
  if(a<35){
   roof(a+.8,a+2.35,1.4,.21,'#7387a0')
   for(let i=0;i<5;i++)roof(a+.95+i*.26,a+1.06+i*.26,1.402,.17,'#435979')
  }
  if(l){
   const s=-Math.sign(l)
   const panel=(f,p,v,lo,hi)=>{
    if(v<=near)return
    p=Math.max(near,p)
    poly(f,side(p,s),height(p,lo),side(v,s),height(v,lo),side(v,s),height(v,hi),side(p,s),height(p,hi))
   }
   panel('#192d50',a,b,.025,1.38)
   panel('#a7bfd5',a,b,.17,1.32)
   panel(paint,a,b,.21,.48)
   panel(trim,a,b,.42,.465)
   panel('#243750',a,b,.64,1.2)
   for(let i=0;i<4;i++){
    let p=a+.13+i*.81
    panel('#3384aa',p,p+.69,.69,1.155)
    panel('#70c8db',p,p+.69,.96,1.155)
    if(a<28){
     let v=.3+.18*Math.sin(phase+t*3+j+i)
     panel('#e5fcff80',p+v,p+v+.105,.69,1.155)
     if(i===1||i===2){
      panel('#46607a',p-.05,p,.19,1.32)
      panel('#dbe8f2',p,p+.04,.19,1.32)
      panel(navy,p+.51,p+.6,.51,.61)
     }
    }
   }
   if(a<24)for(let offset of [.52,2.88]){
    let p=a+offset
    if(p<=near)continue
    at(side(p,s),height(p,.12),u*k(p)/100,()=>{
     c.scale(.55,1)
     oval('#11233d',0,0,12);oval('#617790',0,0,8)
     c.rotate((d-nose)*.9)
     box('#b9d3e2',-7,-1.5,14,3)
    })
   }
  }
  if(a<=near||j&&l===0)continue
  let scale=k(a)*u/100,cx=X(l+sway,a)
  if(cx+scale*51<0||cx-scale*51>w)continue
  at(cx,height(a,0),scale,()=>{
   if(j){
    box('#192c4c',-45,-137,90,132,7)
    box('#405472',-38,-127,76,108,8)
    for(let i=-3;i<=3;i++)box('#273852',i*10-2,-125,4,103)
    return
   }
   box(navy,-40,-25,80,25,6)
   box('#192e50',-46,-140,92,135,14)
   box(shade(-138,-10,'#fff','#cedfeb','#849bb7'),-43,-137,86,128,13)
   box(paint,-43,-77,86,61,11)
   poly(trim,-43,-57,0,-44,43,-57,43,-51,0,-37,-43,-51)
   box('#112238',-40,-121,80,63,10)
   box(shade(-118,-62,'#182f52','#2877a0','#82c8cf'),-36,-117,72,54,7)
   let m=6*Math.sin(phase+t*2.6)
   poly('#c6ffff45',-26+m,-116,-5+m,-116,-27+m,-64,-34,-64,-34,-95)
   poly('#c6ffff30',11+m,-116,19+m,-116,-2+m,-64,-10+m,-64)
   box(navy,-1.6,-118,3.2,56)
   box(navy,-24,-135,48,12,5)
   for(let i=0;i<8;i++)box(i===2||i===5?'#946321':'#ffe67b',-19+i*5,-131,3,4)
   for(let s of [-1,1]){
    box(navy,27*s-11,-42,22,13,6)
    oval('#fff5ab40',27*s,-36,16+Math.sin(t*4+phase),13)
    box('#ffea90',27*s-8,-40,16,8,4)
    box('#fffef0',27*s-6,-39,12,5,3)
   }
   box(navy,-17,-31,34,12,4)
   for(let i=-2;i<=2;i++)box('#8193ac',i*5-1,-29,2,8)
   box('#afc5d7',-35,-13,70,4,2)
  })
 }
 c.restore()
}
let stride=0,bank=0,landing=0,lastX=0
const sparks=[]
function shade(y1,y2,...colors){
 let g=c.createLinearGradient(0,y1,0,y2)
 colors.forEach((f,i)=>g.addColorStop(i/(colors.length-1),f))
 return g
}
function limb(f,width,...points){
 c.beginPath();c.moveTo(points[0],points[1])
 for(let i=2;i<points.length;i+=2)c.lineTo(points[i],points[i+1])
 c.strokeStyle=f;c.lineWidth=width;c.lineCap='round';c.lineJoin='round';c.stroke()
}
function puff(l,gold=false){
 for(let i=0;i<7;i++){
  let a=i*2.4
  sparks.push({l,y:gold?.33:.02,vx:Math.cos(a)*.65,vy:gold?Math.sin(a)*.65+.45:.35+i*.075,age:0,gold})
 }
}
function motion(dt){
 stride+=dt*(11.6+Math.min(3,d*.003))
 bank+=(Math.max(-1,Math.min(1,(x-lastX)/Math.max(.001,dt*7)))-bank)*(1-Math.exp(-dt*19))
 lastX=x;landing=Math.max(0,landing-dt)
 for(let i=sparks.length-1;i>=0;i--){
  let p=sparks[i];p.age+=dt
  if(p.age>.34)sparks.splice(i,1)
 }
}
function particles(){
 for(let p of sparks){
  let a=p.age,r=1-a/.34
  let y=base-u*(p.y+p.vy*a-3*a*a)
  c.globalAlpha=r
  if(p.gold)at(X(p.l+p.vx*a,0),y,u*.062*r,()=>{
   c.rotate(a*7);poly('#fff9ad',0,-1,.21,-.21,1,0,.21,.21,0,1,-.21,.21,-1,0,-.21,-.21)
  })
  else oval('#fff9',X(p.l+p.vx*a,0),y,u*(.017+.03*r),u*.02)
 }
 c.globalAlpha=1
}
function legs(phase,dy,big,air,idle){
 for(let side of [-1,1]){
  let reach=idle?0:Math.sin(phase)*side
  let bend=idle?0:Math.max(0,Math.cos(phase)*side)
  let lift=idle?0:(Math.max(0,reach)*.87+bend*.28)*(1-air*.6)
  let hip=side*(big?14:10),foot=hip+side*(lift*5+air*4),knee=hip+side*(3+4*bend)
  let ankle=-6-Math.max(0,-dy-2)*.67-lift*(big?30:22)-air*(side===1?14:5)
  let top=(big?-49:-31)+dy
  let mid=(top+ankle)*.5-4*bend
  let width=big?17:12
  limb('#121f43',width+2,hip,top,knee,mid,foot,ankle)
  limb(big?'#34476b':'#27477b',width-3,hip-1,top,knee-1,mid)
  at(foot,ankle,1+.12*reach,()=>{
   c.rotate(side*(.08+lift*.36))
   box(big?'#142447':'#be3533',-9,-9,18,14,6)
   box(big?'#394961':'#ff6240',-8,-9,16,8,4)
   box(big?'#0f1732':'#fff5db',-10,1-lift*6,20,5+lift*5,4)
   if(lift>.35)box(big?'#526282':'#eda04d',-6,2-lift*5,12,4,2)
  })
 }
}
function arms(phase,big,air,idle){
 for(let s of [-1,1]){
  let swing=idle?0:s*Math.sin(phase+.28)
  let start=big?27:18,y=big?-91:-51
  let elbow=s*(start+11+air*10+3*swing),hand=s*(start+8+air*21-4*swing)
  let ey=y+(big?26:16)+swing*6,hy=ey+(big?11:6)-Math.abs(swing)*12-air*12
  let thickness=big?17:12
  limb(navy,thickness+3,s*start,y,elbow,ey,hand,hy)
  limb(big?'#385d99':skin.glow,thickness,s*start,y,elbow,ey)
  oval('#613044',hand,hy,thickness*.6,thickness*.67)
  oval(big?'#e9a373':skin.mid,hand-1,hy-2,thickness*.52,thickness*.55)
 }
}
function guard(){
 if(state==='home')return
 let p=proximity,phase=stride*.91+1.2,dy=-6*Math.sin(phase)**2
 let scale=Math.min(h*.00146,u/105)*(1.13-.09*p)
 let gy=base+(h-base+scale*45)*(1-p/3)+scale*105*p/3
 at(X(guardLane,0),gy,scale,()=>{
  oval('#21245255',0,0,42,7)
  legs(phase,dy,true,0,false)
  c.translate(0,dy-48)
  c.rotate(Math.sin(phase)*.062+(x-guardLane)*.22)
  c.translate(0,48)
  arms(phase,true,0,false)
  box(navy,-33,-105,66,63,15)
  box(shade(-105,-48,'#5181bf','#294a89','#1c3562'),-30,-102,60,55,12)
  for(let s of [-1,1])limb('#ffc542',8,s*22,-97,s*19,-73,s*22,-54)
  box('#fff4bb',-29,-71,58,5);box('#151e3c',-33,-54,66,10,3)
  poly('#ffd23b',-11,-92,11,-92,9,-79,0,-74,-9,-79)
  box('#182440',-33,-81,13,24,3);box(navy,-30,-104,4,26)
  box('#51efda',-30,-77,7,3)
  c.translate(0,-108);c.rotate(-.04*Math.sin(phase-.3));c.translate(0,108)
  oval('#cf885a',0,-116,26,26);box('#34263a',-24,-133,48,28,10)
  box(navy,-32,-152,64,31,12);box(shade(-150,-128,'#6289c5','#294681'),-30,-150,60,18,10);box('#ffd735',-32,-132,64,6,2)
 })
}
function chase(dt){
 flash=Math.max(0,flash-dt)
 proximity+=(mistakes-proximity)*(1-Math.exp(-dt*10))
 guardLane+=(x-guardLane)*(1-Math.exp(-dt*(4+mistakes*3)))
 if(state==='caught'){stride+=dt*10;if((catchTime-=dt)<=0)finish(cause)}
}
function hit(type){
 mistakes++;flash=.38;grace=d+8;cause=type
 if(mistakes===3){state='caught';catchTime=.67}
}

let w,h,u,H,base,t=0,state='home',d=0,x=0,lane=0,jump=0,roll=0,coins=0,best=0,last=0,seed,next,route,count
const code=(Number(location.hash.slice(1))>>>0)||Math.floor(Math.random()*999999)+1
try{best=+localStorage.skyzip||0}catch{}
$('strong').textContent=best
function resize(){
 skyTime=-1;w=innerWidth;h=innerHeight;u=Math.min(w/5.4,h*.22);H=h*(state==="home"?.385:.30);base=h*(state==='home'?.72:.69)
 let r=Math.min(devicePixelRatio,1.5);canvas.width=w*r;canvas.height=h*r;c.setTransform(r,0,0,r,0,0)
}
onresize=resize;resize()
function poly(f,...a){c.beginPath();for(let i=0;i<a.length;i+=2)c.lineTo(a[i],a[i+1]);c.closePath();c.fillStyle=f;c.fill()}
function oval(f,X,Y,r,b=r){c.beginPath();c.ellipse(X,Y,r,b,0,0,7);c.fillStyle=f;c.fill()}
function box(f,X,Y,W,B,r=0){c.fillStyle=f;c.beginPath();c.roundRect(X,Y,W,B,r);c.fill()}
function at(X,Y,k,fn){c.save();c.translate(X,Y);c.scale(k,k);fn();c.restore()}
function cloud(X,Y,k){at(X,Y,k,()=>{
 for(let i=0;i<2;i++){let f=i?'#fff':'#b5e6ff';oval(f,0,0,90,19);oval(f,-38,-12,34);oval(f,6,-26,43);oval(f,53,-8,29);c.translate(-3,-9)}
})}
function island(X,Y,k){
 at(X,Y,k,()=>{
 poly('#515597',-110,0,100,0,68,75,14,120,-60,85)
 poly('#786bbc',-108,0,0,0,14,120,-60,85)
 poly('#9984d9',-72,0,-29,0,-44,83)
 oval('#259792',0,4,111,30);oval('#81e657',0,-6,112,26)
 for(let i of [-76,-52,65,83]){box('#774485',i,-45,7,40);oval('#108e85',i,-48,17,32);oval('#36cb88',i-3,-54,14,24)}
 poly('#dce8ff',-16,-8,-4,-123,4,-123,16,-8)
 at(0,-122,1,()=>{c.rotate(t*.65+X);for(let i=0;i<3;i++){poly('white',0,0,-8,-25,0,-96,6,-21);poly('#ff654e',-3,-70,0,-96,3,-70);c.rotate(Math.PI*2/3)}oval('#555ead',0,0,10);oval('white',-2,-2,6)})
 })
}
function sky(){
 let g=c.createLinearGradient(0,0,0,h*.65);g.addColorStop(0,'#258ef6');g.addColorStop(.6,'#93e8ff');g.addColorStop(1,'#fafcff');box(g,0,0,w,h)
 for(let i=0;i<11;i++)cloud(((i*.37*w+t*4)%(w+220))-110,H+Math.sin(i*8)*h*.09,h/740*(.5+i%3*.31))
 for(let s of [-1,1]){
 for(let i=0;i<6;i++){let X=w/2+s*(i+.5)*w/11;poly('#89c9f6',X-w*.13,h*.64,X,H-h*(i%3)*.034,X+w*.13,h*.64)}
 island(w/2+s*w*.37,H+h*(s<0?.12:.19)+Math.sin(t+s)*4,Math.min(w/850,h/730)*(s<0?.92:1.2))
 for(let i=0;i<6;i++)cloud(w/2+s*w*(i*.11+.09),h*(.84+.055*Math.cos(i+t*.4)),h/480)
 at(w/2+s*w*.32,H-h*(s<0?.15:.085)+Math.sin(t+s)*7,Math.min(w/760,h/630)*(s<0?.86:.55),()=>{
 box('#915336',-9,44,18,13,3);box('#724468',-8,24,2,21);box('#724468',6,24,2,21)
 for(let a of [35,24,12]){let f=a===24?'#fff5cb':s<0?'#ff5658':'#ffad29';poly(f,-a*.86,12,a*.86,12,a*.32,35,-a*.32,35);oval(f,0,-6,a,35)}
 })
 }
}
const k=z=>9/(9+z),Y=z=>H+(base-H)*k(z),X=(l,z)=>w/2+l*u*k(z)
function strip(f,l,r,a,b){poly(f,X(l,a),Y(a),X(r,a),Y(a),X(r,b),Y(b),X(l,b),Y(b))}
function road(){
 strip('#716eae',-1.65,1.65,-6,180)
 for(let i=32;i>=-3;i--){
 let row=i+Math.floor(d/2.6),a=i*2.6-d%2.6,b=a+2.6;if(a< -7.5)continue
 strip(row%2?'#a2a7d7':'#acb0e0',-1.5,1.5,a+.035,b)
 for(let s of [-1,1]){
 strip('#ffffffcc',s*.48,s*.52,a,a+1.45)
 strip('#4c559c',s*1.5,s*1.74,a,b)
 strip(row%2?'#30d1ee':'#fff',s*1.52,s*1.7,a,b)
 strip('#355bb0',s*1.71,s*1.74,a,b)
 if(row%3===0)at(X(1.66*s,a),Y(a),k(a)*u/100,()=>{box(navy,-6,-34,12,34,3);box('#66ffff',-5,-32,10,12,2)})
 }
 }
}
const skins=[
 ['Cáo tốc độ',0,'#ffc24b','#ff891e','#cf4d14','#ff3944','#1bd9e9','#fff2ce'],
 ['Thỏ tuyết',5000,'#ffffff','#cfeaff','#7084bf','#794ad2','#ff83bd','#ffffff'],
 ['Mèo ninja',10000,'#7885af','#3b4265','#171831','#d71b47','#ff445b','#a6b2d5'],
 ['Ếch cốm',18000,'#dcff66','#6ec347','#167b56','#fee15c','#fe9c29','#eeffd6'],
 ['Phi hành gia',30000,'#ffffff','#a8bddb','#365988','#2b5695','#61faff','#ffffff'],
 ['Rồng lửa',50000,'#ffb23f','#dc3e22','#702143','#ffcc24','#ffde56','#ffd295'],
 ['Kỳ lân',80000,'#ffdefc','#e17bd4','#7245b1','#7f5ceb','#66ffe7','#fff4ff'],
 ['Sấm neon',125000,'#6365b8','#282467','#141631','#00e7ff','#d9ff25','#7cf8ff'],
 ['Hoàng kim',200000,'#ffffaa','#ffbd21','#af5511','#892352','#fff6ae','#fffbe4']
].map(([name,cost,light,mid,dark,scarf,glow,tip],id)=>({name,cost,light,mid,dark,scarf,glow,tip,id}))
const walletKey='skyzip-closet-1',fmt=n=>n.toLocaleString('vi-VN')
let balance=0,owned=new Set([0]),active=0,skin=skins[0],persistent=true
function readWallet(){
 try{
  let raw=localStorage.getItem(walletKey)
  if(!raw)return
  let data=JSON.parse(raw)
  if(!Number.isSafeInteger(data.balance)||data.balance<0||!Array.isArray(data.owned))return
  balance=data.balance
  owned=new Set([0,...data.owned.filter(id=>Number.isInteger(id)&&skins[id])])
  active=owned.has(data.active)?data.active:0
  skin=skins[active]
 }catch{persistent=false}
}
function saveWallet(){
 try{localStorage.setItem(walletKey,JSON.stringify({balance,owned:[...owned],active}));persistent=true}catch{persistent=false}
}
function redeem(id){
 let item=skins[id]
 if(!item)return false
 if(!owned.has(id)){
  if(balance<item.cost)return false
  balance-=item.cost;owned.add(id)
 }
 active=id;skin=item;saveWallet()
 return true
}
readWallet()
function portrait(node,item){
 let ctx=c,prev=skin
 c=node.getContext('2d');skin=item
 c.setTransform(1,0,0,1,0,0);c.clearRect(0,0,node.width,node.height)
 at(node.width/2,node.height*.9,node.height/186,()=>{
  oval('#18295530',0,0,45,7)
  avatar(true,0,0,0,0,0,0)
 })
 skin=prev;c=ctx
}
function shop(){
 home();readWallet()
 modal.className='closet'
 modal.innerHTML='<div class="bar"><h2>Shop skin</h2><b id="money"></b><button id="exit" aria-label="Đóng">×</button></div><div class="showcase"><canvas id="model" width="420" height="360"></canvas><div><h2 id="title"></h2><div id="price"></div><progress id="meter"></progress><small id="need"></small><button id="buy"></button></div></div><div id="rack"></div><small>Điểm mỗi lượt hoàn thành được cộng vào ví. Skin chỉ thay đổi ngoại hình. Ví và skin lưu trên trình duyệt này.</small>'
 let buttons=[],choice=active,confirming=false
 function select(id,confirm=false){
  choice=id;confirming=confirm
  let item=skins[id],have=owned.has(id),gap=item.cost-balance
  $('#money').textContent=fmt(balance)+' điểm'
  $('#title').textContent=item.name
  $('#price').textContent=have?'Đã sở hữu':fmt(item.cost)+' điểm'
  $('#meter').hidden=have
  $('#meter').max=item.cost||1;$('#meter').value=balance
  $('#need').textContent=!persistent?'Trình duyệt chưa cho lưu dữ liệu.':have?'':gap>0?'Còn thiếu '+fmt(gap)+' điểm':confirm?'Sau khi đổi còn '+fmt(-gap)+' điểm':'Đã đủ điểm'
  $('#buy').disabled=id===active||!have&&gap>0
  $('#buy').textContent=id===active?'Đang dùng':have?'Trang bị':gap>0?'Chưa đủ điểm':confirm?'Xác nhận đổi':'Đổi và dùng'
  portrait($('#model'),item)
  buttons.forEach((b,i)=>{
   b.setAttribute('aria-pressed',String(i===id))
   b.lastChild.textContent=i===active?'Đang dùng':owned.has(i)?'Đã có':fmt(skins[i].cost)+' điểm'
  })
 }
 for(let item of skins){
  let b=document.createElement('button')
  b.innerHTML='<canvas width="180" height="160"></canvas><b>'+item.name+'</b><small></small>'
  b.onclick=()=>{select(item.id);modal.scrollTop=0}
  $('#rack').append(b);buttons.push(b);portrait(b.firstChild,item)
 }
 $('#buy').onclick=()=>{
  let before=balance;readWallet()
  if(!owned.has(choice)&&(!confirming||before!==balance)){select(choice,true);return}
  redeem(choice);select(choice)
 }
 $('#exit').onclick=()=>modal.close()
 select(active);modal.showModal();modal.scrollTop=0
}
modal.onclose=()=>{if(!modal.open)modal.className=''}
$('#shop').onclick=shop
function head(){
 let {id,mid,dark,light,glow,tip}=skin
 for(let s of [-1,1]){
  let ear=s*36-4*bank+s*2*Math.sin(t*4+s)
  if(id===1||id===3){
   at(23*s,-106,1,()=>{
    c.rotate(s*.23)
    if(id===1){
     box(dark,-11,-47,22,59,11);box(light,-9,-45,18,53,9);box('#ffa4c8',-5,-39,10,40,5)
    }else{oval(dark,0,0,15);oval(mid,0,0,12);oval(tip,0,-3,8);oval(navy,0,-3,4)}
   })
  }else if(id===4){
   oval(navy,s*36,-84,11,16);oval(glow,s*37,-84,8,12)
  }else{
   poly(dark,s*37,-84,ear,-130,s*5,-104)
   poly(mid,s*33,-92,ear-s*3,-122,s*10,-103)
   poly(id?glow:'#aa4729',s*29,-98,ear-s*6,-115,s*19,-104)
  }
 }
 box(dark,-39,-108,78,51,22)
 box(shade(-106,-60,light,mid,dark),-36,-106,72,46,19)
 if(id===4){box(navy,-39,-117,78,56,23);box(shade(-115,-62,light,mid,dark),-36,-114,72,50,22)}
 if(id!==3&&id!==4)for(let s of [-1,1])poly(tip,s*37,-83,s*44,-69,s*35,-71,s*39,-64,s*10,-60,s*25,-70)
 if(id===6){
  poly('#fff4cf',-10,-103,0,-154,10,-103)
  for(let i=0;i<4;i++)limb('#ffc933',3,-3-i,-139+9*i,3+i,-144+9*i)
 }
 if(id===8){
  poly('#a55111',-28,-99,-34,-137,-14,-122,0,-147,14,-122,34,-137,28,-99)
  poly('#ffe04f',-26,-103,-30,-131,-13,-116,0,-140,13,-116,30,-131,26,-103)
  poly('#d82359',0,-129,7,-118,0,-108,-7,-118)
 }
 if(id===5)for(let s of [-1,1])poly('#ffe36b',12*s,-102,23*s,-130,43*s,-142,31*s,-124,24*s,-100)
 if(id===7)for(let s of [-1,1])poly(glow,29*s,-86,55*s,-113,48*s,-94,58*s,-97,35*s,-74)
 box(navy,-41,-94,82,12,5);box(glow,-40,-91,80,5,2);box(navy,-13,-96,26,16,5)
 poly(id?glow:'#ffd632',2,-95,-6,-87,0,-87,-2,-81,7,-90,2,-90)
}
function forwardRoll(r){
 let angle=2*Math.PI*r,parts=[]
 function project(y,z,draw){
  let depth=z*Math.cos(angle)-y*Math.sin(angle)
  parts.push({depth,y:y*Math.cos(angle)+z*Math.sin(angle),draw})
 }
 project(0,0,()=>{oval(navy,0,0,31,29);oval(skin.mid,0,0,28,26)})
 project(-15,3,()=>{
  c.scale(1,Math.cos(angle))
  at(0,54,.65,head)
 })
 project(-4,-19,()=>box(skin.scarf,-24,-6,48,12,6))
 project(12,-18,()=>{
  limb(skin.mid,15,-12,-3,-2,7,16,6,24,0)
  limb(skin.tip,11,17,5,24,0)
 })
 project(20,8,()=>{for(let s of [-1,1]){
  box(navy,s*12-10,-12,20,24,8)
  box('#fff4d3',s*12-8,-10,16,19,6)
  for(let i=-1;i<=1;i++)box(skin.dark,s*12-6,i*5,12,2,1)
 }})
 parts.sort((a,b)=>b.depth-a.depth)
 for(let p of parts)at(0,-34+p.y,135/(135+p.depth),p.draw)
}

function fur(){
 let wave=Math.sin(t*4.1+stride*.16),bend=Math.sin(t*5.5-.6)
 let tip=14*wave+18*bank+10*jump
 at(0,-31,1,()=>{
  c.rotate(.14*wave+.23*bank)
  c.beginPath();c.moveTo(-6,0)
  c.bezierCurveTo(17,20,47,6+tip,60,-27+tip)
  c.bezierCurveTo(29,-38+tip,19,-17+8*bend,-6,-11)
  c.closePath();c.fillStyle=shade(-30+tip,9,skin.light,skin.mid,skin.dark);c.fill()
  c.clip()
  poly(skin.tip,29,-45+tip,68,-41+tip,68,23+tip,40,0+tip,36,-12+tip,43,-10+tip)
 })
 let edge=[],hem=[]
 for(let i=0;i<=14;i++){
  let r=i/14,px=-15-51*r,py=-59+r*18+7*r*Math.sin(t*10-r*5)+bank*8*r
  edge.push(px,py-8+r*3);hem.unshift(px,py+8-r*3)
 }
 poly(shade(-67,-34,skin.scarf,skin.dark),...edge,-71,edge[29]+12,...hem)
 box(shade(-67,-49,skin.scarf,skin.dark),-28,-68,56,18,8)
}
function fox(){
 let idle=state==='home',air=4*jump*(1-jump),phase=stride,run=idle?0:Math.sin(phase)
 let squash=Math.sin(Math.PI*landing/.17)
 let dy=idle?Math.sin(t*3)*1.7:-5*run*run+4*squash
 let progress=roll>0?1-roll/ROLL:0
 let depth=1.65*Math.sin(Math.PI*progress)**2+.38*air
 let scale=k(depth),radius=u*(.32-.09*air+.013*run*run)*scale
 let px=X(x,depth),py=Y(depth)
 oval('#28215128',px,py,radius*1.23,radius*.24)
 oval('#28215135',px,py,radius,radius*.16)
 at(px,py-air*u*scale,idle?u/112:scale*u/142,()=>{
  if(roll>0){
   let fold=Math.min(1,progress*7,(1-progress)*7)
   if(fold<1){
    c.save();c.globalAlpha=1-fold
    c.scale(1-.18*fold,1-.5*fold)
    avatar(false,0,phase,run,0,0)
    c.restore()
   }
   c.globalAlpha=fold
   forwardRoll(progress)
   return
  }
  avatar(idle,air,phase,run,squash,dy)
 })
}
function avatar(idle,air,phase,run,squash,dy){
  legs(phase,dy,false,air,idle)
  c.translate(0,dy-28)
  c.rotate(.22*bank+.045*run+flash*.32*Math.sin(flash*22))
  c.scale(1+squash*.07,1-squash*.12+air*.04)
  c.translate(0,28)
  arms(phase,false,air,idle)
  box(navy,-24,-62,48,40,17);box(shade(-59,-28,skin.glow,navy),-21,-60,42,30,14)
  fur()
  c.translate(0,-65);c.rotate(-.04*run+.045*Math.sin(t*2));c.translate(0,65)
  head()
}
class Queue{
 constructor(){this.a=[];this.head=0}
 push(item){this.a.push(item)}
 removeBefore(limit){
 while(this.head<this.a.length&&this.a[this.head].z<limit)this.head++
 if(this.head>=64){this.a=this.a.slice(this.head);this.head=0}
 }
}
let q
function random(){seed=(Math.imul(1664525,seed)+1013904223)>>>0;return seed/4294967296}
function generate(){
 while(next<d+115){
 let lanes=[-1,0,1],options=lanes.filter(l=>Math.abs(l-route)<=1)
 route=options[Math.floor(random()*options.length)]
 if(count===0)route=-1
 if(count===1)route=0
 for(let i=3;i>=1;i--)q.push({z:next-i*2.6,l:route,type:0})
 for(let l of lanes)if(l!==route){
 let type=count===0?(l===0?1:4):count===1?2:1+Math.floor(random()*4)
 q.push({z:next,l,type})
 }
 count++;next+=Math.max(15,21-count*.22)
 }
}
function reset(){
 sparks.length=0;stride=landing=bank=lastX=0
 mistakes=proximity=flash=grace=catchTime=cause=guardLane=0;
 seed=code;q=new Queue();d=x=lane=jump=roll=coins=route=count=0;next=25
 for(let z=3;z<15;z+=2.8)q.push({l:0,z,type:0})
 generate()
}
reset()
function drawItem(o){
 if(o.got&&o.type!==4)return
 let z=o.z-d;if(o.type===4){train(o.l,z,o.z,o.passed);return}if(z< -4)return
 at(X(o.l,z),Y(z),u*k(z)/100,()=>{
 oval('#29245844',0,0,o.type?43:14,5)
 if(!o.type){
 c.translate(0,-36+Math.sin(t*4+o.z)*3)
 let spin=Math.cos(t*4.8+o.z*.16)
 oval('#d47711',0,-1,5+13*Math.abs(spin),18)
 c.scale(.14+.86*Math.abs(spin),1)
 oval('#c46b11',0,1,18,19);oval('#ffeb53',0,-1,17,18);oval('#ff9910',0,-1,13,14);oval('#ffc522',0,1,12,12);poly('#fff7a1',0,-11,4,-4,10,-1,4,2,0,10,-4,2,-10,-1,-4,-4)
 }else if(o.type===3){
 box(navy,-44,-138,88,138,9);box(shade(-134,-11,'#9871e6','#54368c'),-40,-134,80,123,6);box('#433681',-33,-123,66,97,5)
 for(let s of [-1,1])at(0,-76,1,()=>{c.rotate(s*.78);box('#ff7470',-6,-36,12,72,4)})
 }else{
 let low=o.type===1,y=low?-46:-116
 for(let s of [-1,1])box(navy,s*37-5,y,10,-y,3)
 box(navy,-48,y,96,44,6);box(low?shade(y,y+40,'#ff8151','#de3226'):shade(y,y+40,'#16bad5','#0057a7'),-44,y+4,88,35,3)
 for(let i of [-26,0,26])at(i,y+22,1,()=>{if(!low)c.rotate(Math.PI);poly('white',-11,10,-11,-2,0,-12,11,-2,11,10,0,0)})
 }
 })
}
const points=()=>Math.floor(d)+coins*10
function tick(dt){
 d+=dt*Math.min(24,11+d*.012)
 x+=Math.sign(lane-x)*Math.min(Math.abs(lane-x),dt*10)
 let wasUp=jump||roll
 jump=Math.max(0,jump-dt/.78);roll=Math.max(0,roll-dt)
 if(wasUp&&!jump&&!roll){landing=.17;puff(x)}
 motion(dt)
 generate();q.removeBefore(d-12)
 for(let i=q.head;i<q.a.length;i++){
 let o=q.a[i],z=o.z-d
 if(z>1)break
 if(o.type===4)z=trainDepth(z)
 if(o.got||z<(o.type===4?-7:-.65)||Math.abs(o.l-x)>.52)continue
 if(!o.type){o.got=true;puff(o.l,true);coins++;continue}
 if(z>.65||d<grace)continue
 if(o.type===1&&4*jump*(1-jump)>.42||o.type<=2&&roll>0){if(z<=0)o.got=true;continue}
 hit(o.type);if(o.type===4)o.passed=d;o.got=true;break
 }
 let label=points()+' điểm · '+coins+' xu'
 if(hud.textContent!==label)hud.textContent=label
 let distance=['12 m','8 m','4 m','0 m'][mistakes]
 if(pursuit.textContent!==distance){pursuit.textContent=distance; pursuit.style.color=mistakes>=2?'#d42535':navy}
}
const hud=$('#score'),pursuit=$('#gap')
function screen(mode){
 state=mode
 for(let s of ['#best','#logo','footer','#help','#share','#shop'])$(s).hidden=mode!=='home'
 $('#chase').hidden=$('#score').hidden=$('#pause').hidden=mode==='home'
 resize()
}
function start(){modal.close();reset();screen('run')}
function popup(title,body,actions){
 modal.className=""
 modal.innerHTML='<h2>'+title+'</h2>'+body
 for(let [label,action] of actions){let b=document.createElement('button');b.textContent=label;b.onclick=action;modal.append(b)}
 modal.showModal()
}
function home(){modal.close();reset();screen('home')}
function resume(){modal.close();state='run'}
function pause(){
 if(state!=='run')return
 state='pause';popup('Tạm dừng','<p>'+points()+' điểm</p>',[['Tiếp tục',resume],['Chơi lại',start],['Về trang chính',home]])
}
function finish(type){
 if(state==='end')return
 readWallet();balance+=points();saveWallet()
 state='end'
 let high=points()>best
 best=Math.max(best,points());$('strong').textContent=best
 try{localStorage.skyzip=best}catch{}
 popup(high?'Bị bắt · Kỷ lục mới!':'Bảo vệ đã bắt kịp!','<h1>'+points()+' điểm</h1><p>Ví sau lượt này · <b>'+fmt(balance)+' điểm</b></p><p>'+Math.floor(d)+' m · '+coins+' xu · Kỷ lục '+best+'</p><p>'+['','Lăn hoặc nhảy qua rào đỏ.','Lăn dưới cổng xanh hoặc đổi làn.','Đổi làn để tránh tàu và thùng tím.','Đổi làn để tránh cả đoàn tàu.'][type]+'</p>',[['Chơi lại',start],['Shop skin',shop],['Chia sẻ điểm',share],['Về trang chính',home]])
}
async function share(e){
 let url=location.href.split('#')[0]+'#'+code
 let msg=state==='end'?'Mình đạt '+points()+' điểm trong SkyZip. Thử vượt kỷ lục nhé! '+url:url
 try{await navigator.clipboard.writeText(msg);let b=e.currentTarget||e.target.closest('button');let old=b.innerHTML;b.textContent='Đã sao chép!';setTimeout(()=>b.innerHTML=old,1600)}catch{prompt('Sao chép để gửi bạn bè',msg)}
}
$('#start').onclick=start;$('#share').onclick=share;$('#pause').onclick=pause
$('#help').onclick=()=>popup('Cách chơi','<p>Dùng phím mũi tên, WASD hoặc vuốt theo hướng muốn di chuyển.</p><p>← → Đổi làn tránh tàu và thùng tím<br>↑ Nhảy qua rào đỏ<br>↓ Lăn qua rào đỏ hoặc dưới cổng xanh</p><p>Bảo vệ bắt đầu cách bạn 12 m. Mỗi lần va chạm, khoảng cách giảm 4 m. Lần thứ ba bạn bị bắt.</p><p>1 m = 1 điểm · 1 xu = 10 điểm<br>P để tạm dừng</p><p>Chia sẻ link để thi trên cùng đường chạy #'+code+'. Mỗi máy lưu kỷ lục riêng.</p><details><summary>Cấu trúc dữ liệu và giải thuật</summary><p>Queue lưu vật thể theo khoảng cách. Vật thể gần nhất đi qua trước. Tăng chỉ số đầu giúp loại bỏ trong O(1) trung bình.</p><p>Mỗi hàng chọn một làn trống từ làn an toàn trước đó hoặc làn kế bên. Bộ sinh số giả ngẫu nhiên dùng mã trong link để lặp lại cùng đường đua.</p><p>Quét từ đầu hàng đợi và dừng khi vật thể cách hơn 1 m. Chỉ kiểm tra làn và tư thế với các vật thể ở gần.</p></details>',[['Đóng',()=>modal.close()]])
modal.oncancel=e=>{e.preventDefault();if(state==='pause')resume();else home()}
function act(a){
 if(state!=='run')return
 if(a==='left'||a==='right'){
  const target=Math.max(-1,Math.min(1,lane+(a==='left'?-1:1)))
  if(roll>0&&target!==lane){
   roll=0
   x=target
  }
  lane=target
 }
 if(a==='up'&&(roll>0||!jump)){
  roll=0
  jump=1
 }
 if(a==='down'&&roll<.12){jump=0;roll=ROLL}
}
onkeydown=e=>{
 if(e.repeat)return
 let a=e.key.toLowerCase().replace('arrow','')
 if(a==='p'||a==='escape'&&!modal.open){if(state==='pause')resume();else pause();return}
 if(modal.open)return
 if(a===' '){e.preventDefault();if(state==='home')start();else act('up');return}
 act(({a:'left',d:'right',s:'down',w:'up'})[a]||a)
}
let finger
onpointerdown=e=>{
 if(state==='run')finger={id:e.pointerId,x:e.clientX,y:e.clientY,rolling:false}
}
window.addEventListener('pointermove',e=>{
 if(!finger||finger.id!==e.pointerId)return
 let dx=e.clientX-finger.x,dy=e.clientY-finger.y
 if(finger.rolling){
  if(!roll){finger=null;return}
  if(dy>0){finger.y=e.clientY;dy=0}
 }
 if(Math.max(Math.abs(dx),Math.abs(dy))<=12)return
 const direction=Math.abs(dx)>Math.abs(dy)?dx>0?'right':'left':dy>0?'down':'up'
 act(direction)
 finger=direction==='down'?{id:e.pointerId,x:e.clientX,y:e.clientY,rolling:true}:null
},{passive:true})
onpointerup=onpointercancel=()=>finger=null
document.onvisibilitychange=()=>{if(document.hidden)pause()}
function frame(now){
 let dt=Math.min(.08,(now-last)/1000);last=now;let elapsed=dt
 if(state==='run'||state==='home')t+=dt
 while(state==='run'&&dt>0){let step=Math.min(dt,1/100);tick(step);dt-=step}
 if(state==='run'||state==='caught')chase(Math.min(.08,elapsed))
 backdrop();road();trees()
 let haze=shade(H-u*.5,H+u*.75,'#deefff00','#deefff00')
 haze.addColorStop(.4,'#deefff37')
 box(haze,0,H-u*.5,w,u*1.25)
 let drawn=false
 for(let i=q.a.length-1;i>=q.head;i--){
 let o=q.a[i];if(!drawn&&o.z<d&&o.type!==4){fox();drawn=true}
 drawItem(o)
 }
 if(!drawn)fox()
 particles();guard()
 if(flash>0)box('rgba(255,54,40,'+flash*.6+')',0,0,w,h)
 requestAnimationFrame(frame)
}
requestAnimationFrame(frame)
