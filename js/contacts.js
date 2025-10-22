import { Storage } from './storage.js'

const form = document.getElementById('contactForm')
const savedEl = document.getElementById('contactSaved')
form.addEventListener('submit', (e)=>{
  e.preventDefault()
  const n = document.getElementById('contactName').value.trim()
  const em = document.getElementById('contactEmail').value.trim()
  const m = document.getElementById('contactMessage').value.trim()
  if(n.length<2){ savedEl.textContent = 'Имя слишком короткое'; return }
  if(m.length<5){ savedEl.textContent = 'Сообщение слишком короткое'; return }
  const list = Storage.get('contacts') || []
  list.push({name:n,email:em,message:m,ts:Date.now()})
  Storage.set('contacts', list)
  savedEl.textContent = 'Сохранено'
  form.reset()
})
