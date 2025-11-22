# MERN Stack Blog Application

A full-stack blog application built with MongoDB, Express.js, React.js, and Node.js.

## Features

- **User Authentication**: Register and login with JWT-based authentication
- **Blog Posts**: Full CRUD operations (Create, Read, Update, Delete)
- **Image Uploads**: Upload images for blog posts
- **Comments**: Add and delete comments on posts
- **Like System**: Like/unlike posts
- **Responsive Design**: Mobile-friendly interface
- **Authorization**: Users can only edit/delete their own posts and comments

## Tech Stack

### Backend
- Node.js & Express.js
- MongoDB with Mongoose
- JWT for authentication
- Multer for file uploads
- bcryptjs for password hashing

### Frontend
- React 18 with Vite
- React Router for navigation
- Context API for state management
- Axios for API calls
- CSS for styling

## Project Structure

```
mern-blog/
├── client/                 # React frontend
│   ├── public/
│   ├── src/
│   │   ├── components/     # Reusable components
│   │   ├── pages/          # Page components
│   │   ├── hooks/          # Custom hooks
│   │   ├── services/       # API services
│   │   ├── context/        # Context providers
│   │   └── App.jsx
│   └── package.json
├── server/                 # Express backend
│   ├── config/             # Configuration
│   ├── controllers/        # Route controllers
│   ├── models/             # Mongoose models
│   ├── routes/             # API routes
│   ├── middleware/         # Custom middleware
│   ├── utils/              # Utility functions
│   ├── server.js
│   └── package.json
└── README.md
```

## Installation & Setup

### Prerequisites
- Node.js (v18 or higher)
- MongoDB (local or Atlas)
- npm or yarn

### Backend Setup

1. Navigate to server directory:
```bash
cd server
```

2. Install dependencies:
```bash
npm install
```

3. Create `.env` file:
```bash
cp .env.example .env
```

4. Update `.env` with your configuration:
```
PORT=5000
MONGODB_URI=mongodb://localhost:27017/mern-blog
JWT_SECRET=your_secret_key_here
NODE_ENV=development
```

5. Create uploads directory:
```bash
mkdir uploads
```

6. Start the server:
```bash
npm run dev
```

Server will run on http://localhost:5000

### Frontend Setup

1. Navigate to client directory:
```bash
cd client
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

Client will run on http://localhost:3000

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user
- `GET /api/auth/me` - Get current user (protected)

### Posts
- `GET /api/posts` - Get all posts
- `GET /api/posts/:id` - Get single post
- `POST /api/posts` - Create post (protected)
- `PUT /api/posts/:id` - Update post (protected)
- `DELETE /api/posts/:id` - Delete post (protected)
- `PUT /api/posts/:id/like` - Like/unlike post (protected)

### Comments
- `GET /api/posts/:postId/comments` - Get comments for a post
- `POST /api/posts/:postId/comments` - Create comment (protected)
- `DELETE /api/comments/:id` - Delete comment (protected)

## Usage

1. **Register**: Create a new account
2. **Login**: Sign in with your credentials
3. **Create Post**: Click "Create Post" to write a new blog post
4. **Upload Image**: Optionally add an image to your post
5. **Add Tags**: Categorize your post with tags
6. **Comment**: Add comments to posts
7. **Like**: Like posts you enjoy
8. **Edit/Delete**: Manage your own posts and comments

## Screenshots

### Home Page
Displays all blog posts in a grid layout with post previews.

### Post Detail
Shows full post content with comments section and like functionality.

### Create/Edit Post
Form for creating and editing blog posts with image upload.

### Authentication
Login and register pages with form validation.

## Database Models

### User
- username (unique)
- email (unique)
- password (hashed)
- avatar
- timestamps

### Post
- title
- content
- author (ref: User)
- image
- tags (array)
- likes (array of User refs)
- timestamps

### Comment
- content
- author (ref: User)
- post (ref: Post)
- timestamps

## Security Features

- Password hashing with bcryptjs
- JWT token authentication
- Protected routes
- Authorization checks
- Input validation
- File upload restrictions

## Future Enhancements

- User profiles
- Post categories
- Search functionality
- Pagination
- Rich text editor
- Social sharing
- Email notifications
- Admin dashboard

## License

MIT

## Author

Your Name - MERN Stack Assignment
