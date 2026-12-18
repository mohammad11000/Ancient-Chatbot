from .services.rag import add_document, delete_document, answer as rag_answer
from django.shortcuts import render, get_object_or_404
from django.http import HttpResponse, JsonResponse
from rest_framework import generics
from .models import Conversation, Message
from .serializers import ConversationSerializer, MessageSerializer
from rest_framework.response import Response
from .services.llm import chat
from .models import Document
from .serializers import DocumentSerializer
from .services.rag import add_document, delete_document


def index_home(request):
    return render(request, 'chat/index.html')


def chat_noraml(request):
    return render(request, 'chat/chat.html')


def chat_rag(request):
    return render(request, 'chat/rag.html')


class ConversationList(generics.ListCreateAPIView):
    serializer_class = ConversationSerializer

    def get_queryset(self):
        qs = Conversation.objects.all()
        mode = self.request.query_params.get('mode')
        if mode:
            qs = qs.filter(mode=mode)
        return qs


class ConversationDelete(generics.DestroyAPIView):
    queryset = Conversation.objects.all()


class MessageList(generics.ListCreateAPIView):
    serializer_class = MessageSerializer

    def get_conversation(self):
        return get_object_or_404(Conversation, pk=self.kwargs['pk'])

    def get_queryset(self):
        return self.get_conversation().messages.all()

    def create(self, request, *args, **kwargs):
        conv = self.get_conversation()
        text = str(request.data.get('content', '')).strip()
        if not text:
            return Response({'error': 'پیام خالی است'}, status=400)

        user_msg = Message.objects.create(
            conversation=conv, role='user', content=text)
        print('MODE:', conv.mode)
        try:
            if conv.mode == 'rag':
                reply = rag_answer(text)
            else:
                reply = chat(conv.id, text)
        except Exception as e:
            print('LLM error:', e)
            user_msg.delete()
            return Response({'error': 'مدل جواب نداد'}, status=502)

        bot_msg = Message.objects.create(
            conversation=conv, role='assistant', content=reply)
        conv.save()
        return Response(MessageSerializer(bot_msg).data, status=201)


class DocumentList(generics.ListCreateAPIView):
    queryset = Document.objects.all()
    serializer_class = DocumentSerializer

    def create(self, request, *args, **kwargs):
        file = request.FILES.get('file')
        if not file or not file.name.lower().endswith('.pdf'):
            return Response({'error': 'یک فایل PDF بفرست'}, status=400)

        doc = Document.objects.create(name=file.name)
        try:
            add_document(doc.id, file, file.name)
        except Exception as e:
            print('Upload error:', e)
            doc.delete()
            return Response({'error': 'فایل پردازش نشد'}, status=400)

        return Response(DocumentSerializer(doc).data, status=201)


class DocumentDelete(generics.DestroyAPIView):
    queryset = Document.objects.all()

    def perform_destroy(self, instance):
        delete_document(instance.id)
        instance.delete()


def about_me(request):
    return render(request, 'chat/about_creator.html')
