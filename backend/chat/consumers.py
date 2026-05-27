import json

async def receive(
    self,
    text_data
):

    data = json.loads(text_data)

    message = data["message"]

    sender = data.get(
        "sender",
        "Unknown"
    )

    await self.channel_layer.group_send(

        self.room_group_name,

        {

            "type": "chat_message",

            "message": message,

            "sender": sender,
        }
    )

async def chat_message(
    self,
    event
):

    await self.send(

        text_data=json.dumps({

            "message":
                event["message"],

            "sender":
                event["sender"],
        })
    )