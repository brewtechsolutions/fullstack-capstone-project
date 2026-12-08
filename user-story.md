# User Stories — The Gift Shop

> **Project:** Full Stack Capstone (IBM "Programming with JavaScript" / Coursera)
> **Author:** Wesley Lim (`brewtechsolutions`)

## User Story Template

Every story in this project is written with the same template:

> **As a** *[type of user]*,
> **I want** *[a goal or action]*,
> **So that** *[the benefit or reason the feature matters]*.

---

## Epic 1 — Browse the gift catalogue

### Story 1.1 — View all gifts

**As a** shopper,
**I want** to see every gift in the catalogue on one page,
**So that** I can get an overview of what the shop sells before searching.

**Acceptance criteria**
1. `GET /api/gifts` returns all 16 seeded gift documents.
2. The frontend renders a card per gift with image, name, category, description and price.

### Story 1.2 — View a single gift

**As a** shopper,
**I want** to open the detail page of one gift,
**So that** I can read the full description and the customer reviews.

**Acceptance criteria**
1. `GET /api/gifts/:id` returns the requested gift.
2. An unknown id returns `404` with a JSON error message.

---

## Epic 2 — Search

### Story 2.1 — Filter by category

**As a** shopper,
**I want** to filter the catalogue by category,
**So that** I can narrow a large catalogue down to the kind of gift I want.

**Acceptance criteria**
1. `GET /api/search?category=Hands` returns only gifts whose category is `Hands`.
2. The category match is case insensitive.

### Story 2.2 — Free text search

**As a** shopper,
**I want** to type a word and see matching gifts,
**So that** I can find a specific item even when I do not know its category.

**Acceptance criteria**
1. `GET /api/search/keyword?q=<term>` matches on name, category or description.
2. A missing `q` parameter returns `400`.

---

## Epic 3 — Accounts

### Story 3.1 — Register

**As a** new shopper,
**I want** to create an account,
**So that** I can log in later and keep my activity on the shop.

**Acceptance criteria**
1. `POST /api/auth/register` creates the user and returns a JWT.
2. Registering an existing username returns `409`.
3. Passwords are stored as bcrypt hashes, never in plain text.

### Story 3.2 — Log in

**As a** registered shopper,
**I want** to log in with my username and password,
**So that** I get an access token for the protected parts of the shop.

**Acceptance criteria**
1. `POST /api/auth/login` looks the user up with `collection.findOne(...)` and returns a JWT.
2. A wrong username or password returns `401`.

---

## Epic 4 — Reviews and sentiment

### Story 4.1 — Read reviews

**As a** shopper,
**I want** to read what other buyers said about a gift,
**So that** I can judge its quality before I buy it.

**Acceptance criteria**
1. Each gift exposes its `reviews` array with user, rating and comment.

### Story 4.2 — See sentiment on a review

**As a** shopper,
**I want** each review labelled positive or negative,
**So that** I can scan the feedback quickly.

**Acceptance criteria**
1. The sentiment service classifies text with the `natural` npm package.
2. Reviews below the confidence threshold are labelled `neutral`.

---

## Epic 5 — Non functional

### Story 5.1 — Continuous integration

**As a** maintainer,
**I want** every push to run lint, tests and a production build,
**So that** a broken change never reaches the deployed site.

**Acceptance criteria**
1. `.github/workflows/ci.yml` runs install, lint, test and build steps.
2. The workflow must pass on `main`.

### Story 5.2 — Public deployment

**As a** reviewer,
**I want** the shop to be reachable at a public URL,
**So that** the project can be graded and tried without running it locally.

**Acceptance criteria**
1. The frontend is published to GitHub Pages from `main`.
2. The landing page loads with the project title, tagline and a "Get Started" button.
