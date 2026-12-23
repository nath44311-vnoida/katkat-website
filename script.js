const s=document.getElementById('status');
if(s){const [h,m]=new Intl.DateTimeFormat('en-GB',{timeZone:'Asia/Kolkata',hour:'2-digit',minute:'2-digit',hourCycle:'h23'}).format().split(':').map(Number),t=h*60+m;
s.textContent=t>=630&&t<1260?'Open now, until 9:00 PM':'Closed now. Open daily 10:30 AM to 9:00 PM';}
document.querySelectorAll('[data-f]').forEach(b=>b.onclick=()=>{document.querySelectorAll('[data-f]').forEach(x=>x.setAttribute('aria-pressed',x===b));
document.querySelectorAll('[data-c]').forEach(f=>f.hidden=b.dataset.f!=='all'&&f.dataset.c!==b.dataset.f)});
const q=document.getElementById('enquiry');
if(q)q.onsubmit=e=>{e.preventDefault();const d=new FormData(q);location.href='https://wa.me/919540835345?text='+encodeURIComponent(`Hello KAT KAT, I am ${d.get('n')}. Interested in: ${d.get('t')}. ${d.get('m')}`)};
