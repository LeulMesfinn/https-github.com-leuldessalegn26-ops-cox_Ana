from django.db import models

class Category(models.Model):
    name = models.CharField(max_length=100)
    description = models.TextField()
    icon_name = models.CharField(max_length=50)

    def __str__(self):
        return self.name

class CaseStudy(models.Model):
    CATEGORY_CHOICES = [
        ('Business', 'Business'),
        ('Science', 'Science'),
        ('Leadership', 'Leadership'),
    ]

    title = models.CharField(max_length=255)
    description = models.TextField()
    category = models.ForeignKey(Category, on_delete=models.SET_NULL, null=True, related_name='cases')
    category_name_legacy = models.CharField(max_length=50, choices=CATEGORY_CHOICES, blank=True)
    content = models.TextField()
    author = models.CharField(max_length=255, blank=True)
    publish_date = models.DateTimeField(auto_now_add=True)
    thumbnail_url = models.URLField(max_length=500, blank=True, null=True)
    youtube_url = models.URLField(max_length=500, blank=True, null=True)
    duration = models.CharField(max_length=20, default="10:00")
    featured = models.BooleanField(default=False)

    def __str__(self):
        return self.title

class Subscriber(models.Model):
    email = models.EmailField(unique=True)
    subscribed_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return self.email
