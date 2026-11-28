/* Delicias Jin | Funciones compartidas. JavaScript moderno, sin dependencias. */
(() => {
  'use strict';
  const KEY = {cart:'dj_cart_v2', favorites:'dj_favorites_v2', theme:'dj_theme_v2'};
  const icons = {
    heart:'<path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1.1-1.1a5.5 5.5 0 0 0-7.8 7.8L12 21l8.8-8.6a5.5 5.5 0 0 0 0-7.8Z"/>',
    cart:'<circle cx="9" cy="21" r="1"/><circle cx="20" cy="21" r="1"/><path d="M1 1h4l2.4 13.4a2 2 0 0 0 2 1.6H20a2 2 0 0 0 2-1.6L23 6H6"/>',
    sun:'<circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M4.93 4.93l1.42 1.42m11.3 11.3 1.42 1.42M2 12h2m16 0h2M4.93 19.07l1.42-1.42m11.3-11.3 1.42-1.42"/>',
    moon:'<path d="M20.8 13A9 9 0 0 1 11 3.2 9 9 0 1 0 20.8 13Z"/>',
    search:'<circle cx="11" cy="11" r="8"/><path d="m21 21-4.35-4.35"/>',
    menu:'<path d="M3 6h18M3 12h18M3 18h18"/>',
    close:'<path d="M18 6 6 18M6 6l12 12"/>',
    arrow:'<path d="M5 12h14m-7-7 7 7-7 7"/>',
    arrowleft:'<path d="M19 12H5m7 7-7-7 7-7"/>',
    sparkles:'<path d="m12 3 1.7 5.3L19 10l-5.3 1.7L12 17l-1.7-5.3L5 10l5.3-1.7L12 3ZM5 17l.8 1.2L7 19l-1.2.8L5 21l-.8-1.2L3 19l1.2-.8L5 17Zm15-1 .8 1.2L22 18l-1.2.8L20 20l-.8-1.2L18 18l1.2-.8L20 16Z"/>',
    filter:'<path d="M4 5h16L14 12v6l-4 2v-8L4 5Z"/>',
    check:'<path d="m5 12 4 4L19 6"/>',
    trash:'<path d="M3 6h18M8 6V4h8v2m3 0-1 15H6L5 6m5 4v7m4-7v7"/>',
    plus:'<path d="M12 5v14M5 12h14"/>',
    minus:'<path d="M5 12h14"/>',
    truck:'<path d="M1 5h13v12H1zM14 9h5l4 4v4h-9z"/><circle cx="5" cy="19" r="2"/><circle cx="19" cy="19" r="2"/>',
    gift:'<path d="M3 10h18v11H3zM2 7h20v3H2zM12 7v14M12 7C5 7 5 2 8 2c2 0 4 4 4 5Zm0 0c7 0 7-5 4-5-2 0-4 4-4 5Z"/>',
    shield:'<path d="m12 2 9 4v6c0 6-4 9-9 10-5-1-9-4-9-10V6l9-4Z"/><path d="m9 12 2 2 4-4"/>',
    mail:'<rect x="2" y="4" width="20" height="16" rx="2"/><path d="m2 6 10 8 10-8"/>',
    phone:'<path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.6 19.6 0 0 1-8.5-3 19.3 19.3 0 0 1-6-6 19.6 19.6 0 0 1-3-8.6A2 2 0 0 1 4.3 2h3a2 2 0 0 1 2 1.7l.5 3a2 2 0 0 1-.6 1.7L7.4 10a16 16 0 0 0 6.6 6.6l1.6-1.8a2 2 0 0 1 1.7-.6l3 .5a2 2 0 0 1 1.7 1.9Z"/>',
    location:'<path d="M20 10c0 6-8 12-8 12S4 16 4 10a8 8 0 1 1 16 0Z"/><circle cx="12" cy="10" r="2.5"/>',
    star:'<path d="m12 2 3 6.4 7 .9-5 4.9 1.2 7-6.2-3.3-6.2 3.3 1.2-7-5-4.9 7-.9L12 2Z"/>',
    clipboard:'<rect x="5" y="4" width="14" height="18" rx="2"/><rect x="9" y="2" width="6" height="4" rx="1"/><path d="M9 12h6m-6 4h6"/>',
    instagram:'<rect x="2" y="2" width="20" height="20" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="18" cy="6" r="1"/>',
    info:'<circle cx="12" cy="12" r="10"/><path d="M12 11v6m0-10h.01"/>',
    leaf:'<path d="M20 4C10 4 5 8 5 15a5 5 0 0 0 5 5c7 0 11-6 10-16ZM4 21c2-6 7-10 13-12"/>',
  };
  const icon = (name, cls='') => `<svg class="icon ${cls}" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${icons[name]||icons.info}</svg>`;
  const esc = x => String(x??'').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const money = x => new Intl.NumberFormat('es-MX',{style:'currency',currency:'MXN'}).format(Number(x)||0);
  function read(key, defaultValue) { try { let x=localStorage.getItem(key); return x===null ? defaultValue : JSON.parse(x); } catch {return defaultValue;} }
  function write(key, val) { try {localStorage.setItem(key,JSON.stringify(val));} catch {toast('No fue posible guardar cambios en este navegador.','warning');} }
  function getCart() {const c=read(KEY.cart,{}); return c && typeof c==='object' && !Array.isArray(c)?c:{};}
  function getFavorites() {const f=read(KEY.favorites,[]); return Array.isArray(f)?f:[];}
  function setCart(cart) {write(KEY.cart,cart); refresh(); document.dispatchEvent(new Event('dulce:cartchanged'));}
  function setFavorites(favs) {write(KEY.favorites,[...new Set(favs)]);refresh();document.dispatchEvent(new Event('dulce:favoriteschanged'));}
  function cartCount() {return Object.values(getCart()).reduce((sum,v)=>sum+(Number(v)||0),0);}
  function refresh() {
    const c=cartCount(), f=getFavorites().length;
    document.querySelectorAll('[data-cart-count]').forEach(el=>{el.textContent=c;el.hidden=c===0;});
    document.querySelectorAll('[data-favorites-count]').forEach(el=>{el.textContent=f;el.hidden=f===0;});
    document.querySelectorAll('[data-favorite]').forEach(el=>{
      const active=getFavorites().includes(el.dataset.favorite);
      el.classList.toggle('is-active',active);
      el.setAttribute('aria-pressed',String(active));
      el.setAttribute('aria-label',active?'Quitar de favoritos':'Agregar a favoritos');
    });
    document.querySelectorAll('.detail-buttons [data-favorite]').forEach(el=>{const active=getFavorites().includes(el.dataset.favorite);el.innerHTML=icon('heart')+' '+(active?'Quitar de favoritos':'Guardar favorito');});
    document.querySelectorAll('[data-theme-action]').forEach(el=>{const dark=document.documentElement.dataset.theme==='dark';el.innerHTML=icon(dark?'sun':'moon')+'<span class="theme-text">'+(dark?'Modo claro':'Modo oscuro')+'</span>';el.setAttribute('aria-label',dark?'Activar modo claro':'Activar modo oscuro');});
  }
  const productsById = new Map();
  let cachedProducts;
  async function loadProducts() {
    if (cachedProducts) return cachedProducts;
    let items;
    try { const res=await fetch('data/productos.json',{cache:'no-cache'});if(!res.ok)throw Error('Datos no disponibles'); items=await res.json(); if (!Array.isArray(items)) throw Error('Formato de datos incorrecto'); }
    catch {items=window.DULCE_PRODUCTOS || [];}
    cachedProducts=items;items.forEach(p=>productsById.set(p.id,p));return items;
  }
  function getProduct(id) {return productsById.get(id);}
  function toast(message,kind='ok') {
    let host=document.getElementById('toast-host');if(!host){host=document.createElement('div');host.id='toast-host';host.className='toast-host';host.setAttribute('aria-live','polite');document.body.appendChild(host);}
    const node=document.createElement('div');node.className=`toast toast--${kind}`;node.innerHTML=`${icon(kind==='ok'?'check':'info')}<span>${esc(message)}</span>`;host.appendChild(node);
    setTimeout(()=>{node.classList.add('toast--leave');setTimeout(()=>node.remove(),260);},3300);
  }
  function addToCart(id,qty=1) {
    const p=getProduct(id);if(!p){toast('No se encontró el postre.','warning');return;}if(!p.disponible){toast('Este postre está agotado por ahora.','warning');return;}
    const n=Math.max(1,Math.min(20,Math.round(Number(qty)||1)));
    const cart=getCart();cart[id]=Math.min(30,(Number(cart[id])||0)+n);setCart(cart);toast(`${p.nombre} agregado al carrito.`);
  }
  function toggleFavorite(id) {
    const favorites=getFavorites();const idx=favorites.indexOf(id);
    if(idx>=0){favorites.splice(idx,1);toast('Eliminado de tus favoritos.');}else{favorites.push(id);toast('Guardado en favoritos.');}
    setFavorites(favorites);
  }
  function stars(p) {return `<span class="product-quality">Fotografía del producto · Consulta disponibilidad</span>`;}
  function productCard(p) {
    const fav=getFavorites().includes(p.id);
    const off=p.antes ? `<span class="old-price">${money(p.antes)}</span>` : '';
    return `<article class="product-card">
      <div class="product-image-wrap"><a href="producto.html?id=${encodeURIComponent(p.id)}" aria-label="Ver ${esc(p.nombre)}"><img src="${esc(p.miniatura||p.imagen)}" alt="${esc(p.alt||p.nombre)}" loading="lazy" decoding="async" width="520" height="455"></a><span class="product-badge">${esc(p.etiqueta)}</span><button class="icon-button favorite-button ${fav?'is-active':''}" type="button" data-favorite="${esc(p.id)}" aria-label="${fav?'Quitar de':'Agregar a'} favoritos" aria-pressed="${fav}">${icon('heart')}</button></div>
      <div class="product-card-body"><div class="product-category">${esc(p.categoria)}</div><a class="product-title" href="producto.html?id=${encodeURIComponent(p.id)}">${esc(p.nombre)}</a><div class="rating">${stars(p)}</div><div class="product-card-bottom"><div class="price-group"><strong class="price">${money(p.precio)}</strong>${off}</div><button class="btn btn-small btn-icon-only" type="button" data-add-cart="${esc(p.id)}" aria-label="Agregar ${esc(p.nombre)} al carrito" ${p.disponible?'':'disabled title="Agotado"'}>${icon(p.disponible?'plus':'info')}</button></div>${!p.disponible?'<span class="out-stock">Agotado temporalmente</span>':''}</div>
    </article>`;
  }
  function renderHeaderFooter() {
    const page=document.body.dataset.page || '';
    const nav=[['index.html','Inicio','inicio'],['catalogo.html','Catálogo','catalogo'],['carrito.html#favoritos','Favoritos','favoritos'],['carrito.html','Carrito','carrito'],['contacto.html','Contacto','contacto']];
    const isactive=key=> key===page || (key==='carrito' && page==='carrito');
    const header=document.getElementById('site-header');
    if(header) header.innerHTML=`<div class="announcement">${icon('sparkles')} <span>Hechos con amor, un postre a la vez</span> ${icon('sparkles')}</div><div class="header-main container"><a href="index.html" class="brand" aria-label="Delicias Jin - Inicio"><span class="brand-icon brand-logo"><img src="img/optimized/logo-delicias-jin.webp" alt="" width="52" height="52"></span><span class="brand-name">Delicias <em>Jin</em><small>POSTRES ARTESANALES</small></span></a><nav class="desktop-nav" aria-label="Navegación principal">${nav.map(([href,label,key])=>`<a href="${href}" ${isactive(key)?'aria-current="page"':''}>${label}</a>`).join('')}</nav><div class="header-actions"><a class="header-icon" href="catalogo.html" aria-label="Buscar postres">${icon('search')}</a><button type="button" class="header-icon theme-toggle" data-theme-action aria-label="Cambiar tema">${icon('moon')}</button><a class="header-icon counter-icon" href="carrito.html#favoritos" aria-label="Ver favoritos">${icon('heart')}<span class="counter" data-favorites-count hidden>0</span></a><a class="header-icon counter-icon" href="carrito.html" aria-label="Ver carrito">${icon('cart')}<span class="counter" data-cart-count hidden>0</span></a><button type="button" class="header-icon mobile-menu-toggle" id="mobile-menu-toggle" aria-label="Abrir menú" aria-expanded="false" aria-controls="mobile-nav">${icon('menu')}</button></div></div><nav class="mobile-nav" id="mobile-nav" aria-label="Menú móvil" hidden>${nav.map(([href,label,key])=>`<a href="${href}" ${isactive(key)?'aria-current="page"':''}>${label}</a>`).join('')}<button class="mobile-theme" type="button" data-theme-action>${icon('moon')}<span>Modo oscuro</span></button></nav>`;
    const footer=document.getElementById('site-footer');if(footer)footer.innerHTML=`<div class="container footer-grid"><div><a class="brand brand-footer" href="index.html"><span class="brand-icon brand-logo"><img src="img/optimized/logo-delicias-jin.webp" alt="" width="52" height="52"></span><span class="brand-name">Delicias <em>Jin</em><small>POSTRES ARTESANALES</small></span></a><p>Pequeños momentos, grandes sonrisas. Postres hechos con cariño y creatividad.</p></div><div><h3>Explora</h3><a href="index.html">Inicio</a><a href="catalogo.html">Catálogo completo</a><a href="carrito.html#favoritos">Mis favoritos</a></div><div><h3>Ayuda</h3><a href="contacto.html">Contáctanos</a><a href="carrito.html">Mi carrito</a><a href="404.html">Página 404</a></div><div><h3>Información</h3><p>Catálogo con fotografías reales. Precios referenciales; la disponibilidad y los pedidos se confirman personalmente. No procesamos pagos en línea.</p></div></div><div class="container footer-bottom"><span>© ${new Date().getFullYear()} Delicias Jin • Catálogo de postres</span><span>Hecho con ♡ y mucho chocolate</span></div>`;
    const menu=document.getElementById('mobile-menu-toggle');const panel=document.getElementById('mobile-nav');
    menu?.addEventListener('click',()=>{const open=panel.hidden;panel.hidden=!open;menu.setAttribute('aria-expanded',String(open));menu.setAttribute('aria-label',open?'Cerrar menú':'Abrir menú');menu.innerHTML=icon(open?'close':'menu');});
  }
  function applyTheme(theme) {document.documentElement.dataset.theme=theme==='dark'?'dark':'light';try{localStorage.setItem(KEY.theme,theme);}catch{}refresh();}
  function initTheme(){let theme='light';try{theme=localStorage.getItem(KEY.theme)||'light';}catch{}document.documentElement.dataset.theme=theme==='dark'?'dark':'light';}
  initTheme();renderHeaderFooter();refresh();
  document.addEventListener('click',event=>{
    const theme=event.target.closest('[data-theme-action]');if(theme){applyTheme(document.documentElement.dataset.theme==='dark'?'light':'dark');return;}
    const favorite=event.target.closest('[data-favorite]');if(favorite){toggleFavorite(favorite.dataset.favorite);return;}
    const add=event.target.closest('[data-add-cart]');if(add){const id=add.dataset.addCart;const target=add.dataset.qtyTarget;addToCart(id,target ? document.getElementById(target)?.value : 1);return;}
  });
  window.addEventListener('storage',()=>{refresh();document.dispatchEvent(new Event('dulce:cartchanged'));document.dispatchEvent(new Event('dulce:favoriteschanged'));});
  window.Dulce={KEY,icon,esc,money,read,write,loadProducts,getProduct,getCart,getFavorites,setCart,setFavorites,cartCount,refresh,addToCart,toggleFavorite,toast,stars,productCard};
})();
