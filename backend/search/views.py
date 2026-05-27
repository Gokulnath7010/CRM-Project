from rest_framework.views import APIView

from rest_framework.response import Response

from rest_framework.permissions import IsAuthenticated

from customers.models import Customer

from leads.models import Lead

from employees.models import Employee

from tasks.models import Task


class GlobalSearchView(APIView):

    permission_classes = [IsAuthenticated]

    def get(self, request):

        query = request.GET.get('q', '')

        customers = Customer.objects.filter(
            name__icontains=query
        )[:5]

        leads = Lead.objects.filter(
            name__icontains=query
        )[:5]

        employees = Employee.objects.filter(
            name__icontains=query
        )[:5]

        tasks = Task.objects.filter(
            title__icontains=query
        )[:5]

        results = {

            "customers": [

                {
                    "id": str(c.id),

                    "name": c.name,
                }

                for c in customers
            ],

            "leads": [

                {
                    "id": str(l.id),

                    "name": l.name,
                }

                for l in leads
            ],

            "employees": [

                {
                    "id": str(e.id),

                    "name": e.name,
                }

                for e in employees
            ],

            "tasks": [

                {
                    "id": str(t.id),

                    "title": t.title,
                }

                for t in tasks
            ],
        }

        return Response(results)