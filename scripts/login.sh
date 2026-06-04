USERNAME="$1"
curl -v -X POST http://localhost:8000/login -F "username=$USERNAME" -c cookies.txt