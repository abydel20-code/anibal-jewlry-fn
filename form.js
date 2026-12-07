(()=>{
  const f=document.getElementById('form-contacto'); if(!f) return;
  const campos=[...f.querySelectorAll('input,select,textarea')];
  const msg=el=>{const v=el.validity;
    if(v.valueMissing) return el.type==='checkbox'?'Debes aceptar para continuar.':'Este campo es obligatorio.';
    if(v.typeMismatch) return 'Escribe un correo válido, por ejemplo nombre@correo.com.';
    if(v.patternMismatch) return el.dataset.error||'El formato no es válido.';
    if(v.tooShort) return 'Escribe al menos '+el.minLength+' caracteres (llevas '+el.value.length+').';
    return '';};
  const validar=el=>{const m=el.checkValidity()?'':msg(el);
    document.getElementById(el.id+'-error').textContent=m;
    el.setAttribute('aria-invalid',m?'true':'false'); return !m;};
  campos.forEach(el=>{el.addEventListener('blur',()=>validar(el));
    el.addEventListener('input',()=>{if(el.hasAttribute('aria-invalid'))validar(el);});});
  f.addEventListener('submit',e=>{
    e.preventDefault();
    const malos=campos.filter(c=>!validar(c)), est=document.getElementById('estado-form');
    if(malos.length){malos[0].focus();est.className='estado error';
      est.textContent='Revisa '+malos.length+' campo(s) marcados antes de enviar.';return;}
    est.className='estado ok';
    est.textContent='Gracias, '+f.nombre.value.trim()+'. Recibimos tu mensaje y te responderemos en 24 horas.';
    f.reset(); campos.forEach(c=>c.removeAttribute('aria-invalid'));
  });
})();
