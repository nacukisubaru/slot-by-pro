#!/usr/bin/env bash

docker run --rm -it \
    -e BASE_URL=$1 \
    -e API_URL=$2 \
    -p 80:80 \
    --name=slotby-webapp \
    slotby/webapp
