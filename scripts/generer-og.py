#!/usr/bin/env python3
"""Génère l'image Open Graph par défaut (1200×630) et les images OG des articles.

Logo Y⭐N1UP avec l'étoile pixel-art dorée à yeux (assortie à la carte de Noël).
Usage : python3 scripts/generer-og.py
"""
from pathlib import Path
from PIL import Image, ImageDraw, ImageFont

RACINE = Path(__file__).resolve().parents[1]
PUBLIC = RACINE / "public"
SORTIE = PUBLIC / "og"

# Étoile pixel-art 16×16 (même grille que src/components/Logo.astro et public/favicon.svg)
ETOILE = """
................
.......BB.......
......BYYB......
......BWOB......
.....BBWOBB.....
...BBBWWOOBBB...
BBBWWWWYYOOOOBBB
BBYYYYYYYYYYYOBB
.BYYYEYYYYEYYOB.
.BOYYEYYYYEYYOB.
..BOYEYYYYEYOB..
..BOYYYYYYYYOB..
..BOYYYOOYYYOB..
.BBYYOOBBOOYYBB.
.BBOBB....BBOBB.
.BBBB......BBBB.
""".strip("\n").splitlines()
COULEURS = {"B": "#8A4B08", "Y": "#FFE119", "O": "#F59E0B", "W": "#FFFBEB", "E": "#1F140A"}

OUTFIT = "/usr/share/fonts/truetype/sand-box/google/Outfit/Outfit-VariableFont_wght.ttf"
SOURCE = "/usr/share/fonts/truetype/sand-box/google/Source Sans 3/SourceSans3-VariableFont_wght.ttf"


def police(chemin, taille, poids):
    f = ImageFont.truetype(chemin, taille)
    try:
        f.set_variation_by_axes([poids])
    except Exception:
        pass
    return f


def etoile(taille):
    """Rend l'étoile pixel-art en PNG transparent, pixels nets (agrandissement entier puis NEAREST)."""
    base = Image.new("RGBA", (16, 16), (0, 0, 0, 0))
    px = base.load()
    for y, ligne in enumerate(ETOILE):
        for x, c in enumerate(ligne):
            if c in COULEURS:
                px[x, y] = ImageColor.getrgb(COULEURS[c]) + (255,)
    facteur = max(1, taille // 16)
    grande = base.resize((16 * facteur, 16 * facteur), Image.NEAREST)
    if grande.size[0] != taille:
        grande = grande.resize((taille, taille), Image.NEAREST)
    return grande


from PIL import ImageColor


def logo(dessin, image, x, y, taille_police, couleur_texte):
    """Dessine Y⭐N1UP, retourne la largeur totale."""
    f = police(OUTFIT, taille_police, 800)
    # hauteur des capitales
    haut = dessin.textbbox((0, 0), "Y", font=f)
    cap = haut[3] - haut[1]
    t_etoile = int(taille_police * 0.95)
    esp = int(taille_police * 0.04)
    ly = haut[1]
    dessin.text((x, y), "Y", font=f, fill=couleur_texte)
    wy = dessin.textlength("Y", font=f)
    ex = x + wy + esp
    # Bas des pieds de l’étoile (tout en bas de l’image 16×16) posé sur la ligne de base
    # des lettres Y et N1UP, comme sur la carte de Noël : seule la pointe du haut dépasse.
    baseline = y + haut[3]
    ey = baseline - t_etoile
    image.alpha_composite(etoile(t_etoile), (int(round(ex)), int(round(ey))))
    nx = ex + t_etoile + esp
    dessin.text((nx, y), "N1UP", font=f, fill=couleur_texte)
    return nx + dessin.textlength("N1UP", font=f) - x


def largeur_logo(dessin, taille_police):
    f = police(OUTFIT, taille_police, 800)
    return dessin.textlength("Y", font=f) + dessin.textlength("N1UP", font=f) + int(taille_police * 0.95) + 2 * int(taille_police * 0.04)


def fond():
    image = Image.new("RGBA", (1200, 630), "#111318")
    d = ImageDraw.Draw(image)
    # dégradé vertical subtil
    for yy in range(630):
        t = yy / 629
        c = tuple(int(a + (b - a) * t) for a, b in zip((24, 27, 34), (14, 16, 21)))
        d.line((0, yy, 1200, yy), fill=c + (255,))
    # grille rétro subtile
    grille = (255, 255, 255, 9)
    for xx in range(0, 1200, 40):
        d.line((xx, 0, xx, 630), fill=grille)
    for yy in range(0, 630, 40):
        d.line((0, yy, 1200, yy), fill=grille)
    # bande rouge Nintendo en haut + filet doré
    d.rectangle((0, 0, 1200, 18), fill="#E60012")
    d.rectangle((0, 18, 1200, 22), fill="#FFD000")
    # bande rouge en bas
    d.rectangle((0, 612, 1200, 630), fill="#E60012")
    # pixels décoratifs dans les coins (style 8-bit)
    for (bx, by, col) in [(1120, 60, "#E60012"), (1152, 60, "#FFD000"), (1120, 92, "#FFD000"),
                          (48, 540, "#FFD000"), (80, 540, "#E60012")]:
        pass
    return image


def badge(d, x, y, texte, fond_c, texte_c, bord=None, taille=30, hauteur=58):
    f = police(OUTFIT, taille, 700)
    w = d.textlength(texte, font=f)
    larg = int(w + 48)
    d.rounded_rectangle((x, y, x + larg, y + hauteur), radius=hauteur // 2, fill=fond_c, outline=bord, width=2 if bord else 1)
    bb = d.textbbox((0, 0), texte, font=f)
    d.text((x + 24, y + (hauteur - (bb[3] - bb[1])) / 2 - bb[1]), texte, font=f, fill=texte_c)
    return larg


def defaut():
    image = fond()
    d = ImageDraw.Draw(image)
    # logo centré, grand
    tl = 150
    wl = largeur_logo(d, tl)
    logo(d, image, (1200 - wl) / 2, 78, tl, "#FFFFFF")
    d = ImageDraw.Draw(image)
    # slogan
    fs = police(OUTFIT, 54, 700)
    s = "Du 8-bit aux sorties du jour."
    d.text(((1200 - d.textlength(s, font=fs)) / 2, 268), s, font=fs, fill="#FF3B47")
    # sous-titre
    fst = police(SOURCE, 40, 600)
    st = "Le blogue jeux vidéo de Yan-Erik"
    d.text(((1200 - d.textlength(st, font=fst)) / 2, 350), st, font=fst, fill="#E5E7EB")
    # badges
    items = [("Nintendo", "#E60012", "#FFFFFF", None),
             ("Rétro", "#FFD000", "#111318", None),
             ("Indie", "#1F9D55", "#FFFFFF", None),
             ("yan1up.ca", None, "#FFFFFF", "#6B7280")]
    larg = []
    fb = police(OUTFIT, 30, 700)
    for t, *_ in items:
        larg.append(int(d.textlength(t, font=fb) + 48))
    gap = 22
    total = sum(larg) + gap * (len(items) - 1)
    x = (1200 - total) / 2
    for (t, fc, tc, bord), l in zip(items, larg):
        badge(d, x, 470, t, fc, tc, bord)
        x += l + gap
    image.convert("RGB").save(PUBLIC / "og-default.png", "PNG")


ARTICLES = [
    ("paper-mario", "Paper Mario", "La seule critique à 11 sur 10", "Critique · 11 / 10"),
    ("ocarina-of-time-3d", "Ocarina of Time 3D", "Le remake qu’on reprend encore", "Critique · 10 / 10"),
    ("super-mario-odyssey", "Super Mario Odyssey", "Le chapeau qui valait le voyage", "Critique · 9,5 / 10"),
    ("gta-vi-premieres-impressions", "GTA VI", "Premières impressions, partie pas finie", "Impressions · pas de note"),
    ("super-mario-bros-wonder", "Super Mario Bros. Wonder", "Le royaume des Fleurs a encore des tours dans son sac", "Critique · 9,5 / 10"),
    ("classiques-super-nintendo", "Super Nintendo", "Pourquoi les classiques vieillissent aussi bien", "Dossier rétro"),
]


def couper(d, texte, f, largeur):
    lignes, courante = [], ""
    for mot in texte.split():
        essai = mot if not courante else f"{courante} {mot}"
        if d.textlength(essai, font=f) <= largeur:
            courante = essai
        else:
            if courante:
                lignes.append(courante)
            courante = mot
    if courante:
        lignes.append(courante)
    return lignes


def article(slug, jeu, titre, etiquette):
    image = fond()
    d = ImageDraw.Draw(image)
    logo(d, image, 72, 58, 64, "#FFFFFF")
    d = ImageDraw.Draw(image)
    fjeu = police(OUTFIT, 30, 700)
    d.text((72, 170), jeu.upper(), font=fjeu, fill="#FFD000")
    ft = police(OUTFIT, 68, 800)
    y = 214
    for ligne in couper(d, titre, ft, 1050):
        d.text((72, y), ligne, font=ft, fill="#FFFFFF")
        y += 84
    fs = police(SOURCE, 32, 600)
    d.text((72, 540), "Du 8-bit aux sorties du jour.", font=fs, fill="#FF3B47")
    fe = police(OUTFIT, 28, 700)
    larg = int(d.textlength(etiquette, font=fe) + 48)
    badge(d, 1128 - larg, 526, etiquette, "#E60012", "#FFFFFF", taille=28, hauteur=56)
    image.convert("RGB").save(SORTIE / f"{slug}.png", "PNG")


def icone_apple():
    image = Image.new("RGBA", (180, 180), "#111318")
    image.alpha_composite(etoile(144), (18, 18))
    image.convert("RGB").save(PUBLIC / "apple-touch-icon.png", "PNG")


def main():
    SORTIE.mkdir(parents=True, exist_ok=True)
    defaut()
    for a in ARTICLES:
        article(*a)
    # l'ancienne image par défaut reste cohérente si un lien externe la pointe encore
    Image.open(PUBLIC / "og-default.png").save(SORTIE / "yan1up.png", "PNG")
    icone_apple()
    print("og-default.png + images d’articles générées")


if __name__ == "__main__":
    main()
