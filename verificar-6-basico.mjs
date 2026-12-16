import assert from 'node:assert/strict';
import fs from 'node:fs';
import { getProduct, isProductAvailableForSale } from './productos-examenes.js';

const ids=Array.from({length:6},(_,index)=>`examenesLibres${index+1}Basico`);
for(const id of ids)assert.ok(getProduct(id),`Se perdió el producto ${id}`);

const product=getProduct('examenesLibres6Basico');
assert.equal(product.amount,12990);
assert.equal(product.currency,'CLP');
assert.equal(product.backUrl,'https://6basico.apruebatodo.cl/');
assert.match(product.reason,/6° Básico/);

process.env.EXAMENES_6B_PAGOS_HABILITADOS='false';
assert.equal(await isProductAvailableForSale(product.id,{}),false);
process.env.EXAMENES_6B_PAGOS_HABILITADOS='true';
assert.equal(await isProductAvailableForSale(product.id,{}),true);

const subscriptions=fs.readFileSync(new URL('./subscriptions-examenes.js',import.meta.url),'utf8');
const orders=fs.readFileSync(new URL('./orders-examenes.js',import.meta.url),'utf8');
const products=fs.readFileSync(new URL('./productos-examenes.js',import.meta.url),'utf8');
assert.match(subscriptions,/['"]examenesLibres6Basico['"]/);
assert.match(orders,/['"]examenesLibres6Basico['"]/);
assert.match(subscriptions,/const MONTHLY_AMOUNT = 4990/);
assert.match(products,/EXAMENES_6B_PAGOS_HABILITADOS/);
assert.doesNotMatch(products,/ACCESS_TOKEN|WEBHOOK_SECRET/);

console.log(JSON.stringify({
  estado:'OK',
  productosConservados:ids.length,
  producto:product.id,
  pagoUnico:product.amount,
  suscripcionMensual:4990,
  retorno:product.backUrl,
  variable:'EXAMENES_6B_PAGOS_HABILITADOS'
},null,2));
