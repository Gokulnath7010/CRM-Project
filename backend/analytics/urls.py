from django.urls import path

from .views import *

urlpatterns = [

    path(
        'dashboard/',
        dashboard_analytics
    ),

    path(
        'revenue/',
        revenue_analytics
    ),
]