from rest_framework.views import APIView

from rest_framework.response import Response

from rest_framework.permissions import (
    IsAuthenticated
)

from leads.models import Lead

from employees.models import Employee

from customers.models import Customer

from projects.models import Project

from tasks.models import Task


class GlobalSearchView(APIView):

    permission_classes = [
        IsAuthenticated
    ]

    def get(self, request):

        query = request.GET.get(

            'q',

            ''
        )

        if not query:

            return Response({

                'leads': [],

                'employees': [],

                'customers': [],

                'projects': [],

                'tasks': [],
            })

        leads = Lead.objects.filter(

            name__icontains=query
        )[:5]

        employees = Employee.objects.filter(

            first_name__icontains=query
        )[:5]

        customers = Customer.objects.filter(

            name__icontains=query
        )[:5]

        projects = Project.objects.filter(

            name__icontains=query
        )[:5]

        tasks = Task.objects.filter(

            title__icontains=query
        )[:5]

        return Response({

            'leads': [

                {

                    'id': str(lead.id),

                    'name': lead.name,
                }

                for lead in leads
            ],

            'employees': [

                {

                    'id': str(emp.id),

                    'name':

                    f'{emp.first_name} {emp.last_name}',
                }

                for emp in employees
            ],

            'customers': [

                {

                    'id': str(customer.id),

                    'name': customer.name,
                }

                for customer in customers
            ],

            'projects': [

                {

                    'id': str(project.id),

                    'name': project.name,
                }

                for project in projects
            ],

            'tasks': [

                {

                    'id': str(task.id),

                    'name': task.title,
                }

                for task in tasks
            ],
        })