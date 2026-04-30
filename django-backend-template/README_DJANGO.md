"""
Instructions for migrating from Firebase to Django on your Windows Server.

1. Setup Django:
   mkdir cornerstone_backend
   cd cornerstone_backend
   python -m venv venv
   venv\Scripts\activate
   pip install -r requirements.txt
   django-admin startproject config .
   python manage.py startapp api

2. Move files:
   Move models.py, serializers.py, views.py, and urls.py into your new 'api' folder.

3. Update core configs (config/settings.py):
   - Add 'api', 'rest_framework', and 'corsheaders' to INSTALLED_APPS
   - Add 'corsheaders.middleware.CorsMiddleware' to MIDDLEWARE
   - Set CORS_ALLOW_ALL_ORIGINS = True (or specify your React frontend's URL)

4. Database migrations:
   python manage.py makemigrations
   python manage.py migrate
   python manage.py createsuperuser

5. Run it:
   python manage.py runserver

6. Connect the React app:
   In your React app (App.tsx), replace the Firebase `onSnapshot` fetch logic with a standard fetch call to your Django API:
   
   ```typescript
   useEffect(() => {
     fetch("http://localhost:8000/api/cases/")
       .then(res => res.json())
       .then(data => {
         setCases(data);
         setLoading(false);
       });
   }, []);
   ```
"""
