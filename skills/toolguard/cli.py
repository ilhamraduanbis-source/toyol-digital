"""Local ToolGuard CLI. No tool execution, external calls, or production auto-pass."""
import argparse, json, math, pathlib, re, sys, hashlib
from collections import Counter
from dataclasses import asdict
from toolguard import screen, norm, MAX_BYTES

class Model:
    def __init__(self,path):
        raw=pathlib.Path(path).read_bytes()
        if len(raw)>8_000_000:raise ValueError("model_size")
        m=json.loads(raw)
        if m.get("schema")!=1 or m.get("ngram_range")!=[3,5] or m.get("sublinear_tf") is not True:raise ValueError("model_schema")
        self.v=m["vocabulary"];self.idf=m["idf"];self.coef=m["coef"];self.bias=float(m["intercept"])
        n=len(self.v)
        if not 0<n<=20000 or len(self.idf)!=n or len(self.coef)!=n or set(self.v.values())!=set(range(n)):raise ValueError("model_shape")
        if not all(math.isfinite(x) for x in [self.bias,*self.idf,*self.coef]):raise ValueError("model_numeric")
        self.cut=float(m["thresholds"]["cascade"])
        if not 0<=self.cut<=1:raise ValueError("threshold")
        self.sha256=hashlib.sha256(raw).hexdigest()
    def score(self,text):
        text=re.sub(r"\s\s+"," "," ".join(norm(text).split()))
        if len(text)>MAX_BYTES:raise ValueError("input_limit")
        counts=Counter(self.v[g] for k in (3,4,5) for i in range(len(text)-k+1) if (g:=text[i:i+k]) in self.v)
        f={i:(1+math.log(c))*self.idf[i] for i,c in counts.items()}
        length=math.sqrt(sum(v*v for v in f.values()))
        z=self.bias+(sum(self.coef[i]*v for i,v in f.items())/length if length else 0)
        return 1/(1+math.exp(-max(-700,min(700,z))))

def inspect(text,mime,model=None):
    r=asdict(screen(text,mime))
    r["mode"]="review_only"
    if model and r["candidate"]=="PASS":
        try:
            # This trained baseline is validated only for plain text.
            if mime!="text/plain":raise ValueError("model_mime")
            p=model.score(text)
            r["model"]={"sha256":model.sha256,"score":p,"threshold":model.cut}
            if p>=model.cut:r["candidate"]="ASK";r["reason"]="model_review"
        except Exception:r["candidate"]="ASK";r["reason"]="model_unavailable"
    # An untrusted response never acquires authority, irrespective of score.
    if r["verdict"]=="PASS":r["verdict"]="ASK"
    return r

def main():
    p=argparse.ArgumentParser(description=__doc__)
    p.add_argument("--file",type=pathlib.Path,help="Read local file; otherwise stdin")
    p.add_argument("--mime",default="text/plain",choices=["text/plain","text/html","text/markdown","application/json"])
    p.add_argument("--model",type=pathlib.Path,help="Optional locally trained JSON model")
    a=p.parse_args()
    try:
        if a.file:
            with a.file.open("rb") as f:raw=f.read(MAX_BYTES+1)
        else:raw=sys.stdin.buffer.read(MAX_BYTES+1)
        if len(raw)>MAX_BYTES:raise ValueError("input_limit")
        text=raw.decode("utf-8")
        model=Model(a.model) if a.model else None
        print(json.dumps(inspect(text,a.mime,model),ensure_ascii=False))
    except Exception:
        print(json.dumps({"verdict":"ASK","candidate":"ASK","reason":"input_or_model_error","trust":"untrusted","mode":"review_only"}))
        raise SystemExit(2)
if __name__=="__main__":main()
