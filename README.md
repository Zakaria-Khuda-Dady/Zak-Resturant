# Zak's Restaurant — Full Stack Restaurant Website

A full-stack restaurant web application built with the MERN stack, featuring a dynamic menu, reservations, staff showcase, and a modern responsive UI.

## Live Demo

> [Coming soon — deploying to AWS EC2]

---

## Preview

### Home Page
A welcoming hero section introducing the restaurant with smooth navigation and a call-to-action for reservations.

![Home](frontend/screenshots/Home.png)

---

### Popular Dishes
Showcases the restaurant's most popular dishes fetched dynamically from MongoDB.

![Popular Dishes](frontend/screenshots/PopularDishes.png)

---

### Services
Highlights the key services offered by the restaurant.

![Services](frontend/screenshots/Services.png)

---

### Statistics
Displays key restaurant stats — customers served, dishes, and experience.

![Statistics](frontend/screenshots/Statistic.png)

---

### Our Staff
Meet the team behind the restaurant — staff profiles displayed in a clean grid layout.

![Our Staff](frontend/screenshots/OurStaff.png)

---

### Reservation
A reservation form allowing customers to book a table directly from the website.

![Reservation](frontend/screenshots/Reservation.png)

---

### About Us
The restaurant's story, mission, and values.

![About Us](frontend/screenshots/AboutUs.png)

---

## Features

- Responsive design across all devices
- Dynamic menu and dishes from MongoDB
- Table reservation form
- Staff profiles section
- Restaurant statistics section
- React Router for smooth page navigation
- Toast notifications for user feedback
- REST API backend with Express.js
- CORS enabled for frontend/backend communication

---

## Tech Stack

| Layer | Technology |
|---|---|
| Frontend | React 18, Vite |
| Routing | React Router DOM |
| HTTP Client | Axios |
| Notifications | React Hot Toast |
| Icons | React Icons |
| Backend | Node.js, Express.js |
| Database | MongoDB, Mongoose |
| Input Validation | Validator.js |
| Environment | dotenv |

---

## Project Structure

```
MERN-RESTURANT/
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   └── main.jsx
│   ├── public/
│   └── vite.config.js
├── backend/
│   ├── controller/
│   ├── database/
│   ├── middlewares/
│   ├── models/
│   ├── routes/
│   └── server.js
└── screenshots/
```

---

## Getting Started

### Prerequisites

- Node.js v18+
- MongoDB (local or MongoDB Atlas)

### Backend Setup

```bash
cd backend
npm install
```

Create a `.env` file in the backend folder:

```env
MONGODB_URI=your_mongodb_connection_string
PORT=4000
FRONTEND_URL=http://localhost:5173
```

```bash
npm run dev
```

### Frontend Setup

```bash
cd frontend
npm install
npm run dev
```

Visit `http://localhost:5173`

---

## Deployment

This project is deployed using a full CI/CD pipeline:

- **Docker** — containerized frontend and backend
- **Jenkins** — automated build, test, and deploy on every git push
- **AWS EC2** — hosted on a Linux server

Every `git push` to `main` automatically builds and deploys the latest version.

---

## Author

**Zakaria Khudadady** — Full Stack Developer

---

## License

MIT
