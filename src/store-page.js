// The Style website: a separate web page that knows nothing about the app except the
// messages they exchange. In a real app this page would run inside a React Native WebView.
import './store-page.css';
import { products, offers } from '../shared/data.js';
import { productSvg } from '../shared/art.js';

const root = document.getElementById('store');
const product = products[new URLSearchParams(location.search).get('p')] || products.towel;
const insideApp = window.parent !== window;
const tellApp = (message) => insideApp && window.parent.postMessage(message, location.origin);
const money = (n) => `£${n.toFixed(2)}`;

let customer = null;
let chosen = null;
let added = false;

function signInWall() {
  root.innerHTML = `
    <header><strong>Pellow Style</strong><span>Not signed in</span></header>
    <section class="wall">
      <h1>Sign in to keep shopping</h1>
      <p>You are signed in to the app, but this website doesn’t know that.</p>
      <div class="field" aria-hidden="true">Email address</div>
      <div class="field" aria-hidden="true">Password</div>
      <button id="again">Sign in again</button>
    </section>`;
  root.querySelector('#again').onclick = () => {
    tellApp({ type: 'signed-in-again' });
    customer = { firstName: null };
    show();
  };
}

function show() {
  const perk = customer.perk && offers[customer.perk];
  root.innerHTML = `
    <header><strong>Pellow Style</strong><span>${customer.firstName ? `Signed in as ${customer.firstName}` : 'Signed in'}</span></header>
    <div class="photo">${productSvg(product.id)}</div>
    <section>
      <h1>${product.name}</h1>
      <p>${product.detail}</p>
      <p class="price">${money(product.price)}</p>
      ${perk ? `<p class="perk">Your ${money(perk.back)} perk is on</p>` : ''}
      <fieldset><legend>${customer.savedSize && product.sizes.includes(customer.savedSize) ? 'Size, set to the one you saved' : 'Size'}</legend>
        ${product.sizes.map((s) => `<button class="size" data-size="${s}" aria-pressed="${s === chosen}">${s}</button>`).join('')}
      </fieldset>
      <button id="add" ${added ? 'disabled' : ''}>${added ? 'Added to bag' : chosen ? 'Add to bag' : 'Choose a size'}</button>
    </section>`;
  root.querySelectorAll('.size').forEach((b) => {
    b.onclick = () => { chosen = b.dataset.size; added = false; show(); root.querySelector(`[data-size="${chosen}"]`).focus(); };
  });
  root.querySelector('#add').onclick = () => {
    if (!chosen) return;
    added = true;
    tellApp({ type: 'added-to-bag', product: product.id, size: chosen });
    show();
  };
}

window.addEventListener('message', (event) => {
  if (event.origin !== location.origin || event.source !== window.parent) return;
  if (event.data.type === 'session') {
    customer = event.data;
    chosen = product.sizes.includes(customer.savedSize) ? customer.savedSize : product.sizes.length === 1 ? product.sizes[0] : null;
    show();
  }
  if (event.data.type === 'no-session') signInWall();
});

if (insideApp) tellApp({ type: 'ready' });
else signInWall();
