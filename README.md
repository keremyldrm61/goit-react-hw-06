# 📞 PhoneBook Application

A modern React application built with Vite that allows users to manage their personal contacts with add, delete, and filter functionality. Features persistent state management using Redux Toolkit and Redux Persist.

---

## ✨ Features

## ➕ Add Contact

- Add new contacts with name and phone number
- Form validation with HTML5 pattern attributes
- Clear visual feedback on successful submission

## 🗑️ Delete Contact

- Remove contacts with a single click
- Instant UI update without page reload
- Confirmation through smooth interaction

## 🔍 Filter Contacts

- Real-time filtering by contact name
- Case-insensitive search functionality
- Empty state handling with user-friendly message

## 💾 Persistent Storage

- Contacts automatically saved to localStorage
- Data persists across page refreshes and browser sessions
- Seamless rehydration with Redux Persist

## 🎨 Modern UI

- Clean, responsive design with CSS Modules
- Component-scoped styling for maintainability
- Accessible form elements and semantic HTML

---

## 🛠️ Technologies Used

- ⚛️ React
- ⚡ Vite (Build Tool)
- 🧰 Redux Toolkit (State Management)
- 🔁 Redux Persist (State Persistence)
- 🎨 CSS Modules
- 🟨 JavaScript
- 📦 npm (Package Manager)

---

## 📁 Project Structure

    ├── src/
    │   ├── components/
    │   │   ├── Contact/
    │   │   │   ├── Contact.jsx
    │   │   │   └── Contact.module.css
    │   │   ├── ContactForm/
    │   │   │   ├── ContactForm.jsx
    │   │   │   └── ContactForm.module.css
    │   │   ├── ContactList/
    │   │   │   ├── ContactList.jsx
    │   │   │   └── ContactList.module.css
    │   │   ├── SearchBox/
    │   │   │   ├── SearchBox.jsx
    │   │   │   └── SearchBox.module.css
    ├── redux/
    │   ├── contactsSlice.js
    │   ├── filtersSlice.js
    │   └── store.js
    ├── App.jsx
    ├── App.module.css
    └── main.jsx

---

## 🧠 State Management

The application uses Redux Toolkit for predictable global state management:

## 📦 Contacts Slice (contactsSlice.js)

| Action        | Payload              | Description                    |
| ------------- | -------------------- | ------------------------------ |
| addContact    | { id, name, number } | Adds a new contact to the list |
| deleteContact | string (id)          | Removes a contact by ID        |

Selector: selectContacts → Returns the array of contact items

---

## 🔍 Filters Slice (filtersSlice.js)

| Action       | Payload | Description                     |
| ------------ | ------- | ------------------------------- |
| changeFilter | string  | Updates the search filter value |

Selector: selectNameFilter → Returns the current filter string

---

## 💾 Persistence Configuration

- Only the items array from contacts is persisted to localStorage
- Filter state resets on page refresh (intentional behavior)
- Configured with persistReducer and persistStore from Redux Persist

## 🚀 Getting Started

### 1️⃣ Clone the repository

```bash
git clone https://github.com/your-username/goit-react-hw-06.git
```

### 2️⃣ Navigate to project directory

```bash
cd goit-react-hw-06
```

### 3️⃣ Install dependencies

```bash
npm install
```

### 4️⃣ Run development server

```bash
npm run dev
```

### 5️⃣ Open in browser

    http://localhost:5173

---

## 🌍 Live Demo

👉 https://goit-react-hw-06-navy-delta-71.vercel.app

---

## 📌 Project Purpose

This project was developed as part of the GoIT React Homework #6
assignment.

🎯 Learning Objectives

- ✅ Implementing Redux Toolkit for global state management
- ✅ Integrating Redux Persist for localStorage synchronization
- ✅ Structuring components with CSS Modules for scoped styling
- ✅ Using useSelector and useDispatch hooks effectively
- ✅ Creating reusable, modular component architecture
- ✅ Following clean code principles and Prettier formatting

---

## Author

**Kerem Yıldırım**  
🚀 React Development Project - Redux & State Management 🚀

---
