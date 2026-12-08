"""Reads the chair's design and works out what follows from it. Whoever draws, models or places the chair calls these
functions; none of them keeps a number of its own."""
import json
import math
from pathlib import Path

DESIGN = json.loads((Path(__file__).parent / "chair.json").read_text(encoding="utf-8"))


def seat_top() -> float:
    """Height of the seat's top face above the floor."""
    return DESIGN["seat"]["height"]


def overall_height() -> float:
    back = DESIGN["back"]
    return seat_top() + back["height"] * math.cos(math.radians(back["tilt_deg"]))


def footprint() -> tuple[float, float]:
    """Width and depth on the floor, legs' splay included."""
    seat, legs = DESIGN["seat"], DESIGN["legs"]
    spread = 2 * seat_top() * math.tan(math.radians(legs["splay_deg"]))
    return seat["width"] + spread, seat["depth"] + spread


def leg_feet() -> list[tuple[float, float]]:
    """Where the four legs touch the floor, (x, z)."""
    width, depth = footprint()
    inset = DESIGN["legs"]["section"] / 2
    return [(sx * (width / 2 - inset), sz * (depth / 2 - inset)) for sx in (-1, 1) for sz in (-1, 1)]
