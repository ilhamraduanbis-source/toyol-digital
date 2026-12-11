// Candidate entrypoint only. Production wrangler.jsonc still points at worker.mjs.
// Do not deploy until account-level free-plan limits and FREE_CSV_LIMITER are verified.
import app from './worker.mjs';
import {basicCsv,repairCsv} from './freemium.mjs';
import {paymentMiddleware,x402ResourceServer} from '@x402/hono';
import {ExactEvmScheme} from '@x402/evm/exact/server';
import {HTTPFacilitatorClient} from '@x402/core/server';
import {declareDiscoveryExtension,bazaarResourceServerExtension} from '@x402/extensions/bazaar';
const network='eip155:8453',payTo='0xac57ad3c3f233e5865c3cd652f67ffc82a7af431';
const route='/v2/csv/repair',basic='/v1/csv/basic';
const example={csv:'id,name\n1, Ada \n1, Ada \n2,\n',required:['name'],unique:['id'],operations:{trimColumns:['name'],deduplicateExactRecords:true}};
const inputSchema={properties:{csv:{type:'string'},required:{type:'array',items:{type:'string'}},unique:{type:'array',items:{type:'string'}},operations:{type:'object',properties:{trimColumns:{type:'array',items:{type:'string'}},removeBlankRecords:{type:'boolean'},deduplicateExactRecords:{type:'boolean'}},additionalProperties:false}},required:['csv'],additionalProperties:false};
const paymentRoute={['POST '+route]:{accepts:{scheme:'exact',price:'$0.05',network,payTo},description:'Opt-in deterministic CSV repair, cleaned copy, before/after audits and record-level change evidence. No inferred missing values.',mimeType:'application/json',extensions:declareDiscoveryExtension({bodyType:'json',input:example,inputSchema,output:{example:{schema:'toyol.csv-repair.v2',cleanedCsv:'id,name\r\n1,Ada\r\n2,\r\n',inputPreserved:true},schema:{type:'object',properties:{schema:{type:'string'},cleanedCsv:{type:'string'},inputPreserved:{type:'boolean'}}}}})}};
async function readBody(c,max){
 const length=c.req.header('content-length');
 if(length&&(!/^\d+$/.test(length)||Number(length)>max))throw Error('too_large');
 const reader=c.req.raw.clone().body?.getReader();
 if(!reader)return null;
 const chunks=[];let size=0;
 while(true){const {value,done}=await reader.read();if(done)break;size+=value.byteLength;if(size>max){await reader.cancel();throw Error('too_large');}chunks.push(value);}
 if(!size)return null;
 if(!c.req.header('content-type')?.toLowerCase().startsWith('application/json'))throw Error('content_type');
 const bytes=new Uint8Array(size);let offset=0;for(const chunk of chunks){bytes.set(chunk,offset);offset+=chunk.byteLength;}
 return JSON.parse(new TextDecoder('utf-8',{fatal:true}).decode(bytes));
}
function problem(c,e){return c.json({error:e.message==='too_large'?'Body too large':e.message==='content_type'?'application/json required':'Invalid CSV or request'},e.message==='too_large'?413:e.message==='content_type'?415:400);}
app.post(basic,async c=>{
 c.header('Cache-Control','no-store');
 if(c.req.header('payment-signature')||c.req.header('x-payment'))return c.json({error:'Do not send payment to free endpoint'},400);
 if(!c.env?.FREE_CSV_LIMITER?.limit)return c.json({error:'Free tier unavailable'},503);
 try{const r=await c.env.FREE_CSV_LIMITER.limit({key:'toyol-csv-basic-per-location'});if(!r.success)return c.json({error:'Free tier rate limited'},429,{'Retry-After':'60'});}catch{return c.json({error:'Free tier unavailable'},503);}
 try{const b=await readBody(c,16384*6+1024);if(!b||typeof b!=='object'||Array.isArray(b)||Object.keys(b).length!==1||!Object.hasOwn(b,'csv'))throw Error('bad fields');const result=await basicCsv(b.csv);return c.json({...result,repair:{...result.repair,availability:'payment-gated'}});}catch(e){return problem(c,e);}
});
app.use(route,async(c,next)=>{
 c.header('Cache-Control','no-store');
 if(c.req.method!=='POST')return c.json({error:'Method not allowed'},405,{'Allow':'POST'});
 const unsigned=!c.req.header('payment-signature')&&!c.req.header('x-payment');
 try{const b=await readBody(c,131072*6+65536);if(unsigned&&(b===null||b&&typeof b==='object'&&!Array.isArray(b)&&Object.keys(b).length===0))return next();c.set('repair',await repairCsv(b));}catch(e){return problem(c,e);}
 await next();
});
app.use(route,async(c,next)=>{
 const facilitator=new HTTPFacilitatorClient({url:'https://facilitator.payai.network'});
 const server=new x402ResourceServer(facilitator).register(network,new ExactEvmScheme()).registerExtension(bazaarResourceServerExtension);
 return paymentMiddleware(paymentRoute,server)(c,next);
});
app.post(route,c=>c.get('repair')?c.json(c.get('repair')):c.json({error:'CSV required'},400));
export default app;
