const sessionKey='alexrenat.session'
const api='https://endeared-railroad-scored.ngrok-free.dev/alexrenat/api/'
const pen='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" width="17" height="17" stroke-linecap="round" stroke-linejoin="round"><path d="M3 21l5-1 13-13a2 2 0 0 0 0-3l-1-1a2 2 0 0 0-3 0L4 16zM14 6l4 4"/></svg>'
function edit(path,label){
 const a=document.createElement('a')
 a.href='/admin/?edit='+encodeURIComponent(path.split('/')[2])
 a.className='edit-post'
 a.setAttribute('aria-label','Редактировать '+label)
 a.title='Редактировать'
 a.innerHTML=pen+'<span>Редактировать</span>'
 return a
}
function hide(){
 document.querySelectorAll('.author-panel,.edit-post').forEach(el=>el.remove())
 document.querySelectorAll('.author-wrap').forEach(el=>el.replaceWith(el.firstElementChild))
}
function show(){
 if(document.querySelector('.author-panel'))return
 const bar=document.createElement('div')
 bar.className='author-panel'
 bar.innerHTML='<a href="/admin/">Редактор</a><a href="/admin/?new">+ Новая запись</a><button type="button">Выйти</button>'
 const article=document.querySelector('article')
 if(article&&location.pathname.startsWith('/posts/')){
  const link=edit(location.pathname,article.querySelector('h1').textContent)
  bar.prepend(link)
  const back=article.querySelector('.back')
  back.after(link.cloneNode(true))
 }
 document.body.prepend(bar)
 document.querySelectorAll('.card,.results a').forEach(card=>{
  if(!card.pathname.startsWith('/posts/'))return
  const wrapper=document.createElement('div')
  wrapper.className='author-wrap'
  card.replaceWith(wrapper)
  wrapper.append(card,edit(card.pathname,card.querySelector('h3')?.textContent||card.textContent))
 })
 bar.querySelector('button').onclick=async e=>{
  e.target.disabled=true
  try{
   const response=await action('logout','POST')
   if(!response.ok&&response.status!==401)throw Error()
   localStorage.removeItem(sessionKey);hide()
  }catch{e.target.disabled=false;e.target.textContent='Повторить выход'}
 }
}
function action(cmd,method='GET'){
 return fetch(api+cmd,{method,headers:{'ngrok-skip-browser-warning':'1',Authorization:'Bearer '+localStorage.getItem(sessionKey)},signal:AbortSignal.timeout(12000)})
}
async function refresh(){
 const before=localStorage.getItem(sessionKey)
 if(!before){hide();return}
 try{
  const result=await action('session')
  if(before!==localStorage.getItem(sessionKey))return
  if(result.ok&&(await result.json()).ok)show()
  else{hide();if(result.status===401)localStorage.removeItem(sessionKey)}
 }catch{hide()}
}
addEventListener('pageshow',refresh)
addEventListener('storage',e=>{if(e.key===sessionKey)refresh()})
addEventListener('online',refresh)
