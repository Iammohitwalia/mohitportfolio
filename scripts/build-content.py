"""Parses the exported site copy (markdown) into src/content/*.json.
Run: python3 scripts/build-content.py path/to/mohitwalia-website-content.md"""
import json, re, sys, os
md = open(sys.argv[1]).read()
out = os.path.join(os.path.dirname(__file__), "..", "src", "content")
os.makedirs(out, exist_ok=True)
L = lambda s: [l.strip() for l in s.split("\n")]

def seo(block):
    t = re.search(r"SEO title: (.*)", block); d = re.search(r"SEO description: (.*)", block)
    return (t.group(1).replace(" | Mohit Walia", "").strip() if t else "", d.group(1).strip() if d else "")

services = []
for blk in md.split("## Service (/services/")[1:]:
    slug = blk.split(")")[0]
    title, desc = seo(blk)
    lines = [l for l in L(blk.split("\n", 1)[1]) ]
    body = blk.split("### FAQ")[0]
    faq_part = blk.split("### FAQ")[1].split("\n---")[0] if "### FAQ" in blk else ""
    bl = [l for l in L(body) if l and not l.startswith("SEO ")][1:]  # drop slug line? first is empty
    i = next(k for k, l in enumerate(bl) if l.startswith("### "))
    category = bl[i - 1]; h1 = bl[i][4:]; intro = bl[i + 1]
    meta = {}
    k = i + 2
    for key in ["Timeline", "Technology", "Category", "Updated", "Reading time"]:
        assert bl[k] == key, (slug, bl[k], key)
        meta[key] = bl[k + 1]; k += 2
    def section(name, stop):
        a = bl.index(f"#### {name}"); b = bl.index(f"#### {stop}", a) if stop else len(bl)
        return bl[a + 1:b]
    ov, pr, so = section("Overview", "Problem"), section("Problem", "Solution"), section("Solution", "Features")
    feats = section("Features", "Development process")
    features = [{"title": feats[j][6:], "text": feats[j + 1]} for j in range(len(feats)) if feats[j].startswith("##### ")]
    proc = section("Development process", "Technology stack")
    steps = [{"title": proc[j][6:], "text": proc[j + 1]} for j in range(len(proc)) if proc[j].startswith("##### ")]
    stack = section("Technology stack", "Benefits")
    ben = section("Benefits", "Deliverables")
    benefits = [{"title": ben[j][6:], "text": ben[j + 1]} for j in range(len(ben)) if ben[j].startswith("##### ")]
    deliv = [x[2:] for x in section("Deliverables", "Timeline") if x.startswith("- ")]
    tl = section("Timeline", None)
    timeline = [{"when": tl[j], "title": tl[j + 1][6:], "text": tl[j + 2]} for j in range(len(tl)) if tl[j + 1:j + 2] and tl[j + 1].startswith("##### ")]
    faqs = [{"q": q.strip(), "a": a.strip()} for q, a in re.findall(r"\*\*(.*?)\*\*\n(.*?)(?=\n\n\*\*|\Z)", faq_part.strip(), re.S)]
    services.append(dict(slug=slug, title=title, description=desc, category=category, h1=h1, intro=intro,
        timeline=meta["Timeline"], technology=meta["Technology"], updated=meta["Updated"], reading=meta["Reading time"],
        overview=" ".join(ov), problem=" ".join(pr), solution=" ".join(so), features=features, steps=steps,
        stack=stack, benefits=benefits, deliverables=deliv, plan=timeline, faqs=faqs))
json.dump(services, open(f"{out}/services.json", "w"), indent=1, ensure_ascii=False)

posts = []
for blk in md.split("## Blog post (/blog/")[1:]:
    slug = blk.split(")")[0]; title_, desc = seo(blk)
    lines = [l.rstrip() for l in blk.split("\n")]
    i = [k for k, l in enumerate(lines) if l.startswith("### ")][0]
    cat = [l for l in lines[:i] if l.strip()][-1].strip()
    body = []
    for l in lines[i + 3:]:
        if l.strip() == "---": break
        if l.strip(): body.append(l.strip())
    date, read = [x.strip() for x in lines[i + 1].strip().split("·")]
    posts.append(dict(slug=slug, category=cat, title=lines[i][4:].strip(), date=date, read=read, excerpt=lines[i + 2].strip(), body=body))
json.dump(posts, open(f"{out}/posts.json", "w"), indent=1, ensure_ascii=False)
print(len(services), "services", len(posts), "posts")
for s in services: print(s["slug"], len(s["features"]), len(s["steps"]), len(s["benefits"]), len(s["deliverables"]), len(s["plan"]), len(s["faqs"]), s["timeline"])
