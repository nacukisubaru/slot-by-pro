FROM node:latest as build-stage
WORKDIR /app
COPY package*.json ./
RUN npm install
COPY ./ .
RUN npm run build

FROM fabiocicerchia/nginx-lua as production-stage
RUN mkdir /app
COPY --from=build-stage /app/dist /app
COPY ./compose/prod/nginx.conf /etc/nginx/nginx.conf
COPY ./compose/prod/default.conf /etc/nginx/templates/default.conf.template

ENV BASE_URL="/console"
