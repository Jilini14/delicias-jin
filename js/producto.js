document.addEventListener('DOMContentLoaded', async () => {
  const D = window.Dulce;
  const products = await D.loadProducts();
  const id = new URLSearchParams(location.search).get('id') || 'p1';
  const p = D.getProduct(id);
  const mount = document.querySelector('#product-detail');
  if (!p) {
    document.title = 'Artículo no encontrado | Delicias Jin';
    mount.innerHTML = `<div class="empty-state"><div class="empty-emoji">🍰</div><h1>Este postre no está en el catálogo</h1><p>El enlace puede ser incorrecto o el artículo ya no está disponible.</p><a class="btn btn-primary" href="catalogo.html">Ver el catálogo ${D.icon('arrow')}</a></div>`;
    return;
  }
  document.title = `${p.nombre} | Delicias Jin`;
  const liked = D.getFavorites().includes(p.id);
  mount.innerHTML = `
    <nav class="breadcrumb" aria-label="Ruta de navegación"><a href="index.html">Inicio</a><span>/</span><a href="catalogo.html">Catálogo</a><span>/</span><a href="catalogo.html?categoria=${encodeURIComponent(p.categoria)}">${D.esc(p.categoria)}</a><span>/</span><strong>${D.esc(p.nombre)}</strong></nav>
    <div class="product-detail-grid">
      <div class="detail-gallery">
        <div class="detail-image"><img src="${D.esc(p.imagen)}" alt="${D.esc(p.alt)}" width="1000" height="1000" fetchpriority="high"><span class="detail-tag">Fotografía del producto</span></div>
        <div class="detail-gallery-actions"><a class="text-link" href="${D.esc(p.imagen_original)}" target="_blank" rel="noopener">${D.icon('search')} Ver imagen original a tamaño completo</a><span class="image-credit">Imagen incluida por el usuario en img.zip</span></div>
      </div>
      <div class="detail-info">
        <p class="eyebrow">${D.esc(p.categoria)} · Delicias Jin</p>
        <h1>${D.esc(p.nombre)}</h1>
        <div class="detail-quality">${D.icon('sparkles')} Parte de nuestra colección de postres</div>
        <div class="detail-price"><strong>${D.money(p.precio)}</strong><span class="reference-price">Precio de referencia · MXN</span></div>
        <p class="detail-description">${D.esc(p.descripcion)}</p>
        <div class="detail-section"><h2>Sobre este postre</h2><p>Presentación: ${D.esc(p.categoria)}. Sabor destacado: ${D.esc(p.sabor)}. La disponibilidad, el tamaño, los ingredientes y el precio final deben confirmarse con el negocio antes de hacer un pedido.</p></div>
        <div class="detail-section allergen-note"><h2>${D.icon('info')} Información de alérgenos</h2><p>No contamos con una ficha verificada de ingredientes y alérgenos para este artículo. Si tienes alergias o restricciones alimentarias, consulta directamente antes de solicitarlo.</p></div>
        <div class="detail-purchase"><label for="product-qty">Cantidad</label><div class="qty-control"><button type="button" id="detail-minus" aria-label="Disminuir cantidad">${D.icon('minus')}</button><input type="number" id="product-qty" min="1" max="20" value="1" inputmode="numeric"><button type="button" id="detail-plus" aria-label="Aumentar cantidad">${D.icon('plus')}</button></div></div>
        <div class="detail-buttons"><button class="btn btn-primary" type="button" data-add-cart="${D.esc(p.id)}" data-qty-target="product-qty" ${p.disponible?'':'disabled'}>${D.icon('cart')} ${p.disponible?'Agregar a mi selección':'No disponible'}</button><button class="btn btn-outline" type="button" data-favorite="${D.esc(p.id)}" aria-pressed="${liked}">${D.icon('heart')} Guardar favorito</button></div>
        <div class="detail-assurance">${D.icon('shield')} Las solicitudes del carrito son cotizaciones, no compras ni cobros automáticos.</div>
      </div>
    </div>`;
  const qty = document.querySelector('#product-qty');
  function adjust(delta) { qty.value = String(Math.max(1, Math.min(20, (parseInt(qty.value, 10) || 1) + delta))); }
  document.querySelector('#detail-minus').addEventListener('click', () => adjust(-1));
  document.querySelector('#detail-plus').addEventListener('click', () => adjust(1));
  qty.addEventListener('change', () => qty.value = String(Math.max(1, Math.min(20, parseInt(qty.value, 10) || 1))));
  const related = products.filter(i => i.id !== p.id && i.disponible)
    .sort((a, b) => Number(b.categoria === p.categoria) - Number(a.categoria === p.categoria) || b.popularidad - a.popularidad).slice(0, 4);
  document.querySelector('#related-products').innerHTML = related.map(D.productCard).join('');
  D.refresh();
});
