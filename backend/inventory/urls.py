from rest_framework.routers import DefaultRouter

from .views import ProductViewSet

router = DefaultRouter()

router.register(
    '',
    ProductViewSet,
    basename='inventory'
)

urlpatterns = router.urls