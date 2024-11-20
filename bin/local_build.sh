#!/usr/bin/env bash

docker compose -f ./docker-compose.yml build web

docker compose -f ./docker-compose.yml run web npm run build