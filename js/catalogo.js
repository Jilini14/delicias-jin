document.addEventListener('DOMContentLoaded', async () => {
  const D=window.Dulce;const products=await D.loadProducts();
  const els={grid:document.querySelector('#catalog-grid'),search:document.querySelector('#search-products'),category:document.querySelector('#filter-category'),max:document.querySelector('#filter-price'),priceLabel:document.querySelector('#price-label'),sort:document.querySelector('#filter-sort'),stock:document.querySelector('#filter-stock'),fav:document.querySelector('#filter-favorites'),count:document.querySelector('#result-count'),empty:document.querySelector('#empty-results'),reset:document.querySelector('#reset-filters')};
  const categories=[...new Set(products.map(p=>p.categoria))].sort((a,b)=>a.localeCompare(b,'es'));
  els.category.innerHTML=`<option value="">Todas las categorías</option>${categories.map(c=>`<option value="${D.esc(c)}">${D.esc(c)}</option>`).join('')}`;
  const high=Math.ceil(Math.max(...products.map(p=>p.precio))/10)*10;els.max.max=high;els.max.value=high;
  const q=new URLSearchParams(location.search);if(categories.includes(q.get('categoria')))els.category.value=q.get('categoria');if(q.get('buscar'))els.search.value=q.get('buscar').slice(0,100);
  function render(){
    const search=els.search.value.toLocaleLowerCase('es').trim();const category=els.category.value;const maximum=Number(els.max.value);els.priceLabel.textContent=D.money(maximum);
    const sorting=els.sort.value;const favs=new Set(D.getFavorites());
    const shown=products.filter(p=>(!category||p.categoria===category)&&p.precio<=maximum&&(!els.stock.checked||p.disponible)&&(!els.fav.checked||favs.has(p.id))&&(!search||`${p.nombre} ${p.categoria} ${p.descripcion} ${p.sabor||''}`.toLocaleLowerCase('es').includes(search)));
    shown.sort((a,b)=>sorting==='precio-asc'?a.precio-b.precio:sorting==='precio-desc'?b.precio-a.precio:sorting==='nombre'?a.nombre.localeCompare(b.nombre,'es'):b.popularidad-a.popularidad);
    els.grid.innerHTML=shown.map(D.productCard).join('');els.count.textContent=`${shown.length} de ${products.length} postres`;
    els.empty.hidden=shown.length!==0;els.grid.hidden=shown.length===0;D.refresh();
  }
  [els.search,els.category,els.max,els.sort,els.stock,els.fav].forEach(e=>e.addEventListener(e===els.search||e===els.max?'input':'change',render));
  els.reset.addEventListener('click',()=>{els.search.value='';els.category.value='';els.max.value=high;els.sort.value='popular';els.stock.checked=false;els.fav.checked=false;history.replaceState(null,'','catalogo.html');render();});
  document.querySelector('#reset-empty-filters')?.addEventListener('click',()=>els.reset.click());
  document.addEventListener('dulce:favoriteschanged',render);render();
});
