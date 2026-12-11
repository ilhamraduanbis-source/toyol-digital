import {auditCsv,parseCsv,MAX_BYTES} from './audit.mjs';

// Free diagnostics: bounded, no customer CSV or cell values returned.
export async function basicCsv(csv){
 if(typeof csv!=='string'||new TextEncoder().encode(csv).length>16384)throw Error('Basic input limit: 16 KiB');
 const rows=parseCsv(csv);
 if(!rows.length||rows.length>201||rows.some(r=>r.length>30))throw Error('Basic limit: 200 data records, 30 columns');
 const report=await auditCsv(csv);
 return {schema:'toyol.csv-basic.v1',records:report.records,columns:report.columns,pass:report.pass,totalFindings:report.totalFindings,counts:report.counts,limits:{bytes:16384,records:200,columns:30},fullAudit:{route:'/v1/csv/audit',priceUsdc:'0.01'},repair:{route:'/v2/csv/repair',priceUsdc:'0.05',availability:'requires deployment'}};
}
function quoteCell(s){return /[",\r\n]/.test(s)?'"'+s.replaceAll('"','""')+'"':s;}
function serialize(rows){return rows.map(r=>r.map(quoteCell).join(',')).join('\r\n')+'\r\n';}

// Explicit opt-in changes only. Never infer missing values, merge conflicting IDs or
// delete a nonidentical record. Reject ambiguous structure before payment.
export async function repairCsv(input){
 if(!input||typeof input!=='object'||Array.isArray(input)||Object.keys(input).some(k=>!['csv','required','unique','operations'].includes(k)))throw Error('Invalid request fields');
 const {csv,required=[],unique=[],operations={}}=input;
 if(!operations||typeof operations!=='object'||Array.isArray(operations)||Object.keys(operations).some(k=>!['trimColumns','removeBlankRecords','deduplicateExactRecords'].includes(k)))throw Error('Invalid operations');
 const {trimColumns=[],removeBlankRecords=false,deduplicateExactRecords=false}=operations;
 if(!Array.isArray(trimColumns)||trimColumns.length>100||trimColumns.some(x=>typeof x!=='string'||x.length>256)||typeof removeBlankRecords!=='boolean'||typeof deduplicateExactRecords!=='boolean')throw Error('Invalid operation values');
 const before=await auditCsv(csv,{required,unique});
 const [headers,...data]=parseCsv(csv);
 if(['EMPTY_HEADER','DUPLICATE_HEADER','ROW_WIDTH','UNKNOWN_RULE_COLUMN'].some(c=>before.counts[c]))throw Error('Ambiguous CSV structure or rules; no automatic repair');
 const columns=[...new Set(trimColumns)].map(c=>{const i=headers.indexOf(c);if(i<0)throw Error('Unknown trim column');return i;});
 const rows=[headers],seen=new Map(),changes=[],retainedOriginalRecords=[];
 for(let i=0;i<data.length;i++){
  const r=data[i],record=i+2;
  if(removeBlankRecords&&r.every(x=>!x.trim())){changes.push({operation:'REMOVE_BLANK_RECORD',record});continue;}
  const key=JSON.stringify(r);
  // Compare originals, not trimmed values. Trimming must not silently merge different source records.
  if(deduplicateExactRecords&&seen.has(key)){changes.push({operation:'REMOVE_EXACT_DUPLICATE',record,firstRecord:seen.get(key)});continue;}
  seen.set(key,record);
  const next=[...r],trimmed=[];
  for(const col of columns){const val=next[col].trim();if(val!==next[col]){next[col]=val;trimmed.push(col+1);}}
  if(trimmed.length)changes.push({operation:'TRIM_SELECTED_COLUMNS',record,columns:trimmed});
  rows.push(next);retainedOriginalRecords.push(record);
 }
 const cleanedCsv=changes.length?serialize(rows):csv;
 if(new TextEncoder().encode(cleanedCsv).length>MAX_BYTES)throw Error('Cleaned output exceeds 128 KiB; no repair delivered');
 const after=await auditCsv(cleanedCsv,{required,unique});
 const formulaLikeCells=rows.slice(1).reduce((n,row)=>n+row.filter(x=>/^[=+@-]/.test(x.trimStart())).length,0);
 return {schema:'toyol.csv-repair.v2',cleanedCsv,before,after,changes,retainedOriginalRecords,formulaLikeCells,warnings:[...(formulaLikeCells?['Formula-like cells retained verbatim; review before spreadsheet import.']:[]),...(!after.pass?['Unresolved findings remain; review before import.']:[])],inputPreserved:true};
}
