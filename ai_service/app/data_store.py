"""
Data Store for PG Listings, Reviews, and Historical Analytics Data
Contains expanded PG properties with verified HD photo URLs across India.
"""

SEED_PGS = [
    # 1. Faridabad PGs
    {
        "id": "pg-114",
        "name": "YMCA Scholar Residency",
        "locality": "Sector 15",
        "city": "Faridabad",
        "lat": 28.3940,
        "lng": 77.3140,
        "price_monthly": 6800,
        "sharing_type": "Double",
        "gender_policy": "Unisex",
        "food_included": True,
        "distance_km": 0.4,
        "safety_rating": 4.8,
        "amenities": ["WiFi", "AC", "Power Backup", "Food", "Study Room", "CCTV", "24/7 Water"],
        "occupancy_rate": 90,
        "total_beds": 35,
        "available_beds": 4,
        "images": [
            "https://images.pexels.com/photos/271624/pexels-photo-271624.jpeg?auto=compress&cs=tinysrgb&w=800",
            "https://images.pexels.com/photos/164595/pexels-photo-164595.jpeg?auto=compress&cs=tinysrgb&w=800"
        ],
        "owner_name": "Satish Chaudhry",
        "owner_phone": "+91 98110 44556",
        "reviews": [
            {"user": "Gaurav S.", "rating": 4.8, "comment": "Walking distance to J.C. Bose YMCA University campus. Great food and fast WiFi.", "date": "2026-08-01"}
        ]
    },
    {
        "id": "pg-115",
        "name": "Manav Rachna Girls Executive Stays",
        "locality": "Sector 43, Surajkund Rd",
        "city": "Faridabad",
        "lat": 28.4230,
        "lng": 77.2890,
        "price_monthly": 8200,
        "sharing_type": "Double",
        "gender_policy": "Girls",
        "food_included": True,
        "distance_km": 0.6,
        "safety_rating": 4.9,
        "amenities": ["WiFi", "AC", "Biometric Entry", "Food", "Housekeeping", "Attached Bath"],
        "occupancy_rate": 94,
        "total_beds": 28,
        "available_beds": 2,
        "images": [
            "https://images.pexels.com/photos/164595/pexels-photo-164595.jpeg?auto=compress&cs=tinysrgb&w=800",
            "https://images.pexels.com/photos/271618/pexels-photo-271618.jpeg?auto=compress&cs=tinysrgb&w=800"
        ],
        "owner_name": "Sunita Verma",
        "owner_phone": "+91 98180 77665",
        "reviews": [
            {"user": "Ritu P.", "rating": 4.9, "comment": "Extremely safe for female students. 3 mins from MRIIRS campus.", "date": "2026-07-25"}
        ]
    },
    {
        "id": "pg-116",
        "name": "Mathura Road Boys PG",
        "locality": "Sector 16",
        "city": "Faridabad",
        "lat": 28.4020,
        "lng": 77.3180,
        "price_monthly": 5900,
        "sharing_type": "Triple",
        "gender_policy": "Boys",
        "food_included": True,
        "distance_km": 0.8,
        "safety_rating": 4.4,
        "amenities": ["WiFi", "Power Backup", "Food", "Laundry", "Gaming Lounge"],
        "occupancy_rate": 83,
        "total_beds": 50,
        "available_beds": 8,
        "images": [
            "https://images.pexels.com/photos/279746/pexels-photo-279746.jpeg?auto=compress&cs=tinysrgb&w=800",
            "https://images.pexels.com/photos/271624/pexels-photo-271624.jpeg?auto=compress&cs=tinysrgb&w=800"
        ],
        "owner_name": "Virender Tyagi",
        "owner_phone": "+91 97170 33445",
        "reviews": [
            {"user": "Manish K.", "rating": 4.4, "comment": "Affordable rent under 6k with 3 meals included. Good connectivity to Metro.", "date": "2026-07-12"}
        ]
    },
    {
        "id": "pg-117",
        "name": "Crown Plaza Co-Living Suites",
        "locality": "Sector 21C",
        "city": "Faridabad",
        "lat": 28.4110,
        "lng": 77.3050,
        "price_monthly": 9500,
        "sharing_type": "Single",
        "gender_policy": "Unisex",
        "food_included": False,
        "distance_km": 0.5,
        "safety_rating": 4.8,
        "amenities": ["WiFi", "AC", "Smart TV", "Housekeeping", "Kitchenette", "Gym"],
        "occupancy_rate": 89,
        "total_beds": 20,
        "available_beds": 3,
        "images": [
            "https://images.pexels.com/photos/1571460/pexels-photo-1571460.jpeg?auto=compress&cs=tinysrgb&w=800",
            "https://images.pexels.com/photos/271624/pexels-photo-271624.jpeg?auto=compress&cs=tinysrgb&w=800"
        ],
        "owner_name": "Pankaj Sharma",
        "owner_phone": "+91 99100 22334",
        "reviews": [
            {"user": "Kunal B.", "rating": 4.8, "comment": "Premium studio co-living right near Badkal Mor Metro station.", "date": "2026-08-04"}
        ]
    },
    {
        "id": "pg-122",
        "name": "Sector 14 Student Residency",
        "locality": "Sector 14 Market",
        "city": "Faridabad",
        "lat": 28.3990,
        "lng": 77.3100,
        "price_monthly": 7100,
        "sharing_type": "Double",
        "gender_policy": "Boys",
        "food_included": True,
        "distance_km": 0.5,
        "safety_rating": 4.7,
        "amenities": ["WiFi", "AC", "Food", "Laundry", "Study Table", "RO Water"],
        "occupancy_rate": 91,
        "total_beds": 30,
        "available_beds": 3,
        "images": [
            "https://images.pexels.com/photos/1457842/pexels-photo-1457842.jpeg?auto=compress&cs=tinysrgb&w=800"
        ],
        "owner_name": "Rakesh Mittal",
        "owner_phone": "+91 98101 55667",
        "reviews": [
            {"user": "Aman T.", "rating": 4.7, "comment": "Clean food and right in Sector 14 main market area.", "date": "2026-08-05"}
        ]
    },

    # 2. Palwal PGs
    {
        "id": "pg-118",
        "name": "MVN Campus Residency",
        "locality": "Delhi-Mathura Highway",
        "city": "Palwal",
        "lat": 28.1440,
        "lng": 77.3260,
        "price_monthly": 5400,
        "sharing_type": "Double",
        "gender_policy": "Unisex",
        "food_included": True,
        "distance_km": 0.3,
        "safety_rating": 4.7,
        "amenities": ["WiFi", "Food", "Study Hall", "Hot Water", "CCTV", "RO Water"],
        "occupancy_rate": 88,
        "total_beds": 40,
        "available_beds": 5,
        "images": [
            "https://images.pexels.com/photos/1457842/pexels-photo-1457842.jpeg?auto=compress&cs=tinysrgb&w=800",
            "https://images.pexels.com/photos/271618/pexels-photo-271618.jpeg?auto=compress&cs=tinysrgb&w=800"
        ],
        "owner_name": "Harish Rawat",
        "owner_phone": "+91 98130 88990",
        "reviews": [
            {"user": "Nitin S.", "rating": 4.7, "comment": "Ideal for MVN University students. Good study environment and warm staff.", "date": "2026-07-28"}
        ]
    },
    {
        "id": "pg-119",
        "name": "Ramanujan Student Stays",
        "locality": "Old GT Road",
        "city": "Palwal",
        "lat": 28.1490,
        "lng": 77.3320,
        "price_monthly": 4900,
        "sharing_type": "Triple",
        "gender_policy": "Boys",
        "food_included": True,
        "distance_km": 0.5,
        "safety_rating": 4.5,
        "amenities": ["WiFi", "Food", "Laundry", "Power Backup", "CCTV"],
        "occupancy_rate": 85,
        "total_beds": 45,
        "available_beds": 6,
        "images": [
            "https://images.pexels.com/photos/271618/pexels-photo-271618.jpeg?auto=compress&cs=tinysrgb&w=800",
            "https://images.pexels.com/photos/279746/pexels-photo-279746.jpeg?auto=compress&cs=tinysrgb&w=800"
        ],
        "owner_name": "Dharmender Tewatia",
        "owner_phone": "+91 94160 55667",
        "reviews": [
            {"user": "Yogesh V.", "rating": 4.5, "comment": "Very budget friendly. Clean drinking water and tasty home cooked meals.", "date": "2026-07-19"}
        ]
    },
    {
        "id": "pg-120",
        "name": "Green Valley Girls PG",
        "locality": "Near Railway Station Rd",
        "city": "Palwal",
        "lat": 28.1520,
        "lng": 77.3200,
        "price_monthly": 5200,
        "sharing_type": "Double",
        "gender_policy": "Girls",
        "food_included": True,
        "distance_km": 0.4,
        "safety_rating": 4.8,
        "amenities": ["WiFi", "Food", "CCTV", "Washing Machine", "Female Security Guard"],
        "occupancy_rate": 92,
        "total_beds": 25,
        "available_beds": 2,
        "images": [
            "https://images.pexels.com/photos/271624/pexels-photo-271624.jpeg?auto=compress&cs=tinysrgb&w=800"
        ],
        "owner_name": "Shakuntala Devi",
        "owner_phone": "+91 98120 33221",
        "reviews": [
            {"user": "Pooja R.", "rating": 4.8, "comment": "Super safe for girls. Clean rooms and convenient location near market.", "date": "2026-08-02"}
        ]
    },
    {
        "id": "pg-123",
        "name": "GT Road Executive Co-Living",
        "locality": "National Highway 19",
        "city": "Palwal",
        "lat": 28.1410,
        "lng": 77.3290,
        "price_monthly": 6200,
        "sharing_type": "Single",
        "gender_policy": "Unisex",
        "food_included": False,
        "distance_km": 0.6,
        "safety_rating": 4.6,
        "amenities": ["WiFi", "AC", "Housekeeping", "Power Backup", "CCTV"],
        "occupancy_rate": 86,
        "total_beds": 20,
        "available_beds": 4,
        "images": [
            "https://images.pexels.com/photos/1571460/pexels-photo-1571460.jpeg?auto=compress&cs=tinysrgb&w=800"
        ],
        "owner_name": "Balwan Singh",
        "owner_phone": "+91 98120 77443",
        "reviews": [
            {"user": "Sanjay M.", "rating": 4.6, "comment": "Spacious rooms right on the Delhi-Agra highway corridor.", "date": "2026-08-06"}
        ]
    },

    # 3. Bangalore PGs
    {
        "id": "pg-101",
        "name": "Starlight Elite Co-Living",
        "locality": "Koramangala 4th Block",
        "city": "Bangalore",
        "lat": 12.9345,
        "lng": 77.6264,
        "price_monthly": 8500,
        "sharing_type": "Double",
        "gender_policy": "Unisex",
        "food_included": True,
        "distance_km": 0.8,
        "safety_rating": 4.8,
        "amenities": ["WiFi", "AC", "Power Backup", "Food", "Laundry", "CCTV", "Gym"],
        "occupancy_rate": 88,
        "total_beds": 40,
        "available_beds": 5,
        "images": [
            "https://images.pexels.com/photos/271624/pexels-photo-271624.jpeg?auto=compress&cs=tinysrgb&w=800"
        ],
        "owner_name": "Rajesh Kumar",
        "owner_phone": "+91 98765 43210",
        "reviews": [
            {"user": "Ananya R.", "rating": 5.0, "comment": "Super clean rooms, fast 300Mbps WiFi, and delicious hygienic food!", "date": "2026-07-20"}
        ]
    },
    {
        "id": "pg-102",
        "name": "Greenwood Girls Hostel",
        "locality": "HSR Layout Sector 1",
        "city": "Bangalore",
        "lat": 12.9116,
        "lng": 77.6389,
        "price_monthly": 9200,
        "sharing_type": "Single",
        "gender_policy": "Girls",
        "food_included": True,
        "distance_km": 1.2,
        "safety_rating": 4.9,
        "amenities": ["WiFi", "AC", "Power Backup", "Food", "Biometric Lock", "CCTV"],
        "occupancy_rate": 95,
        "total_beds": 30,
        "available_beds": 2,
        "images": [
            "https://images.pexels.com/photos/164595/pexels-photo-164595.jpeg?auto=compress&cs=tinysrgb&w=800"
        ],
        "owner_name": "Sangeeta Sharma",
        "owner_phone": "+91 98123 76543",
        "reviews": [
            {"user": "Priya S.", "rating": 5.0, "comment": "Biometric entry makes it ultra secure.", "date": "2026-06-15"}
        ]
    },

    # 4. Dera Gopipur
    {
        "id": "pg-104",
        "name": "Himalaya Student Residency",
        "locality": "Near CU Campus",
        "city": "Dera Gopipur",
        "lat": 31.8845,
        "lng": 76.2230,
        "price_monthly": 5200,
        "sharing_type": "Double",
        "gender_policy": "Unisex",
        "food_included": True,
        "distance_km": 0.3,
        "safety_rating": 4.7,
        "amenities": ["WiFi", "Food", "Study Room", "CCTV", "Hot Water"],
        "occupancy_rate": 90,
        "total_beds": 35,
        "available_beds": 4,
        "images": [
            "https://images.pexels.com/photos/1457842/pexels-photo-1457842.jpeg?auto=compress&cs=tinysrgb&w=800"
        ],
        "owner_name": "Sunil Rana",
        "owner_phone": "+91 94180 55443",
        "reviews": [
            {"user": "Saurabh T.", "rating": 4.9, "comment": "Best student PG in Dera Gopipur! Just 3 mins walk from campus.", "date": "2026-07-01"}
        ]
    }
]

HISTORICAL_TRENDS = {
    "months": ["Sep 2025", "Oct 2025", "Nov 2025", "Dec 2025", "Jan 2026", "Feb 2026", "Mar 2026", "Apr 2026", "May 2026", "Jun 2026", "Jul 2026", "Aug 2026"],
    "locations": {
        "Faridabad Sec 15": [6200, 6300, 6400, 6500, 6600, 6600, 6700, 6700, 6800, 6800, 6800, 6800],
        "Palwal GT Rd": [4500, 4600, 4700, 4800, 4900, 5000, 5100, 5200, 5300, 5400, 5400, 5400],
        "Koramangala": [7800, 7900, 8000, 8100, 8200, 8200, 8300, 8400, 8500, 8600, 8500, 8500],
        "Dera Gopipur": [4800, 4800, 4900, 4900, 5000, 5000, 5100, 5100, 5200, 5200, 5200, 5200]
    },
    "occupancy_rates": [82, 84, 85, 80, 88, 91, 93, 94, 96, 95, 92, 90],
    "sentiment_distribution": {
        "Cleanliness": 92,
        "Food Quality": 84,
        "WiFi & Speed": 89,
        "Safety & Security": 96,
        "Owner Behavior": 88
    }
}
