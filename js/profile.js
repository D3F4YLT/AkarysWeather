import { Storage } from './storage.js'

const form = document.getElementById('profileForm')
const nameInput = document.getElementById('name')
const emailInput = document.getElementById('email')
const msg = document.getElementById('profileMsg')
const saved = Storage.get('user')
if(saved){ nameInput.value = saved.name || ''; emailInput.value = saved.email || ''; msg.textContent = 'Данные загружены' }
form.addEventListener('submit', (e)=>{
  e.preventDefault()
  Storage.set('user',{name:nameInput.value.trim(),email:emailInput.value.trim()})
  msg.textContent = 'Сохранено'
})
document.getElementById('clearProfile').addEventListener('click', ()=>{
  Storage.remove('user'); nameInput.value = ''; emailInput.value = ''; msg.textContent = 'Сброшено'
})
