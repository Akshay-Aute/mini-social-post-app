# SocialFeed – Mini Social Post App

A full-stack MERN social media app with JWT authentication, image uploads (compressed in the browser before upload), likes, comments, a paginated feed and a responsive, mobile-friendly UI.

## Live Demo

- **Frontend:** https://mini-social-post-app-fawn.vercel.app/
- **Backend API:** https://mini-social-post-app-backend.vercel.app/
- **GitHub Repository:** https://github.com/Akshay-Aute/mini-social-post-app

## Features

- **Authentication:** Signup, login and logout using JWT and Bcrypt
- **Create Posts:** Captions, `#hashtags`, a live `0 / 500` character counter and image upload
- **Client-Side Image Compression:** Photos are resized and compressed before upload to stay within Vercel's 4.5 MB serverless request limit
- **Cloud Media Storage:** Images are stored and served through Cloudinary
- **Feed:** Like, comment on and delete posts
- **Pagination:** Posts load in batches with a **Load More Posts** button
- **Profile:** User details, stats (Posts, Likes, Comments) and a grid of your posts
- **Responsive UI:** Top navbar and a floating bottom navigation bar

## Tech Stack

| Layer             | Technologies                                  |
| :---------------- | :-------------------------------------------- |
| **Frontend**      | React (Vite), Axios, React Router, Custom CSS |
| **Backend**       | Node.js, Express.js, JWT, Multer, Bcrypt      |
| **Database**      | MongoDB Atlas (Mongoose)                      |
| **Media Storage** | Cloudinary                                    |
| **Deployment**    | Vercel (Frontend & Backend)                   |

## Project Structure

```text
mini-social-post-app/
├── backend/
│   ├── config/          # MongoDB & Cloudinary configuration
│   ├── controllers/     # Auth & post controllers
│   ├── middleware/      # JWT auth & Multer upload middleware
│   ├── models/          # Mongoose User & Post schemas
│   ├── routes/          # Express API routes
│   ├── .env.example
│   ├── server.js
│   └── vercel.json
├── frontend/
│   ├── src/
│   │   ├── components/  # BottomNav, CreatePost, Navbar, PostCard
│   │   ├── context/     # AuthContext
│   │   ├── pages/       # Feed, Login, Signup
│   │   ├── services/    # Axios API instance
│   │   └── index.css
│   ├── vercel.json
│   └── vite.config.js
└── README.md
```

## Local Setup

### 1. Clone the repository

```bash
git clone https://github.com/Akshay-Aute/mini-social-post-app.git
cd mini-social-post-app
```

### 2. Backend

```bash
cd backend
npm install
```

Create a `.env` file in `backend/` (see `.env.example`):

```env
PORT=5000
MONGO_URI=your_mongodb_atlas_connection_string
JWT_SECRET=your_jwt_secret
CLOUDINARY_CLOUD_NAME=your_cloud_name
CLOUDINARY_API_KEY=your_api_key
CLOUDINARY_API_SECRET=your_api_secret
CLIENT_URL=http://localhost:5173
```

Start the server:

```bash
npm run dev
```

### 3. Frontend

```bash
cd ../frontend
npm install
```

Create a `.env` file in `frontend/`:

```env
VITE_API_URL=http://localhost:5000/api
```

Start the Vite dev server:

```bash
npm run dev
```

The app will be available at http://localhost:5173.

## Environment Variables (Production)

- **Backend (Vercel):** `MONGO_URI`, `JWT_SECRET`, `CLOUDINARY_CLOUD_NAME`, `CLOUDINARY_API_KEY`, `CLOUDINARY_API_SECRET`, `CLIENT_URL`
- **Frontend (Vercel):** `VITE_API_URL`

## Author

**Akshay Ashok Aute**

- Email: akshay.aute.01@gmail.com
- LinkedIn: [linkedin.com/in/akshay-aute](https://www.linkedin.com/in/akshay-aute)