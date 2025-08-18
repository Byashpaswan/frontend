
🎨 Frontend - Project & Task Management

This is the React + TailwindCSS frontend for the Project & Task Management System.
It provides a UI to manage projects and tasks with authentication, CRUD operations, and status tracking.

🚀 Features

🔐 User Authentication (Login / Register with JWT)

📂 Project Management (Create, Edit, Delete, View)

✅ Task Management (CRUD, search by status)

🎨 Responsive UI with TailwindCSS

🖼️ Modal-based Task Create/Edit

🔄 Integration with Express.js + MongoDB backend

🛠️ Tech Stack

React 18+

React Router for navigation

Axios for API requests

Tailwind CSS for styling

Framer Motion for animations

⚙️ Installation
1️⃣ Clone the repo
https://github.com/Byashpaswan/frontend.git

cd frontend

2️⃣ Install dependencies
npm install

3️⃣ Setup environment variables

Create .env file inside frontend/:

REACT_APP_API_URL=http://localhost:5000/api

4️⃣ Run the app
npm start


App will be available at:
👉 http://localhost:3000


📂 Project Structure
frontend/
├── public/              # Static files
├── src/
│   ├── components/      # Reusable UI components
│   ├── pages/           # Page-level components
│   ├── hooks/           # Custom React hooks
│   ├── services/        # Axios API calls
│   ├── context/         # Auth & Global context
│   └── App.tsx
├── package.json
├── tailwind.config.js
└── README.md

🌐 API Integration

All API requests are made to REACT_APP_API_URL defined in .env.
For example, to fetch all projects:

import axios from "axios";

const API = process.env.REACT_APP_API_URL;

export const getProjects = async () => {
  return axios.get(`${API}/project`);
};

👨‍💻 Contributing

Fork repo

Create feature branch → git checkout -b feature/my-feature

Commit changes → git commit -m "Add my feature"

Push → git push origin feature/my-feature

Open Pull Request










# Getting Started with Create React App

This project was bootstrapped with [Create React App](https://github.com/facebook/create-react-app).

## Available Scripts

In the project directory, you can run:

### `npm start`

Runs the app in the development mode.\
Open [http://localhost:3000](http://localhost:3000) to view it in the browser.

The page will reload if you make edits.\
You will also see any lint errors in the console.

### `npm test`

Launches the test runner in the interactive watch mode.\
See the section about [running tests](https://facebook.github.io/create-react-app/docs/running-tests) for more information.

### `npm run build`

Builds the app for production to the `build` folder.\
It correctly bundles React in production mode and optimizes the build for the best performance.

The build is minified and the filenames include the hashes.\
Your app is ready to be deployed!

See the section about [deployment](https://facebook.github.io/create-react-app/docs/deployment) for more information.

### `npm run eject`

**Note: this is a one-way operation. Once you `eject`, you can’t go back!**

If you aren’t satisfied with the build tool and configuration choices, you can `eject` at any time. This command will remove the single build dependency from your project.

Instead, it will copy all the configuration files and the transitive dependencies (webpack, Babel, ESLint, etc) right into your project so you have full control over them. All of the commands except `eject` will still work, but they will point to the copied scripts so you can tweak them. At this point you’re on your own.

You don’t have to ever use `eject`. The curated feature set is suitable for small and middle deployments, and you shouldn’t feel obligated to use this feature. However we understand that this tool wouldn’t be useful if you couldn’t customize it when you are ready for it.
