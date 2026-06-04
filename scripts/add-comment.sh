COMMENT="$1"
echo $COMMENT
curl -v -b cookies.txt -X POST http://localhost:8000/comment -F "comment=$COMMENT"