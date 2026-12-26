const $=s=>document.querySelector(s)
const menu=$('#menu')
menu.onclick=()=>menu.setAttribute('aria-expanded',document.querySelector('nav').classList.toggle('open'))
const box=$('dialog')
function search(){
  if(!box.open)box.showModal()
  $('#query').focus()
  $('#query').select()
}
$('#search').onclick=search
$('#close').onclick=()=>box.close()
box.onclick=e=>{if(e.target===box) box.close()}
document.addEventListener('keydown',e=>{
 if(e.key==='Escape'){menu.setAttribute('aria-expanded',false);$('nav').classList.remove('open')}
 if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==='k'){e.preventDefault();search()}
})
const links=[...box.querySelectorAll('a')]
const norm=s=>s.toLowerCase().replaceAll('ё','е')
$('#query').oninput=e=>{
 const words=norm(e.target.value.trim()).split(/\s+/)
 links.forEach(a=>a.hidden=!words.every(w=>norm(a.textContent+a.dataset.text).includes(w)))
 $('#empty').hidden=links.some(a=>!a.hidden)
}
$('#query').onkeydown=e=>{if(e.key==='Enter')links.find(a=>!a.hidden)?.click()}
document.querySelectorAll('[data-filter]').forEach(btn=>btn.onclick=()=>{
 document.querySelectorAll('[data-filter]').forEach(el=>el.setAttribute('aria-pressed',el===btn))
 document.querySelectorAll('[data-topic]').forEach(el=>el.hidden=!!btn.dataset.filter&&btn.dataset.filter!==el.dataset.topic)
})
const copy=$('#copy')
if(copy)copy.onclick=async()=>{
 try{await navigator.clipboard.writeText(location.href);copy.lastElementChild.textContent='Скопировано';setTimeout(()=>copy.lastElementChild.textContent='Скопировать ссылку',1800)}
 catch{window.prompt('Ссылка на запись',location.href)}
}
