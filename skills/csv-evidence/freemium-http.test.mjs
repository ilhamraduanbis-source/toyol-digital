import test from 'node:test';
import assert from 'node:assert/strict';
import app from './worker-freemium.mjs';
const origin='https://toyol.invalid';
const post=(path,body,env={},headers={})=>app.request(origin+path,{method:'POST',headers:{'content-type':'application/json',...headers},body:JSON.stringify(body)},env);
const allow={FREE_CSV_LIMITER:{limit:async()=>({success:true})}};
test('existing health unchanged',async()=>assert.equal((await app.request(origin+'/health')).status,200));
test('free fails closed when no limiter',async()=>assert.equal((await post('/v1/csv/basic',{csv:'a\n1'})).status,503));
test('free limiter denial',async()=>assert.equal((await post('/v1/csv/basic',{csv:'a\n1'},{FREE_CSV_LIMITER:{limit:async()=>({success:false})}})).status,429));
test('free bounded diagnostics no payment',async()=>{const r=await post('/v1/csv/basic',{csv:'a\n1\n1'},allow);assert.equal(r.status,200);const j=await r.json();assert.equal(j.counts.DUPLICATE_RECORD,1);assert.equal(r.headers.has('payment-required'),false);assert.equal('cleanedCsv' in j,false);});
test('free rejects payment header',async()=>assert.equal((await post('/v1/csv/basic',{csv:'a\n1'},allow,{'payment-signature':'invalid'})).status,400));
test('free rejects extra rules',async()=>assert.equal((await post('/v1/csv/basic',{csv:'a\n1',required:['a']},allow)).status,400));
test('paid repair rejects malformed input before payment',async()=>assert.equal((await post('/v2/csv/repair',{csv:'a,b\n1'})).status,400));
test('paid empty signed input rejected',async()=>assert.equal((await post('/v2/csv/repair',{}, {},{'payment-signature':'invalid'})).status,400));
test('paid quote uses correct asset, network, recipient and price',async()=>{const r=await post('/v2/csv/repair',{csv:'a\n1'});assert.equal(r.status,402);const q=JSON.parse(Buffer.from(r.headers.get('payment-required'),'base64').toString());assert.equal(q.x402Version,2);const a=q.accepts.find(x=>x.network==='eip155:8453');assert.equal(a.amount,'50000');assert.equal(a.asset.toLowerCase(),'0x833589fcd6edb6e08f4c7c32d4f71b54bda02913');assert.equal(a.payTo.toLowerCase(),'0xac57ad3c3f233e5865c3cd652f67ffc82a7af431');assert.ok(q.extensions?.bazaar);});
test('original audit price unchanged',async()=>{const r=await post('/v1/csv/audit',{csv:'a\n1'});assert.equal(r.status,402);const q=JSON.parse(Buffer.from(r.headers.get('payment-required'),'base64').toString());assert.equal(q.accepts.find(x=>x.network==='eip155:8453').amount,'10000');});

test('discovery preserves original audit while listing all tiers',async()=>{const root=await (await app.request(origin+'/')).json();assert.equal(root.route,'POST /v1/csv/audit');assert.equal(root.price,'0.01 USDC');assert.equal(root.suiteVersion,'2.0');assert.deepEqual(root.products.map(x=>x.priceUsdc),['0','0.01','0.05']);const m=await (await app.request(origin+'/.well-known/x402')).json();assert.equal(m.tools.find(x=>x.name==='csv_audit').price,0.01);assert.equal(m.tools.find(x=>x.name==='csv_repair').price,0.05);assert.equal(m.freeTools[0].price,0);const o=await (await app.request(origin+'/openapi.json')).json();assert.equal(o.paths['/v1/csv/audit'].post['x-payment-info'].price.amount,'0.01');assert.equal(o.paths['/v2/csv/repair'].post['x-payment-info'].price.amount,'0.05');assert.deepEqual(o.paths['/v1/csv/basic'].post.security,[]);});
test('fixed repair sample demonstrates actual output without payment',async()=>{const r=await app.request(origin+'/v2/csv/sample');assert.equal(r.status,200);const j=await r.json();assert.equal(j.result.schema,'toyol.csv-repair.v2');assert.equal(j.result.before.records,3);assert.equal(j.result.after.records,2);assert.equal(j.result.inputPreserved,true);assert.equal(r.headers.has('payment-required'),false);});
