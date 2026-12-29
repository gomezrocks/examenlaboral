import { access, readFile } from 'node:fs/promises';
import { NM2_ADULTS_BANK, NM2_ADULTS_PRODUCT } from './nm2-adultos-config.js';
import { examMembershipRef, getProduct, isProductAvailableForSale } from './productos-examenes.js';
import { MONTHLY_AMOUNT } from './subscriptions-examenes.js';

const root='/examenes-libres-nm2';
const banks=new Map([
  ['1.0.8',new URL('./banco-nm2-premium-v1.0.8.json',import.meta.url)],
  ['1.1.0',new URL('./banco-nm2-premium-v1.1.0.json',import.meta.url)]
]);

export function registerNm2AdultPremium(app, admin) {
  const product=getProduct(NM2_ADULTS_PRODUCT);
  const db=admin.firestore();

  app.get(root+'/oferta',async (request,response)=>{
    response.set('Cache-Control','no-store');
    const requested=request.query?.catalog;
    const path=banks.get(requested);
    const ready=path?await access(path).then(()=>true,()=>false):requested===undefined;
    const available=ready&&await isProductAvailableForSale(product.id,db);
    response.json({
      product:product.id,available,monthly:MONTHLY_AMOUNT,once:product.amount,currency:product.currency,
      ...(path&&ready?{catalog:requested}:{})
    });
  });

  app.get(root+'/contenido',async (request,response)=>{
    response.set('Cache-Control','private, no-store');
    const token=/^Bearer (\S+)$/.exec(request.headers.authorization??'')?.[1];
    if(!token) return response.status(401).json({error:'Inicia sesión para comprobar tu acceso.'});
    let uid;
    try { ({uid}=await admin.auth().verifyIdToken(token,true)); }
    catch { return response.status(401).json({error:'Tu sesión expiró. Vuelve a ingresar.'}); }
    if(!uid) return response.status(401).json({error:'Inicia sesión para comprobar tu acceso.'});

    try {
      const member=await examMembershipRef(db,product.id,uid).get();
      const access=member.data()?.products?.[product.id];
      const until=access?.premiumUntil;
      const untilMs=until?.toMillis?.()??(typeof until==='string'?Date.parse(until):NaN);
      const premium=access?.premium===true&&(until===null||untilMs>Date.now());
      if(!premium) return response.json({product:product.id,premium:false});
      const path=banks.get(request.query?.catalog)??NM2_ADULTS_BANK;
      const content=JSON.parse(await readFile(path,'utf8'));
      return response.json({product:product.id,premium:true,until:until===null?null:untilMs,...content});
    } catch(error) {
      console.error('Consulta de contenido NM2',error.name);
      return response.status(503).json({error:'No pudimos comprobar el acceso. Intenta nuevamente.'});
    }
  });
}
