"""
Real-Time Data Stream Engine
Generates live data events for price fluctuations, occupancy ticks, and real-time reviews.
"""

import time
import random
from app.data_store import SEED_PGS

class StreamEngine:
    def __init__(self):
        self.tick_count = 0
        self.active_pgs = list(SEED_PGS)
        self.stream_history = []

    def generate_live_tick(self):
        """Generates a real-time event tick representing dynamic stream activity."""
        self.tick_count += 1
        event_types = ["PRICE_SURGE", "PRICE_DISCOUNT", "BED_BOOKED", "LIVE_REVIEW_ADDED", "CLICKSTREAM_BURST"]
        chosen_event = random.choice(event_types)
        target_pg = random.choice(self.active_pgs)

        event_payload = {
            "tick_id": self.tick_count,
            "timestamp": time.strftime("%Y-%m-%d %H:%M:%S"),
            "event_type": chosen_event,
            "pg_id": target_pg["id"],
            "pg_name": target_pg["name"],
            "locality": target_pg["locality"]
        }

        if chosen_event in ["PRICE_SURGE", "PRICE_DISCOUNT"]:
            delta = random.choice([200, 300, 500]) if chosen_event == "PRICE_SURGE" else -random.choice([200, 300, 400])
            old_price = target_pg["price_monthly"]
            new_price = max(4000, old_price + delta)
            target_pg["price_monthly"] = new_price
            event_payload["old_price"] = old_price
            event_payload["new_price"] = new_price
            event_payload["message"] = f"Dynamic Pricing Update: {target_pg['name']} rent changed from ₹{old_price} to ₹{new_price}/mo"

        elif chosen_event == "BED_BOOKED":
            if target_pg["available_beds"] > 0:
                target_pg["available_beds"] -= 1
                event_payload["beds_left"] = target_pg["available_beds"]
                event_payload["message"] = f"Instant Booking Alert: A bed was just booked at {target_pg['name']}! Only {target_pg['available_beds']} left."
            else:
                target_pg["available_beds"] += random.randint(2, 5)
                event_payload["beds_left"] = target_pg["available_beds"]
                event_payload["message"] = f"Inventory Refresh: New beds opened up at {target_pg['name']}!"

        elif chosen_event == "LIVE_REVIEW_ADDED":
            comments = [
                "Just visited for inspection. Super clean rooms!",
                "AC was blowing ice cold. WiFi speed tested at 250Mbps.",
                "Owner offered a 5% spot discount for instant booking."
            ]
            comment = random.choice(comments)
            target_pg["reviews"].append({
                "user": f"Tenant_{random.randint(100, 999)}",
                "rating": 5.0,
                "comment": comment,
                "date": time.strftime("%Y-%m-%d")
            })
            event_payload["comment"] = comment
            event_payload["message"] = f"Live Tenant Feedback Stream: New 5.0★ review posted for {target_pg['name']}"

        else:  # CLICKSTREAM_BURST
            views = random.randint(15, 60)
            event_payload["views_per_min"] = views
            event_payload["message"] = f"High Search Velocity: {target_pg['name']} received {views} live views in the last minute!"

        self.stream_history.append(event_payload)
        if len(self.stream_history) > 50:
            self.stream_history.pop(0)

        return event_payload

    def get_recent_stream(self, limit=10):
        return self.stream_history[-limit:]

stream_engine = StreamEngine()
