"""하루 한 번 Cloudflare 방문자 + 구글 서치 콘솔 숫자를 가져와 stats.json 으로 저장."""
import datetime as dt
import json
import os
import sys
import urllib.parse

import requests
from google.auth.transport.requests import Request
from google.oauth2 import service_account

OUT = "stats.json"
DAYS = 28
UTC = dt.timezone.utc
today = dt.datetime.now(UTC).date()
errors = []

# 이전 파일이 있으면 읽어 둔다 (한쪽이 실패해도 예전 값을 지키려고)
try:
    with open(OUT, encoding="utf-8") as f:
        old = json.load(f)
except Exception:
    old = {}


def cloudflare():
    token = os.environ["CLOUDFLARE_API_TOKEN"]
    acct = os.environ["CLOUDFLARE_ACCOUNT_ID"]
    h = {"Authorization": f"Bearer {token}", "Content-Type": "application/json"}

    site_tag = os.environ.get("CF_SITE_TAG", "").strip()
    if not site_tag:
        r = requests.get(
            f"https://api.cloudflare.com/client/v4/accounts/{acct}/rum/site_info/list",
            headers=h, params={"per_page": 50}, timeout=30)
        r.raise_for_status()
        sites = r.json().get("result", [])
        if not sites:
            raise RuntimeError("Cloudflare 웹 통계에 등록된 사이트가 없어요")
        pick = next((s for s in sites if "aisimalseo" in json.dumps(s).lower()), sites[0])
        site_tag = pick["site_tag"]

    start = dt.datetime.combine(today - dt.timedelta(days=DAYS - 1), dt.time.min, UTC)
    end = dt.datetime.combine(today + dt.timedelta(days=1), dt.time.min, UTC)
    query = """
    query($acct: String!, $tag: String!, $start: Time!, $end: Time!) {
      viewer { accounts(filter: {accountTag: $acct}) {
        rumPageloadEventsAdaptiveGroups(
          limit: 100, orderBy: [date_ASC],
          filter: {siteTag: $tag, datetime_geq: $start, datetime_lt: $end}
        ) { count sum { visits } dimensions { date } }
      } }
    }"""
    r = requests.post(
        "https://api.cloudflare.com/client/v4/graphql", headers=h, timeout=30,
        json={"query": query, "variables": {
            "acct": acct, "tag": site_tag,
            "start": start.strftime("%Y-%m-%dT%H:%M:%SZ"),
            "end": end.strftime("%Y-%m-%dT%H:%M:%SZ")}})
    r.raise_for_status()
    body = r.json()
    if body.get("errors"):
        raise RuntimeError("Cloudflare 오류: " + json.dumps(body["errors"], ensure_ascii=False))
    rows = body["data"]["viewer"]["accounts"][0]["rumPageloadEventsAdaptiveGroups"]
    days = [{"date": x["dimensions"]["date"], "pageviews": x["count"], "visits": x["sum"]["visits"]}
            for x in rows]
    return {
        "siteTag": site_tag,
        "days": days,
        "total": {"pageviews": sum(d["pageviews"] for d in days),
                  "visits": sum(d["visits"] for d in days)},
    }


def search_console():
    info = json.loads(os.environ["GOOGLE_SERVICE_ACCOUNT_JSON"])
    creds = service_account.Credentials.from_service_account_info(
        info, scopes=["https://www.googleapis.com/auth/webmasters.readonly"])
    creds.refresh(Request())
    h = {"Authorization": f"Bearer {creds.token}"}

    site = os.environ.get("GSC_SITE_URL", "").strip()
    if not site:
        r = requests.get("https://www.googleapis.com/webmasters/v3/sites", headers=h, timeout=30)
        r.raise_for_status()
        entries = [e["siteUrl"] for e in r.json().get("siteEntry", [])]
        if not entries:
            raise RuntimeError("서비스 계정이 볼 수 있는 서치 콘솔 사이트가 없어요 (사용자로 추가했는지 확인)")
        # 261204 새 주소 aisimalseo.com(도메인 속성)을 먼저, 없으면 옛 github.io 속성
        site = (next((s for s in entries if s.lower() == "sc-domain:aisimalseo.com"), None)
                or next((s for s in entries if "aisimalseo" in s.lower()), entries[0]))

    url = ("https://www.googleapis.com/webmasters/v3/sites/"
           + urllib.parse.quote(site, safe="") + "/searchAnalytics/query")
    # 서치 콘솔 숫자는 보통 2~3일 늦게 나와요
    end = today - dt.timedelta(days=2)
    start = end - dt.timedelta(days=DAYS - 1)

    def ask(dim, limit):
        r = requests.post(url, headers=h, timeout=30, json={
            "startDate": start.isoformat(), "endDate": end.isoformat(),
            "dimensions": [dim], "rowLimit": limit})
        r.raise_for_status()
        return r.json().get("rows", [])

    def pack(row):
        return {"clicks": row["clicks"], "impressions": row["impressions"],
                "ctr": round(row["ctr"], 4), "position": round(row["position"], 1)}

    days = [{"date": r["keys"][0], **pack(r)} for r in ask("date", 100)]
    queries = [{"query": r["keys"][0], **pack(r)} for r in ask("query", 25)]
    # 눌린 수가 많은 순, 같으면 보인 수가 많은 순으로 5개만
    queries.sort(key=lambda q: (q["clicks"], q["impressions"]), reverse=True)
    queries = queries[:5]
    clicks = sum(d["clicks"] for d in days)
    imps = sum(d["impressions"] for d in days)
    return {
        "site": site,
        "range": {"start": start.isoformat(), "end": end.isoformat()},
        "days": days,
        "topQueries": queries,
        "total": {"clicks": clicks, "impressions": imps,
                  "ctr": round(clicks / imps, 4) if imps else 0},
    }


result = {"updatedAt": dt.datetime.now(UTC).strftime("%Y-%m-%dT%H:%M:%SZ")}
for key, fn in (("visitors", cloudflare), ("search", search_console)):
    try:
        result[key] = fn()
    except Exception as e:  # 열쇠 내용이 찍히지 않게 메시지만 짧게
        errors.append(f"{key}: {type(e).__name__}: {str(e)[:300]}")
        if key in old:
            result[key] = old[key]  # 실패하면 예전 값 유지

if errors:
    result["errors"] = errors

with open(OUT, "w", encoding="utf-8") as f:
    json.dump(result, f, ensure_ascii=False, indent=2)
    f.write("\n")

for e in errors:
    print("::error::" + e)
sys.exit(1 if errors else 0)
