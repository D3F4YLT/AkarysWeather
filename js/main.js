(function(){
  const links = document.querySelectorAll('.topbar .nav a')
  links.forEach(a=>{
    try{
      const href = a.getAttribute('href')
      if(window.location.pathname.endsWith(href) || a.href === location.href){ a.classList.add('active') }
    }catch(e){}
  })
})()