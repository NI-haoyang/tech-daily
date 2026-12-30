from pathlib import Path
import json
import xml.etree.ElementTree as ET
from email.utils import parsedate_to_datetime
root=Path("public")
feeds=json.loads((root/"feeds.json").read_text(encoding="utf8"))
outlines=ET.parse(root/"subscriptions.opml").findall("./body/outline")
base="https://ni-haoyang.github.io/tech-daily/"
assert len(feeds)==len(outlines)==6
assert {o.get("xmlUrl") for o in outlines}=={base+"feeds/"+s+".xml" for s in feeds}
def check(path, rows):
    items=ET.parse(root/path).findall("./channel/item")
    assert len(items)==len(rows)>0
    assert {i.findtext("guid") for i in items}=={base+"items/"+r["key"] for r in rows}
    assert {i.findtext("link") for i in items}=={r["url"] for r in rows}
    for i in items:
        assert i.findtext("title") and parsedate_to_datetime(i.findtext("pubDate"))
for s,f in feeds.items():
    check("feeds/"+s+".xml",f["items"])
all_items=[item for f in feeds.values() for item in f["items"]]
check("rss.xml",all_items)
print("Verified 7 RSS feeds, OPML and",len(all_items),"items")
