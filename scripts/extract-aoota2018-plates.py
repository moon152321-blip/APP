#!/usr/bin/env python3
"""
Extract crisp, tight-cropped official AO/OTA 2018 Classification Compendium plates
(and individual Pediatric PCCF Salter-Harris icons) into assets/aoota2018/*.webp
for embedding into the Ortho ER Consult LINE Bot & Standalone Simulator.
"""
import json
import os
import pymupdf
from PIL import Image, ImageChops

PDF_PATH = "/home/antigravity/.gemini/jetski/brain/v1/default/jetski_remote_agents_3p_devbox/4ec367da-44a1-4cf5-bc1b-f3d962d3b936/scratch/aoota2018.pdf"
OUT_DIR = "/home/antigravity/moon152321-blip/APP/assets/aoota2018"
os.makedirs(OUT_DIR, exist_ok=True)

doc = pymupdf.open(PDF_PATH)

def trim_white(img: Image.Image, pad: int = 10) -> Image.Image:
    bg = Image.new("RGB", img.size, (255, 255, 255))
    diff = ImageChops.difference(img.convert("RGB"), bg)
    bbox = diff.getbbox()
    if not bbox:
        return img
    x0, y0, x1, y1 = bbox
    x0 = max(0, x0 - pad)
    y0 = max(0, y0 - pad)
    x1 = min(img.width, x1 + pad)
    y1 = min(img.height, y1 + pad)
    return img.crop((x0, y0, x1, y1))

def render_crop(page_1idx: int, clip_frac=(0.05, 0.08, 0.95, 0.89), dpi=135, max_w=740, out_name="out.webp"):
    page = doc[page_1idx - 1]
    r = page.rect
    clip = pymupdf.Rect(
        r.x0 + r.width * clip_frac[0],
        r.y0 + r.height * clip_frac[1],
        r.x0 + r.width * clip_frac[2],
        r.y0 + r.height * clip_frac[3],
    )
    pix = page.get_pixmap(dpi=dpi, clip=clip)
    img = Image.frombytes("RGB", [pix.width, pix.height], pix.samples)
    img = trim_white(img, pad=8)
    if img.width > max_w:
        h = int(img.height * (max_w / img.width))
        img = img.resize((max_w, h), Image.Resampling.LANCZOS)
    out_path = os.path.join(OUT_DIR, out_name)
    img.save(out_path, "WEBP", quality=78, method=4)
    return out_name, os.path.getsize(out_path)

# Playbook -> list of official AO/OTA 2018 plates: (filename, page_1idx, clip_frac, label)
PLAYBOOK_PLATES = {
    "femoral-neck": [
        ("31b_neck.webp", 38, (0.06, 0.08, 0.94, 0.88), "AO/OTA 31B Femoral Neck (31B1–31B3)"),
    ],
    "intertrochanteric": [
        ("31a_it.webp", 37, (0.06, 0.08, 0.94, 0.88), "AO/OTA 31A Trochanteric (31A1–31A3)"),
    ],
    "subtrochanteric-femur": [
        ("32_femur_shaft.webp", 40, (0.06, 0.50, 0.94, 0.88), "AO/OTA 32 Femur Diaphysis (A/B/C)"),
    ],
    "femoral-shaft": [
        ("32_femur_shaft.webp", 40, (0.06, 0.50, 0.94, 0.88), "AO/OTA 32 Femur Diaphysis (32A/B/C)"),
        ("32_femur_sub.webp", 41, (0.06, 0.08, 0.94, 0.88), "AO/OTA 32A/32B Subgroups"),
    ],
    "periprosthetic-fracture": [
        ("ucpf_periprosthetic.webp", 145, (0.06, 0.08, 0.94, 0.88), "AO/OTA UCPF Periprosthetic Classification"),
    ],
    "acetabulum-fracture": [
        ("62_ace_types.webp", 80, (0.06, 0.52, 0.94, 0.84), "AO/OTA 62 Acetabulum Types (62A/B/C)"),
        ("62a_ace.webp", 81, (0.06, 0.08, 0.94, 0.88), "AO/OTA 62A Wall / Column Subgroups"),
        ("62b_ace.webp", 82, (0.06, 0.08, 0.94, 0.88), "AO/OTA 62B Transverse / T-Type / AC-PHT"),
    ],
    "pelvic-ring": [
        ("61_pelvis_types.webp", 74, (0.06, 0.52, 0.94, 0.88), "AO/OTA 61 Pelvic Ring Types (61A/B/C)"),
        ("61b_pelvis.webp", 76, (0.06, 0.08, 0.94, 0.88), "AO/OTA 61B Partially Unstable (APC/LC)"),
        ("61c_pelvis.webp", 78, (0.06, 0.08, 0.94, 0.88), "AO/OTA 61C Vertically Unstable"),
    ],
    "distal-femur": [
        ("33_df_types.webp", 43, (0.06, 0.45, 0.94, 0.88), "AO/OTA 33 Distal Femur (33A/B/C)"),
        ("33b_df_hoffa.webp", 45, (0.06, 0.08, 0.94, 0.88), "AO/OTA 33B Partial Articular & Hoffa (33B3)"),
        ("33c_df.webp", 46, (0.06, 0.08, 0.94, 0.88), "AO/OTA 33C Complete Articular"),
    ],
    "patella-extensor": [
        ("34_patella.webp", 48, (0.06, 0.40, 0.94, 0.88), "AO/OTA 34 Patella (34A/B/C)"),
    ],
    "tibial-plateau": [
        ("41_pt_types.webp", 52, (0.06, 0.58, 0.94, 0.83), "AO/OTA 41 Proximal Tibia (41A/B/C)"),
        ("41b_pt.webp", 54, (0.06, 0.08, 0.94, 0.89), "AO/OTA 41B Split / Depression / Split-Depression"),
        ("41c_pt.webp", 55, (0.06, 0.08, 0.94, 0.89), "AO/OTA 41C Complete Articular (Bicondylar)"),
    ],
    "tibia-fibula-shaft": [
        ("42_tibia_shaft.webp", 56, (0.06, 0.46, 0.94, 0.88), "AO/OTA 42 Tibia Diaphysis (42A/B/C)"),
    ],
    "ankle-fracture": [
        ("44_ankle_types.webp", 68, (0.06, 0.46, 0.94, 0.88), "AO/OTA 44 Malleolar (44A/B/C)"),
        ("44b_ankle.webp", 70, (0.06, 0.08, 0.94, 0.88), "AO/OTA 44B Transsyndesmotic (Weber B)"),
        ("44c_ankle.webp", 71, (0.06, 0.08, 0.94, 0.88), "AO/OTA 44C Suprasyndesmotic (Weber C)"),
    ],
    "pilon-calcaneus": [
        ("43_pilon.webp", 59, (0.06, 0.48, 0.94, 0.88), "AO/OTA 43 Distal Tibia Pilon (43A/B/C)"),
        ("82_calcaneus.webp", 96, (0.06, 0.36, 0.94, 0.88), "AO/OTA 82 Calcaneus (82A/B/C)"),
        ("82c_calcaneus.webp", 97, (0.06, 0.08, 0.94, 0.88), "AO/OTA 82C Joint Depression / Tongue-type"),
    ],
    "talus-fracture": [
        ("81_talus.webp", 93, (0.06, 0.36, 0.94, 0.88), "AO/OTA 81 Talus (Body / Neck / Head)"),
        ("81_talus_sub.webp", 95, (0.06, 0.08, 0.94, 0.88), "AO/OTA 81.2 Talus Neck & 81.3 Head"),
    ],
    "midfoot-forefoot": [
        ("87_metatarsal.webp", 100, (0.06, 0.32, 0.94, 0.88), "AO/OTA 87 Metatarsals & Lisfranc"),
        ("80d_lisfranc.webp", 118, (0.06, 0.08, 0.94, 0.88), "AO/OTA 80D Midfoot / Lisfranc Dislocation"),
    ],
    "clavicle-ac-joint": [
        ("15_clavicle.webp", 108, (0.06, 0.08, 0.94, 0.88), "AO/OTA 15 Clavicle (15.1 / 15.2 / 15.3)"),
    ],
    "scapula-fracture": [
        ("14_scapula.webp", 104, (0.06, 0.35, 0.94, 0.88), "AO/OTA 14 Scapula (Process / Body / Glenoid)"),
    ],
    "proximal-humerus": [
        ("11_prox_hum.webp", 14, (0.06, 0.52, 0.94, 0.88), "AO/OTA 11 Proximal Humerus (11A/B/C)"),
        ("11b_prox_hum.webp", 16, (0.06, 0.08, 0.94, 0.88), "AO/OTA 11B / 11C Subgroups"),
    ],
    "humeral-shaft": [
        ("12_hum_shaft.webp", 18, (0.06, 0.35, 0.94, 0.88), "AO/OTA 12 Humeral Shaft (12A/B/C)"),
    ],
    "distal-humerus": [
        ("13_dist_hum.webp", 20, (0.06, 0.50, 0.94, 0.88), "AO/OTA 13 Distal Humerus (13A/B/C)"),
        ("13c_dist_hum.webp", 22, (0.06, 0.08, 0.94, 0.88), "AO/OTA 13B / 13C Articular Subgroups"),
    ],
    "pediatric-supracondylar": [
        ("pccf_13_elbow.webp", 126, (0.06, 0.08, 0.94, 0.88), "AO PCCF 13 Pediatric Distal Humerus (Supracondylar I–IV)"),
        ("pccf_patterns.webp", 122, (0.06, 0.08, 0.94, 0.88), "AO PCCF Salter-Harris I–IV / Torus / Complete"),
    ],
    "radial-head-olecranon": [
        ("2r1_2u1_prox_fa.webp", 24, (0.06, 0.45, 0.94, 0.88), "AO/OTA 2R1 Radial Head & 2U1 Olecranon"),
    ],
    "forearm-shaft": [
        ("2r2_2u2_fa_shaft.webp", 27, (0.06, 0.45, 0.94, 0.88), "AO/OTA 2R2/2U2 Forearm Shaft (A/B/C)"),
    ],
    "distal-radius": [
        ("2r3_dr_types.webp", 31, (0.06, 0.48, 0.94, 0.88), "AO/OTA 2R3 Distal Radius (2R3A/B/C)"),
        ("2r3b_dr.webp", 34, (0.06, 0.08, 0.94, 0.88), "AO/OTA 2R3B Partial Articular (Barton / Chauffeur)"),
        ("2r3c_dr.webp", 35, (0.06, 0.08, 0.94, 0.88), "AO/OTA 2R3C Complete Articular"),
    ],
    "carpal-perilunate": [
        ("72_scaphoid.webp", 87, (0.06, 0.08, 0.94, 0.88), "AO/OTA 71 Lunate & 72 Scaphoid"),
    ],
    "hand-metacarpal-phalanx": [
        ("77_metacarpal.webp", 89, (0.06, 0.08, 0.94, 0.88), "AO/OTA 77 Metacarpal"),
        ("78_phalanx.webp", 90, (0.06, 0.08, 0.94, 0.88), "AO/OTA 78 Phalanx"),
    ],
    "cervical-spine-fx": [
        ("51_cspine_a.webp", 149, (0.06, 0.08, 0.94, 0.88), "AO Spine 51 Cervical A0–A4"),
        ("51_cspine_bc.webp", 151, (0.06, 0.08, 0.94, 0.88), "AO Spine 51 Cervical B/C Tension Band & Translation"),
    ],
    "thoracolumbar-fx": [
        ("52_tlspine_a.webp", 154, (0.06, 0.08, 0.94, 0.88), "AO Spine 52/53 Thoracolumbar A0–A4"),
        ("52_tlspine_bc.webp", 156, (0.06, 0.08, 0.94, 0.88), "AO Spine 52/53 Thoracolumbar B1–B3 & C"),
    ],
    "shoulder-dislocation": [
        ("10_shoulder_disl.webp", 110, (0.06, 0.35, 0.94, 0.88), "AO/OTA 10 Shoulder Girdle Dislocation"),
    ],
    "elbow-dislocation": [
        ("20_elbow_disl.webp", 111, (0.06, 0.08, 0.94, 0.88), "AO/OTA 20 Elbow Dislocation"),
    ],
    "hip-dislocation": [
        ("30_hip_disl.webp", 112, (0.06, 0.08, 0.94, 0.88), "AO/OTA 30 Hip Dislocation"),
    ],
    "knee-dislocation": [
        ("40_knee_disl.webp", 113, (0.06, 0.08, 0.94, 0.88), "AO/OTA 40 Knee Dislocation"),
    ],
}

# Pediatric PCCF individual icons from p.122 (exact official AO/OTA 2018 Salter-Harris / Tillaux / Triplane / Torus / Complete!)
PCCF_ICONS = {
    "sh1": (122, (0.07, 0.10, 0.27, 0.24), "SH I (E/1)"),
    "sh2": (122, (0.07, 0.25, 0.27, 0.39), "SH II (E/2)"),
    "sh3": (122, (0.07, 0.40, 0.27, 0.53), "SH III (E/3)"),
    "sh4": (122, (0.28, 0.10, 0.48, 0.24), "SH IV (E/4)"),
    "tillaux": (122, (0.28, 0.25, 0.48, 0.39), "Tillaux (E/5)"),
    "triplane": (122, (0.28, 0.40, 0.48, 0.53), "Triplane (E/6)"),
    "torus": (122, (0.07, 0.57, 0.27, 0.72), "Torus/Greenstick (M/2)"),
    "complete": (122, (0.07, 0.74, 0.27, 0.89), "Complete (M/3)"),
}

rendered = {}
manifest = {"playbooks": {}, "pccfIcons": {}}
total_bytes = 0

for pb_id, items in PLAYBOOK_PLATES.items():
    manifest["playbooks"][pb_id] = []
    for fname, pg, clip, label in items:
        if fname not in rendered:
            _, sz = render_crop(pg, clip, dpi=125, max_w=720, out_name=fname)
            rendered[fname] = sz
            total_bytes += sz
        manifest["playbooks"][pb_id].append({"file": fname, "label": label, "page": pg})

for k, (pg, clip, label) in PCCF_ICONS.items():
    fname = f"pccf_icon_{k}.webp"
    _, sz = render_crop(pg, clip, dpi=150, max_w=240, out_name=fname)
    total_bytes += sz
    manifest["pccfIcons"][k] = {"file": fname, "label": label}

with open(os.path.join(OUT_DIR, "manifest.json"), "w", encoding="utf-8") as f:
    json.dump(manifest, f, ensure_ascii=False, indent=2)

print(f"Extracted {len(rendered)} AO/OTA 2018 plates + {len(PCCF_ICONS)} PCCF icons -> {total_bytes/1024:.1f} KB total!")
