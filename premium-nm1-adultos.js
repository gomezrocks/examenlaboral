import { readFile } from 'node:fs/promises';
import { NM1_ADULTS_BANKS, NM1_ADULTS_CATALOG, NM1_ADULTS_PRODUCT, canSellNm1Adults } from './nm1-adultos-config.js';
import { examMembershipRef, getProduct } from './productos-examenes.js';
import { MONTHLY_AMOUNT } from './subscriptions-examenes.js';

export function registerNm1AdultPremium(app,admin) {
  const root='/examenes-libres-nm1';
  const product=getProduct(NM1_ADULTS_PRODUCT);

  app.get(root+'/oferta',async (request,response)=>{
    response.set('Cache-Control','no-store');
    const requested=request.query?.catalog;
    const supported=NM1_ADULTS_BANKS.has(requested);
    const available=supported&&await canSellNm1Adults(requested);
    return response.json({product:product.id,available,monthly:MONTHLY_AMOUNT,once:product.amount,
      currency:product.currency,catalog:supported?requested:NM1_ADULTS_CATALOG});
  });

  app.get(root+'/contenido',async (request,response)=>{
    response.set('Cache-Control','private, no-store');
    const token=/^Bearer (\S+)$/.exec(request.headers.authorization??'')?.[1];
    if(!token) return response.status(401).json({error:'Inicia sesión para comprobar tu acceso.'});
    let uid;
    try { ({uid}=await admin.auth().verifyIdToken(token,true)); }
    catch { return response.status(401).json({error:'Tu sesión expiró. Vuelve a ingresar.'}); }
    if(!uid) return response.status(401).json({error:'Inicia sesión para comprobar tu acceso.'});
    const bank=NM1_ADULTS_BANKS.get(request.query?.catalog);
    if(!bank) return response.status(409).json({error:'Actualiza la versión del simulador.'});

    try {
      const member=await examMembershipRef(admin.firestore(),product.id,uid).get();
      const entitlement=member.data()?.products?.[product.id];
      const until=entitlement?.premiumUntil;
      const untilMs=until?.toMillis?.()??(typeof until==='string'?Date.parse(until):NaN);
      const premium=entitlement?.premium===true&&(until===null||untilMs>Date.now());
      if(!premium) return response.json({product:product.id,premium:false});
      const content=JSON.parse(await readFile(bank,'utf8'));
      return response.json({product:product.id,premium:true,until:until===null?null:untilMs,...content});
    } catch(error) {
      console.error('Consulta de contenido NM1',error.name);
      return response.status(503).json({error:'No pudimos verificar Premium. Inténtalo de nuevo.'});
    }
  });
}
