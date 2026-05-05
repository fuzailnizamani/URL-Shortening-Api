# URL Shortener Api
A high-speed URL shortening and redirection service built with Node.js, Express, and MongoDB. This system detonates long, cumbersome URLs and transforms them into unique, 6-character tokens for seamless redirection.

## 🚀 Key Features
- **Nano-ID Generation:** Uses nanoid for non-sequential, collision-resistant short codes.
- **Institutional Redirection:** A high-performance "Catch-All" route that handles 302 redirects instantly.
- **Click Analytics:** Built-in persistence to track the total number of clicks for every shortened link.
- **Duplicate Prevention:** Automatically detects and returns existing short codes for duplicate long URLs to save database space.

## 🛠 Tech Stack
- **Backend:** Node.js, Express.js
- **Database:** MongoDB (Mongoose ODM)
- **Token Generation:** Nanoid
- **Environment:** Dotenv (Credential Management)

## 📂 Project Structure
```
Plaintext
├── config/             # Database connection (db.js)
├── controllers/        # Shortening & Redirection logic
├── models/             # URL Schema (Mongoose)
├── routes/             # API and Catch-All route definitions
├── .env                # Environment variables (BASE_URL, MONGO_URI)
└── app.js              # System entry point
```

## 🚥 API & Redirection Usage
1. **Shorten a URL**
   - URL: `/api/shorten`
   - Method: `POST`
   - Payload: `application/json`
   - Example Body:
     ```json
     {
       "longUrl": "https://developer.mozilla.org/en-US/docs/Web/JavaScript"
     }
     ```
2. **The Redirect (The Catch-All)**
   - URL: `/:code`
   - Method: `GET`
   - Action: Simply visit the generated short URL in your browser (e.g., http://localhost:5000/aB34x) and you will be seamlessly redirected to the destination.

## ⚙️ Setup Instructions
### 1 Clone & Install:
```bash
git clone <repo-url>
npm install
```
### 2 Configure Environment:
Create a `.env` file:
```plaintext
PORT=5000
MONGO_URI=mongodb://127.0.0.1:27017/url_shortener
BASE_URL=http://localhost:5000
```
### 3 Launch:
```bash
pm run dev
```

## 🛡 System Verdict
- **Reliability:** Uses a unique index on the urlCode in MongoDB to prevent overlapping routes.
- **Efficiency:** Designed with minimal middleware to ensure the redirection hand-off happens in milliseconds.
