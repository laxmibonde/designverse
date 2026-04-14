"""
unit_converter.py — Convert various measurement strings to centimetres.
"""
import re
from typing import Optional


INCH_TO_CM  = 2.54
FOOT_TO_CM  = 30.48
MM_TO_CM    = 0.1
METER_TO_CM = 100.0


def inch_to_cm(v: float) -> float:
    return round(v * INCH_TO_CM, 1)


def foot_to_cm(v: float) -> float:
    return round(v * FOOT_TO_CM, 1)


def mm_to_cm(v: float) -> float:
    return round(v * MM_TO_CM, 1)


def meter_to_cm(v: float) -> float:
    return round(v * METER_TO_CM, 1)


def parse_single_dimension(text: str) -> Optional[float]:
    """
    Try to parse a single dimension string like:
      "72 inches", "6 ft 3 in", "183 cm", "1.8 m", "450 mm"
    Returns value in cm, or None.
    """
    text = text.strip().lower()

    # feet + inches: 6'3" or 6 ft 3 in
    m = re.search(r"(\d+)\s*['’]\s*(\d+)\s*\"?", text)
    if m:
        return foot_to_cm(int(m.group(1))) + inch_to_cm(int(m.group(2)))

    m = re.search(r"(\d+(?:\.\d+)?)\s*ft\s*(\d+(?:\.\d+)?)\s*in", text)
    if m:
        return foot_to_cm(float(m.group(1))) + inch_to_cm(float(m.group(2)))

    # single unit
    m = re.search(r"(\d+(?:\.\d+)?)\s*(cm|centimeter|centimetre)", text)
    if m: return round(float(m.group(1)), 1)

    m = re.search(r"(\d+(?:\.\d+)?)\s*(mm|millimeter|millimetre)", text)
    if m: return mm_to_cm(float(m.group(1)))

    m = re.search(r"(\d+(?:\.\d+)?)\s*(m|meter|metre)\b", text)
    if m: return meter_to_cm(float(m.group(1)))

    m = re.search(r"(\d+(?:\.\d+)?)\s*(in|inch|inches|\")", text)
    if m: return inch_to_cm(float(m.group(1)))

    m = re.search(r"(\d+(?:\.\d+)?)\s*(ft|feet|foot|')", text)
    if m: return foot_to_cm(float(m.group(1)))

    # bare number — assume cm if > 10, else metres
    m = re.search(r"^(\d+(?:\.\d+)?)$", text)
    if m:
        v = float(m.group(1))
        return meter_to_cm(v) if v < 10 else round(v, 1)

    return None


def parse_dimension_string(text: str) -> dict[str, Optional[float]]:
    """
    Parse a W×D×H or W×H string like:
      "72 x 36 x 30 inches"  → {w:183, d:91, h:76}
      "180 x 90 cm"          → {w:180, d:90,  h:None}
    Returns dict with keys w, d, h (all in cm, may be None).
    """
    text = text.strip()
    # Detect unit from full string
    unit = None
    if re.search(r"\b(in|inch|inches)\b", text, re.I): unit = "in"
    elif re.search(r"\b(ft|feet|foot)\b",  text, re.I): unit = "ft"
    elif re.search(r"\b(mm|millimeter)\b",  text, re.I): unit = "mm"
    elif re.search(r"\b(cm|centimeter)\b",  text, re.I): unit = "cm"
    elif re.search(r"\b(m|meter|metre)\b",  text, re.I): unit = "m"

    nums = re.findall(r"\d+(?:\.\d+)?", text)
    if not nums:
        return {"w": None, "d": None, "h": None}

    def conv(v: str) -> float:
        fv = float(v)
        if unit == "in": return inch_to_cm(fv)
        if unit == "ft": return foot_to_cm(fv)
        if unit == "mm": return mm_to_cm(fv)
        if unit == "m":  return meter_to_cm(fv)
        return round(fv, 1)  # cm or bare number

    result = [conv(n) for n in nums[:3]]
    return {
        "w": result[0] if len(result) > 0 else None,
        "d": result[1] if len(result) > 1 else None,
        "h": result[2] if len(result) > 2 else None,
    }
