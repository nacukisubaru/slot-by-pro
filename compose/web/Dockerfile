FROM node:latest
WORKDIR /app
COPY package*.json ./
ENV NODE_OPTIONS=--max_old_space_size=8192
RUN npm install
COPY ./ .
EXPOSE 5173
CMD [ "npm", "run", "dev" ] 