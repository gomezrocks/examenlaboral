import { constants } from 'node:fs';
import { access } from 'node:fs/promises';

export const NM1_ADULTS_PRODUCT='examenesLibresNM1Adultos';
export const NM1_ADULTS_CATALOG='1.0.0';
export const NM1_ADULTS_BANKS=new Map([
  ['1.0.0',new URL('./banco-nm1-premium-v1.0.0.json',import.meta.url)]
]);

export async function canSellNm1Adults(catalog=NM1_ADULTS_CATALOG) {
  const bank=NM1_ADULTS_BANKS.get(catalog);
  if(!bank||process.env.EXAMENES_NM1_ADULTOS_PAGOS_HABILITADOS!=='true'||
    !process.env.MP_EXAMENES_ACCESS_TOKEN||!process.env.MP_EXAMENES_WEBHOOK_SECRET) return false;
  return access(bank,constants.R_OK).then(()=>true,()=>false);
}
