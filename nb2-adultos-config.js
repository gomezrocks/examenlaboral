import { constants } from 'node:fs';
import { access } from 'node:fs/promises';

export const NB2_ADULTS_PRODUCT='examenesLibresNB2Adultos';
export const NB2_ADULTS_CATALOG='1.0.0';
export const NB2_ADULTS_BANKS=new Map([
  ['1.0.0',new URL('./banco-nb2-premium-v1.0.0.json',import.meta.url)]
]);

export async function canSellNb2Adults(catalog=NB2_ADULTS_CATALOG) {
  const bank=NB2_ADULTS_BANKS.get(catalog);
  if(!bank||process.env.EXAMENES_NB2_ADULTOS_PAGOS_HABILITADOS!=='true'||
    !process.env.MP_EXAMENES_ACCESS_TOKEN||!process.env.MP_EXAMENES_WEBHOOK_SECRET) return false;
  return access(bank,constants.R_OK).then(()=>true,()=>false);
}
