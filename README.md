# URL Shortener

A backend URL Shortener application built with **Node.js**, **Express.js**, and **MongoDB**. The application generates unique short URLs for long links, redirects users to the original URL, and records visit timestamps to provide basic click analytics.

---

## Features

* Generate unique short URLs from long URLs
* Redirect users to the original URL using the generated short ID
* Store URL mappings in MongoDB
* Track every visit by recording timestamps
* View total clicks and visit history through an analytics API
* RESTful API design
* API testing performed using Postman

---

## Tech Stack

* **Backend:** Node.js, Express.js
* **Database:** MongoDB, Mongoose
* **Unique ID Generator:** shortid
* **API Testing:** Postman

---

## Project Structure

```
URL-Shortner/
│── controllers/
│   └── url.js
│
│── models/
│   └── url.js
│
│── routes/
│   └── url.js
│
│── connect.js
│── index.js
│── package.json
│── package-lock.json
│── .gitignore
```

---

## Database Schema

Each URL is stored as a MongoDB document with the following structure:

```javascript
{
  shortId: String,
  redirectURL: String,
  visitHistory: [
    {
      timestamp: Number
    }
  ],
  createdAt: Date,
  updatedAt: Date
}
```

---

## API Endpoints

### 1. Create Short URL

**POST**

```
/url
```

### Request Body

```json
{
  "url": "https://example.com"
}
```

### Response

```json
{
  "id": "abc123"
}
```

---

### 2. Redirect to Original URL

**GET**

```
/url/:shortId
```

When a valid short URL is accessed:

* The original URL is retrieved from MongoDB.
* A new visit timestamp is added to the `visitHistory` array.
* The user is redirected to the original URL.

---

### 3. URL Analytics

**GET**

```
/url/analytics/:shortId
```

### Sample Response

```json
{
  "totalClicks": 3,
  "analytics": [
    {
      "timestamp": 1720000000000
    },
    {
      "timestamp": 1720000100000
    },
    {
      "timestamp": 1720000200000
    }
  ]
}
```

---

## How It Works

1. A user submits a long URL.
2. The server generates a unique short ID using `shortid`.
3. The original URL and generated ID are stored in MongoDB.
4. When the short URL is accessed, the application:

   * Finds the matching document using the short ID.
   * Records the visit timestamp.
   * Redirects the user to the original URL.
5. The analytics endpoint returns the total number of visits along with the visit timestamps.

---

## Installation

Clone the repository:

```bash
git clone https://github.com/rj7604/URL-Shortner.git
```

Move into the project directory:

```bash
cd URL-Shortner
```

Install dependencies:

```bash
npm install
```

Start MongoDB locally.

Run the application:

```bash
npm start
```

If using Nodemon:

```bash
npm run dev
```

---

## Learning Outcomes

This project helped me gain practical experience with:

* Building RESTful APIs using Express.js
* Connecting Node.js applications with MongoDB using Mongoose
* Designing database schemas
* Implementing CRUD operations
* Managing URL redirection
* Recording analytics using MongoDB update operators
* Testing APIs using Postman
* Organizing backend code using routes, controllers, and models

---

## Future Improvements

* User authentication and authorization
* URL validation before storage
* Custom short URLs
* URL expiration
* QR code generation
* Rate limiting
* HTTPS deployment
* Dashboard for analytics

---

## Author

**Rishabh Jain**

GitHub: https://github.com/rj7604
