import { constants } from 'node:fs';
import { access } from 'node:fs/promises';

export const NM2_ADULTS_PRODUCT = 'examenesLibresNM2Adultos';
export const NM2_ADULTS_BANK = new URL('./banco-nm2-premium.json', import.meta.url);

export async function canSellNm2Adults() {
  if (process.env.EXAMENES_NM2_ADULTOS_PAGOS_HABILITADOS !== 'true' ||
      !process.env.MP_EXAMENES_ACCESS_TOKEN || !process.env.MP_EXAMENES_WEBHOOK_SECRET) {
    return false;
  }
  try {
    await access(NM2_ADULTS_BANK, constants.R_OK);
    return true;
  } catch {
    return false;
  }
}
