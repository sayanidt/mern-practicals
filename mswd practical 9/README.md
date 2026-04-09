# MSWD Practical 9

This repository contains the solution for MSWD Practical 9: Connecting a React application to MongoDB (Atlas) and performing database operations.

## Project Structure
- `backend/`: Node.js Express server with Mongoose.
- `frontend/`: React application (created with Vite).

## Instructions for the Lab

### 1. MongoDB Atlas Setup
1. Create a free account on [MongoDB Atlas](https://www.mongodb.com/cloud/atlas/register).
2. Create a new Cluster in the nearest region.
3. Once the cluster is provisioned, click **Connect** -> **Connect your application**.
4. Copy the connection string. Replace `<password>` with your database user password and `myFirstDatabase` with the name of your database (e.g., `sayan_details`).

### 2. Backend Setup
1. Navigate to the `backend` folder.
2. Open the `.env` file and replace the `MONGO_URI` value with the Atlas connection string you copied.
3. Start the server:
   ```bash
   cd backend
   node server.js
   ```

### 3. Frontend Setup
1. Open a new terminal and navigate to the `frontend` folder.
2. Start the development server:
   ```bash
   cd frontend
   npm run dev
   ```

### 4. Application Walkthrough
- Go to the local address provided by Vite (usually `http://localhost:5173`).
- You will see a premium-looking dashboard. 
- Click **"Seed Sample Data"** to automatically insert student records into your MongoDB database.
- Use the **Filter Grade** dropdown to filter students (Exercise 2).
- Use the **Sort By** dropdown and Order button to sort the student data (Exercise 2).
