import os

os.environ.setdefault(
    "DJANGO_SETTINGS_MODULE",
    "config.settings"
)

from django.core.asgi import (
    get_asgi_application
)

django_asgi_app = get_asgi_application()

from channels.routing import (
    ProtocolTypeRouter,
    URLRouter
)

from channels.auth import (
    AuthMiddlewareStack
)

from chat.routing import (
    websocket_urlpatterns as chat_ws
)

from notifications.routing import (
    websocket_urlpatterns as notification_ws
)

application = ProtocolTypeRouter({

    "http": django_asgi_app,

    "websocket":

        AuthMiddlewareStack(

            URLRouter(

                chat_ws +
                notification_ws
            )
        ),
})