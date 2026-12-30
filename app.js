const $ = s => document.querySelector(s)
const all = s => [...document.querySelectorAll(s)]
const icon = (name,size=20) => `<svg aria-hidden="true" width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${icons[name]}</svg>`
const students = ['Minh Anh','Gia Bảo','Khánh Linh']
const modes = [{
  pill:'Dành cho giáo viên và trung tâm',
  title:['Ít việc quản lý,','thêm giờ giảng dạy.'],
  lead:'Quản lý lịch dạy, điểm danh, học phí và kết nối với phụ huynh trên cùng một ứng dụng.',
  heading:'Mọi thứ bạn cần cho lớp học',
  cta:'Bắt đầu miễn phí',url:'register',
  demo:'Lớp Toán 8A',
  intro:'Chọn một việc bạn thường làm trong ngày và thử ngay với danh sách lớp mẫu.',
  end:'Sẵn sàng tạo lớp học đầu tiên?',
  features:[
    ['clipboard-check','Điểm danh','Ghi nhận học sinh có mặt và xem lại lịch sử từng buổi.','Ai có mặt hôm nay?',students,'Điểm danh','Có mặt','học sinh có mặt'],
    ['calendar-days','Lịch học','Sắp xếp các buổi học và chia sẻ lịch với cả lớp.','Chọn buổi học cho tuần tới',['Thứ Hai · 17:00','Thứ Tư · 17:00','Chủ nhật · 09:00'],'Thêm buổi','Đã chọn','buổi đã chọn'],
    ['wallet','Học phí','Theo dõi khoản đã thu và nhắc phụ huynh khi đến hạn.','Học phí tháng này · 500.000 đ/em',students,'Ghi nhận','Đã thu','học sinh đã đóng'],
    ['message-circle-heart','Kết nối phụ huynh','Chia sẻ lịch học, chuyên cần và học phí qua đường dẫn riêng.','Chọn nội dung trên trang phụ huynh',['Lịch tuần này','Số buổi có mặt','Học phí tháng này'],'Hiển thị','Đang hiện','mục hiển thị']
  ],
  faq:[
    ['Klassi phù hợp với ai?','Giáo viên dạy thêm, gia sư và trung tâm nhỏ có thể quản lý từng lớp với Klassi. Nếu bạn cần điều phối nhiều khối lớp và phân quyền toàn trường, hãy xem Klassi Enterprise.'],
    ['Phụ huynh có cần tạo tài khoản không?','Không. Giáo viên có thể chia sẻ đường dẫn riêng để phụ huynh xem lịch, học phí và tình hình đi học của con.'],
    ['Tôi có thể dùng Klassi trên điện thoại không?','Có. Mở Klassi trong trình duyệt điện thoại và lưu vào màn hình chính để truy cập nhanh.'],
    ['Làm sao để bắt đầu?','Chọn “Bắt đầu miễn phí”, đăng ký tài khoản giáo viên, tạo lớp đầu tiên rồi thêm học sinh và lịch học.']
  ]
},{
  pill:'Klassi Enterprise · Dành cho nhà trường',
  title:['Một bảng trắng,','cả lớp cùng học.'],
  lead:'Giảng bài trên bảng tương tác, nhận câu trả lời từ từng học sinh và theo dõi hoạt động dạy học toàn trường.',
  heading:'Từ phòng giáo vụ đến từng lớp học',
  cta:'Liên hệ tư vấn',url:'contact#contact-name',
  demo:'Một ngày ở trường',
  intro:'Thử sắp lịch và phân công giáo viên, sau đó chuyển sang góc nhìn lớp học để mở một câu hỏi tương tác.',
  end:'Tư vấn triển khai Klassi Enterprise',
  features:[
    ['calendar-days','Thời khóa biểu','Điều phối lịch dạy theo khối, lớp và phòng học.','Thứ Hai · Phòng 201',['Tiết 1 · Toán 8A','Tiết 2 · Lý 8B','Tiết 3 · Hóa 8C'],'Xếp lịch','Đã xếp','tiết đã xếp'],
    ['users-round','Phân công','Gắn giáo viên với lớp phụ trách và vai trò phù hợp.','Phân công giáo viên chủ nhiệm',['Cô An · 8A','Thầy Nam · 8B','Cô Hà · 8C'],'Phân công','Đã giao','lớp có giáo viên'],
    ['presentation','Bảng tương tác','Đưa câu hỏi lên bảng và nhận câu trả lời từ học sinh.','Tam giác vuông có hai cạnh góc vuông dài 3 và 4 cm. Cạnh huyền dài bao nhiêu?',['5 cm','6 cm','7 cm'],'Trả lời','Đã chọn',null],
    ['chart-no-axes-combined','Báo cáo','Tổng hợp tình hình chuyên cần của các lớp theo khối.','Chọn lớp để tính tỉ lệ đi học',['8A · 28/30','8B · 27/30','8C · 30/30'],'Thêm lớp','Đã chọn','lớp']
  ],
  faq:[
    ['Enterprise khác Klassi như thế nào?','Klassi tập trung vào công việc của giáo viên và trung tâm nhỏ. Enterprise hướng đến quản trị theo trường, kết nối giáo vụ, ban giám hiệu, giáo viên và học sinh.'],
    ['Cần chuẩn bị gì trước khi triển khai?','Hãy tổng hợp số lớp, số giáo viên, thiết bị trong phòng học và nhu cầu phân quyền để trao đổi với đội ngũ Klassi.'],
    ['Có thể xem thử trước khi triển khai không?','Bạn có thể thử các tình huống mẫu ngay trên trang này. Để trao đổi về bản trình diễn theo nhu cầu của trường, chọn “Liên hệ tư vấn”.'],
    ['Chi phí được tính như thế nào?','Hãy gửi quy mô trường và phạm vi triển khai qua trang liên hệ của Klassi để nhận tư vấn chi phí.']
  ]
}]
let current, selected
const state = modes.map(m=>m.features.map(()=>new Set()))
function demo(index){
  selected=index
  $('.stage').dataset.step=index
  window.dispatchEvent(new Event('stepchange'))
  const [symbol,name,,question,items,action,done,unit]=modes[current].features[index]
  const set=state[current][index]
  $('#intro').textContent=modes[current].features[index][2]
  all('#tabs button').forEach((b,i)=>b.setAttribute('aria-pressed',i===index))
  $('#label').textContent=name
  $('.panel h3').textContent=question
  $('#rows').innerHTML=items.map(item=>`<div class="row"><span>${item}</span><button></button></div>`).join('')
  function refresh(){
    all('.row button').forEach((b,i)=>{
      b.setAttribute('aria-pressed',set.has(i))
      b.innerHTML=set.has(i)?icon('check',16)+done:action
      b.setAttribute('aria-label',b.textContent+' '+items[i])
    })
    let result=set.size+'/3 '+unit
    if(!unit) result=!set.size?'Chọn một đáp án':set.has(0)?'Chính xác! 3² + 4² = 25 = 5².':'Thử lại nhé. Hãy tính căn bậc hai của 3² + 4².'
    if(symbol==='chart-no-axes-combined' && set.size) result+=' · Chuyên cần '+(100*[...set].reduce((n,i)=>n+[28,27,30][i],0)/(30*set.size)).toFixed(1)+'%'
    $('#result').textContent=result
  }
  all('.row button').forEach((b,i)=>b.onclick=()=>{
    if(!unit)set.clear()
    set.has(i)?set.delete(i):set.add(i)
    refresh()
  })
  refresh()
}
function render(id){
  current=id
  social(id)
  const m=modes[id]
  document.body.classList.toggle('enterprise',!!id)
  document.title=id?'Klassi Enterprise • Giải pháp cho trường học':'Klassi • Quản lý lớp học'
  all('[data-mode]').forEach((b,i)=>{
    b.setAttribute('aria-pressed',id===i)
    b.onclick=()=>{if(location.protocol!=='file:')history.replaceState(null,'',location.pathname+(i?'?enterprise':''));render(i);window.scrollTo({top:0,behavior:"instant"})}
  })
  $('#pill').innerHTML=icon(id?'school':'graduation-cap',17)+m.pill
  $('h1').innerHTML=m.title[0]+'<br><em>'+m.title[1]+'</em>'
  $('#lead').textContent=m.lead
  all('.cta').forEach(a=>{
    a.href='https://klassi.vn/'+m.url
    a.target=id?'_blank':'_self'
    a.rel='noopener'
    a.innerHTML=m.cta+icon('arrow-right')
  })
  $('.secondary').href=id?'#board':'#demo'
  $('.secondary').innerHTML=icon('circle-play',20)+(id?'Thử bảng trắng':'Xem demo')
  $('nav a:nth-child(2)').href=id?'#solutions':'#features'
  $('.bar .cta').textContent=id?'Tư vấn':'Bắt đầu'
  $('.guide small').textContent=id?'Klassi Enterprise / Bản dùng thử':'Khám phá Klassi'
  $('#demo h2').textContent=id?'Một ngày ở trường':'Thử quản lý lớp Toán 8A'
  const times=id?['07:00','07:30','09:15','16:30']:['01','02','03','04']
  $('#tabs').innerHTML=m.features.map(([s,n],i)=>`<button><span>${times[i]}</span>${icon(s,20)}${n}${icon('arrow-right',18)}</button>`).join('')
  all('#tabs button').forEach((b,i)=>b.onclick=()=>demo(i))
  demo(0)
  window.dispatchEvent(new Event('modechange'))
  $('#questions').innerHTML=m.faq.map(([q,a])=>`<details><summary>${q}${icon('chevron-down')}</summary><p>${a}</p></details>`).join('')
  $('#end').textContent=m.end
  window.dispatchEvent(new Event('paintmode'))
}
$('nav').append($('.login').cloneNode(true))
const menu = open=>{
  $('nav').classList.toggle('open',open)
  $('#menu').innerHTML=icon(open?'x':'menu',24)
  $('#menu').setAttribute('aria-expanded',open)
}
document.addEventListener('click',e=>menu(!!e.target.closest('#menu')&&!$('nav').classList.contains('open')))
document.addEventListener('keydown',e=>{if(e.key==='Escape')menu(false)})
menu(false)
render(Number(location.search==='?enterprise'))

function social(id){
  const hero=$('.hero img')
  hero.src=id?'board.jpg':'desk.jpg'
  $('#desk').textContent=id?'Klassi Enterprise  /  Giáo vụ':'Klassi  /  Lớp học của tôi'
  $('#ai').hidden=!!id
  $('.bar .login').textContent='Đăng nhập'
  hero.alt=id?'Giáo viên sử dụng máy tính bảng trong tiết hình học':''
  const names=id?['Nam Khê School','École Vân An','Tân Minh Academy','Westpine']:['Mầm Nắng','Lumi English','Toán Hoa Ban','Cánh Diều Xanh']
  $('#logos').innerHTML=names.map((n,i)=>`<span>${icon(['school','book-open','graduation-cap','sparkles'][i],32)}${n}</span>`).join('')
  $('#reviews h2').textContent=id?'Đánh giá từ các bộ phận trong trường':'Đánh giá từ người dùng'
  const groups=id?['Ban giám hiệu','Phòng giáo vụ','Giáo viên']:['Giáo viên','Phụ huynh','Học sinh']
  $('.ratings').innerHTML=groups.map((name,i)=>{
    const score=(id?[4.7,4.9,4.8]:[4.9,4.8,4.7])[i]
    return `<div><strong>${score.toFixed(1).replace('.',',')}<sub>/5</sub></strong><div class="stars" aria-hidden="true" style="--score:${score*20}%">★★★★★</div>${name}</div>`
  }).join('')
  const quotes=id?[
    ['Trước cuộc họp đầu tuần, tôi chọn các lớp trong cùng một khối để xem tình hình chuyên cần. Chỗ nào cần trao đổi thêm với giáo viên chủ nhiệm là thấy ngay.','Nguyễn Thu Hà','Phó hiệu trưởng'],
    ['Khi đổi một tiết học, tôi cần biết lớp nào dùng phòng và ai phụ trách. Xem được cả hai trên cùng lịch giúp tôi bớt phải gọi lại từng tổ.','Trần Minh Khoa','Cán bộ giáo vụ'],
    ['Tôi cho cả lớp trả lời một câu hỏi ngay trên bảng. Nếu nhiều em cùng chọn sai, tôi dừng lại và giải thêm một ví dụ.','Lê Kim Ngân','Giáo viên Toán']
  ]:[
    ['Cuối tháng, tôi từng phải dò từng dòng trong sổ điểm danh để tính học phí. Giờ tôi mở lớp lên là biết mỗi em đã học bao nhiêu buổi.','Phạm Mai Anh','Giáo viên tiếng Anh'],
    ['Tôi lưu đường dẫn của lớp ngay trên điện thoại. Trước khi đón con, tôi mở ra xem giờ tan học mà không cần tìm lại tin nhắn.','Hoàng Minh Đức','Phụ huynh'],
    ['Em thích nhất là có thể mở lại tài liệu của buổi học trước. Hôm nào nghỉ ốm, em vẫn biết mình cần ôn phần nào.','Lâm Hà My','Học sinh lớp 8']
  ]
  $('#comments h2').textContent=id?'Góc nhìn từ nhà trường':'Chuyện kể từ lớp học'
  const quoteBox=$('#comments blockquote')
  quoteBox.replaceChildren()
  const stories=quotes.map(([text])=>{
    const story=document.createElement('span')
    story.textContent='“'+text+'”'
    if(id)quoteBox.append(story)
    return story
  })
  let pos=0
  function slide(step){
    pos=(pos+step+quotes.length)%quotes.length
    if(step)window.dispatchEvent(new Event('quoteturn'))
    const [quote,name,role]=quotes[pos]
    if(id){
      stories.forEach((story,index)=>story.setAttribute('aria-hidden',String(index!==pos)))
    }else quoteBox.textContent='“'+quote+'”'
    $('figcaption').innerHTML=`<b>${name.split(' ').slice(-2).map(n=>n[0]).join('')}</b><div><strong>${name}</strong><br>${role}</div>`
    $('.controls span').textContent=(pos+1)+' / '+quotes.length
  }
  all('.controls button').forEach((b,i)=>{
    b.innerHTML=icon('arrow-right')
    b.onclick=()=>slide(i?1:-1)
  })
  slide(0)
  $('#community h2').textContent=id?'Kết nối cùng các nhà quản lý giáo dục':'Tham gia cộng đồng giáo viên Klassi'
  $('#community p').textContent=id?'Trao đổi kinh nghiệm triển khai lớp học số và tổ chức hoạt động dạy học tại trường. Liên hệ Klassi để nhận thông tin tham gia.':'Chia sẻ cách tổ chức lớp, tìm ý tưởng cho tiết học tiếp theo và học hỏi từ đồng nghiệp. Liên hệ Klassi để nhận thông tin tham gia.'
  const topics=id?['Quản trị trường học','Tổ chức tập huấn giáo viên','Ứng dụng bảng tương tác']:['Mẹo quản lý lớp học','Ý tưởng bài giảng','Kết nối với phụ huynh']
  $('aside').innerHTML=topics.map((t,i)=>`<div>${icon(['school','book-open','users-round'][i],24)}${t}</div>`).join('')
}
