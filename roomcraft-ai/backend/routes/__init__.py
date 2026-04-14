from .auth    import router as auth_router
from .room    import router as room_router
from .design  import router as design_router
from .product import router as product_router

__all__ = ["auth_router", "room_router", "design_router", "product_router"]
