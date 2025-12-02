
# **📌 Enquero Login & Registration System**

A fully animated login and registration UI built using **HTML, CSS, and JavaScript**, featuring:

* 🔄 Sliding animation for Login / Register
* ✔ Form validation using Regex
* 🔒 Password strength + min 6 characters
* 🔐 Password Reset (LocalStorage-based)
* 🗄 LocalStorage authentication system
* 👤 Full-screen Welcome Page after login
* 🚫 No external pages — everything runs inside one page
* 📱 Responsive design for mobile

---

## **🚀 Features**

### ✔ **1. Registration (Sign Up)**

* Validates:

  * Name (min 3 letters, alphabets only)
  * Email (regex validation)
  * Password (min 6 chars)
* Stores:

  * User Name
  * Email
  * Password
    inside **localStorage**.
* Shows alert message for invalid input.

---

### ✔ **2. Login (Sign In)**

* Validates user credentials from **localStorage**
* If email & password match:

  * Displays a **full-screen Welcome Page**
  * Hides login/register UI

---

### ✔ **3. Password Reset**

* Allows user to enter registered email
* If email exists in localStorage:

  * Lets user set a new password
  * Updates localStorage
* If email not found → shows appropriate message

---

### ✔ **4. Welcome Page**

After successful login:

* Shows:

  ```
  Welcome to Enquero!
  Hello <username>
  ```
* Includes a **Logout button**
* Logout brings the user back to login UI

---

### ✔ **5. Responsive Mobile Design**

* Form sizes, fonts, and animations adapted for devices between **320px – 767px**.
* Smooth UX for mobile logins.

---

## **🛠️ Tech Stack**

| Technology                  | Usage                                       |
| --------------------------- | ------------------------------------------- |
| **HTML5**                   | Form structure                              |
| **CSS3**                    | Animations, UI Styling, Responsive design   |
| **JavaScript (Vanilla JS)** | Validation, localStorage logic, transitions |
| **Font Awesome**            | Icons                                       |

---

## **📂 Folder Structure**

```
/root-folder
│── index.html
│── /css
│     └── style.css
│── /js
│     └── script.js
└── README.md
```

---

## **📦 Installation**

No installation required.

### **Just run:**

* Open `index.html` directly in any browser
  OR
* Serve with localhost (optional):

```
Live Server (VS Code)
or
http-server
```

---

## **🧪 How It Works (LocalStorage Logic)**

### **Registration**

```js
localStorage.setItem("userName", name);
localStorage.setItem("userEmail", email);
localStorage.setItem("userPassword", password);
```

### **Login**

* Checks email & password from localStorage

### **Password Reset**

```js
localStorage.setItem("userPassword", newPassword);
```

### **Logout**

* Clears UI but **does not delete stored user**
* User can log in anytime

---

## **📢 Notes**

* This project is **frontend-only**
* No backend / DB involved
* All data stored in browser localStorage
* Suitable for **UI demo, portfolio, practice projects**

---



## **👨🏻‍💻 Author**

**Gagan N Salian**
Frontend & MERN Developer