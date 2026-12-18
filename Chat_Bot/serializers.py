from rest_framework import serializers
from .models import Conversation,Message,Document

class ConversationSerializer(serializers.ModelSerializer):
    class Meta:
        model=Conversation
        fields=['id','title','mode','created_at','updated_at']
        read_only_fields=['id','created_at','updated_at']
class MessageSerializer(serializers.ModelSerializer):
    class Meta:
        model = Message
        fields = ['id', 'role', 'content', 'created_at']
        read_only_fields = ['id', 'created_at']
        
class DocumentSerializer(serializers.ModelSerializer):
    file = serializers.FileField(write_only=True)

    class Meta:
        model = Document
        fields = ['id', 'name', 'created_at', 'file']
        read_only_fields = ['id', 'name', 'created_at']