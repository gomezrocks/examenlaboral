import assert from 'node:assert/strict';
import fs from 'node:fs';
import { getProduct, isProductAvailableForSale } from './productos-examenes.js';

const previous=[...Array.from({length:8},(_,index)=>`examenesLibres${index+1}Basico`),'examenesLibres1Medio','examenesLibres2Medio'];
for(const id of previous)assert.ok(getProduct(id),`Se perdió el producto ${id}`);

const product=getProduct('examenesLibres3Medio');
assert.equal(product.amount,12990);
assert.equal(product.currency,'CLP');
assert.equal(product.backUrl,'https://3medio.apruebatodo.cl/');
assert.match(product.reason,/3° Medio/);

process.env.EXAMENES_3M_PAGOS_HABILITADOS='false';
assert.equal(await isProductAvailableForSale(product.id,{}),false);
process.env.EXAMENES_3M_PAGOS_HABILITADOS='true';
assert.equal(await isProductAvailableForSale(product.id,{}),true);

const subscriptions=fs.readFileSync(new URL('./subscriptions-examenes.js',import.meta.url),'utf8');
const orders=fs.readFileSync(new URL('./orders-examenes.js',import.meta.url),'utf8');
const products=fs.readFileSync(new URL('./productos-examenes.js',import.meta.url),'utf8');
assert.match(subscriptions,/['"]examenesLibres3Medio['"]/);
assert.match(orders,/['"]examenesLibres3Medio['"]/);
assert.match(subscriptions,/const MONTHLY_AMOUNT = 4990/);
assert.match(products,/EXAMENES_3M_PAGOS_HABILITADOS/);
assert.doesNotMatch(products,/ACCESS_TOKEN|WEBHOOK_SECRET/);

console.log(JSON.stringify({estado:'OK',productosAnterioresConservados:previous.length,producto:product.id,pagoUnico:product.amount,suscripcionMensual:4990,retorno:product.backUrl,variable:'EXAMENES_3M_PAGOS_HABILITADOS'},null,2));
