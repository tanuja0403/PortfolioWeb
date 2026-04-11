# Personal MERN Portfolio

Minimal, feminine-themed portfolio with a React (Vite) client, Express API, and MongoDB. Projects and contact messages are persisted in the database; bio, skills, and experience timeline are easy to edit in one frontend file.

The Vite entry is `client/src/index.js` (plain JS) which loads `main.jsx` where JSX is allowed. UI components live in `.jsx` files; `App.js` re-exports the root tree from `App.jsx` so you keep an `App.js` path in the tree.

## Prerequisites

- Node.js 18+
- MongoDB running locally (`mongodb://127.0.0.1:27017/...`) or a MongoDB Atlas URI

## Quick start

1. **Clone / open this folder** in your editor.

2. **Environment files**

   ```bash
   cp server/.env.example server/.env
   cp client/.env.example client/.env
   ```

   Edit `server/.env`: set `MONGODB_URI` (and optionally `PORT`, `CLIENT_URL`).  
   Edit `client/.env`: set `VITE_API_URL` to your API origin (default `http://localhost:5000`).

3. **Install dependencies**

   From the repository root:

   ```bash
   npm install
   npm run install:all
   ```

4. **Seed sample projects** (optional)

   ```bash
   cd server && npm run seed && cd ..
   ```

5. **Run app**

   ```bash
   npm run dev
   ```

   - Client: http://localhost:5173  
   - API: http://localhost:5000  

   Or run separately: `npm run dev --prefix server` and `npm run dev --prefix client`.

## Customizing content

| What | Where |
|------|--------|
| Name, role, tagline, about, email, social links, resume path | `client/src/data/siteContent.js` → `profile` |
| Skill categories and pills | `client/src/data/siteContent.js` → `skillCategories` |
| Internships, hackathons, certifications (timeline) | `client/src/data/siteContent.js` → `experience` |
| Projects (database) | `POST /api/projects` or `server/scripts/seedProjects.js` |
| Page title / fonts | `client/index.html` |

**Resume:** place a PDF at `client/public/resume.pdf` (or change `profile.resumePath` in `siteContent.js`).

**Add a project via API** (e.g. with curl):

```bash
curl -X POST http://localhost:5000/api/projects \
  -H "Content-Type: application/json" \
  -d '{"title":"My App","description":"Short description","techStack":["React","Node"],"githubLink":"https://github.com/...","liveLink":"https://..."}'
```

## Production build

```bash
npm run build:client
```

Serve the `client/dist` folder as static files from Express or any CDN, and run the Node server with `MONGODB_URI` and `CLIENT_URL` pointing to your deployed frontend origin.

## API

- `GET /api/projects` — list projects  
- `POST /api/projects` — create project (add auth in production if this should be private)  
- `POST /api/contact` — body: `{ name, email, message }`  

Health check: `GET /api/health`
