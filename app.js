(() => {
const $=(s,r=document)=>r.querySelector(s), $$=(s,r=document)=>[...r.querySelectorAll(s)];
const calm=matchMedia('(prefers-reduced-motion: reduce)').matches; document.documentElement.classList.add('js');
const toast=$('.toast'); let tt; const say=m=>{toast.textContent=m;toast.classList.add('show');clearTimeout(tt);tt=setTimeout(()=>toast.classList.remove('show'),2200)};

// ---------- home: glass panes ----------
const scr=$('.screen');
if(scr){const me=$('.me'),ps=$$('.pane');let cur=0;
  const place=()=>{const m=innerWidth<=760,n=ps.length,g=10,open=m?.58:.46,u=(1-open)/(n-1),L=(m?scr.clientHeight:scr.clientWidth)-g*(n-1),at=cur*(u*L+g);
    me.style.transform=m?`translate(-50%,${at}px)`:`translateX(calc(${at+open*L/2}px - 50%))`;};
  const open=i=>{cur=i;ps.forEach((p,k)=>p.setAttribute('aria-expanded',k===i));place();};
  ps.forEach((p,i)=>{p.addEventListener('click',()=>open(i));p.addEventListener('focus',()=>{if(p.matches(':focus-visible'))open(i)});p.addEventListener('pointerenter',e=>{if(e.pointerType==='mouse'&&innerWidth>760)open(i)});});
  addEventListener('resize',place);me.complete?place():me.addEventListener('load',place);place();}
const wave=$('.wave');
if(wave&&!calm){const b=$$('i',wave),h=b.map(x=>parseFloat(x.style.getPropertyValue('--h')));
  wave.addEventListener('pointermove',e=>{const r=wave.getBoundingClientRect(),x=(e.clientX-r.left)/r.width*b.length;b.forEach((k,i)=>k.style.setProperty('--h',Math.min(100,h[i]+60*Math.exp(-((i-x)**2)/18))+'%'))});
  wave.addEventListener('pointerleave',()=>b.forEach((k,i)=>k.style.setProperty('--h',h[i]+'%')));}

// ---------- prompt demo ----------
const PROMPTS={fb:'Bạn là người phụ trách truyền thông nội bộ. Viết bài Facebook 120–150 chữ mời nhân viên dự tiệc cuối năm vào [NGÀY] tại [ĐỊA ĐIỂM]. Mở bằng một chuyện có thật trong năm: [CHUYỆN]. Kết bằng việc cần làm: đăng ký trước [HẠN]. Chỗ nào trong ngoặc còn trống thì hỏi lại tôi, không tự điền.',
mail:'Bạn là người phụ trách khách mời của sự kiện. Viết email 100–120 chữ mời [TÊN KHÁCH] dự tiệc cuối năm vào [NGÀY] tại [ĐỊA ĐIỂM]. Nêu lý do mời ngay câu đầu. Kết bằng cách xác nhận tham dự trước [HẠN]. Chỗ nào trong ngoặc còn trống thì hỏi lại tôi, không tự điền.'};
$$('.demo').forEach(d=>{const out=$('.demo-out',d);let tm;$$('button',d).forEach(b=>b.addEventListener('click',()=>{$$('button',d).forEach(x=>x.setAttribute('aria-pressed',x===b));clearInterval(tm);const t=PROMPTS[b.dataset.k];out.hidden=false;if(calm){out.textContent=t;return}let i=0;out.textContent='';out.setAttribute('aria-busy','true');tm=setInterval(()=>{i+=4;out.textContent=t.slice(0,i);if(i>=t.length){clearInterval(tm);out.removeAttribute('aria-busy')}},16)}))});

// ---------- copy ----------
async function copyText(t){try{await navigator.clipboard.writeText(t);return true}catch{const a=document.createElement('textarea');a.value=t;a.style.cssText='position:fixed;opacity:0';document.body.append(a);a.select();let ok=false;try{ok=document.execCommand('copy')}catch{}a.remove();return ok}}
$$('.copy').forEach(b=>b.addEventListener('click',async()=>{const ok=await copyText($('pre',b.closest('.code')).textContent);say(ok?'Đã chép prompt':'Chưa chép được. Bạn bôi đen prompt rồi chép tay.')}));

// ---------- lead form ----------
const f=$('.lead-form');
if(f){const msg=$('.form-msg'),btn=$('button[type=submit]',f),err=(id,el,t)=>{$('#e-'+id).textContent=t;if(el)t?el.setAttribute('aria-invalid','true'):el.removeAttribute('aria-invalid')};
  f.addEventListener('submit',async e=>{e.preventDefault();msg.textContent='';const el=f.elements,email=el.email.value.trim(),topics=$$('[name=topics]:checked',f).map(x=>x.value),note=el.note.value.trim();
    const b1=!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email),b2=!topics.length&&!note,b3=!el.consent.checked;
    err('email',el.email,b1?'Nhập email dạng ten@gmail.com.':'');err('topics',null,b2?'Chọn ít nhất một mục hoặc viết điều bạn quan tâm.':'');err('consent',el.consent,b3?'Bạn cần đồng ý để nhận file.':'');
    if(b1)return el.email.focus();if(b2)return $('[name=topics]',f).focus();if(b3)return el.consent.focus();
    btn.disabled=true;const old=btn.textContent;btn.textContent='Đang gửi…';
    try{if(!f.dataset.endpoint)throw 0;
      if(!el.vp_x7.value){const k=JSON.parse(f.dataset.fields),q=new URLSearchParams([[k.email,email],[k.topics,topics.join(', ')],[k.note,note],[k.consent,'Đồng ý']]);
        // Google Forms sends no CORS headers: the reply is unreadable, only a network failure rejects
        await fetch(f.dataset.endpoint,{method:'POST',mode:'no-cors',body:q,signal:AbortSignal.timeout(30000)});}
      f.hidden=true;const g=$('.got');g.hidden=false;g.focus();const a=document.createElement('a');a.href=f.dataset.zip;a.download='prompt-writer.zip';document.body.append(a);a.click();a.remove();
    }catch{msg.textContent='Chưa gửi được. Thông tin bạn nhập vẫn còn đây, kiểm tra mạng rồi bấm gửi lại.'}
    btn.disabled=false;btn.textContent=old;});}

// ---------- video guide ----------
const st=$$('.step');
if(st.length){const KEY='vince-video-guide-v1',links=$$('.steps li a'),tl=$('.tl');let done;try{done=JSON.parse(localStorage.getItem(KEY))||[]}catch{done=[]}
  const paint=()=>{links.forEach((a,i)=>{const ok=done.includes(st[i].id);a.classList.toggle('ok',ok);a.setAttribute('aria-label',`Bước ${i+1}: ${a.textContent}${ok?', đã xong':''}`)});$('[data-count]').textContent=st.filter(s=>done.includes(s.id)).length};
  const show=(i,move)=>{st.forEach((s,k)=>s.classList.toggle('on',k===i));links.forEach((a,k)=>k===i?a.setAttribute('aria-current','step'):a.removeAttribute('aria-current'));tl.className='tl glass '+Array.from({length:i+1},(_,k)=>'s'+(k+1)).join(' ');
    if(move){const y=$('.pages').getBoundingClientRect().top+scrollY-90;scrollTo({top:y,behavior:'instant'});$('h2',st[i]).focus({preventScroll:true})}};
  const go=i=>{if(location.hash==='#'+st[i].id)show(i,true);else location.hash=st[i].id};
  const fromHash=m=>{const i=st.findIndex(s=>'#'+s.id===location.hash);if(i>=0)show(i,m);else if(!location.hash||!m||!$('.step.on'))show(Math.max(0,st.findIndex(s=>!done.includes(s.id))),false)};
  addEventListener('hashchange',()=>fromHash(true));
  st.forEach((s,i)=>{$('.prev',s).addEventListener('click',()=>go(i-1));$('.next',s).addEventListener('click',()=>{if(!done.includes(s.id))done.push(s.id);try{localStorage.setItem(KEY,JSON.stringify(done))}catch{}paint();i<st.length-1?go(i+1):say(done.length>=st.length?'Bạn đã xong cả 10 bước.':'Đã xong bước cuối. Còn bước chưa đánh dấu ở danh sách.')})});
  paint();fromHash(!!location.hash);}
})();
