"""Generate the dummy shop data used by the static React site.

The old PHP site read products from MySQL (table `addproducts`). The new site is
fully static, so this script writes the same kind of data as JSON files that
React imports at build time.

Run:  python python/generate_data.py
Out:  frontend/src/data/products.json
      frontend/src/data/barangays.json

Edit CATALOG below to add, remove or rename items, then run it again.
The random numbers (stock, ratings) are seeded, so every run gives the same result.
"""

from __future__ import annotations

import json
import random
from datetime import date, timedelta
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
OUT_DIR = ROOT / "frontend" / "src" / "data"

SEED = 2026
TODAY = date(2026, 12, 18)

# The 7 barangays of Santo Tomas, Pampanga (source: PhilAtlas).
BARANGAYS = [
    {"id": "moras", "name": "Moras de la Paz", "x": 22, "y": 30},
    {"id": "poblacion", "name": "Poblacion", "x": 52, "y": 48},
    {"id": "san-bartolome", "name": "San Bartolome", "x": 74, "y": 26},
    {"id": "san-matias", "name": "San Matias", "x": 30, "y": 70},
    {"id": "san-vicente", "name": "San Vicente", "x": 80, "y": 62},
    {"id": "sto-rosario", "name": "Santo Rosario (Pau)", "x": 55, "y": 82},
    {"id": "sapa", "name": "Sapa (Santo Niño)", "x": 46, "y": 18},
]

CATEGORIES = [
    {"id": "pain-fever", "name": "Pain & Fever", "color": "#E8664F"},
    {"id": "cough-cold", "name": "Cough & Cold", "color": "#3C8DDB"},
    {"id": "vitamins", "name": "Vitamins", "color": "#F2A93B"},
    {"id": "maintenance", "name": "Maintenance", "color": "#7A5CC7"},
    {"id": "antibiotics", "name": "Antibiotics", "color": "#2E9E8A"},
    {"id": "first-aid", "name": "First Aid", "color": "#D9475E"},
    {"id": "mother-baby", "name": "Mother & Baby", "color": "#E28AB4"},
    {"id": "personal-care", "name": "Personal Care", "color": "#4FA3A5"},
]

# name, strength, form, category, price (PHP), pack, rx, free_program, description
CATALOG = [
    ("Paracetamol", "500 mg", "Tablet", "pain-fever", 3.50, "per tablet", False, False,
     "For relief of mild to moderate pain and fever. Gentle on the stomach."),
    ("Paracetamol Syrup", "250 mg / 5 mL", "Syrup", "pain-fever", 68.00, "60 mL bottle", False, False,
     "Fever and pain relief for kids. Comes with a measuring cup."),
    ("Ibuprofen", "200 mg", "Capsule", "pain-fever", 6.00, "per capsule", False, False,
     "Relieves headache, toothache, muscle pain and swelling."),
    ("Mefenamic Acid", "500 mg", "Capsule", "pain-fever", 5.00, "per capsule", False, False,
     "For menstrual cramps, toothache and body pain."),
    ("Paracetamol Drops", "100 mg / mL", "Drops", "pain-fever", 85.00, "15 mL bottle", False, False,
     "For infants. Use only the dropper included in the pack."),
    ("Phenylephrine + Paracetamol", "10 mg / 500 mg", "Tablet", "cough-cold", 7.50, "per tablet", False, False,
     "Relieves clogged nose, headache and fever from the common cold."),
    ("Carbocisteine", "500 mg", "Capsule", "cough-cold", 8.00, "per capsule", False, False,
     "Loosens phlegm so coughing is easier and more productive."),
    ("Ambroxol Syrup", "15 mg / 5 mL", "Syrup", "cough-cold", 95.00, "60 mL bottle", False, False,
     "Cough syrup for kids with phlegm. Pleasant fruit flavor."),
    ("Lagundi Leaf", "600 mg", "Tablet", "cough-cold", 6.50, "per tablet", False, False,
     "Herbal medicine approved for cough and mild asthma."),
    ("Cetirizine", "10 mg", "Tablet", "cough-cold", 5.00, "per tablet", False, False,
     "Non-drowsy relief from allergies, sneezing and itchy eyes."),
    ("Ascorbic Acid", "500 mg", "Tablet", "vitamins", 4.00, "per tablet", False, True,
     "Vitamin C for a stronger immune system."),
    ("Multivitamins + Iron", "—", "Capsule", "vitamins", 6.50, "per capsule", False, False,
     "Daily multivitamins with iron for energy and healthy blood."),
    ("Vitamin B Complex", "B1 B6 B12", "Tablet", "vitamins", 7.00, "per tablet", False, False,
     "Helps with tingling and numbness of hands and feet."),
    ("Zinc Sulfate Drops", "10 mg / mL", "Drops", "vitamins", 120.00, "15 mL bottle", False, True,
     "Zinc supplement for kids recovering from diarrhea."),
    ("Ferrous Sulfate + Folic Acid", "325 mg", "Tablet", "vitamins", 3.00, "per tablet", False, True,
     "For pregnant women and people with low blood (anemia)."),
    ("Amlodipine", "5 mg", "Tablet", "maintenance", 4.50, "per tablet", True, True,
     "Maintenance for high blood pressure. Free for enrolled patients."),
    ("Losartan", "50 mg", "Tablet", "maintenance", 5.50, "per tablet", True, True,
     "Maintenance for high blood pressure and kidney protection."),
    ("Metformin", "500 mg", "Tablet", "maintenance", 3.00, "per tablet", True, True,
     "Maintenance for type 2 diabetes. Take with meals."),
    ("Simvastatin", "20 mg", "Tablet", "maintenance", 6.00, "per tablet", True, False,
     "Lowers bad cholesterol. Usually taken at night."),
    ("Salbutamol Nebule", "2.5 mg / 2.5 mL", "Nebule", "maintenance", 18.00, "per nebule", True, False,
     "For asthma attacks. Use with a nebulizer."),
    ("Amoxicillin", "500 mg", "Capsule", "antibiotics", 7.00, "per capsule", True, False,
     "Antibiotic for bacterial infections. Finish the full course."),
    ("Amoxicillin Suspension", "250 mg / 5 mL", "Syrup", "antibiotics", 110.00, "60 mL bottle", True, False,
     "Antibiotic for kids. Mix with clean water before use."),
    ("Cotrimoxazole", "800 / 160 mg", "Tablet", "antibiotics", 6.50, "per tablet", True, False,
     "Antibiotic for urinary tract and some respiratory infections."),
    ("Cloxacillin", "500 mg", "Capsule", "antibiotics", 8.50, "per capsule", True, False,
     "Antibiotic for skin infections such as boils and wounds."),
    ("Oral Rehydration Salts", "20.5 g", "Sachet", "first-aid", 12.00, "per sachet", False, True,
     "Replaces lost fluids from diarrhea or vomiting. Mix with 1 L water."),
    ("Povidone-Iodine", "10%", "Solution", "first-aid", 55.00, "60 mL bottle", False, False,
     "Antiseptic for cleaning small cuts and wounds."),
    ("Sterile Gauze Pads", "4 x 4 in", "Pack", "first-aid", 35.00, "pack of 10", False, False,
     "For covering and dressing wounds."),
    ("Adhesive Bandages", "Assorted", "Pack", "first-aid", 45.00, "box of 30", False, False,
     "Waterproof strips for minor cuts and blisters."),
    ("Family First Aid Kit", "28 pieces", "Kit", "first-aid", 450.00, "per kit", False, False,
     "Bandages, gauze, tape, scissors, antiseptic and gloves in one case."),
    ("Prenatal Vitamins", "—", "Capsule", "mother-baby", 9.00, "per capsule", False, True,
     "Folic acid, iron and calcium for moms-to-be."),
    ("Infant Vitamin Drops", "A, C, D", "Drops", "mother-baby", 145.00, "30 mL bottle", False, False,
     "Daily vitamins for babies 0 to 12 months."),
    ("Diaper Rash Cream", "Zinc oxide", "Cream", "mother-baby", 135.00, "50 g tube", False, False,
     "Soothes and protects baby skin from redness."),
    ("Digital Thermometer", "Flexible tip", "Device", "mother-baby", 180.00, "per piece", False, False,
     "Fast 10-second reading. Safe for babies and adults."),
    ("Hydrocortisone Cream", "1%", "Cream", "personal-care", 95.00, "15 g tube", False, False,
     "For itchy rashes and insect bites."),
    ("Antifungal Cream", "Clotrimazole 1%", "Cream", "personal-care", 110.00, "15 g tube", False, False,
     "For athlete's foot, ringworm and an-an."),
    ("Face Masks", "3-ply", "Pack", "personal-care", 60.00, "box of 50", False, False,
     "Disposable surgical masks for everyday protection."),
]

FORM_SHAPES = {
    "Tablet": "blister", "Capsule": "blister", "Syrup": "bottle", "Drops": "dropper",
    "Nebule": "box", "Sachet": "sachet", "Solution": "bottle", "Pack": "box",
    "Kit": "kit", "Cream": "tube", "Device": "device",
}


def slugify(text: str) -> str:
    keep = "".join(c.lower() if c.isalnum() else "-" for c in text)
    while "--" in keep:
        keep = keep.replace("--", "-")
    return keep.strip("-")


def build_products(rng: random.Random) -> list[dict]:
    products = []
    for i, (name, strength, form, cat, price, pack, rx, free, desc) in enumerate(CATALOG, start=1):
        stock = {}
        for b in BARANGAYS:
            roll = rng.random()
            if roll < 0.10:
                stock[b["id"]] = 0
            elif roll < 0.25:
                stock[b["id"]] = rng.randint(1, 15)
            else:
                stock[b["id"]] = rng.randint(16, 240)
        expiry = TODAY + timedelta(days=rng.randint(25, 900))
        products.append({
            "id": f"P{i:03d}",
            "slug": slugify(f"{name}-{strength}"),
            "name": name,
            "strength": strength,
            "form": form,
            "shape": FORM_SHAPES[form],
            "category": cat,
            "price": price,
            "pack": pack,
            "rx": rx,
            "freeProgram": free,
            "description": desc,
            "rating": round(rng.uniform(4.1, 5.0), 1),
            "reviews": rng.randint(4, 180),
            "expiry": expiry.isoformat(),
            "stock": stock,
            "isNew": rng.random() < 0.12,
        })
    return products


def main() -> None:
    rng = random.Random(SEED)
    products = build_products(rng)
    OUT_DIR.mkdir(parents=True, exist_ok=True)
    (OUT_DIR / "products.json").write_text(json.dumps(products, indent=2, ensure_ascii=False), encoding="utf-8")
    (OUT_DIR / "barangays.json").write_text(
        json.dumps({"barangays": BARANGAYS, "categories": CATEGORIES, "generated": TODAY.isoformat()},
                   indent=2, ensure_ascii=False),
        encoding="utf-8",
    )
    print(f"Wrote {len(products)} products and {len(BARANGAYS)} barangays to {OUT_DIR}")


if __name__ == "__main__":
    main()
