from rest_framework.decorators import api_view, permission_classes
from rest_framework.permissions import AllowAny
from rest_framework.response import Response
from django.contrib.auth import get_user_model
from rest_framework import status
from .serializers import UserSerializer
from django.contrib.auth.hashers import make_password
User = get_user_model()
@api_view(['POST'])
@permission_classes([AllowAny])
def verify_token(request):
    email = request.data.get('email')
    token = request.data.get('token')
    try:
        user = User.objects.get(email=email, token=token)
        return Response({'id': user.id, 'email': user.email}, status=status.HTTP_200_OK)
    except User.DoesNotExist:
        return Response({'detail': 'Invalid token'}, status=status.HTTP_401_UNAUTHORIZED)

@api_view(['POST'])
@permission_classes([AllowAny])
def register(request):
    # create user and issue token
    email = request.data.get('email')
    username = request.data.get('username') or email.split('@')[0]
    password = request.data.get('password')
    if not email or not password:
        return Response({'detail':'email and password required'}, status=status.HTTP_400_BAD_REQUEST)
    if User.objects.filter(email=email).exists():
        return Response({'detail':'user exists'}, status=status.HTTP_400_BAD_REQUEST)
    user = User.objects.create(username=username, email=email, password=make_password(password))
    token = user.issue_token()
    return Response({'id': user.id, 'email': user.email, 'token': token}, status=status.HTTP_201_CREATED)
