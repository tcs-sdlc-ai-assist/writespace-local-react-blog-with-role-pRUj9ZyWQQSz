# WriteSpace

A local, role-based blog platform built with React. Features admin and user roles, blog CRUD, and all data stored in browser localStorage.

## Tech Stack

- React 18 (JavaScript/JSX)
- Vite 5 (build tool)
- Tailwind CSS 3 (styling)
- React Router v6 (client-side routing)
- localStorage (data persistence)
- Vercel (deployment)

## Getting Started

```bash
npm install
npm run dev
```

## Build

```bash
npm run build
npm run preview
```

## Project Structure

```
writespace/
├── index.html
├── package.json
├── vite.config.js
├── tailwind.config.js
├── postcss.config.js
├── vercel.json
└── src/
    ├── main.jsx
    ├── App.jsx
    ├── index.css
    ├── components/
    │   ├── PublicNavbar.jsx
    │   ├── Navbar.jsx
    │   ├── ProtectedRoute.jsx
    │   ├── BlogCard.jsx
    │   ├── StatCard.jsx
    │   ├── UserRow.jsx
    │   └── Avatar.jsx
    ├── pages/
    │   ├── LandingPage.jsx
    │   ├── LoginPage.jsx
    │   ├── RegisterPage.jsx
    │   ├── Home.jsx
    │   ├── ReadBlog.jsx
    │   ├── WriteBlog.jsx
    │   ├── AdminDashboard.jsx
    │   └── UserManagement.jsx
    └── utils/
        ├── storage.js
        └── auth.js
```

## Features

- **Public Landing Page** — Hero section, feature cards, and latest posts preview accessible without login.
- **Authentication** — Login and self-service registration with role assignment.
- **Role-Based Access Control** — Admin and user roles with route guards and ownership checks.
- **Blog CRUD** — Create, read, edit, and delete blog posts with ownership enforcement.
- **Admin Dashboard** — Overview stats, quick actions, and recent posts management.
- **User Management** — Admin-only panel to create and delete user accounts.
- **Avatar System** — Role-distinct visual avatars (crown for admin, book for user).
- **Responsive UI** — Fully responsive design using Tailwind CSS utility classes.
- **SPA Routing** — Client-side routing via React Router v6 with Vercel SPA rewrites.

## Routes

| Path | Component | Access |
| --- | --- | --- |
| `/` | LandingPage | Public |
| `/login` | LoginPage | Guest only |
| `/register` | RegisterPage | Guest only |
| `/blogs` | Home | Authenticated |
| `/write` | WriteBlog | Authenticated |
| `/edit/:id` | WriteBlog | Authenticated (owner or admin) |
| `/blog/:id` | ReadBlog | Authenticated |
| `/admin` | AdminDashboard | Admin only |
| `/users` | UserManagement | Admin only |

## Default Admin

- **Username:** admin
- **Password:** admin

## localStorage Schema

- `writespace_posts` — Array of blog post objects.
- `writespace_users` — Array of user account objects.
- `writespace_session` — Current session object.

## License

This project is private and proprietary. All rights reserved.
