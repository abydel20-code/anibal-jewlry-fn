/* Carga datos.xml, aplica catalogo.xsl con XSLTProcessor e inserta el resultado en catalog.html */
(async function(){
  const raiz=document.getElementById('catalogo-root');
  const parse=t=>new DOMParser().parseFromString(t,'application/xml');
  try{
    const [xml,xsl]=await Promise.all(['datos.xml','catalogo.xsl'].map(async u=>{
      const r=await fetch(u); if(!r.ok) throw new Error(u+' ('+r.status+')'); return parse(await r.text());
    }));
    // Chrome ya no trae XSLT: esperamos a que el polyfill termine de cargar
    if(typeof window.xsltPolyfillReady==='function') await window.xsltPolyfillReady();
    const p=new XSLTProcessor(); p.importStylesheet(xsl);
    raiz.replaceChildren(p.transformToFragment(xml,document));
    raiz.setAttribute('aria-busy','false');
    iniciarFiltros();
  }catch(e){
    raiz.innerHTML='<p class="estado error">No se pudo cargar el catálogo. Revisa tu conexión y recarga la página. Detalle: '+e.message+'</p>';
  }
  function iniciarFiltros(){
    const botones=document.querySelectorAll('.filtros button');
    botones.forEach(b=>b.addEventListener('click',()=>{
      botones.forEach(x=>x.setAttribute('aria-pressed',x===b));
      const c=b.dataset.filtro;
      raiz.querySelectorAll('[data-categoria]').forEach(el=>{el.hidden=c!=='todos'&&el.dataset.categoria!==c;});
      document.getElementById('estado-filtro').textContent=c==='todos'?'Mostrando todas las piezas.':'Mostrando: '+c+'.';
    }));
  }
})();
