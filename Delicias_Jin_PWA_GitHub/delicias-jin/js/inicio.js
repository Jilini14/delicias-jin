document.addEventListener('DOMContentLoaded', async () => {
  const D=window.Dulce;const products=await D.loadProducts();
  const featured=products.filter(p=>p.disponible).sort((a,b)=>b.popularidad-a.popularidad).slice(0,4);
  document.querySelector('#featured-products').innerHTML=featured.map(D.productCard).join('');D.refresh();
  const categories=[...new Set(products.map(p=>p.categoria))];
  const catArt={Pasteles:'🎂',Cupcakes:'🧁',Brownies:'🍫',Tartas:'🥧','Postres fríos':'🍮',Galletas:'🍪',Donas:'🍩'};
  document.querySelector('#home-categories').innerHTML=categories.map(c=>`<a class="category-card" href="catalogo.html?categoria=${encodeURIComponent(c)}"><span class="category-emoji" aria-hidden="true">${catArt[c]||'🍰'}</span><span>${D.esc(c)}</span><small>${products.filter(p=>p.categoria===c).length} postres</small></a>`).join('');
});
