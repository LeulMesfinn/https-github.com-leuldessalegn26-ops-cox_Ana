from django.urls import path, include
from rest_framework.routers import DefaultRouter
from .views import CaseStudyViewSet, CategoryViewSet, SubscriberViewSet

router = DefaultRouter()
router.register(r'cases', CaseStudyViewSet)
router.register(r'categories', CategoryViewSet)
router.register(r'subscribers', SubscriberViewSet)

urlpatterns = [
    path('api/', include(router.urls)),
]
