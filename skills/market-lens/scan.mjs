import {readFileSync} from 'node:fs';
import {analyze} from './analyze.mjs';
if(process.argv.length!==3){console.error('Usage: node scan.mjs universe.json');process.exit(2);}
try{
 const universe=JSON.parse(readFileSync(process.argv[2],'utf8'));
 if(!universe||Array.isArray(universe)||typeof universe!=='object'||!Object.keys(universe).length)throw Error('Expected symbol-to-bars object');
 const report=Object.entries(universe).map(([symbol,bars])=>{try{return {symbol,...analyze(bars).at(-1)}}catch(e){return {symbol,status:'NO DATA',score:null,error:e.message}}});
 report.sort((a,b)=>Number(b.candidate??false)-Number(a.candidate??false)||(b.score??-1)-(a.score??-1));
 console.log(JSON.stringify({mode:'research-only',scoreMeaning:'heuristic, not probability',report},null,2));
}catch(e){console.error(e.message);process.exit(1);}
