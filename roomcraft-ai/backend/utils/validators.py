"""
validators.py — Shared validation helpers.
"""
import re
from urllib.parse import urlparse


AMAZON_DOMAINS = {
    "amazon.com", "amazon.co.uk", "amazon.de", "amazon.fr",
    "amazon.co.jp", "amazon.in", "amazon.ca", "amazon.com.au",
    "amazon.es", "amazon.it", "amazon.com.br", "amazon.nl",
}


def is_valid_amazon_url(url: str) -> bool:
    """Return True if the URL is a recognised Amazon product URL."""
    try:
        parsed = urlparse(url.strip())
        host = parsed.netloc.lower().lstrip("www.")
        if host not in AMAZON_DOMAINS:
            return False
        # Must have /dp/, /gp/product/, or /gp/aw/d/
        return bool(re.search(r"/(dp|gp/product|gp/aw/d)/[A-Z0-9]{10}", parsed.path))
    except Exception:
        return False


def extract_asin(url: str) -> str | None:
    """Extract Amazon ASIN from a product URL."""
    m = re.search(r"/(?:dp|gp/product|gp/aw/d)/([A-Z0-9]{10})", url)
    return m.group(1) if m else None


def sanitise_color(color: str) -> str:
    """Ensure color is a valid hex string; fallback to grey."""
    if re.fullmatch(r"#[0-9a-fA-F]{3,8}", color.strip()):
        return color.strip().lower()
    return "#6b7280"


def clamp(value: float, lo: float, hi: float) -> float:
    return max(lo, min(hi, value))
