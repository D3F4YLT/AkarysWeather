import { Storage } from './storage.js'

const favRoot = document.getElementById('favoritesList')
const favStatus = document.getElementById('favStatus')
const refreshBtn = document.getElementById('refreshFavs')
const API_KEY = "4926b90cda66be2f02cba3b7fc580294"

function renderEmpty(){ favRoot.innerHTML = '<p class="small">Нет избранных</p>' }

function renderList(list){
  favRoot.innerHTML = ''
  list.forEach(item=>{
    const div = document.createElement('div')
    div.className = 'card'
    div.innerHTML = '\n      <h3>' + item.name + ', ' + (item.country||'') + '</h3>\n      <div class="desc">Темп: ' + (item.temp !== undefined ? Math.round(item.temp) + '°C' : '—') + '</div>\n      <div style="margin-top:8px">\n        <button class="open">Открыть</button>\n        <button class="remove">Удалить</button>\n      </div>\n    '
    div.querySelector('.open').addEventListener('click', ()=>{
      location.href = 'weather.html?q=' + encodeURIComponent(item.name)
    })
    div.querySelector('.remove').addEventListener('click', ()=>{
      const favs = Storage.get('favs') || []
      const filtered = favs.filter(f=>!(f.name===item.name && f.country===item.country))
      Storage.set('favs', filtered)
      loadFavs()
    })
    favRoot.appendChild(div)
  })
}

function loadFavs(){
  const favs = Storage.get('favs') || []
  if(!favs.length){ renderEmpty(); return }
  if(favStatus) favStatus.textContent = 'Загрузка...'
  const promises = favs.map(f=>{
    return fetch('https://api.weatherapi.com/v1/current.json?key=' + API_KEY + '&q=' + encodeURIComponent(f.name))
      .then(res=>res.json())
      .then(d=>{ if(d && d.current) return {name:f.name,country:f.country,temp:d.current.temp_c}; return {name:f.name,country:f.country} })
      .catch(()=>{ return {name:f.name,country:f.country} })
  })
  Promise.all(promises).then(results=>{
    if(favStatus) favStatus.textContent = ''
    renderList(results)
  }).catch(err=>{
    if(favStatus) favStatus.textContent = 'Ошибка: ' + err.message
  })
}

if(refreshBtn) refreshBtn.addEventListener('click', ()=> loadFavs())
loadFavs()
