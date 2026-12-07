const element = id => document.getElementById(id);
const grid = element('produtos-lista');
const search = element('busca');
const cartDialog = element('carrinho');
const detailsDialog = element('detalhe');
const categories = ['Todos', 'Decoração', 'Iluminação', 'Utilidades', 'Religiosos', 'Colecionáveis'];
const photos = new Set(['globo-led', 'descanso-de-copos']);
const cart = new Map();
const currency = new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' });
const formatPrice = cents => currency.format(cents / 100);
let products = [];
let category = 'Todos';

function make(tag, content, className) {
  const node = document.createElement(tag);
  if (content) node.textContent = content;
  if (className) node.className = className;
  return node;
}

function button(content, action, className) {
  const node = make('button', content, className);
  node.type = 'button';
  node.addEventListener('click', action);
  return node;
}

function changeQuantity(product, delta) {
  const quantity = Math.min(99, Math.max(0, (cart.get(product.id) ?? 0) + delta));
  if (quantity === 0) cart.delete(product.id);
  else cart.set(product.id, quantity);
  element('aviso').textContent = `${product.nome}: ${quantity} no carrinho.`;
  renderCart();
}

function renderCart() {
  const list = element('carrinho-itens');
  const focusedControl = document.activeElement?.dataset.cartControl;
  const newControls = new Map();
  list.replaceChildren();
  let itemCount = 0;
  let subtotal = 0;
  for (const product of products) {
    const quantity = cart.get(product.id);
    if (!quantity) continue;
    itemCount += quantity;
    subtotal += quantity * product.preco;
    const row = make('div', '', 'item');
    const name = make('div');
    name.append(make('strong', product.nome), make('p', formatPrice(quantity * product.preco)));
    const controls = make('div', '', 'quantidade');
    const minus = button('−', () => changeQuantity(product, -1));
    const plus = button('+', () => changeQuantity(product, 1));
    minus.setAttribute('aria-label', `Diminuir quantidade de ${product.nome}`);
    plus.setAttribute('aria-label', `Aumentar quantidade de ${product.nome}`);
    minus.dataset.cartControl = `${product.id}-minus`;
    plus.dataset.cartControl = `${product.id}-plus`;
    for (const control of [minus, plus]) newControls.set(control.dataset.cartControl, control);
    controls.append(minus, make('span', String(quantity)), plus);
    row.append(name, controls);
    list.append(row);
  }
  if (!itemCount) list.append(make('p', 'O carrinho está vazio.'));
  element('contador').textContent = itemCount;
  element('subtotal').textContent = `Subtotal ${formatPrice(subtotal)}`;
  if (focusedControl) (newControls.get(focusedControl) ?? cartDialog.querySelector('[data-fechar]')).focus();
}

function showDetails(product) {
  element('titulo-detalhe').textContent = product.nome;
  const details = element('detalhe-conteudo');
  details.replaceChildren(make('p', product.descricao));
  if (product.medidas) details.append(make('p', product.medidas));
  if (product.preco !== null) {
    details.append(make('p', formatPrice(product.preco)), button('Adicionar ao carrinho', () => changeQuantity(product, 1), 'botao'));
  }
  detailsDialog.showModal();
}

const searchable = value => value.normalize('NFD').replace(/\p{Diacritic}/gu, '').toLocaleLowerCase('pt-BR');

function renderProducts() {
  const query = searchable(search.value.trim());
  const filtered = products.filter(product => (category === 'Todos' || product.categoria === category)
    && searchable(`${product.nome} ${product.categoria}`).includes(query));
  grid.replaceChildren();
  for (const product of filtered) {
    const card = make('article', '', 'produto');
    if (photos.has(product.id)) {
      const photo = make('div', '', 'foto');
      const img = make('img');
      img.src = `/fotos/${product.id}.jpg`;
      img.alt = product.nome;
      img.loading = 'lazy';
      photo.append(img);
      card.append(photo);
    } else {
      const empty = make('div', 'Foto em breve', 'foto');
      card.append(empty);
    }
    const text = make('div', '', 'produto-conteudo');
    text.append(make('p', product.categoria, 'categoria'), make('h3', product.nome));
    if (product.preco !== null) text.append(make('p', formatPrice(product.preco), 'preco'));
    text.append(button('Ver detalhes', () => showDetails(product), 'texto-botao'));
    if (product.preco !== null) text.append(button('Adicionar ao carrinho', () => changeQuantity(product, 1), 'botao'));
    card.append(text);
    grid.append(card);
  }
  element('estado').textContent = filtered.length ? '' : 'Nenhum produto encontrado.';
}

for (const name of categories) {
  const control = button(name, () => {
    category = name;
    for (const choice of element('categorias').children) choice.setAttribute('aria-pressed', String(choice === control));
    renderProducts();
  });
  control.setAttribute('aria-pressed', String(name === category));
  element('categorias').append(control);
}

search.addEventListener('input', renderProducts);
element('abrir-carrinho').addEventListener('click', () => cartDialog.showModal());
for (const close of document.querySelectorAll('[data-fechar]')) {
  close.addEventListener('click', () => element(close.dataset.fechar).close());
}

renderCart();
element('estado').textContent = 'Carregando produtos…';
try {
  const response = await fetch('/api/catalogo');
  if (!response.ok) throw new Error('Catálogo indisponível');
  products = await response.json();
  renderProducts();
} catch {
  element('estado').textContent = 'Não foi possível carregar os produtos. Atualize a página para tentar novamente.';
}
