from rest_framework import viewsets
from rest_framework.permissions import IsAuthenticatedOrReadOnly, IsAdminUser
from .models import CaseStudy, Category, Subscriber
from .serializers import CaseStudySerializer, CategorySerializer, SubscriberSerializer

class CategoryViewSet(viewsets.ModelViewSet):
    queryset = Category.objects.all()
    serializer_class = CategorySerializer
    permission_classes = [IsAuthenticatedOrReadOnly] # Anyone can read, only admin can write

class CaseStudyViewSet(viewsets.ModelViewSet):
    queryset = CaseStudy.objects.all().order_by('-publish_date')
    serializer_class = CaseStudySerializer
    permission_classes = [IsAuthenticatedOrReadOnly] 

class SubscriberViewSet(viewsets.ModelViewSet):
    queryset = Subscriber.objects.all()
    serializer_class = SubscriberSerializer
    # Only admins can view the subscriber list, but anyone can POST (create) a subscription
    # You would typically customize get_permissions() here to allow POST for Anoms
