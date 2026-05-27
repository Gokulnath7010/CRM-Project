from rest_framework.views import APIView

from rest_framework.response import Response

from rest_framework.permissions import IsAuthenticated

from django.http import HttpResponse

from customers.models import Customer

from leads.models import Lead

from employees.models import Employee

from finance.models import Invoice

from reportlab.pdfgen import canvas

from openpyxl import Workbook


class DashboardReportView(APIView):

    permission_classes = [IsAuthenticated]

    def get(self, request):

        total_customers = Customer.objects.count()

        total_leads = Lead.objects.count()

        total_employees = Employee.objects.count()

        total_revenue = sum([
            invoice.total_amount()
            for invoice in Invoice.objects.all()
        ])

        paid_invoices = Invoice.objects.filter(
            status='PAID'
        ).count()

        pending_invoices = Invoice.objects.filter(
            status='PENDING'
        ).count()

        overdue_invoices = Invoice.objects.filter(
            status='OVERDUE'
        ).count()

        return Response({

            "total_customers":
                total_customers,

            "total_leads":
                total_leads,

            "total_employees":
                total_employees,

            "total_revenue":
                total_revenue,

            "paid_invoices":
                paid_invoices,

            "pending_invoices":
                pending_invoices,

            "overdue_invoices":
                overdue_invoices,
        })


class ExportPDFView(APIView):

    permission_classes = [IsAuthenticated]

    def get(self, request):

        response = HttpResponse(
            content_type='application/pdf'
        )

        response[
            'Content-Disposition'
        ] = 'attachment; filename="report.pdf"'

        p = canvas.Canvas(response)

        p.setFont("Helvetica-Bold", 18)

        p.drawString(
            200,
            800,
            "Zenjade ERP Report"
        )

        p.setFont("Helvetica", 14)

        p.drawString(
            100,
            740,
            f"Customers: {Customer.objects.count()}"
        )

        p.drawString(
            100,
            710,
            f"Leads: {Lead.objects.count()}"
        )

        p.drawString(
            100,
            680,
            f"Employees: {Employee.objects.count()}"
        )

        revenue = sum([
            invoice.total_amount()
            for invoice in Invoice.objects.all()
        ])

        p.drawString(
            100,
            650,
            f"Revenue: ₹ {revenue}"
        )

        p.showPage()

        p.save()

        return response


class ExportExcelView(APIView):

    permission_classes = [IsAuthenticated]

    def get(self, request):

        workbook = Workbook()

        sheet = workbook.active

        sheet.title = "ERP Reports"

        sheet.append([
            "Metric",
            "Value"
        ])

        revenue = sum([
            invoice.total_amount()
            for invoice in Invoice.objects.all()
        ])

        data = [

            ["Customers",
             Customer.objects.count()],

            ["Leads",
             Lead.objects.count()],

            ["Employees",
             Employee.objects.count()],

            ["Revenue",
             revenue],
        ]

        for row in data:

            sheet.append(row)

        response = HttpResponse(

            content_type=
            'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet'
        )

        response[
            'Content-Disposition'
        ] = 'attachment; filename=report.xlsx'

        workbook.save(response)

        return response