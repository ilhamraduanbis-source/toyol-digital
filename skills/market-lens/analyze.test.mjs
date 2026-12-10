import {test} from 'node:test';
import assert from 'node:assert/strict';
import {analyze} from './analyze.mjs';
function fixture(){return Array.from({length:100},(_,i)=>{const p=100+i*.3+(i===99?2:0);return {time:i,open:p-.3,high:p+.5,low:p-.5,close:p,volume:i===99?200:100,closed:true}});}
function throws(fn){try{fn();return false;}catch{return true;}}
test("strong breakout",()=>assert.equal((()=>{const b=fixture();return analyze(b).at(-1).score===100&&analyze(b).at(-1).candidate})(),true));
test("quiet volume blocks",()=>assert.equal((()=>{const b=fixture();b.at(-1).volume=100;return !analyze(b).at(-1).candidate})(),true));
test("zero baseline fails closed",()=>assert.equal((()=>{const b=fixture();b.slice(-21,-1).forEach(x=>x.volume=0);return analyze(b).at(-1).status==="NO DATA"})(),true));
test("liquidity gate",()=>assert.equal((()=>!analyze(fixture(),{minTurnover:1e9}).at(-1).gate)(),true));
test("ATR gate",()=>assert.equal((()=>!analyze(fixture(),{maxAtrPct:0.5}).at(-1).gate)(),true));
test("no future dependence",()=>assert.equal((()=>{const b=fixture(),r=analyze(b).at(-1);const x={...b.at(-1),time:101,volume:400};return JSON.stringify(r)===JSON.stringify(analyze([...b,x]).at(-2))})(),true));
test("unclosed rejected",()=>assert.equal((()=>{const b=fixture();b.at(-1).closed=false;return throws(()=>analyze(b))})(),true));
test("duplicate time rejected",()=>assert.equal((()=>{const b=fixture();b.at(-1).time=98;return throws(()=>analyze(b))})(),true));
test("short history rejected",()=>assert.equal((()=>throws(()=>analyze(fixture().slice(1))))(),true));
test("bad OHLC rejected",()=>assert.equal((()=>{const b=fixture();b.at(-1).high=0;return throws(()=>analyze(b))})(),true));
test("no repeat trigger",()=>assert.equal((()=>{const b=fixture();const p=b.at(-1).close;b.push({time:100,open:p,high:p+3,low:p-1,close:p+2,volume:250,closed:true});const r=analyze(b);return r.at(-1).candidate&&!r.at(-1).trigger})(),true));
test("invalid options rejected",()=>assert.equal((()=>throws(()=>analyze(fixture(),{threshold:101})))(),true));
