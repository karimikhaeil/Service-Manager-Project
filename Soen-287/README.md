Service Manager Project

Description
The Service Manager project is a service management platform with two types of users: clients and businesses. The system allows users to manage requests, services, and billing, and it includes authentication features.

Requirements
Before setting up, ensure you have the following installed on your machine:

Node.js (version 14 or higher)
MySQL (version 8 or higher)
Required NPM packages:
cors
bcrypt
multer
nodemon

Ensure you have the following extension on your browser:

"CORS Unblock" extension

---

Step 1: Install Dependencies

Extract the provided project files to your preferred location.
Open a terminal in the project directory.
Run this command to install all required packages:
npm install cors bcrypt multer nodemon

---

Step 2: Set Up the Database

Open your MySQL database client (e.g., MySQL Workbench, phpMyAdmin, or the MySQL command-line tool).
Create a new database:
CREATE DATABASE prod_service_manager_db;
Import the provided database file (prod_service_manager_db.sql) into the new database:
For a MySQL client tool: Use the import option to load the prod_service_manager_db.sql file.
For the command line:
mysql -u root -p prod_service_manager_db < /path/to/prod_service_manager_db.sql
Ensure that the database name matches as prod_service_manager_db.

---

Step 3: Configure the Database Connection

Open the db.js file in the project directory.
Update the database connection settings:

Copy code
host: 'localhost',
user: 'root',
password: 'ServiceManager1@', // Replace with your MySQL password
database: 'prod_service_manager_db'
Save the changes.

---

Step 4: Port Configuration Instructions

Backend Port: Runs on 3000 by default. Update directly in the backend code if needed.
Frontend Port: Communicates with the backend at http://localhost:3000.

CORS Setup: Default origin is http://localhost:5500.

Update in backend code if the frontend uses a different port:
app.use(cors({ origin: "http://localhost:<frontend_port>" }));

Adjust Ports: If 3000 or 5500 are in use, change the backend port in the code and update the CORS origin to match the new frontend port.

---

Step 5: Run the Backend Server

Use the following command to start the server and keep it running:
nodemon server.js
The server should now be running and ready to handle requests.

Note: Ensure that the MySQL service is running before starting the server.
