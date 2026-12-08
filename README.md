# The Gift Shop — Full Stack Capstone

**Course:** IBM "Programming with JavaScript" / Coursera — Full Stack Capstone
**Author:** Wesley Lim (`brewtechsolutions`)

A full stack gift shop: an Express + MongoDB API backed by a React (Vite) client.
Users can browse a catalogue of 16 gifts, search by category or keyword, register and
log in, and read reviews that are scored for sentiment.

- **Live site:** https://brewtechsolutions.github.io/fullstack-capstone-project/
- **User stories:** [`user-story.md`](user-story.md)
- **CI:** [`.github/workflows/ci.yml`](.github/workflows/ci.yml)
- **Deploy:** [`.github/workflows/deploy.yml`](.github/workflows/deploy.yml)

---

## Project layout

```
fullstack-capstone-project/
├── server/                     # Express + MongoDB API
│   ├── app.js                  # mounts /api/gifts, /api/search, /api/auth
│   ├── db.js                   # MongoClient connection (await client.connect())
│   ├── giftRoutes.js           # connectToDatabase() + GET /api/gifts, /api/gifts/:id
│   ├── searchRoutes.js         # GET /api/search?category=...
│   ├── authRoutes.js           # POST /api/auth/register, POST /api/auth/login
│   ├── sentiment/index.js      # sentiment service built on the `natural` package
│   ├── seed/seed.js            # imports the 16 gift documents into MongoDB
│   └── test/                   # node:test suites used by CI
├── frontend/                   # React client (Vite)
│   └── src/pages/              # LandingPage.js, RegisterPage.js, LoginPage.js, GiftsPage.js
├── .github/workflows/          # ci.yml, deploy.yml
└── user-story.md
```

---

## Running the backend locally

MongoDB is expected on `mongodb://127.0.0.1:27017` (override with `MONGO_URI`).

```bash
# 1. Start MongoDB
docker run -d --name mongo-gifts -p 27017:27017 mongo:6

# 2. Install, seed and run
cd server
npm install
npm run seed      # imports the 16 gift documents
npm start         # listens on http://127.0.0.1:3000
```

### API

| Method | Endpoint                | Description                          |
| ------ | ----------------------- | ------------------------------------ |
| GET    | `/api/gifts`            | All 16 gifts                        |
| GET    | `/api/gifts/:id`        | One gift by catalogue id             |
| GET    | `/api/search?category=` | Gifts filtered by category           |
| GET    | `/api/search/keyword?q=`| Free text search                     |
| POST   | `/api/auth/register`    | Create an account, returns a JWT     |
| POST   | `/api/auth/login`       | Log in, returns a JWT                |
| GET    | `/api/health`           | Service health check                 |

Example:

```bash
curl -s http://localhost:3000/api/gifts
curl -s "http://localhost:3000/api/search?category=Hands"
curl -s -X POST -H "Content-Type: application/json" \
  -d '{"username":"wesley","password":"brewtech"}' \
  http://localhost:3000/api/auth/register
```

---

## Running the frontend locally

```bash
cd frontend
npm install
npm run dev      # http://localhost:5173
```

The dev server proxies `/api` to `http://127.0.0.1:3000`. Point the client at any
other backend with `VITE_API_BASE_URL=https://your-host/api`.

```bash
npm run lint
npm run build    # outputs frontend/dist
```

---

## Continuous integration

`.github/workflows/ci.yml` runs on every push to `main` and on pull requests:

1. Install server dependencies
2. Install frontend dependencies
3. Lint the server
4. Test the server (`node --test`)
5. Lint the frontend
6. Build the frontend
7. Upload the built frontend as an artifact

`.github/workflows/deploy.yml` publishes `frontend/dist` to GitHub Pages.

---

## Notes on the `natural` package

`natural` v8 requires documents to be registered with `addDocument()` before
`train()` is called, and it exposes `PorterStemmer` as a ready made instance
rather than a constructor. `server/sentiment/index.js` follows that API.

## License

MIT
