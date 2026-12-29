import { readFile } from 'node:fs/promises';
import { NB3_ADULTS_BANK, NB3_ADULTS_CATALOG, NB3_ADULTS_PRODUCT } from './nb3-adultos-config.js';
import { examMembershipRef, getProduct, isProductAvailableForSale } from './productos-examenes.js';
import { MONTHLY_AMOUNT } from './subscriptions-examenes.js';

export function registerNb3AdultPremium(app,admin) {
  const root='/examenes-libres-nb3';
  const product=getProduct(NB3_ADULTS_PRODUCT);

  app.get(root+'/oferta',async (request,response)=>{
    response.set('Cache-Control','no-store');
    const current=request.query?.catalog===NB3_ADULTS_CATALOG;
    const available=current&&await isProductAvailableForSale(product.id);
    return response.json({product:product.id,available,monthly:MONTHLY_AMOUNT,once:product.amount,
      currency:product.currency,catalog:NB3_ADULTS_CATALOG});
  });

  app.get(root+'/contenido',async (request,response)=>{
    response.set('Cache-Control','private, no-store');
    const token=/^Bearer (\S+)$/.exec(request.headers.authorization??'')?.[1];
    if(!token) return response.status(401).json({error:'Inicia sesión para comprobar tu acceso.'});
    let uid;
    try { ({uid}=await admin.auth().verifyIdToken(token,true)); }
    catch { return response.status(401).json({error:'Tu sesión expiró. Vuelve a ingresar.'}); }
    if(!uid) return response.status(401).json({error:'Inicia sesión para comprobar tu acceso.'});
    if(request.query?.catalog!==NB3_ADULTS_CATALOG) return response.status(409).json({error:'Actualiza la versión del simulador.'});

    try {
      const member=await examMembershipRef(admin.firestore(),product.id,uid).get();
      const entitlement=member.data()?.products?.[product.id];
      const until=entitlement?.premiumUntil;
      const untilMs=until?.toMillis?.()??(typeof until==='string'?Date.parse(until):NaN);
      const premium=entitlement?.premium===true&&(until===null||untilMs>Date.now());
      if(!premium) return response.json({product:product.id,premium:false});
      const content=JSON.parse(await readFile(NB3_ADULTS_BANK,'utf8'));
      return response.json({product:product.id,premium:true,until:until===null?null:untilMs,...content});
    } catch(error) {
      console.error('Consulta de contenido NB3',error.name);
      return response.status(503).json({error:'No pudimos verificar Premium. Inténtalo de nuevo.'});
    }
  });
}
