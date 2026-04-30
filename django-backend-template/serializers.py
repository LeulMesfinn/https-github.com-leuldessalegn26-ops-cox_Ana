from rest_framework import serializers
from .models import CaseStudy, Category, Subscriber

class CategorySerializer(serializers.ModelSerializer):
    class Meta:
        model = Category
        fields = '__all__'

class CaseStudySerializer(serializers.ModelSerializer):
    # If you want to include category details instead of just the ID
    category_details = CategorySerializer(source='category', read_only=True)

    class Meta:
        model = CaseStudy
        fields = '__all__'

class SubscriberSerializer(serializers.ModelSerializer):
    class Meta:
        model = Subscriber
        fields = '__all__'
