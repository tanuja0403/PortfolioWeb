# 🌸 Personal MERN Portfolio

A modern, full-stack portfolio website built with the **MERN Stack** that showcases projects, skills, experience, and contact information through a clean and elegant user interface. The application includes a fully functional **Admin Dashboard** for managing portfolio content dynamically, eliminating the need to edit code whenever projects or portfolio details change.

---

## ✨ Features

- Responsive and modern portfolio interface
- Elegant feminine-inspired UI with smooth animations
- Dynamic project management through Admin Dashboard
- Experience & timeline section
- Skills showcase
- Contact form integrated with backend
- Resume download functionality
- MongoDB database integration
- RESTful Express API
- Fully responsive across devices

---

# 📸 Application Screenshots

## 🏠 Home

![Homepage](assets/home.jpeg)

---

## 👤 About Section

![About](assets/about.jpeg)

---

## 🛠 Skills Section

![Skills](assets/skills.jpeg)

---

## 💼 Projects

![Projects](assets/projects.jpeg)

---

## 🚀 Journey / Timeline

![Journey](assets/journey.jpeg)

---

## 📬 Contact

![Contact](assets/contact.jpeg)

---

## ⚙️ Admin Dashboard

![Admin Dashboard](assets/admin.jpeg)

## 🛠 Tech Stack

### Frontend
- React.js
- Vite
- JavaScript
- HTML5
- CSS3

### Backend
- Node.js
- Express.js

### Database
- MongoDB
- Mongoose

### Other Tools
- Git
- GitHub
- VS Code
- Postman

---

## 📂 Project Structure

```text
portfolio/
│
├── client/
│   ├── public/
│   ├── src/
│   └── package.json
│
├── server/
│   ├── controllers/
│   ├── models/
│   ├── routes/
│   ├── scripts/
│   ├── middleware/
│   ├── config/
│   └── package.json
│
├── assets/
├── README.md
└── package.json
```

---

# ⚙️ Installation

### 1. Clone the repository

```bash
git clone https://github.com/your-username/portfolio.git
cd portfolio
```

### 2. Install dependencies

```bash
npm install
npm run install:all
```

### 3. Configure Environment Variables

Copy the example environment files.

```bash
cp server/.env.example server/.env
cp client/.env.example client/.env
```

Update:

**server/.env**

```env
MONGODB_URI=your_mongodb_uri
PORT=5000
CLIENT_URL=http://localhost:5173
```

**client/.env**

```env
VITE_API_URL=http://localhost:5000
```

---

### 4. Seed Sample Data (Optional)

```bash
cd server
npm run seed
cd ..
```

---

### 5. Run the Project

```bash
npm run dev
```

Frontend

```
http://localhost:5173
```

Backend

```
http://localhost:5000
```

---

# 🗄 API Endpoints

| Method | Endpoint | Description |
|---------|----------|-------------|
| GET | `/api/projects` | Retrieve all projects |
| POST | `/api/projects` | Add a new project |
| POST | `/api/contact` | Submit contact form |
| GET | `/api/health` | Health check |

---

# 🎯 Admin Dashboard

The built-in Admin Dashboard enables dynamic portfolio management without modifying source code.

### Features

- Add new projects
- Update existing projects
- Delete projects
- Manage portfolio content
- MongoDB data persistence

---

# 🎨 Customization

Portfolio information can be easily updated from:

```
client/src/data/siteContent.js
```

Modify:

- Personal information
- Skills
- Experience timeline
- Resume
- Social links
- About section

Projects are managed directly from the Admin Dashboard or via the REST API.

---

# 🚀 Production Build

```bash
npm run build:client
```

Deploy the generated `client/dist` folder together with the Express backend on your preferred hosting platform.

---

# 👩‍💻 Author

**Tanuja Anilkumar**

Software Developer • MERN Stack Developer

GitHub: https://github.com/tanuja0403

---

## ⭐ If you found this project useful, consider giving it a star.