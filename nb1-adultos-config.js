import { constants } from 'node:fs';
import { access } from 'node:fs/promises';

export const NB1_ADULTS_PRODUCT='examenesLibresNB1Adultos';
export const NB1_ADULTS_CATALOG='1.0.0';
export const NB1_ADULTS_BANKS=new Map([
  ['1.0.0',new URL('./banco-nb1-premium-v1.0.0.json',import.meta.url)]
]);

export async function canSellNb1Adults(catalog=NB1_ADULTS_CATALOG) {
  const bank=NB1_ADULTS_BANKS.get(catalog);
  if(!bank||process.env.EXAMENES_NB1_ADULTOS_PAGOS_HABILITADOS!=='true'||
    !process.env.MP_EXAMENES_ACCESS_TOKEN||!process.env.MP_EXAMENES_WEBHOOK_SECRET) return false;
  return access(bank,constants.R_OK).then(()=>true,()=>false);
}
