import os

from groq import Groq

from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework.permissions import IsAuthenticated


class AIChatView(APIView):

    permission_classes = [IsAuthenticated]

    def post(self, request):

        try:

            api_key = os.getenv("GROQ_API_KEY")

            if not api_key:

                return Response({
                    "error": "Groq API key missing"
                }, status=500)

            client = Groq(
                api_key=api_key
            )

            message = request.data.get("message")

            completion = client.chat.completions.create(

                model="llama-3.1-8b-instant",

                messages=[

                    {
                        "role": "system",

                        "content":
                        "You are an ERP AI Assistant."
                    },

                    {
                        "role": "user",

                        "content": message
                    }
                ],

                temperature=0.7,

                max_tokens=500
            )

            reply = (
                completion
                .choices[0]
                .message
                .content
            )

            return Response({
                "reply": reply
            })

        except Exception as e:

            return Response({
                "error": str(e)
            }, status=500)