
# 🍽️ FlavorShare

<div align="center">

### Discover. Cook. Share.

A community-driven platform where food lovers discover delicious recipes, share their culinary creations, and inspire others.

</div>

---

## 📖 About

FlavorShare is a community-driven recipe-sharing platform designed to bring food enthusiasts together. Users can explore a variety of recipes, discover new dishes, and share their own cooking experiences with the community.

From everyday meals to special culinary creations, FlavorShare makes discovering and sharing recipes simple, enjoyable, and accessible.

---

## ✨ Features

- 🔍 **Recipe Discovery** — Explore a collection of delicious recipes.
- 📝 **Recipe Sharing** — Share your own recipes with the community.
- 🏷️ **Category Filtering** — Discover recipes based on categories.
- 🔎 **Search** — Find recipes by name or ingredients.
- ⏱️ **Cooking Details** — View preparation time, cooking time, and difficulty level.
- 👨‍🍳 **Step-by-Step Instructions** — Follow clear instructions to prepare recipes.
- ❤️ **Favorites & Likes** — Like recipes you love.
- 🛒 **Ingredient Checklist** — Keep track of ingredients while cooking.
- 📱 **Responsive Design** — Enjoy the platform across different devices.

---

## 🛠️ Tech Stack

### Frontend

- Next.js
- React
- TypeScript
- Tailwind CSS
- shadcn/ui
- Lucide Icons

### Backend

- Next.js API Routes
- MongoDB
- Mongoose

---

## 📂 Project Structure

```text
FlavorShare/
├── frontend/
│   ├── app/
│   │   ├── api/
│   │   ├── globals.css
│   │   ├── layout.tsx
│   │   └── page.tsx
│   ├── components/
│   ├── lib/
│   │   └── mongodb.ts
│   ├── models/
│   ├── public/
│   ├── package.json
│   └── README.md
└── README.md
```

---

## 🚀 Getting Started

Follow these steps to run FlavorShare locally.

### Prerequisites

Make sure you have installed:

- [Node.js](https://nodejs.org/)
- npm
- MongoDB

### 1. Clone the Repository

```bash
git clone <your-repository-url>
```

### 2. Navigate to the Project

```bash
cd FlavorShare/frontend
```

### 3. Install Dependencies

```bash
npm install
```

### 4. Configure Environment Variables

Create a `.env.local` file in the frontend directory.

```env
MONGODB_URI=your_mongodb_connection_string
```

Replace `your_mongodb_connection_string` with your actual MongoDB connection string.

### 5. Start the Development Server

```bash
npm run dev
```

### 6. Open in Browser

Visit:

```text
http://localhost:3000
```

---

## 🔑 Environment Variables

| Variable | Description |
|----------|-------------|
| `MONGODB_URI` | MongoDB connection string |

> Never commit your `.env.local` file or expose your database credentials.

---

## 🎯 Project Vision

To build a welcoming community where food lovers can exchange recipes, explore different cuisines, learn new cooking techniques, and inspire creativity in the kitchen.

---

## 🤝 Contributing

Contributions, suggestions, and feedback are welcome!

1. Fork the repository.
2. Create a new branch.
3. Make your changes.
4. Commit your changes.
5. Submit a pull request.

---

## 💡 Future Enhancements

- User authentication and profiles
- Recipe ratings and reviews
- Personalized recipe recommendations
- Recipe bookmarking
- Advanced search and filters
- Image uploads
- Meal planning
- Shopping list generation

---

## 📄 License

This project is developed for educational and community purposes.

---

<div align="center">

**Made with ❤️ and a passion for food.**

🍳 Happy Cooking! 🍳

</div>
