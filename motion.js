// Whiteboard coordinates are stored in the canvas's native resolution.
const canvas=$('canvas'), ctx=canvas.getContext('2d')
const strokes=[]
let stroke, pen='#3158ce'
function draw(){
  ctx.clearRect(0,0,canvas.width,canvas.height)
  ctx.lineWidth=7
  ctx.lineJoin=ctx.lineCap='round'
  for(const {color,points} of strokes){
    ctx.strokeStyle=color
    ctx.beginPath()
    ctx.moveTo(...points[0])
    ctx.lineTo(points[0][0]+0.1,points[0][1])
    for(const point of points)ctx.lineTo(...point)
    ctx.stroke()
  }
  $('#undo').disabled=$('#erase').disabled=!strokes.length
}
function mark(e){
  if(!stroke||stroke.pointer!==e.pointerId)return
  const box=canvas.getBoundingClientRect()
  stroke.points.push([(e.clientX-box.left)*canvas.width/box.width,(e.clientY-box.top)*canvas.height/box.height])
  draw()
}
canvas.onpointerdown=e=>{
  if(!e.isPrimary||e.button!==0)return
  canvas.setPointerCapture(e.pointerId)
  stroke={pointer:e.pointerId,color:pen,points:[]}
  strokes.push(stroke)
  mark(e)
}
canvas.onpointermove=mark
canvas.onlostpointercapture=()=>{stroke=null}
$('#undo').onclick=()=>{strokes.pop();draw()}
$('#erase').onclick=()=>{strokes.length=0;draw()}
draw()
all('[data-pen]').forEach(b=>b.onclick=()=>{
  pen=b.dataset.pen
  all('[data-pen]').forEach(x=>x.setAttribute('aria-pressed',x===b))
})
$('#ask').onclick=()=>{
  const quiz=$('#quiz')
  quiz.hidden=!quiz.hidden
  $('#ask').setAttribute('aria-expanded',!quiz.hidden)
  $('#ask').textContent=quiz.hidden?'Mở câu hỏi':'Đóng câu hỏi'
  if(!quiz.hidden)enter(quiz)
}
all('#quiz button').forEach((b,i)=>b.onclick=()=>{
  $('#quiz p').textContent=i===0?'Đúng rồi! 3² + 4² = 5².':'Thử lại nhé. Cạnh huyền bằng √(9 + 16).'
})
const phases=[
 ['Trước giờ học','Mở giáo án trên máy tính, chọn tài liệu và chuẩn bị câu hỏi cho cả lớp.','school.jpg'],
 ['Trong giờ học','Viết lên bảng trắng, mời học sinh trả lời trên thiết bị và cùng xem lại cách giải.','student.jpg'],
 ['Sau giờ học','Xem lại kết quả, tìm câu hỏi nhiều em còn vướng và trao đổi với tổ chuyên môn.','staff.jpg']
]
$('.phases').innerHTML=phases.map(([name,description],i)=>`<button aria-pressed="${i===1}">${name}<p>${description}</p></button>`).join('')
all('.phases button').forEach((b,i)=>b.onclick=()=>{
  all('.phases button').forEach(x=>x.setAttribute('aria-pressed',x===b))
  const img=$('#lesson img')
  img.src=phases[i][2]
  img.alt=phases[i][1]
  enter(img)
})
const models=['Giáo vụ xếp thời khóa biểu theo khối. Giáo viên mở bài trên bảng tương tác và theo dõi phản hồi của từng lớp.','Sắp lịch theo ca và phòng học. Phân công giáo viên phụ trách, chia sẻ tài liệu và theo dõi chuyên cần theo lớp.','Bắt đầu với một cơ sở thí điểm, thống nhất cách quản lý lớp và tập huấn giáo viên trước khi mở rộng.']
all('#types button').forEach((b,i)=>b.onclick=()=>{
  all('#types button').forEach(x=>x.setAttribute('aria-pressed',x===b))
  $('#audience p').textContent=models[i]
  enter($('#audience p'))
})
const reduced=matchMedia('(prefers-reduced-motion: reduce)')
function enter(el,delay=0){
  if(reduced.matches||!el.animate)return
  el.animate([{opacity:.24,transform:'translateY(20px)'},{opacity:1,transform:'translateY(0)'}],{duration:520,delay,easing:'cubic-bezier(.2,.75,.2,1)',fill:'backwards'})
}
$('#types button').click()
const observer=new IntersectionObserver(records=>{
  for(const {target,isIntersecting} of records){
    if(!isIntersecting)continue
    enter(target,Number(target.dataset.delay||0))
    if(target.matches('.ratings>div')&&!reduced.matches){
      const star=target.querySelector('.stars')
      star.animate([{clipPath:'inset(0 100% 0 0)'},{clipPath:'inset(0)'}],{duration:820,easing:'ease-out'})
    }
    observer.unobserve(target)
  }
},{threshold:.12})
let lastStep=-1
function intro(){
  lastStep=-1
  observer.disconnect()
  all('.hero>div:first-child>*').forEach((el,i)=>enter(el,i*75))
  for(const group of ['#logos span','.triptych a','.ratings>div','details','#ai>div','#comments figure','#community>div','#lesson>div','#audience h2','section.sky h2']){
    all(group).forEach((el,i)=>{
      el.dataset.delay=i*65
      observer.observe(el)
    })
  }
  update()
}
function update(){
  const y=scrollY, height=innerHeight
  $('#reading').style.transform='scaleX('+y/Math.max(1,document.documentElement.scrollHeight-height)+')'
  if(reduced.matches)return
  $('.scene').style.transform=current?'translateY('+Math.min(85,y*.14)+'px)':'scale('+(1+Math.min(.045,y*.00008))+')'
  const area=$('#features').getBoundingClientRect()
  if(area.height>height*1.8&&innerWidth>900&&height>=700){
    const ratio=Math.max(0,Math.min(1,-area.top/(area.height-height)))
    const step=Math.min(3,Math.floor(ratio*4))
    $('.stage').style.setProperty('--progress',ratio)
    if(step!==lastStep&&area.top<height*.25&&area.bottom>height*.75){
      lastStep=step
      if(step!==selected)demo(step)
    }
  }
  if(current){
    const board=$('.device')
    const top=board.getBoundingClientRect().top
    const progress=Math.min(1,Math.max(0,(height-top)/(height*.65)))
    $('.drawing svg path').style.strokeDashoffset=(1-progress)*1200
    board.style.transform='perspective(1150px) rotateX('+((1-progress)*12)+'deg) scale('+(.92+.08*progress)+')'
  }
}
let frame
function schedule(){
  if(frame)return
  frame=requestAnimationFrame(()=>{frame=null;update()})
}
addEventListener('scroll',schedule,{passive:true})
addEventListener('resize',schedule)
addEventListener('paintmode',intro)
addEventListener('stepchange',()=>enter($('.panel')))
addEventListener('quoteturn',()=>enter($('figure')))
reduced.addEventListener('change',()=>{
  $('.scene').style.transform=$('.device').style.transform=''
  $('.drawing svg path').style.strokeDashoffset=0
  update()
})
intro()

const examples=[
  'Ví dụ · Một chiếc thang dài 5 m đặt cách chân tường 3 m. Đầu thang chạm tường ở độ cao bao nhiêu?',
  'Ví dụ · Vẽ tam giác vuông tạo bởi thang, mặt đất và tường. Xác định cạnh huyền trước khi áp dụng định lý Pythagore.'
]
all('#prompt button').forEach((button,i)=>button.onclick=()=>{
  all('#prompt button').forEach(b=>b.setAttribute('aria-pressed',b===button))
  $('#prompt p').textContent=examples[i]
  enter($('#prompt p'))
})
$('#prompt button').click()

