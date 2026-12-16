# Edunet - Online Learning Platform

Edunet is a simple, responsive front-end website for an online learning platform. Visitors can browse developer courses, read course details and register as a student.

Built with **HTML** and **Tailwind CSS**.

## Features

- **Home page:** hero section with a "Register Now!" button and a short intro to the platform.
- **Course listing:** card layout showing each course's icon, instructor, rating, duration, level (Beginner / Intermediate) and price.
- **Course filter:** a "Select Course" dropdown to pick a course.
- **Course details page:** level, description, instructor, rating, duration, number of lessons, certificate info, price, an **Enroll Now** button and a "What You Will Learn" section. A "Back to Courses" link returns to the list.
- **Student registration form:** name, email, password, confirm password, birthday, Aadhaar number, education level, course selection and a terms & conditions checkbox, with **Submit** and **Reset** buttons.
- **Navigation bar:** Home, Registration, Search, Signup and Login.

## Courses available

Angular Developer, Web Developer, Flutter Developer, Android Developer, iOS Developer, Laravel Developer, React Developer, Full Stack Developer, Python Developer and QA Tester.

## Tech stack

| Technology | Purpose |
| --- | --- |
| HTML5 | Page structure |
| Tailwind CSS | Styling and responsive layout |

## Requirements

- A modern web browser (Chrome, Edge, Firefox or Safari)
- An internet connection (only if Tailwind is loaded through its CDN)
- Optional: [Node.js](https://nodejs.org/) if you want to build Tailwind locally
- Optional: [Git](https://git-scm.com/downloads) to clone the project

## Installation

1. Get the project files. Either clone the repository:

   ```bash
   git clone <your-repository-url>
   cd edunet
   ```

   or download the ZIP file and extract it.

2. Check the project folder. It should look something like this:

   ```
   edunet/
   ├── index.html          # Home page with courses
   ├── course.html         # Course details page
   ├── registration.html   # Student registration form
   ├── images/             # Logo and course icons
   └── README.md
   ```

## Run it locally

### Option 1: Open directly in the browser

Double-click `index.html`. The site opens in your default browser.

### Option 2: VS Code Live Server

1. Install the **Live Server** extension in VS Code.
2. Right-click `index.html` and choose **Open with Live Server**.

### Option 3: Local server from the terminal

```bash
# Python
python -m http.server 8000

# or Node.js
npx serve
```

Then open `http://localhost:8000` in your browser.

## Tailwind CSS setup

**If the project uses the Tailwind CDN**, nothing else is needed. The HTML files already include this line in the `<head>`:

```html
<script src="https://cdn.tailwindcss.com"></script>
```

**If the project uses the Tailwind CLI**, install the dependencies and build the CSS:

```bash
npm install
npx tailwindcss -i ./src/input.css -o ./dist/output.css --watch
```

Keep this command running while you edit. It rebuilds the CSS every time you save.

## How to use the website

1. Open the **Home** page and scroll down to **Our Courses**.
2. Click a course card to see its full details (lessons, duration, price, what you will learn).
3. Click **Enroll Now**, or open the **Registration** page from the menu.
4. Fill in the registration form, accept the terms & conditions and click **Submit**. Use **Reset** to clear the form.

## Notes

- This is a front-end project. The Signup, Login, Search and Submit actions need a backend before they can store or process real data.
- The registration form asks for sensitive details such as a password and an Aadhaar number. Don't collect real data until a secure backend is in place.

## Troubleshooting

- **Page looks unstyled:** check your internet connection (for the Tailwind CDN), or make sure the Tailwind CSS build has been run.
- **Images are missing:** make sure the `images` folder is in the same location as the HTML files and the file paths match.
- **Port already in use:** change `8000` to another number, for example `5500`.

## License

This project is free to use for learning and personal projects.
