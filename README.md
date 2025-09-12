A responsive Udemy clone built with HTML, CSS, JavaScript, and Bootstrap.
The project includes multiple pages stored in a "pages" folder (Course, Cart, Checkout, Login, Signup, Profile, Instructor).
Bootstrap and custom styles are stored locally in the "css" and "js" folders.
Features JSON-based course data and a dark/light mode toggle.


# 🎓 Udemy Clone

A responsive Udemy clone built using **HTML, CSS, JavaScript, and Bootstrap**.  
This project is a practice clone to mimic the look and feel of [Udemy](https://www.udemy.com/).

---

## ✨ Features
- Responsive design (Bootstrap Grid + Flex/Grid)
- Navbar, Footer, Home, Course Details, Cart, Checkout, Login, Signup, Profile, Instructor pages
- JSON-based course data
- Add to Cart functionality (using LocalStorage)
- Dark/Light mode toggle with CSS variables

---

## 📂 Project Structure
udemy-clone/
│── index.html                  (Home Page)
│
├── pages/
│    ├── course.html            (Course Details Page)
│    ├── cart.html              (Cart Page)
│    ├── checkout.html          (Checkout Page)
│    ├── login.html             (Login Page)
│    ├── signup.html            (Signup Page)
│    ├── profile.html           (User Profile / Dashboard)
│    └── instructor.html        (Instructor Page)
│
├── css/
│    ├── main.css
│    └── bootstrap.min.css
│
├── js/
│    ├── main.js
│    └── bootstrap.min.js
│
├── data/
│    └── courses.json
│
└── assets/
     ├── images/
     └── icons/

## 📌 Notes
This project is for learning purposes only.
No backend functionality (Login, Checkout are dummy forms).

## 🚀 How to Run
1. Clone the repository  
   ```bash
   git clone https://github.com/saeed-owais/udemy-clone-native.git
