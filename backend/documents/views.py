from rest_framework.viewsets import ModelViewSet

from rest_framework.permissions import IsAuthenticated

from rest_framework.parsers import (
    MultiPartParser,
    FormParser,
)

from .models import Document

from .serializers import (
    DocumentSerializer
)


class DocumentViewSet(
    ModelViewSet
):

    queryset = Document.objects.all().order_by(
        "-uploaded_at"
    )

    serializer_class = (
        DocumentSerializer
    )

    permission_classes = [
        IsAuthenticated
    ]

    parser_classes = [

        MultiPartParser,

        FormParser,
    ]

    def perform_create(
        self,
        serializer
    ):

        serializer.save(

            uploaded_by=self.request.user
        )