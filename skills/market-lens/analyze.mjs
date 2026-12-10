export function analyze(bars, options = {}) {
  const cfg = {threshold:75,minTurnover:0,minVolRatio:1.2,minAtrPct:0.5,maxAtrPct:8,...options};
  if (!Array.isArray(bars) || bars.length < 100) throw Error("At least 100 closed OHLCV bars required");
  if (!Object.values(cfg).every(Number.isFinite) || cfg.threshold<60 || cfg.threshold>100 || cfg.minVolRatio<1 || cfg.minAtrPct<0 || cfg.maxAtrPct<cfg.minAtrPct || cfg.minTurnover<0) throw Error("Invalid configuration");
  for (let i=0;i<bars.length;i++){
    const b=bars[i];
    if (!b || !Number.isFinite(b.time) || (i && b.time<=bars[i-1].time) || ![b.open,b.high,b.low,b.close,b.volume].every(Number.isFinite) || Math.min(b.open,b.high,b.low,b.close)<=0 || b.volume<0 || b.high<Math.max(b.open,b.close,b.low) || b.low>Math.min(b.open,b.close) || b.closed!==true) throw Error("Invalid/unclosed bar at "+i);
  }
  const avg = arr=>arr.reduce((a,b)=>a+b,0)/arr.length;
  let e20=bars[0].close,e50=e20,previous=false;
  const rows=[];
  for(let i=0;i<bars.length;i++){
    const b=bars[i];
    e20+=(b.close-e20)*2/21; e50+=(b.close-e50)*2/51;
    if(i<99) continue;
    const prior=bars.slice(i-20,i);
    const vbase=avg(prior.map(x=>x.volume));
    const vr=vbase>0?b.volume/vbase:null;
    const priorHigh=Math.max(...prior.map(x=>x.high));
    const atr=avg(bars.slice(i-13,i+1).map((x,j)=>{const p=bars[i-14+j].close;return Math.max(x.high-x.low,Math.abs(x.high-p),Math.abs(x.low-p));}));
    const atrPct=100*atr/b.close,turnover=avg(prior.map(x=>x.close*x.volume));
    const ready=vr!==null&&b.volume>0&&[vr,atrPct,turnover,e20,e50].every(Number.isFinite);
    const trend=(b.close>e20?15:0)+(e20>e50?20:0);
    const momentum=(b.close>bars[i-3].close?10:0)+(b.close>bars[i-10].close?15:0);
    const volScore=vr===null?0:vr>=1.5?20:vr>=1.2?10:0;
    const breakout=b.close>priorHigh?20:b.close>=priorHigh*.98?10:0;
    const score=trend+momentum+volScore+breakout;
    const gate=ready&&e20>e50&&vr>=cfg.minVolRatio&&atrPct>=cfg.minAtrPct&&atrPct<=cfg.maxAtrPct&&turnover>=cfg.minTurnover;
    const candidate=gate&&score>=cfg.threshold;
    rows.push({time:b.time,score:ready?score:null,trend,momentum,volScore,breakout,relativeVolume:vr,atrPct,averagePriceVolume:turnover,gate,candidate,trigger:candidate&&!previous,status:!ready?"NO DATA":candidate?"CANDIDATE":score<=45?"WEAK":"WATCH"});
    previous=candidate;
  }
  return rows;
}
