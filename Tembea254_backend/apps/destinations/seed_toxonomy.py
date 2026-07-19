
from django.core.management.base import BaseCommand

from apps.destinations.models import Activity, Amenity, Category, PackingItem, TransportMode
from apps.locations.models import County

KENYA_COUNTIES = [
    "Mombasa", "Kwale", "Kilifi", "Tana River", "Lamu", "Taita-Taveta", "Garissa", "Wajir",
    "Mandera", "Marsabit", "Isiolo", "Meru", "Tharaka-Nithi", "Embu", "Kitui", "Machakos",
    "Makueni", "Nyandarua", "Nyeri", "Kirinyaga", "Murang'a", "Kiambu", "Turkana",
    "West Pokot", "Samburu", "Trans Nzoia", "Uasin Gishu", "Elgeyo-Marakwet", "Nandi",
    "Baringo", "Laikipia", "Nakuru", "Narok", "Kajiado", "Kericho", "Bomet", "Kakamega",
    "Vihiga", "Bungoma", "Busia", "Siaya", "Kisumu", "Homa Bay", "Migori", "Kisii",
    "Nyamira", "Nairobi",
]

CATEGORIES = [
    "Hiking", "Waterfalls", "Camping", "Caves", "Forests", "Lakes", "Viewpoints", "Beaches",
    "Mountains", "Dams", "Historical Sites", "Hot Springs", "Rock Formations", "Nature Trails",
]

ACTIVITIES = ["Hiking", "Camping", "Photography", "Bird watching", "Swimming", "Rock climbing"]

AMENITIES = [
    "Parking", "Toilets", "Camping", "Network coverage", "Restaurants", "Shops", "Water",
    "Fuel nearby", "Medical facility nearby",
]

TRANSPORT_MODES = ["Personal car", "Motorbike", "Matatu", "Taxi", "Hiking"]

PACKING_ITEMS = ["Water", "Snacks", "Hiking boots", "Rain jacket", "Hat", "Power bank"]


class Command(BaseCommand):
    help = "Seed counties, categories, activities, amenities, transport modes, and packing items."

    def handle(self, *args, **options):
        created = 0
        for name in KENYA_COUNTIES:
            _, was_created = County.objects.get_or_create(name=name)
            created += was_created

        for name in CATEGORIES:
            _, was_created = Category.objects.get_or_create(name=name)
            created += was_created

        for name in ACTIVITIES:
            _, was_created = Activity.objects.get_or_create(name=name)
            created += was_created

        for name in AMENITIES:
            _, was_created = Amenity.objects.get_or_create(name=name)
            created += was_created

        for name in TRANSPORT_MODES:
            _, was_created = TransportMode.objects.get_or_create(name=name)
            created += was_created

        for name in PACKING_ITEMS:
            _, was_created = PackingItem.objects.get_or_create(name=name)
            created += was_created

        self.stdout.write(self.style.SUCCESS(f"Seeding complete. {created} new records created."))