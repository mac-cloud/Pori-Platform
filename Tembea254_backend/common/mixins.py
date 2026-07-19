class MultiSerializerMixin:
    """
    lets a ViewSet pick a different serializer per action ie

    serializer_ction_page = {
        "list": ListSerializer,
        "retrieve": DetailSerializer,
        "create": WriteSerializer,
        }
    """
    serializer_action_map = {}

    def get_serializer_class(self):
        return  self.serializer_action_map.get(self.action, self.serializer_class)

