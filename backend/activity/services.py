from .models import Activity

from notifications.models import (
    Notification
)


def create_activity(

    user,

    activity_type,

    title,

    description,

    metadata=None
):

    activity = Activity.objects.create(

        user=user,

        activity_type=activity_type,

        title=title,

        description=description,

        metadata=metadata or {}
    )

    Notification.objects.create(

        user=user,

        title=title,

        message=description
    )

    return activity