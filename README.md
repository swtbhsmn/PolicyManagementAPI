# Policy Management API

## About

Tasked to build a Node.js backend with MongoDB, involving data ingestion, querying, aggregation, real-time monitoring, and scheduling features.

The API provides structured MongoDB schemas and relationships, along with an endpoint to serve a schema diagram image.

---
![Database Schema Diagram](assets/schema.png)
## Setup

### Prerequisites

- [Docker](https://www.docker.com/get-started) installed
- [Docker Compose](https://docs.docker.com/compose/install/) installed
- [Makefile](https://makefiletutorial.com) Need to install in windows only
### Steps

1. Clone the repository:

   ```bash
   git clone https://github.com/swtbhsmn/PolicyManagementAPI.git
   

2. Build Docker Images
    ```bash
    make build

3. Start the Application and MongoDB
    ```bash
    make up

>This will start both your Node.js API server and the MongoDB database in Docker containers.

>Node.js app will be available at: http://localhost:3000

>MongoDB is running internally and connected via MONGO_URI environment variable.

4. Verify the API is Running
    ```bash
    http://localhost:3000/

5. Stopping the Application
    ```bash
    make down

# Swagger Docs
> localhost:3000/docs