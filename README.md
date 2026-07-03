# PopChoice - AI Movie Recommender

## Overview

PopChoice is an AI-powered movie recommendation app built with React, OpenRouter, and Supabase.

Users enter:

- Their favorite movie
- Why they enjoy it
- Whether they want a new or classic movie
- Whether they prefer a fun or serious tone

The application generates embeddings from user preferences, performs semantic vector search using supabase, and recommends the most relevant movie along with an AI-generated explanation.

---

## 🛠 Technologies Used

- React
- Vite
- OpenRouter API
- Supabase
- pgvector
- JavaScript

---

## ⚙️ Setup Instructions

### Clone the repository

```bash
git clone YOUR_GITHUB_REPO_LINK

Install dependencies

npm install

Create a .env file

Add the following variables:

VITE_OPENROUTER_API_KEY=your_key

VITE_SUPABASE_URL=your_supabase_url

VITE_SUPABASE_ANON_KEY=your_supabase_anon_key

Run the application

npm run dev
```

---

## Screenshots

### Questions View

![Question View](./screenshots/questions-view.png)

### Movie Recommendation View

![Movie Output View](./screenshots/movie-output-view.png)
![Movie Output View](./screenshots/movie-output-view.png2.png)

Reflection

One challange during this project was setting up Supabase vector search and connecting it with OpenRouter embeddings. Another challenge was handling environment variables correctly when running scripts outside Vite.

I solved these issues by updating the project configuration, adding dotenv support, and testing each step separately. Through this project, I learned how semantic search works, how vector embeddings can be stored in a database, and how AI can be combined with React applications to create personalized recommendations.

```

```
