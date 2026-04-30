Patient Management System (PMS)

A full-stack, production-ready Hospital Patient Management System designed to streamline healthcare operations including patient records, visits, billing, pharmacy, laboratory, and maternity care.

🌐 Live Demo

🔗 Frontend Application:
https://admirable-pika-bb1bed.netlify.app

🚀 Overview

The Patient Management System (PMS) is a scalable, multi-tenant healthcare platform built to digitize and manage hospital workflows efficiently. It supports role-based access, secure authentication, and modular healthcare services.

✨ Features
👥 User & Role Management
Secure authentication (JWT-based)
Role-Based Access Control (RBAC)
Roles: Admin, Doctor, Nurse, Pharmacist, Lab Technician, Revenue Officer, etc.
Force password change on first login
Enable/disable users
🏥 Hospital Management
Multi-hospital (multi-tenant) support
Hospital-based data isolation
Hospital activation/suspension control
🧑‍⚕️ Patient Management
Patient registration and profiles
Medical history tracking
Visit records
📅 Appointments & Queue
Appointment scheduling
Queue management dashboard
Real-time patient flow
🩺 Clinical Modules
Triage
Diagnoses
Prescriptions
Medical Records
🧪 Laboratory
Lab Orders
Lab Results tracking
💊 Pharmacy
Medication management
Dispensing system
Stock tracking
💳 Billing & Payments
Billing system
Insurance support
Payment tracking
Stripe integration (optional)
🤰 Maternity Module
Pregnancy tracking
Antenatal visits
Deliveries
Postnatal care
Referrals & abortions
Timeline & summaries
📊 Reports & Analytics
CSV export for all modules
Filter by date, unit, and patient
Dashboard summaries
🔐 Security
JWT Authentication
Password hashing (bcrypt)
Protected routes
Audit logs
🏗️ Tech Stack
Frontend
React.js
Axios
React Router
Backend
Node.js
Express.js
MongoDB (Mongoose)
Other Tools
JWT (Authentication)
bcrypt (Password hashing)
json2csv (Reports)
Redis (optional caching)
📁 Project Structure
/client        → React frontend
/server        → Node.js backend

/server
  /controllers
  /models
  /routes
  /middlewares
  /validators
  /utils

/client
  /pages
  /components
  /api
⚙️ Installation
1. Clone the repository
git clone https://github.com/your-username/patient-management-system.git
cd patient-management-system
2. Install dependencies
Backend
cd server
npm install
Frontend
cd client
npm install
🔑 Environment Variables

Create a .env file in /server:

PORT=5000
MONGO_URI=your_mongodb_connection
JWT_SECRET=your_secret_key

Create a .env file in /client:

REACT_APP_API_URL=http://localhost:5000/api
▶️ Running the App
Backend
cd server
npm run dev
Frontend
cd client
npm start
🔐 Authentication Flow
User logs in → receives JWT token
Token stored in localStorage
Token attached to all API requests
Backend validates token via middleware
Role & permission checks applied
🧠 Key Concepts
Multi-Tenancy: Data is scoped per hospital
RBAC: Permissions control access to features
Must Change Password: Enforced on first login
Soft Delete: Users are marked as deleted, not removed
📦 API Base URL
/api
Example Endpoints
Method	Endpoint	Description
POST	/auth/login	Login user
POST	/auth/register	Create user
POST	/auth/change-password	Change password
GET	/users	Get all users
GET	/patients	Get patients
POST	/visits	Create visit
🧪 Testing

You can test APIs using:

Postman
Thunder Client
Swagger (if integrated)
🚀 Deployment
Backend
Render / Railway / VPS
Frontend
Vercel / Netlify
Database
MongoDB Atlas
📸 Screenshots (Optional)

Add screenshots of your UI here

🤝 Contributing

Contributions are welcome!

Fork the repo
Create your feature branch
Commit changes
Push and open a PR
📄 License

This project is licensed under the MIT License.

👨‍💻 Author

Amos Ofori Sottie
Health Information Officer & Full-Stack Developer

⭐ Support

If you like this project, give it a ⭐ on GitHub!
