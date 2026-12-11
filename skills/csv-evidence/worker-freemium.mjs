// Freemium production entrypoint. Legacy audit route and payment terms are preserved.
import app from './worker.mjs';
import {Hono} from 'hono';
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
// Additive discovery: retain legacy fields and route terms for existing agents.
const gateway=new Hono();
const origin='https://toyol-csv-evidence.ilhamraduan-bis.workers.dev';
const basicSchema={type:'object',required:['csv'],additionalProperties:false,properties:{csv:{type:'string',description:'Nonsensitive UTF-8 CSV; max 16 KiB, 200 data records, 30 columns'}}};
const repairSchema={type:'object',...inputSchema};
const products=[
 {name:'CSV Basic',method:'POST',url:origin+basic,priceUsdc:'0',description:'Free structural and duplicate summary; limited to 16 KiB, 200 data records and 30 columns. Shared rate limit.'},
 {name:'CSV Evidence',method:'POST',url:origin+'/v1/csv/audit',priceUsdc:'0.01',description:'Detailed audit with custom required and unique columns, record locations and SHA-256.'},
 {name:'CSV Repair Pro',method:'POST',url:origin+route,priceUsdc:'0.05',description:'Opt-in exact duplicate removal, blank record removal, selected-column trimming, cleaned CSV and before/after evidence. Does not invent missing values or merge conflicting records.'}
];
const metaHeaders={'Cache-Control':'public, max-age=300','Access-Control-Allow-Origin':'*'};
async function legacy(c){return (await app.request(c.req.url,{method:'GET'},c.env)).json();}
gateway.get('/',async c=>c.json({...await legacy(c),suiteVersion:'2.0',products,repairSample:origin+'/v2/csv/sample'},200,metaHeaders));
gateway.get('/.well-known/x402',async c=>{
 const old=await legacy(c);
 return c.json({...old,resources:[...old.resources,origin+route],tools:[...old.tools,{name:'csv_repair',url:origin+route,method:'POST',description:products[2].description,price:0.05,currency:'USDC',network,payTo,inputSchema:repairSchema,example}],freeTools:[{name:'csv_basic',url:origin+basic,method:'POST',price:0,inputSchema:basicSchema,example:{csv:'id,name\n1,Ada\n1,Ada\n'}}],repairSample:origin+'/v2/csv/sample'},200,metaHeaders);
});
gateway.get('/openapi.json',async c=>{
 const old=await legacy(c);
 const body=(schema,example)=>({required:true,content:{'application/json':{schema,example}}});
 const responses={'200':{description:'Successful result'},'400':{description:'Invalid input; not charged'},'413':{description:'Input too large'},'415':{description:'JSON required'}};
 old.paths[basic]={post:{operationId:'basicCsv',summary:products[0].description,security:[],requestBody:body(basicSchema,{csv:'id,name\n1,Ada\n1,Ada\n'}),responses:{...responses,'429':{description:'Free quota rate limited'},'503':{description:'Free tier unavailable'}}}};
 old.paths[route]={post:{operationId:'repairCsv',summary:products[2].description,'x-payment-info':{protocols:['x402'],price:{mode:'fixed',currency:'USD',amount:'0.05'}},security:[{x402:[]}],requestBody:body(repairSchema,example),responses:{...responses,'402':old.paths['/v1/csv/audit'].post.responses['402']}}};
 return c.json(old,200,metaHeaders);
});
gateway.get('/v2/csv/sample',async c=>c.json({input:example,result:await repairCsv(example),note:'Fixed synthetic sample, not an external paid settlement. Customer-supplied repair requires 0.05 USDC.'},200,metaHeaders));
gateway.route('/',app);
export default gateway;
