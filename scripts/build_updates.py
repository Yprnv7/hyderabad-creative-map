import json
from datetime import datetime, timezone

updates = [
    {
        "id": "up-01",
        "timestamp": "14m ago",
        "iso_time": datetime.now(timezone.utc).isoformat(),
        "venue_id": "crave-kraft-specialty-coffee",
        "venue_name": "Crave Kraft Specialty Coffee",
        "neighborhood": "Madhapur & Hitec City",
        "category": "cafe",
        "source": "Instagram Drop",
        "author": "@cravekraftcoffee",
        "badge": "COMMUNITY SPRINT",
        "headline": "Saturday Morning Figma Jam: UI/UX Critique at 10 AM",
        "body": "Madhapur designers guild is gathering for an open portfolio critique and live Figma system review. Free pour-over tasting flight for the first 15 designers to present a case study.",
        "link": "https://instagram.com/cravekraftcoffee",
        "rsvp_contact": "+91 98711 23450",
        "verified": True
    },
    {
        "id": "up-02",
        "timestamp": "38m ago",
        "iso_time": datetime.now(timezone.utc).isoformat(),
        "venue_id": "roastery-coffee-house-jubilee",
        "venue_name": "Roastery Coffee House",
        "neighborhood": "Jubilee Hills",
        "category": "cafe",
        "source": "Deccan Creative Wire",
        "author": "Nishant Sinha (Master Roaster)",
        "badge": "NEW ROAST DROP",
        "headline": "Chintapalli Estate Anaerobic Microlot Released",
        "body": "Just racked 40 kg of fresh anaerobic natural process beans from the Eastern Ghats of Andhra Pradesh. Complex notes of candied orange peel, wild blackberry, and cacao nibs now running on the siphon bar.",
        "link": "https://roasterycoffee.co.in",
        "rsvp_contact": "+91 91212 90045",
        "verified": True
    },
    {
        "id": "up-03",
        "timestamp": "1h ago",
        "iso_time": datetime.now(timezone.utc).isoformat(),
        "venue_id": "lamakaan-cultural-hub-banjara",
        "venue_name": "Lamakaan",
        "neighborhood": "Banjara Hills",
        "category": "art_culture",
        "source": "Twitter / X Dispatch",
        "author": "@lamakaan_hyd",
        "badge": "THEATRE SALON",
        "headline": "Dakhni Folk Ensemble Performance Tonight at 07:00 PM",
        "body": "A satirical street theatre production weaving 17th-century Dakhni poetry with contemporary Hyderabad gentrification. Free public entry. Seating on the open rock steps from 06:30 PM.",
        "link": "https://lamakaan.com",
        "rsvp_contact": "+91 96427 31329",
        "verified": True
    },
    {
        "id": "up-04",
        "timestamp": "2h ago",
        "iso_time": datetime.now(timezone.utc).isoformat(),
        "venue_id": "subko-coffee-hitec-city",
        "venue_name": "Subko Specialty Coffee & Craft Bakehouse",
        "neighborhood": "Madhapur & Hitec City",
        "category": "cafe",
        "source": "Instagram Drop",
        "author": "@subkocoffee",
        "badge": "CACAO LAUNCH",
        "headline": "72% Idukki Single Estate Dark Chocolate Bars Land in Hyderabad",
        "body": "Stone-ground for 72 hours with native cacao beans from Kerala fermented in wild banana leaves. Available at the Hitec City bakehouse counter in limited golden foil sleeves.",
        "link": "https://subko.coffee",
        "rsvp_contact": "+91 22 4978 2345",
        "verified": True
    },
    {
        "id": "up-05",
        "timestamp": "3h ago",
        "iso_time": datetime.now(timezone.utc).isoformat(),
        "venue_id": "autumn-leaf-cafe-jubilee",
        "venue_name": "Autumn Leaf Cafe",
        "neighborhood": "Jubilee Hills",
        "category": "cafe",
        "source": "Curator Scoop",
        "author": "Meghana Rao",
        "badge": "WEEKEND POPUP",
        "headline": "Koppa Studio Ceramics Showcase on the Garden Verandah",
        "body": "Bangalore-based master potter Anand Koppa bringing 60 unique hand-thrown stoneware planters, matcha bowls, and textured vases for a 2-day garden installation.",
        "link": "https://autumnleafcafe.com",
        "rsvp_contact": "+91 98490 28411",
        "verified": True
    },
    {
        "id": "up-06",
        "timestamp": "4h ago",
        "iso_time": datetime.now(timezone.utc).isoformat(),
        "venue_id": "kalakriti-art-gallery-banjara",
        "venue_name": "Kalakriti Art Gallery",
        "neighborhood": "Banjara Hills",
        "category": "art_culture",
        "source": "Deccan Creative Wire",
        "author": "Renu Modi (Chief Curator)",
        "badge": "EXHIBITION",
        "headline": "Deccan Topographies & Modernity: New Sculptural Solo",
        "body": "Monumental bronze and cast-iron sculptures exploring human intervention across the prehistoric boulder fields of Telangana. Opening preview with the artist this Friday.",
        "link": "https://kalakritiartgallery.com",
        "rsvp_contact": "+91 40 6656 4444",
        "verified": True
    },
    {
        "id": "up-07",
        "timestamp": "5h ago",
        "iso_time": datetime.now(timezone.utc).isoformat(),
        "venue_id": "the-lakefront-pavilion-gandipet",
        "venue_name": "The Lakefront Pavilion (Gandipet)",
        "neighborhood": "Gandipet & Lakefront",
        "category": "coworking_maker",
        "source": "Curator Scoop",
        "author": "Vikram Dev",
        "badge": "DESIGN RETREAT",
        "headline": "Creative Directors Guild Hyderabad: Q1 Offsite Confirmed",
        "body": "30 design leaders from Hyderabad's top software, architectural, and fashion agencies meeting on the lakeside timber deck for closed-door discussions on AI craft ethics.",
        "link": "https://lakefrontpavilion.in",
        "rsvp_contact": "+91 98480 99881",
        "verified": True
    },
    {
        "id": "up-08",
        "timestamp": "6h ago",
        "iso_time": datetime.now(timezone.utc).isoformat(),
        "venue_id": "nimrah-cafe-bakery-charminar",
        "venue_name": "Nimrah Cafe & Bakery",
        "neighborhood": "Old City & Charminar",
        "category": "heritage_icon",
        "source": "Instagram Drop",
        "author": "@nimrahcafe",
        "badge": "HERITAGE PHOTOWALK",
        "headline": "Dawn Architectural Photowalk at Charminar Plaza",
        "body": "Gathering at 05:45 AM for golden hour silhouettes of Mecca Masjid and the 1591 arches, followed by hot Zafrani chai and fresh Osmania biscuits from the wood ovens.",
        "link": "https://nimrahcafe.com",
        "rsvp_contact": "+91 98480 33445",
        "verified": True
    },
    {
        "id": "up-09",
        "timestamp": "7h ago",
        "iso_time": datetime.now(timezone.utc).isoformat(),
        "venue_id": "dsource-creative-lab",
        "venue_name": "D'source Design Lab & Archive",
        "neighborhood": "Jubilee Hills",
        "category": "design_studio",
        "source": "Deccan Creative Wire",
        "author": "Prof. Ravi Poovaiah",
        "badge": "TYPE RELEASE",
        "headline": "Nizam Sans: Free Bilingual Font Release",
        "body": "Open-source typography project harmonizing classical Naskh calligraphic strokes with modern geometric Latin sans-serif letterforms. Specimen sheets available at the studio.",
        "link": "https://dsource.in",
        "rsvp_contact": "+91 40 2355 4499",
        "verified": True
    },
    {
        "id": "up-10",
        "timestamp": "8h ago",
        "iso_time": datetime.now(timezone.utc).isoformat(),
        "venue_id": "clayworks-studio-gandipet",
        "venue_name": "Clayworks Studio & Permaculture Lab",
        "neighborhood": "Gandipet & Lakefront",
        "category": "coworking_maker",
        "source": "Curator Scoop",
        "author": "Devika Narain",
        "badge": "FELLOWSHIP CALL",
        "headline": "Telangana Clays Residency 2026: Submissions Open",
        "body": "Calling sculptors, ceramicists, and material designers. 4-week fully-funded residency providing studio access, Shimpo wheels, wood firing in the anagama kiln, and raw red clay.",
        "link": "https://clayworkshyd.com",
        "rsvp_contact": "+91 98490 11990",
        "verified": True
    }
]

import os
from pathlib import Path

DATA_DIR = Path(__file__).resolve().parent.parent / "data"
DATA_DIR.mkdir(parents=True, exist_ok=True)

with open(DATA_DIR / "updates.json", "w", encoding="utf-8") as f:
    json.dump({
        "last_updated": datetime.now(timezone.utc).strftime("%Y-%m-%dT%H:%M:%SZ"),
        "update_frequency": "Every 60 minutes",
        "status": "LIVE",
        "total_active_drops": len(updates),
        "updates": updates
    }, f, indent=2, ensure_ascii=False)

print(f"Generated data/updates.json with {len(updates)} dynamic feed items!")
