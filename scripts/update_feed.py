#!/usr/bin/env python3
"""Refresh data/updates.json from Google News Hyderabad arts/design RSS feed."""

from datetime import datetime, timezone
import json
import os
import ssl
import sys
import urllib.request
import xml.etree.ElementTree as ET

DIR = os.path.dirname(os.path.abspath(__file__))
PROJECT_DIR = os.path.abspath(os.path.join(DIR, ".."))
UPDATES_FILE = os.path.join(PROJECT_DIR, "data", "updates.json")


def load_updates():
    if os.path.exists(UPDATES_FILE):
        with open(UPDATES_FILE, "r", encoding="utf-8") as f:
            return json.load(f)
    return {"updates": []}


def fetch_live_rss():
    ctx = ssl.create_default_context()
    feed_url = (
        "https://news.google.com/rss/search?"
        "q=Hyderabad+cafe+OR+art+OR+design+OR+exhibition&hl=en-IN&gl=IN&ceid=IN:en"
    )
    req = urllib.request.Request(
        feed_url,
        headers={"User-Agent": "Mozilla/5.0 (compatible; NakshaFeedBot/1.0)"},
    )
    try:
        with urllib.request.urlopen(req, timeout=10, context=ctx) as response:
            content = response.read()
            root = ET.fromstring(content)
            items = []
            for item in root.findall(".//item")[:5]:
                title = (
                    item.find("title").text
                    if item.find("title") is not None and item.find("title").text
                    else "Hyderabad Creative Update"
                )
                link = (
                    item.find("link").text
                    if item.find("link") is not None and item.find("link").text
                    else "https://news.google.com"
                )
                pub_date = (
                    item.find("pubDate").text
                    if item.find("pubDate") is not None and item.find("pubDate").text
                    else ""
                )
                items.append({"title": title, "link": link, "pubDate": pub_date})
            return items
    except Exception as e:
        print(f"Notice: RSS fetch warning: {e}", file=sys.stderr)
        return []


def run_update():
    data = load_updates()
    existing_updates = data.get("updates", [])

    rss_items = fetch_live_rss()
    for item in rss_items[:2]:
        headline = item["title"]
        if " - " in headline:
            headline = headline.split(" - ")[0]
        new_entry = {
            "id": f"up-rss-{abs(hash(item['link'])) % 1000000}",
            "timestamp": "Recent",
            "iso_time": datetime.now(timezone.utc).isoformat(),
            "venue_id": "state-gallery-of-art-madhapur",
            "venue_name": "Hyderabad Cultural Desk",
            "neighborhood": "Hyderabad",
            "category": "art_culture",
            "source": "Google News Hyderabad Wire",
            "author": "Deccan Cultural Dispatch",
            "badge": "NEWS TICKER",
            "headline": headline,
            "body": "Live cultural coverage from the Hyderabad arts and design RSS feed.",
            "link": item["link"],
            "verified": True,
        }
        if not any(u.get("id") == new_entry["id"] for u in existing_updates):
            existing_updates.insert(0, new_entry)

    existing_updates = existing_updates[:20]
    os.makedirs(os.path.dirname(UPDATES_FILE), exist_ok=True)
    payload = {
        "last_updated": datetime.now(timezone.utc).strftime("%Y-%m-%dT%H:%M:%SZ"),
        "update_frequency": "Every 60 minutes",
        "status": "LIVE",
        "total_active_drops": len(existing_updates),
        "updates": existing_updates,
    }

    with open(UPDATES_FILE, "w", encoding="utf-8") as f:
        json.dump(payload, f, indent=2, ensure_ascii=False)

    print(f"Hourly feed pipeline completed. {len(existing_updates)} items refreshed at {payload['last_updated']}.")


if __name__ == "__main__":
    run_update()
