document.addEventListener('DOMContentLoaded',()=>{
  const b=document.querySelector('.nav-toggle'),n=document.getElementById('menu');
  if(b&&n){b.addEventListener('click',()=>{const a=n.classList.toggle('abierto');b.setAttribute('aria-expanded',a);});}
  document.querySelectorAll('.anio').forEach(e=>e.textContent=new Date().getFullYear());
});
