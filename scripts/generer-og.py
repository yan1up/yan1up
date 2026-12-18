#!/usr/bin/env python3
"""Génère les images Open Graph (1200×630) à partir des titres du blogue.

Les couvertures du site sont des visuels officiels. Ces PNG servent aux
partages (Facebook, Discord, iMessage).

Usage : python3 scripts/generer-og.py
"""

from pathlib import Path

from PIL import Image, ImageDraw, ImageFont

RACINE = Path(__file__).resolve().parents[1]
SORTIE = RACINE / "public" / "og"

ARTICLES = [
    (
        "yan1up",
        "Yan1Up",
        "Le blogue de Yan-Erik",
        "Nintendo · Rétro · Indés",
    ),
    (
        "paper-mario",
        "Paper Mario",
        "La seule critique à 11 sur 10",
        "Critique · 11 / 10",
    ),
    (
        "ocarina-of-time-3d",
        "Ocarina of Time 3D",
        "Le remake qu’on reprend encore",
        "Critique · 10 / 10",
    ),
    (
        "super-mario-odyssey",
        "Super Mario Odyssey",
        "Le chapeau qui valait le voyage",
        "Critique · 9,5 / 10",
    ),
    (
        "gta-vi-premieres-impressions",
        "GTA VI",
        "Premières impressions, partie pas finie",
        "Impressions · pas de note",
    ),
    (
        "super-mario-bros-wonder",
        "Super Mario Bros. Wonder",
        "Le royaume des Fleurs a encore des tours dans son sac",
        "Critique · 9,5 / 10",
    ),
    (
        "classiques-super-nintendo",
        "Super Nintendo",
        "Pourquoi les classiques vieillissent aussi bien",
        "Dossier rétro",
    ),
]


def police(taille: int, gras: bool = False):
    candidats = [
        "/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf" if gras else "/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf",
        "/usr/share/fonts/truetype/liberation/LiberationSans-Bold.ttf" if gras else "/usr/share/fonts/truetype/liberation/LiberationSans-Regular.ttf",
    ]
    for chemin in candidats:
        if Path(chemin).exists():
            return ImageFont.truetype(chemin, taille)
    return ImageFont.load_default()


def couper(dessin: ImageDraw.ImageDraw, texte: str, fonte: ImageFont.ImageFont, largeur: int) -> list[str]:
    mots = texte.split()
    lignes: list[str] = []
    courante = ""
    for mot in mots:
        essai = mot if not courante else f"{courante} {mot}"
        if dessin.textlength(essai, font=fonte) <= largeur:
            courante = essai
        else:
            if courante:
                lignes.append(courante)
            courante = mot
    if courante:
        lignes.append(courante)
    return lignes


def dessiner(slug: str, surtitre: str, titre: str, etiquette: str) -> None:
    image = Image.new("RGB", (1200, 630), "#FFFFFF")
    dessin = ImageDraw.Draw(image)
    dessin.rectangle((0, 0, 1200, 16), fill="#E60012")
    dessin.rectangle((0, 16, 1200, 22), fill="#111827")
    fonte_marque = police(42, True)
    fonte_surtitre = police(28, True)
    fonte_titre = police(54, True)
    fonte_etiquette = police(28, True)
    dessin.text((72, 78), "Y*N1UP", font=fonte_marque, fill="#111827")
    dessin.text((72, 140), "Du 8-bit aux sorties du jour.", font=fonte_surtitre, fill="#E60012")
    y = 230
    for ligne in couper(dessin, titre, fonte_titre, 1040):
        dessin.text((72, y), ligne, font=fonte_titre, fill="#111827")
        y += 68
    dessin.rounded_rectangle((72, 520, 72 + 28 + int(dessin.textlength(etiquette, font=fonte_etiquette)), 582), radius=8, fill="#E60012")
    dessin.text((86, 534), etiquette, font=fonte_etiquette, fill="#FFFFFF")
    image.save(SORTIE / f"{slug}.png", "PNG")


def main() -> None:
    SORTIE.mkdir(parents=True, exist_ok=True)
    for article in ARTICLES:
        dessiner(*article)
    print(f"{len(ARTICLES)} images dans {SORTIE}")


if __name__ == "__main__":
    main()
