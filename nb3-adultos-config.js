import { constants } from 'node:fs';
import { access } from 'node:fs/promises';

export const NB3_ADULTS_PRODUCT='examenesLibresNB3Adultos';
export const NB3_ADULTS_BANK=new URL('./banco-nb3-premium-v1.0.0.json',import.meta.url);
export const NB3_ADULTS_CATALOG='1.0.0';

export async function canSellNb3Adults() {
  if(process.env.EXAMENES_NB3_ADULTOS_PAGOS_HABILITADOS!=='true'||
    !process.env.MP_EXAMENES_ACCESS_TOKEN||!process.env.MP_EXAMENES_WEBHOOK_SECRET) return false;
  return access(NB3_ADULTS_BANK,constants.R_OK).then(()=>true,()=>false);
}
