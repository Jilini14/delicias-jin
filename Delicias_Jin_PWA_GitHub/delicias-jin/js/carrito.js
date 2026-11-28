document.addEventListener('DOMContentLoaded',async()=>{
  const D=window.Dulce;await D.loadProducts();
  const els={cart:document.querySelector('#cart-panel'),favs:document.querySelector('#favorites-panel'),cartTab:document.querySelector('#cart-tab'),favoritesTab:document.querySelector('#favorites-tab')};
  let couponAccepted=false;
  function setTab(tab){const fav=tab==='favoritos';els.cart.hidden=fav;els.favs.hidden=!fav;els.cartTab.classList.toggle('is-selected',!fav);els.favoritesTab.classList.toggle('is-selected',fav);els.cartTab.setAttribute('aria-selected',String(!fav));els.favoritesTab.setAttribute('aria-selected',String(fav));}
  function changeTab(tab){history.replaceState(null,'',tab==='favoritos'?'#favoritos':'carrito.html');setTab(tab);}
  function renderCart(){
    const cart=D.getCart();const entries=Object.entries(cart).map(([id,qty])=>({p:D.getProduct(id),qty:Math.max(0,Math.min(30,Number(qty)||0))})).filter(x=>x.p&&x.qty>0);
    const subtotal=entries.reduce((sum,{p,qty})=>sum+p.precio*qty,0);const discount=couponAccepted?Math.round(subtotal*.1*100)/100:0;const shipping=subtotal>=450||subtotal===0?0:49;const total=subtotal-discount+shipping;
    els.cart.innerHTML=entries.length?`<div class="basket-layout"><section class="basket-list"><div class="basket-head"><h2>Tu carrito <span>(${entries.reduce((n,e)=>n+e.qty,0)} productos)</span></h2><button type="button" class="text-button" id="clear-cart">Vaciar carrito</button></div>${entries.map(({p,qty})=>`<article class="cart-row"><a href="producto.html?id=${encodeURIComponent(p.id)}"><img src="${D.esc(p.miniatura||p.imagen)}" alt="${D.esc(p.alt||p.nombre)}"></a><div class="cart-row-info"><a href="producto.html?id=${encodeURIComponent(p.id)}" class="cart-row-title">${D.esc(p.nombre)}</a><p>${D.esc(p.categoria)}</p><strong>${D.money(p.precio)}</strong></div><div class="cart-row-actions"><div class="qty-control qty-small"><button type="button" data-qty-minus="${D.esc(p.id)}" aria-label="Quitar una unidad de ${D.esc(p.nombre)}">${D.icon('minus')}</button><span aria-label="Cantidad ${qty}">${qty}</span><button type="button" data-qty-plus="${D.esc(p.id)}" aria-label="Añadir una unidad de ${D.esc(p.nombre)}" ${qty>=30?'disabled':''}>${D.icon('plus')}</button></div><strong>${D.money(p.precio*qty)}</strong><button type="button" class="remove-button" data-remove-cart="${D.esc(p.id)}" aria-label="Quitar ${D.esc(p.nombre)}">${D.icon('trash')}</button></div></article>`).join('')}<a class="text-link" href="catalogo.html">${D.icon('arrowleft')} Seguir explorando postres</a></section><aside class="order-summary"><h2>Resumen del pedido</h2><div class="summary-line"><span>Subtotal</span><strong>${D.money(subtotal)}</strong></div><div class="summary-line"><span>Descuento ${couponAccepted?'(DULCE10)':''}</span><strong>− ${D.money(discount)}</strong></div><div class="summary-line"><span>Envío estimado</span><strong>${shipping===0?'Gratis':D.money(shipping)}</strong></div><div class="shipping-progress"><div class="shipping-progress-track"><span style="width:${Math.min(100,subtotal/450*100)}%"></span></div><small>${subtotal>=450?'¡Alcanzaste envío gratis!':`Agrega ${D.money(450-subtotal)} para envío gratis.`}</small></div><form id="coupon-form" class="coupon-form"><label for="coupon-code">Cupón promocional</label><div class="coupon-input"><input id="coupon-code" name="coupon" placeholder="DULCE10" autocomplete="off" maxlength="20" value="${couponAccepted?'DULCE10':''}"><button class="btn btn-outline" type="submit">Aplicar</button></div><small id="coupon-message">Usa DULCE10 para 10% de descuento.</small></form><div class="summary-total"><span>Total</span><strong>${D.money(total)}</strong></div><button id="checkout-button" type="button" class="btn btn-primary btn-block">Solicitar cotización ${D.icon('arrow')}</button><p class="summary-hint">${D.icon('shield')} Los importes son de referencia. No se realizan pagos en esta web.</p></aside></div>`:`<div class="empty-state"><div class="empty-emoji">🧺</div><h2>Tu carrito todavía está vacío</h2><p>¡Hay muchas delicias esperando por ti!</p><a class="btn btn-primary" href="catalogo.html">Explorar catálogo ${D.icon('arrow')}</a></div>`;
    const form=document.querySelector('#coupon-form');form?.addEventListener('submit',e=>{e.preventDefault();const valid=form.elements.coupon.value.trim().toUpperCase()==='DULCE10';couponAccepted=valid;if(!valid)D.toast('Cupón no válido. Prueba DULCE10.','warning');else D.toast('Cupón de demostración aplicado.');renderCart();});
    document.getElementById('checkout-button')?.addEventListener('click',()=>{const dlg=document.getElementById('checkout-dialog'); if (typeof dlg?.showModal === 'function') dlg.showModal(); else D.toast('Este navegador no admite el formulario de cotización.', 'warning');});
    document.getElementById('clear-cart')?.addEventListener('click',()=>{if(confirm('¿Quieres vaciar todo tu carrito?')){D.setCart({});D.toast('Carrito vaciado.');}});
    D.refresh();
  }
  function renderFavorites(){const ids=D.getFavorites();const products=ids.map(D.getProduct).filter(Boolean);
    els.favs.innerHTML=`<div class="basket-head"><h2>Tus favoritos <span>(${products.length})</span></h2><a href="catalogo.html" class="text-link">Explorar más ${D.icon('arrow')}</a></div>`+(products.length?`<div class="product-grid">${products.map(D.productCard).join('')}</div>`:`<div class="empty-state"><div class="empty-emoji">💗</div><h2>No has guardado favoritos</h2><p>Toca el corazón de cualquier postre para guardarlo aquí.</p><a class="btn btn-primary" href="catalogo.html">Descubrir postres ${D.icon('arrow')}</a></div>`);D.refresh();
  }
  function renderAll(){renderCart();renderFavorites();}
  document.addEventListener('click',e=>{
    const b=e.target.closest('[data-qty-plus],[data-qty-minus],[data-remove-cart]');if(!b)return;
    const id=b.dataset.qtyPlus||b.dataset.qtyMinus||b.dataset.removeCart;const cart=D.getCart();const current=Number(cart[id])||0;
    if(b.hasAttribute('data-remove-cart'))delete cart[id];else if(b.hasAttribute('data-qty-plus'))cart[id]=Math.min(30,current+1);else{if(current<=1)delete cart[id];else cart[id]=current-1;}D.setCart(cart);
  });
  document.addEventListener('dulce:cartchanged',renderCart);document.addEventListener('dulce:favoriteschanged',renderFavorites);
  els.cartTab.addEventListener('click',()=>changeTab('carrito'));els.favoritesTab.addEventListener('click',()=>changeTab('favoritos'));
  window.addEventListener('hashchange',()=>setTab(location.hash==='#favoritos'?'favoritos':'carrito'));
  const quoteForm = document.querySelector('#quote-form');
  const quoteStatus = document.querySelector('#quote-status');
  let quoteIdempotency = '';
  function quoteMessage(message, good) {
    quoteStatus.hidden = false;
    quoteStatus.className = `form-status form-status--${good ? 'success' : 'error'}`;
    quoteStatus.textContent = message;
  }
  quoteForm?.addEventListener('submit', async (event) => {
    event.preventDefault();
    const items = Object.entries(D.getCart()).filter(([id, qty]) => D.getProduct(id) && Number(qty) >= 1).map(([id, qty]) => ({id, cantidad:Number(qty)}));
    if (!items.length) { quoteMessage('El carrito está vacío. Agrega algún postre antes de solicitar la cotización.', false); return; }
    if (!quoteForm.reportValidity()) return;
    const phone = quoteForm.elements.telefono.value.replace(/\D/g, '');
    if (phone && phone.length !== 10) { quoteMessage('El teléfono debe contener 10 dígitos o quedar vacío.', false); quoteForm.elements.telefono.focus(); return; }
    if (!navigator.onLine || window.DJ_STATIC) { quoteMessage(!navigator.onLine ? 'Sin conexión. Tu carrito se conserva; no se envió la cotización.' : 'Formulario validado. El envío real requiere FastAPI; no se envió la cotización.', false); return; }
    const send = quoteForm.querySelector('#send-quote');
    send.disabled = true; send.textContent = 'Registrando…'; quoteStatus.hidden = true;
    if (!quoteIdempotency) quoteIdempotency = (globalThis.crypto?.randomUUID?.() || `${Date.now()}-${Math.random().toString(36).slice(2,14)}`).replace(/[^a-zA-Z0-9-]/g,'');
    try {
      const payload = {
        nombre: quoteForm.elements.nombre.value.trim(), email: quoteForm.elements.email.value.trim(),
        telefono: quoteForm.elements.telefono.value.trim(), notas: quoteForm.elements.notas.value.trim(),
        acepto: quoteForm.elements.acepto.checked, website: quoteForm.elements.website.value,
        cupon: couponAccepted ? 'DULCE10' : '', idempotencia: quoteIdempotency, items,
      };
      const response = await fetch('/api/cotizaciones', {
        method:'POST', headers:{'Content-Type':'application/json','Accept':'application/json'},
        body:JSON.stringify(payload), signal:AbortSignal.timeout(12000),
      });
      if (!response.ok) throw new Error(response.status === 429 ? 'Límite de solicitudes alcanzado. Inténtalo más tarde.' : 'No se pudo registrar la solicitud en el servidor.');
      const result = await response.json();
      if (!result.ok || !result.folio) throw new Error('El servidor no devolvió un folio de confirmación.');
      quoteMessage(`¡Solicitud registrada! Folio: ${result.folio}. Importe orientativo: ${D.money(result.total_referencia)}. El negocio deberá confirmar tu cotización.`, true);
      quoteIdempotency = '';
      couponAccepted = false;
      D.setCart({});
      quoteForm.querySelectorAll('input, textarea').forEach(el => { if (el.name !== 'website') el.disabled = true; });
      send.hidden = true;
      D.toast('Cotización registrada con folio.');
    } catch (error) {
      const hint = location.protocol === 'file:' || location.port === '5500' ? ' Ejecuta el proyecto con el servidor de README.md para registrar cotizaciones.' : '';
      quoteMessage((error.name === 'TimeoutError' ? 'La solicitud excedió el tiempo de espera.' : error.message || 'Error de conexión.') + hint, false);
    } finally { send.disabled = false; if (!send.hidden) send.textContent = 'Enviar solicitud'; }
  });
  document.querySelector('#close-checkout')?.addEventListener('click', () => {
    document.querySelector('#checkout-dialog').close();
    const send = document.querySelector('#send-quote'); send.hidden = false;
    quoteForm.reset();
    quoteForm.querySelectorAll('input, textarea').forEach(el => { el.disabled = false; });
    quoteStatus.hidden = true;
  });
  renderAll();setTab(location.hash==='#favoritos'?'favoritos':'carrito');
});
