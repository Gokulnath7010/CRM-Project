from rest_framework import viewsets

from rest_framework.permissions import IsAuthenticated

from .models import Ticket

from .serializers import TicketSerializer


class TicketViewSet(viewsets.ModelViewSet):

    serializer_class = TicketSerializer

    permission_classes = [IsAuthenticated]

    queryset = Ticket.objects.all().order_by('-created_at')