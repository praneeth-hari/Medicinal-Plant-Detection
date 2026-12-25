"""
test_demo_plants.py — the demo-mode catalog bundled with the frontend stays a copy of the backend's
seed data, so the public site never shows different plant information from the app itself.
"""
import json
from pathlib import Path

from scripts.seed_plants import PLANTS_SEED_DATA

FRONTEND = Path(__file__).resolve().parents[2] / "frontend"
DEMO_PLANTS = json.loads((FRONTEND / "src" / "data" / "demoPlants.json").read_text(encoding="utf-8"))
SAMPLES = json.loads((FRONTEND / "src" / "data" / "samplePredictions.json").read_text(encoding="utf-8"))


def _without(plant, *keys):
    return {k: v for k, v in plant.items() if k not in keys}


def test_demo_records_match_the_seed_data_word_for_word():
    assert [_without(p, "id", "image_url") for p in DEMO_PLANTS] == [
        _without(p, "image_url") for p in PLANTS_SEED_DATA
    ]


def test_demo_ids_match_the_ids_used_by_the_sample_scans():
    assert [p["id"] for p in DEMO_PLANTS] == list(range(1, len(DEMO_PLANTS) + 1))
    names = {p["id"]: p["common_name"] for p in DEMO_PLANTS}
    assert all(names[s["plant_id"]] == s["plant_name"] for s in SAMPLES.values())


def test_demo_pictures_are_bundled_files():
    for plant in DEMO_PLANTS:
        assert (FRONTEND / "public" / plant["image_url"].lstrip("/")).is_file(), plant["common_name"]
