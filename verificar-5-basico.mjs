import assert from 'node:assert/strict';
import fs from 'node:fs';
import { getProduct, isProductAvailableForSale } from './productos-examenes.js';

const product=getProduct('examenesLibres5Basico');
assert.ok(product,'Falta registrar examenesLibres5Basico');
assert.equal(product.amount,12990);
assert.equal(product.currency,'CLP');
assert.equal(product.backUrl,'https://5basico.apruebatodo.cl/');

process.env.EXAMENES_5B_PAGOS_HABILITADOS='false';
assert.equal(await isProductAvailableForSale(product.id,{}),false);
process.env.EXAMENES_5B_PAGOS_HABILITADOS='true';
assert.equal(await isProductAvailableForSale(product.id,{}),true);

const subscriptions=fs.readFileSync(new URL('./subscriptions-examenes.js',import.meta.url),'utf8');
const orders=fs.readFileSync(new URL('./orders-examenes.js',import.meta.url),'utf8');
assert.match(subscriptions,/['"]examenesLibres5Basico['"]/);
assert.match(orders,/['"]examenesLibres5Basico['"]/);
assert.match(subscriptions,/const MONTHLY_AMOUNT = 4990/);

console.log(JSON.stringify({
  estado:'OK',
  producto:product.id,
  pagoUnico:product.amount,
  suscripcionMensual:4990,
  retorno:product.backUrl,
  variable:'EXAMENES_5B_PAGOS_HABILITADOS'
},null,2));
