# DOM Task Manager 📝

A simple and interactive Task Manager built using **HTML, CSS, and JavaScript**. This project demonstrates how JavaScript interacts with the DOM to dynamically create, update, edit, and delete HTML elements.

## 🚀 Features

- Add new tasks.
- Edit existing tasks.
- Delete individual tasks.
- Clear all tasks.
- Dynamically update the webpage using JavaScript DOM manipulation.
- Handle user interactions through event listeners.

## 🛠️ Technologies Used

- **HTML5** – Structure of the webpage.
- **CSS3** – Styling and layout.
- **JavaScript** – DOM manipulation and event handling.

---

# 📚 Understanding Browser Rendering and DOM Concepts

This project also explores important concepts related to how browsers process HTML, CSS, and JavaScript.

### 1. Parsing

Parsing is the process in which a browser reads HTML and CSS code and converts them into a structured format that it can understand.

**Example:** When the browser reads HTML tags such as `<html>`, `<body>`, and `<div>`, it starts understanding the structure of the webpage.

### 2. Tokenization

Tokenization is the process of breaking the source code into smaller units called tokens.

**Example:** HTML tags, attribute names, attribute values, and text are converted into tokens that the browser can process.

### 3. DOM Tree (Document Object Model)

The DOM Tree is a hierarchical representation of an HTML document. Each HTML element becomes a node in the tree.

**Example:** In this project, the task container, task cards, buttons, and input fields are represented as DOM elements. JavaScript uses the DOM to access and modify them.

### 4. CSSOM Tree (CSS Object Model)

The CSSOM Tree represents the CSS styles of a webpage in a structured format. It helps the browser understand how different HTML elements should look.

**Example:** CSS rules for task cards, buttons, colors, fonts, and layouts are processed into the CSSOM Tree.

### 5. Render Tree

The Render Tree is created by combining the DOM Tree and CSSOM Tree. It contains the visible elements that the browser needs to display on the screen.

**Example:** When a task card is created and styled, the browser uses the DOM and CSS information to render it on the webpage.

### 6. Event Bubbling

Event Bubbling is a process in which an event starts from the target element and propagates upward through its parent elements.

**Example:** When a user clicks a button inside a task card, the click event can move from the button to the task card and then to its parent container.

### 7. Event Capturing

Event Capturing is the process in which an event travels from the outermost parent element toward the target element.

**Example:** When a button inside a task card is clicked, the event first travels through the parent elements before reaching the button.

### 8. Event Delegation

Event Delegation is a technique in which a single event listener is attached to a parent element to handle events occurring on its child elements.

**Example:** Instead of attaching separate click listeners to every task card button, a single event listener can be attached to the main task container. Using `event.target`, JavaScript identifies which button was clicked.

---

## 📂 Project Structure

```text
DOM-Task-Manager/
│
├── index.html
├── style.css
├── script.js
└── README.md
```


## 🎯 Learning Outcomes

- Understanding DOM manipulation.
- Learning how browsers parse HTML and CSS.
- Understanding DOM and CSSOM Trees.
- Learning event propagation.
- Implementing Event Bubbling, Capturing, and Delegation.
- Handling dynamic elements using JavaScript.

## 👩‍💻 Author

**Kanika Nama**

- GitHub: [@kanika01-ux](https://github.com/kanika01-ux)

---

⭐ If you find this project useful, consider giving it a star!
