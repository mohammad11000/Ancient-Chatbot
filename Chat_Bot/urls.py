from django.urls import path
from Chat_Bot.views import *
urlpatterns = [
    path('', index_home, name='index'),
    path('chat', chat_noraml, name='chat_normal'),
    path('chat_rag', chat_rag, name='chat_rag'),
    path('api/conversations/', ConversationList.as_view()),
    path('api/conversations/<uuid:pk>/', ConversationDelete.as_view()),
    path('api/conversations/<uuid:pk>/messages/', MessageList.as_view()),
    path('api/documents/', DocumentList.as_view()),
    path('api/documents/<uuid:pk>/', DocumentDelete.as_view()),
    path('about_me', about_me, name='about_me'),

]
