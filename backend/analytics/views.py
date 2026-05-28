from rest_framework.decorators import api_view
from rest_framework.response import Response

from employees.models import Employee
from projects.models import Project
from leads.models import Lead
from attendance.models import Attendance


@api_view(['GET'])
def dashboard_analytics(request):

    total_employees = \
        Employee.objects.count()

    total_projects = \
        Project.objects.count()

    total_leads = \
        Lead.objects.count()

    attendance_percentage = 92

    revenue = sum([

        lead.deal_value or 0

        for lead in Lead.objects.filter(
            stage='WON'
        )
    ])

    return Response({

        "employees":
            total_employees,

        "projects":
            total_projects,

        "leads":
            total_leads,

        "attendance":
            attendance_percentage,

        "revenue":
            revenue,
    })

@api_view(['GET'])
def revenue_analytics(request):

    revenue_data = [

        {
            "month": "Jan",
            "revenue": 4000,
        },

        {
            "month": "Feb",
            "revenue": 8000,
        },

        {
            "month": "Mar",
            "revenue": 12000,
        },

        {
            "month": "Apr",
            "revenue": 18000,
        },
    ]

    return Response(
        revenue_data
    )