# -*- coding: utf-8 -*-
import urllib.request
import json
import re

url = "https://raw.githubusercontent.com/ByMykel/CSGO-API/main/public/api/en/skins.json"
print("Downloading CSGO skins database...")
req = urllib.request.Request(url, headers={"User-Agent": "Mozilla/5.0"})
try:
    raw_data = json.loads(urllib.request.urlopen(req, timeout=10).read().decode("utf-8"))
except Exception as e:
    print(f"Network error: {e}, using local fallback")
    raw_data = []

def norm(text):
    return re.sub(r'[^a-zA-Z0-9]', '', str(text).lower())

valid_items = [x for x in raw_data if x.get("image")]

curated_specs = [
    # Knives & Gloves
    ("Karambit", "Doppler", 1850.00, "Extraordinary", "#ffd700"),
    ("Karambit", "Fade", 1950.00, "Extraordinary", "#ffd700"),
    ("Karambit", "Case Hardened", 1150.00, "Extraordinary", "#ffd700"),
    ("Karambit", "Tiger Tooth", 1350.00, "Extraordinary", "#ffd700"),
    ("Karambit", "Lore", 1450.00, "Extraordinary", "#ffd700"),
    ("Butterfly Knife", "Fade", 2600.00, "Extraordinary", "#ffd700"),
    ("Butterfly Knife", "Doppler", 2300.00, "Extraordinary", "#ffd700"),
    ("Butterfly Knife", "Tiger Tooth", 1600.00, "Extraordinary", "#ffd700"),
    ("Butterfly Knife", "Slaughter", 1450.00, "Extraordinary", "#ffd700"),
    ("M9 Bayonet", "Doppler", 1400.00, "Extraordinary", "#ffd700"),
    ("M9 Bayonet", "Fade", 1650.00, "Extraordinary", "#ffd700"),
    ("M9 Bayonet", "Lore", 1250.00, "Extraordinary", "#ffd700"),
    ("M9 Bayonet", "Marble Fade", 1350.00, "Extraordinary", "#ffd700"),
    ("Skeleton Knife", "Crimson Web", 980.00, "Extraordinary", "#ffd700"),
    ("Skeleton Knife", "Fade", 1200.00, "Extraordinary", "#ffd700"),
    ("Talon Knife", "Tiger Tooth", 720.00, "Extraordinary", "#ffd700"),
    ("Talon Knife", "Doppler", 850.00, "Extraordinary", "#ffd700"),
    ("Bayonet", "Doppler", 680.00, "Extraordinary", "#ffd700"),
    ("Bayonet", "Fade", 780.00, "Extraordinary", "#ffd700"),
    ("Nomad Knife", "Fade", 750.00, "Extraordinary", "#ffd700"),
    ("Ursus Knife", "Marble Fade", 380.00, "Extraordinary", "#ffd700"),
    ("Flip Knife", "Tiger Tooth", 320.00, "Extraordinary", "#ffd700"),
    ("Flip Knife", "Doppler", 350.00, "Extraordinary", "#ffd700"),
    ("Gut Knife", "Doppler", 180.00, "Extraordinary", "#ffd700"),
    ("Shadow Daggers", "Fade", 190.00, "Extraordinary", "#ffd700"),
    ("Specialist Gloves", "Crimson Kimono", 2200.00, "Extraordinary", "#ffd700"),
    ("Specialist Gloves", "Fade", 1250.00, "Extraordinary", "#ffd700"),
    ("Sport Gloves", "Vice", 3200.00, "Extraordinary", "#ffd700"),
    ("Driver Gloves", "King Snake", 1100.00, "Extraordinary", "#ffd700"),

    # Rifles & Snipers
    ("AWP", "Dragon Lore", 4500.00, "Covert", "#eb4b4b"),
    ("AWP", "Gungnir", 4200.00, "Covert", "#eb4b4b"),
    ("AWP", "The Prince", 2800.00, "Covert", "#eb4b4b"),
    ("AWP", "Desert Hydra", 1600.00, "Covert", "#eb4b4b"),
    ("AWP", "Fade", 950.00, "Covert", "#eb4b4b"),
    ("AWP", "Asiimov", 140.00, "Covert", "#eb4b4b"),
    ("AWP", "Printstream", 210.00, "Covert", "#eb4b4b"),
    ("AWP", "Wildfire", 78.00, "Covert", "#eb4b4b"),
    ("AWP", "Hyper Beast", 68.00, "Covert", "#eb4b4b"),
    ("AWP", "Neo-Noir", 36.00, "Covert", "#eb4b4b"),
    ("AWP", "Atheris", 13.50, "Restricted", "#8847ff"),
    ("AWP", "Mortis", 5.50, "Restricted", "#8847ff"),

    ("M4A4", "Howl", 3800.00, "Contraband", "#e4ae39"),
    ("M4A4", "Asiimov", 110.00, "Covert", "#eb4b4b"),
    ("M4A4", "The Emperor", 46.00, "Covert", "#eb4b4b"),
    ("M4A4", "In Living Color", 28.00, "Covert", "#eb4b4b"),
    ("M4A4", "Neo-Noir", 19.50, "Covert", "#eb4b4b"),
    ("M4A4", "Evil Daimyo", 3.80, "Restricted", "#8847ff"),

    ("AK-47", "Fire Serpent", 850.00, "Covert", "#eb4b4b"),
    ("AK-47", "Gold Arabesque", 1900.00, "Covert", "#eb4b4b"),
    ("AK-47", "Vulcan", 260.00, "Covert", "#eb4b4b"),
    ("AK-47", "Bloodsport", 125.00, "Covert", "#eb4b4b"),
    ("AK-47", "Asiimov", 95.00, "Covert", "#eb4b4b"),
    ("AK-47", "The Empress", 75.00, "Covert", "#eb4b4b"),
    ("AK-47", "Neon Rider", 82.00, "Covert", "#eb4b4b"),
    ("AK-47", "Head Shot", 38.00, "Covert", "#eb4b4b"),
    ("AK-47", "Redline", 24.50, "Classified", "#d32ce6"),
    ("AK-47", "Phantom Disruptor", 9.20, "Restricted", "#8847ff"),
    ("AK-47", "Slate", 6.80, "Mil-Spec", "#4b69ff"),

    ("M4A1-S", "Printstream", 185.00, "Covert", "#eb4b4b"),
    ("M4A1-S", "Blue Phosphor", 550.00, "Classified", "#d32ce6"),
    ("M4A1-S", "Welcome to the Jungle", 1400.00, "Covert", "#eb4b4b"),
    ("M4A1-S", "Hyper Beast", 65.00, "Covert", "#eb4b4b"),
    ("M4A1-S", "Golden Coil", 45.00, "Covert", "#eb4b4b"),
    ("M4A1-S", "Player Two", 42.00, "Covert", "#eb4b4b"),
    ("M4A1-S", "Decimator", 16.00, "Classified", "#d32ce6"),
    ("M4A1-S", "Cyrex", 26.00, "Covert", "#eb4b4b"),
    ("M4A1-S", "Night Terror", 2.20, "Mil-Spec", "#4b69ff"),

    # Pistols
    ("Desert Eagle", "Printstream", 88.00, "Covert", "#eb4b4b"),
    ("Desert Eagle", "Fennec Fox", 320.00, "Covert", "#eb4b4b"),
    ("Desert Eagle", "Code Red", 55.00, "Covert", "#eb4b4b"),
    ("Desert Eagle", "Mecha Industries", 8.40, "Classified", "#d32ce6"),
    ("Desert Eagle", "Conspiracy", 12.00, "Classified", "#d32ce6"),
    ("Desert Eagle", "Light Rail", 3.60, "Restricted", "#8847ff"),

    ("USP-S", "Kill Confirmed", 115.00, "Covert", "#eb4b4b"),
    ("USP-S", "Printstream", 72.00, "Covert", "#eb4b4b"),
    ("USP-S", "The Traitor", 38.00, "Covert", "#eb4b4b"),
    ("USP-S", "Neo-Noir", 22.00, "Covert", "#eb4b4b"),
    ("USP-S", "Cortex", 7.20, "Classified", "#d32ce6"),
    ("USP-S", "Cyrex", 4.20, "Restricted", "#8847ff"),

    ("Glock-18", "Fade", 1400.00, "Restricted", "#8847ff"),
    ("Glock-18", "Bullet Queen", 48.00, "Covert", "#eb4b4b"),
    ("Glock-18", "Water Elemental", 18.50, "Classified", "#d32ce6"),
    ("Glock-18", "Vogue", 9.50, "Classified", "#d32ce6"),
    ("Glock-18", "High Beam", 1.80, "Industrial Grade", "#5e98d9"),

    # Budget & Starter Items
    ("P250", "See Ya Later", 8.50, "Covert", "#eb4b4b"),
    ("MP9", "Starlight Protector", 4.50, "Covert", "#eb4b4b"),
    ("P250", "Valence", 1.40, "Mil-Spec", "#4b69ff"),
    ("MAG-7", "Heat", 1.10, "Mil-Spec", "#4b69ff"),
    ("P90", "Grim", 0.85, "Mil-Spec", "#4b69ff"),
    ("P250", "Ripple", 0.65, "Mil-Spec", "#4b69ff"),
    ("Nova", "Mandrel", 0.50, "Mil-Spec", "#4b69ff"),
    ("MAC-10", "Ensnared", 0.45, "Mil-Spec", "#4b69ff"),
    ("SSG 08", "Mainframe 001", 0.40, "Industrial Grade", "#5e98d9"),
    ("Five-SeveN", "Scrawl", 0.35, "Mil-Spec", "#4b69ff"),
    ("SG 553", "Bleached", 0.30, "Industrial Grade", "#5e98d9")
]

final_skins = []
for w_target, p_target, price, rarity, rarity_color in curated_specs:
    w_norm = norm(w_target)
    p_norm = norm(p_target)
    match = None
    for item in valid_items:
        i_w = norm((item.get("weapon") or {}).get("name", ""))
        i_p = norm((item.get("pattern") or {}).get("name", ""))
        if (w_norm == i_w or w_norm in i_w) and (p_norm == i_p or p_norm in i_p):
            if not item.get("stattrak") and not item.get("souvenir"):
                match = item
                break
            elif not match:
                match = item

    if not match:
        for item in valid_items:
            i_name = norm(item.get("name", ""))
            if w_norm in i_name and p_norm in i_name:
                match = item
                break

    if match:
        item_id = match.get("id")
        img = match.get("image", "")
        display_name = match.get("name", f"{w_target} | {p_target}").replace("\u2605", "★").strip()
    else:
        item_id = f"custom-{w_norm}-{p_norm}"
        display_name = f"{'★ ' if 'Knife' in w_target or 'Gloves' in w_target else ''}{w_target} | {p_target}"
        img = ""

    final_skins.append({
        "id": item_id,
        "name": display_name,
        "weapon": w_target,
        "pattern": p_target,
        "rarity": rarity,
        "rarity_color": rarity_color,
        "price": float(price),
        "image": img
    })

unique_skins = []
seen = set()
for s in final_skins:
    key = (s["weapon"], s["pattern"])
    if key not in seen:
        seen.add(key)
        unique_skins.append(s)

unique_skins.sort(key=lambda x: x["price"])

js_str = "window.SKINS_DATABASE = " + json.dumps(unique_skins, indent=2, ensure_ascii=False) + ";\n"
with open("skins_data.js", "w", encoding="utf-8") as f:
    f.write(js_str)

with open("skins_data.json", "w", encoding="utf-8") as f:
    json.dump(unique_skins, f, indent=2, ensure_ascii=False)

print(f"Generated {len(unique_skins)} skins!")
