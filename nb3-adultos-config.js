import { constants } from 'node:fs';
import { access } from 'node:fs/promises';

export const NB3_ADULTS_PRODUCT='examenesLibresNB3Adultos';
export const NB3_ADULTS_CATALOG='1.0.2';
export const NB3_ADULTS_BANKS=new Map([
  ['1.0.0',new URL('./banco-nb3-premium-v1.0.0.json',import.meta.url)],
  ['1.0.1',new URL('./banco-nb3-premium-v1.0.1.json',import.meta.url)],
  ['1.0.2',new URL('./banco-nb3-premium-v1.0.2.json',import.meta.url)]
]);

export async function canSellNb3Adults(catalog=NB3_ADULTS_CATALOG) {
  const bank=NB3_ADULTS_BANKS.get(catalog);
  if(!bank||process.env.EXAMENES_NB3_ADULTOS_PAGOS_HABILITADOS!=='true'||
    !process.env.MP_EXAMENES_ACCESS_TOKEN||!process.env.MP_EXAMENES_WEBHOOK_SECRET) return false;
  return access(bank,constants.R_OK).then(()=>true,()=>false);
}
