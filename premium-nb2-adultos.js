import { readFile } from 'node:fs/promises';
import { NB2_ADULTS_BANKS, NB2_ADULTS_CATALOG, NB2_ADULTS_PRODUCT, canSellNb2Adults } from './nb2-adultos-config.js';
import { examMembershipRef, getProduct } from './productos-examenes.js';
import { MONTHLY_AMOUNT } from './subscriptions-examenes.js';

export function registerNb2AdultPremium(app,admin) {
  const root='/examenes-libres-nb2';
  const product=getProduct(NB2_ADULTS_PRODUCT);

  app.get(root+'/oferta',async (request,response)=>{
    response.set('Cache-Control','no-store');
    const requested=request.query?.catalog;
    const supported=NB2_ADULTS_BANKS.has(requested);
    const available=supported&&await canSellNb2Adults(requested);
    return response.json({product:product.id,available,monthly:MONTHLY_AMOUNT,once:product.amount,
      currency:product.currency,catalog:supported?requested:NB2_ADULTS_CATALOG});
  });

  app.get(root+'/contenido',async (request,response)=>{
    response.set('Cache-Control','private, no-store');
    const token=/^Bearer (\S+)$/.exec(request.headers.authorization??'')?.[1];
    if(!token) return response.status(401).json({error:'Inicia sesión para comprobar tu acceso.'});
    let uid;
    try { ({uid}=await admin.auth().verifyIdToken(token,true)); }
    catch { return response.status(401).json({error:'Tu sesión expiró. Vuelve a ingresar.'}); }
    if(!uid) return response.status(401).json({error:'Inicia sesión para comprobar tu acceso.'});
    const bank=NB2_ADULTS_BANKS.get(request.query?.catalog);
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
      console.error('Consulta de contenido NB2',error.name);
      return response.status(503).json({error:'No pudimos verificar Premium. Inténtalo de nuevo.'});
    }
  });
}
