# Tembea254

Django + Django REST Framework backend for discovering and sharing Kenya's
hidden outdoor destinations. Built for **SQLite** and the **Django admin
panel** as the primary interface — no separate database server or frontend
required to start using it.

## Project layout

```
Tembea254/
├── manage.py
├── requirements.txt
├── .env.example
├── db.sqlite3                 # created after your first `migrate`
├── config/                    # project-wide settings & URL root
│   └── settings/
│       ├── base.py            # shared settings — SQLite, DRF, JWT, CORS...
│       ├── development.py     # local dev overrides (DEBUG=True)
│       └── production.py      # production hardening (still SQLite)
├── common/                    # shared, app-agnostic helpers
│   ├── pagination.py
│   ├── permissions.py
│   └── mixins.py
└── apps/
    ├── accounts/               # custom User, registration, profiles, JWT auth
    ├── locations/               # County / SubCounty
    ├── destinations/            # Category, Activity, Amenity, TransportMode,
    │                            # PackingItem, and the core Destination model
    ├── media_gallery/            # Photo uploads + moderation (with thumbnail
    │                            # preview in the admin)
    ├── reviews/                  # Ratings & reviews (auto-syncs Destination stats)
    ├── favorites/                 # Saved Places (wishlist / visited / planning)
    ├── moderation/                 # "Report incorrect information" workflow
    └── gamification/               # Badges & contributor levels
```

## Step-by-step setup

**1. Create a virtual environment and install dependencies**

```bash
cd Tembea254
python -m venv .venv
source .venv/bin/activate          # Windows: .venv\Scripts\activate
pip install -r requirements.txt
```

**2. Set up your environment file**

```bash
cp .env.example .env
```

Open `.env` and at minimum set `DJANGO_SECRET_KEY` to any long random
string. You can leave the database section alone — Tembea254 uses SQLite by
default, defined directly in `config/settings/base.py`.

**3. Create the database and tables**

```bash
python manage.py migrate
```

This creates `db.sqlite3` in your project root with every table for every
app already wired up.

**4. Seed baseline reference data**

```bash
python manage.py seed_taxonomy
```

This populates all 47 Kenyan counties, plus categories (Hiking, Waterfalls,
Camping...), activities, amenities, transport modes, and packing items — so
your admin dropdowns aren't empty on day one.

**5. Create your admin account**

```bash
python manage.py createsuperuser
```

Follow the prompts for username, email, and password.

**6. Run the server**

```bash
python manage.py runserver
```

**7. Open the admin panel**

Go to **http://127.0.0.1:8000/admin/** and log in with the superuser you
just created. You'll see it branded "Tembea254 Administration."

## Using the admin panel as your main interface

Since you're driving this through `/admin/` rather than a frontend, here's
what's already set up to make that comfortable:

- **Destinations** (`Destinations → Destinations`): each row shows status,
  difficulty, rating, and county at a glance. The `status` column is
  editable right from the list — tick a row, change Pending → Approved, and
  save, no need to open the record. There are also bulk actions "Approve
  selected destinations" / "Reject selected destinations" for handling many
  submissions at once.
- **Photos** (`Media Gallery → Photos`): shows a thumbnail preview inline so
  you can moderate uploads without opening each one.
- **Reviews**: `average_rating` and `review_count` on each Destination
  update automatically whenever a review is added, edited, or deleted — you
  never need to recalculate these by hand.
- **Reports** (`Moderation → Reports`): community "report incorrect info"
  submissions land here for you to resolve.
- **Users**: found under `Accounts → Users`. Ticking "Staff status" on a
  user's record promotes them to an Admin with full access to this panel.
- **Taxonomy tables** (Categories, Activities, Amenities, Transport modes,
  Packing items, Counties/Subcounties): all editable in the admin if you
  need to add or rename anything beyond what `seed_taxonomy` created.

## API access (optional, for a future frontend)

The same data is also exposed as a REST API under `/api/v1/` (JWT auth,
filtering, search) with interactive docs at **http://127.0.0.1:8000/api/docs/**
if you ever want to connect a mobile app or React frontend on top of the
same database. You don't need to touch this at all if you're only using the
admin panel for now.

## Things intentionally left out (per the MVP spec)

Chat/messaging, following users, route recording, AI recommendations, offline
maps, event creation, marketplace, expense splitting, equipment rental, tour
booking, live weather, push notifications.