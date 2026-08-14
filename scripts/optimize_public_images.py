#!/usr/bin/env python3
"""Convert public raster assets to smaller web formats without losing source files."""

from pathlib import Path
import shutil

from PIL import Image


ROOT = Path(__file__).resolve().parents[1]
PUBLIC = ROOT / "public"
ARCHIVE = ROOT / "private-screenshots" / "original-public"


def resize_for_web(image: Image.Image, source: Path) -> Image.Image:
    width, height = image.size
    if source.name == "og-jogaan.png":
        max_width = 1200
    elif source.name == "adil_rounded_border.png":
        max_width = 480
    elif height > width * 1.45:
        max_width = 900
    else:
        max_width = 1400

    if width <= max_width:
        return image

    new_height = round(height * max_width / width)
    return image.resize((max_width, new_height), Image.Resampling.LANCZOS)


def output_path(source: Path) -> Path:
    if source.name == "og-jogaan.png":
        return source.with_suffix(".jpg")
    return source.with_suffix(".webp")


def main() -> None:
    sources = sorted(PUBLIC.rglob("*.png"))
    if not sources:
        print("No PNG files found in public/")
        return

    before = sum(path.stat().st_size for path in sources)
    converted = []

    for source in sources:
        destination = output_path(source)
        destination.parent.mkdir(parents=True, exist_ok=True)
        archive_path = ARCHIVE / source.relative_to(PUBLIC)
        archive_path.parent.mkdir(parents=True, exist_ok=True)

        with Image.open(source) as opened:
            image = resize_for_web(opened, source)
            if destination.suffix == ".jpg":
                image.convert("RGB").save(
                    destination, "JPEG", quality=88, optimize=True, progressive=True
                )
            else:
                image.save(destination, "WEBP", quality=88, method=4)

        shutil.move(source, archive_path)
        converted.append((source, destination, archive_path))

    after = sum(destination.stat().st_size for _, destination, _ in converted)
    print(f"Optimized {len(converted)} images")
    print(f"Public image bytes: {before:,} -> {after:,} ({after / before:.0%} of original)")
    print(f"Originals archived under {ARCHIVE}")


if __name__ == "__main__":
    main()
