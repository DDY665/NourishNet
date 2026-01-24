
# 🌱 NourishNet – Linking Surplus to Support

### **🚀 A National-Level Hackathon Project (MERN Stack)**

**NourishNet** is a full-stack web platform built to combat food waste by efficiently connecting surplus food donors with NGOs and volunteers. The platform enables real-time coordination, reduces food wastage, and promotes sustainability through technology.

---

## 📌 **Overview**

Every day, large quantities of edible food are wasted while many people struggle to access basic meals. **NourishNet** bridges this gap by:

✅ Connecting **restaurants, hotels, and event organizers** with NGOs
✅ Enabling **volunteers** to assist in food pickup and delivery
✅ Allowing **NGOs to browse, accept, and manage food donations**
✅ Reducing food waste and supporting **sustainability goals**

---

## 🌟 **Key Features**

* 🔄 **Food Donation System** – Donors can register surplus food easily
* 🏷 **NGO & Volunteer Coordination** – NGOs can accept food, volunteers assist logistics
* 📍 **Location-Based Tracking** – Capture donor locations using browser geolocation
* 🔐 **Authentication System** – Separate login & signup for volunteers and organizations
* 📊 **Dashboard View** – NGOs can view available & accepted food donations
* 🎨 **Modern React UI** – Responsive, component-based frontend using React
* 🔗 **REST API Integration** – Clean frontend-backend communication

---

## ⚙️ **How It Works**

1. **Food Donors** register surplus food via the Home page
2. **NGOs** log in and browse available food donations on the Dashboard
3. **Volunteers** help in food pickup and delivery
4. **Confirmation System** ensures safe and verified food handover

---

## 🏗 **Technology Stack**

### **Frontend**

* React.js (Vite)
* JavaScript (ES6+)
* HTML5 & CSS3
* React Router DOM
* Fetch API / Axios

### **Backend**

* Node.js
* Express.js
* Express Session
* JWT (for authentication)

### **Database**

* MongoDB
* Mongoose

### **Other Tools**

* Git & GitHub
* Nodemon
* dotenv
* CORS

---

## 📂 **Project Structure**

```
NourishNet/
│
├── backend/
│   ├── node_modules/
│   ├── .env
│   ├── package.json
│   ├── server.js
│
├── frontend/
│   ├── public/
│   │   ├── drop.png
│   │   ├── homebc.png
│   │   ├── loginbc.png
│   │   ├── paperblast.mp4
│   │   └── profile-picture.png
│   │
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── services/
│   │   ├── styles/
│   │   ├── App.jsx
│   │   ├── main.jsx
│   │
│   ├── index.html
│   ├── package.json
│   └── vite.config.js
│
├── README.md
└── .gitignore
```

---

## ⚙️ **Installation & Setup**

### **1️⃣ Clone the Repository**

```bash
git clone https://github.com/your-username/NourishNet.git
cd NourishNet
```

---

### **2️⃣ Backend Setup**

```bash
cd backend
npm install
```

Create a `.env` file:

```env
PORT=5001
MONGO_URI_FOOD=mongodb://127.0.0.1:27017/nourish_food
MONGO_URI_ORG=mongodb://127.0.0.1:27017/nourish_org
SESSION_SECRET=your_secret_key
```

Start backend:

```bash
npm run dev
# or
node server.js
```

Backend runs at:

```
http://localhost:5001
```

---

### **3️⃣ Frontend Setup**

```bash
cd frontend
npm install
npm run dev
```

Frontend runs at:

```
http://localhost:5173
```

---

## 🔐 **Authentication Flow**

* Separate login/signup for **Volunteers** and **Organizations**
* Sessions maintained using cookies
* Protected dashboard access

---

## 🤝 **Contributing**

We welcome contributions!

1. Fork the repository
2. Create a feature branch (`feature/your-feature-name`)
3. Commit your changes
4. Submit a Pull Request

---

## 🌍 **Join Us in Fighting Food Waste!**

Together, we can reduce food waste, support communities, and build a more sustainable future.

---



