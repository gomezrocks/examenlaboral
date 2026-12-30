import { NM2_ADULTS_PRODUCT, canSellNm2Adults } from './nm2-adultos-config.js';

import { NB3_ADULTS_PRODUCT, canSellNb3Adults } from './nb3-adultos-config.js';
import { NM1_ADULTS_PRODUCT, canSellNm1Adults } from './nm1-adultos-config.js';
import { NB2_ADULTS_PRODUCT, canSellNb2Adults } from './nb2-adultos-config.js';
import { NB1_ADULTS_PRODUCT, canSellNb1Adults } from './nb1-adultos-config.js';

// Exámenes Libres: ID de producto separado por curso.
// La disponibilidad para VENDER no es lo mismo que la capacidad de acreditar
// compras previamente iniciadas. No desactivar webhooks cuando se apaga venta.

const PRODUCTS = Object.freeze({
  examenesLibres1Basico: Object.freeze({
    id: 'examenesLibres1Basico',
    reason: 'Exámenes Libres 1° Básico Premium - ApruebaTodo',
    amount: 12990, currency: 'CLP',
    backUrl: 'https://1basico.apruebatodo.cl/'
  }),
  examenesLibres2Basico: Object.freeze({
    id: 'examenesLibres2Basico',
    reason: 'Exámenes Libres 2° Básico Premium - ApruebaTodo',
    amount: 12990, currency: 'CLP',
    backUrl: 'https://2basico.apruebatodo.cl/'
  }),
  examenesLibres3Basico: Object.freeze({
    id: 'examenesLibres3Basico',
    reason: 'Exámenes Libres 3° Básico Premium - ApruebaTodo',
    amount: 12990, currency: 'CLP',
    backUrl: 'https://3basico.apruebatodo.cl/'
  }),
  examenesLibres4Basico: Object.freeze({
    id: 'examenesLibres4Basico',
    reason: 'Exámenes Libres 4° Básico Premium - ApruebaTodo',
    amount: 12990, currency: 'CLP',
    backUrl: 'https://4basico.apruebatodo.cl/'
  }),
  examenesLibres5Basico: Object.freeze({
    id: 'examenesLibres5Basico',
    reason: 'Exámenes Libres 5° Básico Premium - ApruebaTodo',
    amount: 12990, currency: 'CLP',
    backUrl: 'https://5basico.apruebatodo.cl/'
  }),
  examenesLibres6Basico: Object.freeze({
    id: 'examenesLibres6Basico',
    reason: 'Exámenes Libres 6° Básico Premium - ApruebaTodo',
    amount: 12990, currency: 'CLP',
    backUrl: 'https://6basico.apruebatodo.cl/'
  }),
  examenesLibres7Basico: Object.freeze({
    id: 'examenesLibres7Basico',
    reason: 'Exámenes Libres 7° Básico Premium - ApruebaTodo',
    amount: 12990, currency: 'CLP',
    backUrl: 'https://7basico.apruebatodo.cl/'
  }),
  examenesLibres8Basico: Object.freeze({
    id: 'examenesLibres8Basico',
    reason: 'Exámenes Libres 8° Básico Premium - ApruebaTodo',
    amount: 12990, currency: 'CLP',
    backUrl: 'https://8basico.apruebatodo.cl/'
  }),
  examenesLibres1Medio: Object.freeze({
    id: 'examenesLibres1Medio',
    reason: 'Exámenes Libres 1° Medio Premium - ApruebaTodo',
    amount: 12990, currency: 'CLP',
    backUrl: 'https://1medio.apruebatodo.cl/'
  }),
  examenesLibres2Medio: Object.freeze({
    id: 'examenesLibres2Medio',
    reason: 'Exámenes Libres 2° Medio Premium - ApruebaTodo',
    amount: 12990, currency: 'CLP',
    backUrl: 'https://2medio.apruebatodo.cl/'
  }),
  examenesLibres3Medio: Object.freeze({
    id: 'examenesLibres3Medio',
    reason: 'Exámenes Libres 3° Medio Premium - ApruebaTodo',
    amount: 12990, currency: 'CLP',
    backUrl: 'https://3medio.apruebatodo.cl/'
  }),
  examenesLibres4Medio: Object.freeze({
    id: 'examenesLibres4Medio',
    reason: 'Exámenes Libres 4° Medio Premium - ApruebaTodo',
    amount: 12990, currency: 'CLP',
    backUrl: 'https://4medio.apruebatodo.cl/'
  }),
  [NB3_ADULTS_PRODUCT]: Object.freeze({
    id: NB3_ADULTS_PRODUCT,
    reason: 'Exámenes Libres 7° y 8° Básico Adultos Premium - ApruebaTodo',
    amount: 12990, currency: 'CLP',
    backUrl: 'https://7y8basicoadultos.apruebatodo.cl/?premium=retorno'
  }),
  [NM1_ADULTS_PRODUCT]: Object.freeze({
    id: NM1_ADULTS_PRODUCT,
    reason: 'Exámenes Libres 1° y 2° Medio Adultos Premium - ApruebaTodo',
    amount: 12990, currency: 'CLP',
    backUrl: 'https://1y2medioadultos.apruebatodo.cl/?premium=retorno'
  }),
  [NB2_ADULTS_PRODUCT]: Object.freeze({
    id: NB2_ADULTS_PRODUCT,
    reason: 'Exámenes Libres 5° y 6° Básico Adultos Premium - ApruebaTodo',
    amount: 12990, currency: 'CLP',
    backUrl: 'https://5y6basicoadultos.apruebatodo.cl/?premium=retorno'
  }),
  [NB1_ADULTS_PRODUCT]: Object.freeze({
    id: NB1_ADULTS_PRODUCT,
    reason: 'Exámenes Libres 1° a 4° Básico Adultos Premium - ApruebaTodo',
    amount: 12990, currency: 'CLP',
    backUrl: 'https://1a4basicoadultos.apruebatodo.cl/?premium=retorno'
  }),
  [NM2_ADULTS_PRODUCT]: Object.freeze({
    id: NM2_ADULTS_PRODUCT,
    reason: 'Exámenes Libres 3° y 4° Medio Adultos Premium - ApruebaTodo',
    amount: 12990, currency: 'CLP',
    backUrl: 'https://3y4medioadultos.apruebatodo.cl/?premium=retorno'
  })
});

// Siempre permite verificar compras antiguas, incluso si la venta está pausada.
export function getProduct(id) {
  return Object.prototype.hasOwnProperty.call(PRODUCTS, id) ? PRODUCTS[id] : null;
}

export function examMembershipRef(db, productId, uid) {
  const collection=productId===NB1_ADULTS_PRODUCT?'examenes_libres_nb1_entitlements':
    productId===NB2_ADULTS_PRODUCT?'examenes_libres_nb2_entitlements':
    productId===NM1_ADULTS_PRODUCT?'examenes_libres_nm1_entitlements':
    productId===NB3_ADULTS_PRODUCT?'examenes_libres_nb3_entitlements':
    productId===NM2_ADULTS_PRODUCT?'examenes_libres_nm2_entitlements':'users';
  return db.collection(collection).doc(uid);
}

// Protege NUEVOS checkouts; esta verificación ocurre en Render, no en el navegador.
export async function isProductAvailableForSale(productId, db) {
  if (productId === NB3_ADULTS_PRODUCT) return canSellNb3Adults();
  if (productId === NM1_ADULTS_PRODUCT) return canSellNm1Adults();
  if (productId === NB2_ADULTS_PRODUCT) return canSellNb2Adults();
  if (productId === NB1_ADULTS_PRODUCT) return canSellNb1Adults();
  if (productId === NM2_ADULTS_PRODUCT) return canSellNm2Adults();
  if (productId === 'examenesLibres4Medio') return process.env.EXAMENES_4M_PAGOS_HABILITADOS === 'true';
  if (productId === 'examenesLibres3Medio') return process.env.EXAMENES_3M_PAGOS_HABILITADOS === 'true';
  if (productId === 'examenesLibres2Medio') return process.env.EXAMENES_2M_PAGOS_HABILITADOS === 'true';
  if (productId === 'examenesLibres1Medio') return process.env.EXAMENES_1M_PAGOS_HABILITADOS === 'true';
  if (productId === 'examenesLibres8Basico') return process.env.EXAMENES_8B_PAGOS_HABILITADOS === 'true';
  if (productId === 'examenesLibres7Basico') return process.env.EXAMENES_7B_PAGOS_HABILITADOS === 'true';
  if (productId === 'examenesLibres6Basico') return process.env.EXAMENES_6B_PAGOS_HABILITADOS === 'true';
  if (productId === 'examenesLibres5Basico') return process.env.EXAMENES_5B_PAGOS_HABILITADOS === 'true';
  if (productId === 'examenesLibres4Basico') return process.env.EXAMENES_4B_PAGOS_HABILITADOS === 'true';
  if (productId === 'examenesLibres3Basico') return process.env.EXAMENES_3B_PAGOS_HABILITADOS === 'true';
  if (productId !== 'examenesLibres2Basico') return productId === 'examenesLibres1Basico';
  if (process.env.EXAMENES_2B_PAGOS_HABILITADOS !== 'true') return false;
  // La docente debe aprobar el contenido antes de publicar el producto.
  const snap = await db.doc('banco_2basico/revision').get();
  if (!snap.exists) return false;
  const manifest = snap.data() || {};
  return manifest.estado === 'publicado' && manifest.totalPreguntas === 400 && Boolean(manifest.version);
}
