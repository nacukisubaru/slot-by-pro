#!/usr/bin/env bash

bin/prod_build.sh

docker run --rm -it -e BASE_URL='/console' -e API_URL='wa.dev.inqanateam.pro' -p 80:80 --name=wa-admin-panel-prod nq/wa-admin-panel
