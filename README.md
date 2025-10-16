# To-Do List React 📝

![Screenshot](Screenshot.png)

A **modern To-Do List application** built with **React + Vite**, combining advanced state management and elegant design.  
The core of the app is the use of **`useReducer`**, perfect for managing complex state like a list of tasks, with add, complete, delete, and reset operations.

---

## 🌟 Key Features

- **Advanced state management with `useReducer`**: all actions for the list are centralized in a single reducer, making the code clear and scalable.
- **Add new tasks** with input validation (empty tasks are not allowed).
- **Complete tasks** by clicking the text (completed tasks are struck-through).
- **Delete tasks** with a dedicated ❌ button.
- **Reset the entire list** with a single click.
- **Data persistence** using `localStorage`.
- **Modern interactive design** with hover effects and intuitive colors.

---

## 🎨 Modern Design

- **Centered and clean layout** with rounded containers and subtle shadows.
- **Vibrant and intuitive colors**:
  - Blue for the "Submit" button
  - Orange for the "Reset" button
  - Red for the "Delete" button and error messages
- **Hover effects** on buttons and containers for visual feedback.
- **Completed tasks**: struck-through text and gray color.
- **Rounded inputs and buttons** with smooth transitions.
- **Responsive and readable**, suitable for both desktop and mobile.

---

## 💻 Technologies Used

- [React](https://reactjs.org/)
- [Vite](https://vitejs.dev/)
- **useReducer** and useEffect from React
- HTML & CSS for layout and modern design

---

## ⚡ Installation and Running the App

1. Clone the repository:

git clone https://github.com/your-username/repo-name.git
cd repo-name

2. Install dependencies:

npm install

3. Start the app in development mode:

npm run dev

4. Open the browser at:

http://localhost:5173

(Vite uses port 5173 by default; if occupied, it will suggest an alternative port.)
