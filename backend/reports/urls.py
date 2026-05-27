from django.urls import path

from .views import (
    DashboardReportView,
    ExportPDFView,
    ExportExcelView,
)

urlpatterns = [

    path(
        '',
        DashboardReportView.as_view()
    ),

    path(
        'pdf/',
        ExportPDFView.as_view()
    ),

    path(
        'excel/',
        ExportExcelView.as_view()
    ),
]