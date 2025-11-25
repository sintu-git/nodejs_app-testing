#craete a base image for node js

FROM node:18-alpine

#create working directory for node js container

WORKDIR /nodejs_app

#copy the file from local to newly created container

COPY package*.json .

#run the node js 

RUN npm install

#expose the port 

EXPOSE 3000

#serve using CMD to continuously run in background

CMD ["npm","start"]

