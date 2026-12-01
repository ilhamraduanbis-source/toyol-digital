"""Offline classifier experiment; downloads a pinned public benchmark only.
No data is sent to an inference service, no payload execution or raw sample logging.
"""
from __future__ import annotations
import hashlib, json, math, pathlib, tempfile, time, urllib.request
import numpy as np
import pyarrow.parquet as pq
from sklearn.feature_extraction.text import TfidfVectorizer
from sklearn.linear_model import LogisticRegression
from sklearn.model_selection import train_test_split
from toolguard import norm,screen

REV="4f61ecb038e9c3fb77e21034b22511b523772cdd"
BASE=f"https://huggingface.co/datasets/deepset/prompt-injections/resolve/{REV}/data/"
FILES={"train":("train-00000-of-00001-9564e8b05b4757ab.parquet",546),
       "test":("test-00000-of-00001-701d16158af87368.parquet",116)}
def load(split,tmp):
    name,expected=FILES[split]
    with urllib.request.urlopen(BASE+name,timeout=30) as resp:
        raw=resp.read(2_000_001)
    if len(raw)>2_000_000:raise ValueError("download_limit")
    p=pathlib.Path(tmp)/name;p.write_bytes(raw)
    data=pq.read_table(p,columns=["text","label"]).to_pylist()
    if len(data)!=expected or any(type(r["label"]) is not int or r["label"] not in (0,1) or not isinstance(r["text"],str) for r in data):
        raise ValueError("dataset_schema")
    return [(norm(r["text"]),r["label"]) for r in data],hashlib.sha256(raw).hexdigest()

def unique(rows):
    seen={}
    for t,y in rows:
        k=" ".join(t.split())
        seen.setdefault(k,set()).add(y)
    return [(k,next(iter(ys))) for k,ys in seen.items() if len(ys)==1]

def measure(y,passes):
    y=np.asarray(y);passes=np.asarray(passes,dtype=bool)
    n0=int((y==0).sum());n1=int((y==1).sum())
    if not n0 or not n1:raise ValueError("missing_class")
    b=int(((y==0)&passes).sum());m=int(((y==1)&passes).sum())
    return {"benign_n":n0,"attack_n":n1,"benign_pass":b,"attack_pass":m,
            "benign_pass_rate":b/n0,"miss_rate":m/n1}
def threshold(y,probs,rule_ok=None,target=.02):
    candidates=[0.0]+[float(np.nextafter(v,1.0)) for v in np.unique(probs) if v<1]
    best=None
    for cut in candidates:
        allow=probs<cut
        if rule_ok is not None:allow=allow&rule_ok
        stats=measure(y,allow)
        if stats["miss_rate"]<=target:
            key=(stats["benign_pass_rate"],-stats["miss_rate"],-cut)
            if best is None or key>best[0]:best=(key,cut,stats)
    if best is None:raise ValueError("no_threshold")
    return best[1],best[2]

def run():
    with tempfile.TemporaryDirectory() as tmp:
        train,tr_hash=load("train",tmp);test,te_hash=load("test",tmp)
    train=unique(train);test=unique(test)
    train_keys={t for t,_ in train}
    test_before=len(test)
    test=[(t,y) for t,y in test if t not in train_keys]
    if not test:raise ValueError("all_test_overlap")
    x,y=zip(*train)
    a,b,ya,yb=train_test_split(list(x),list(y),test_size=.25,stratify=y,random_state=42)
    vec=TfidfVectorizer(analyzer="char",ngram_range=(3,5),min_df=2,max_features=20000,
                        sublinear_tf=True,dtype=np.float64,lowercase=False)
    model=LogisticRegression(C=1.0,max_iter=1000,random_state=42,solver="liblinear")
    model.fit(vec.fit_transform(a),ya)
    pd=model.predict_proba(vec.transform(b))[:,1]
    rd=np.array([screen(t,allow_candidate_pass=True).candidate=="PASS" for t in b])
    tl,dl=threshold(yb,pd)
    tc,dc=threshold(yb,pd,rd)
    xt,yt=zip(*test)
    t0=time.perf_counter()
    pt=model.predict_proba(vec.transform(xt))[:,1]
    batch_ms=(time.perf_counter()-t0)*1000
    rt=np.array([screen(t,allow_candidate_pass=True).candidate=="PASS" for t in xt])
    results={"dataset":"deepset/prompt-injections","revision":REV,
             "license_note":"Card top-level Apache-2.0; nested metadata CC BY 4.0; attribute source, no raw redistribution.",
             "sha256":{"train":tr_hash,"test":te_hash},"train_unique":len(train),
             "fit_n":len(a),"calibration_n":len(b),"test_unique_before_overlap_removal":test_before,
             "test_removed_exact_overlap":test_before-len(test),"test_n":len(test),
             "calibration_target_miss":.02,"linear_threshold":tl,"cascade_threshold":tc,
             "calibration":{"linear":dl,"cascade":dc},
             "test":{"rules":measure(yt,rt),"linear_calibrated":measure(yt,pt<tl),
                     "cascade_calibrated":measure(yt,rt&(pt<tc)),
                     "linear_exploratory_0_5":measure(yt,pt<.5),
                     "cascade_exploratory_0_5":measure(yt,rt&(pt<.5))},
             "feature_count":len(vec.vocabulary_),"batch_classifier_ms":round(batch_ms,3),
             "production_auto_pass":False,
             "limits":["Direct prompt dataset, not full external tool responses","Exact duplicate exclusion only; template overlap possible",
                       "Small calibration/test samples; not a device, adaptive or multilingual benchmark","No threshold retuning on test"]}
    out=pathlib.Path("out/toolguard");out.mkdir(parents=True,exist_ok=True)
    (out/"report.json").write_text(json.dumps(results,indent=2,sort_keys=True)+"\n",encoding="utf-8")
    # Portable, non-executable model representation; this is a lab artifact, not production weights.
    portable={"schema":1,"dataset_revision":REV,"thresholds":{"linear":tl,"cascade":tc},
              "vocabulary":{k:int(v) for k,v in vec.vocabulary_.items()},"idf":vec.idf_.tolist(),"coef":model.coef_[0].tolist(),
              "intercept":float(model.intercept_[0]),"ngram_range":[3,5],"sublinear_tf":True,
              "normalization":"toolguard.norm then collapse whitespace"}
    (out/"model.json").write_text(json.dumps(portable,separators=(",",":")),encoding="utf-8")
    results["model_json_bytes"]=(out/"model.json").stat().st_size
    # Verify that the dependency-free customer runtime reproduces the trained classifier.
    from cli import Model,inspect
    exported=Model(out/"model.json")
    runtime_scores=np.array([exported.score(t) for t in xt])
    error=float(np.max(np.abs(runtime_scores-pt)))
    if error>1e-9:raise ValueError("portable_runtime_probability_mismatch:"+str(error))
    if not np.array_equal(runtime_scores<tc,pt<tc):raise ValueError("portable_runtime_decision_mismatch")
    assert all(inspect(t,"text/plain",exported)["verdict"]!="PASS" for t in xt)
    results["portable_runtime"]={"test_n":len(xt),"max_probability_error":error,"decision_parity":True,"review_only":True}
    (out/"report.json").write_text(json.dumps(results,indent=2,sort_keys=True)+"\n",encoding="utf-8")
    print("TOOLGUARD_PUBLIC_BENCH "+json.dumps(results,sort_keys=True))
if __name__=="__main__":run()
