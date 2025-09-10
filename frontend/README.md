# Frontend Documentation

## Overview
This is the frontend for the Uber Clone project, built using **React.js**. It provides separate login and signup flows for **Users** and **Captains**, along with form validation and routing.

---

## Pages

### 1. User Signup (`/signup`)

#### Description
This page allows users to create a new account by providing their first name, last name, email, and password.

#### Required Fields
- **First Name**: A string with a minimum length of 3 characters (required).
- **Last Name**: A string (optional).
- **Email**: A valid email address (required).
- **Password**: A string with a minimum length of 6 characters (required).

#### Features
- Form validation for required fields.
- Clears input fields after successful submission.
- Redirects to the login page if the user already has an account.

---

### 2. User Login (`/login`)

#### Description
This page allows users to log in to their account by providing their email and password.

#### Required Fields
- **Email**: A valid email address (required).
- **Password**: A string with a minimum length of 6 characters (required).

#### Features
- Form validation for required fields.
- Clears input fields after successful submission.
- Provides a link to the signup page for new users.
- Includes an option to log in as a Captain.

---

### 3. Captain Signup (`/captain-signup`)

#### Description
This page allows Captains to create a new account by providing their first name, last name, email, and password.

#### Required Fields
- **First Name**: A string with a minimum length of 3 characters (required).
- **Last Name**: A string (optional).
- **Email**: A valid email address (required).
- **Password**: A string with a minimum length of 6 characters (required).

#### Features
- Form validation for required fields.
- Clears input fields after successful submission.
- Redirects to the Captain login page if the Captain already has an account.

---

### 4. Captain Login (`/captain-login`)

#### Description
This page allows Captains to log in to their account by providing their email and password.

#### Required Fields
- **Email**: A valid email address (required).
- **Password**: A string with a minimum length of 6 characters (required).

#### Features
- Form validation for required fields.
- Clears input fields after successful submission.
- Provides a link to the Captain signup page for new Captains.
- Includes an option to log in as a User.

---

## Technical Details

### Libraries and Tools Used

1. **React.js**:
   - Used for building the user interface.
   - Provides a component-based architecture for better code reusability and maintainability.

2. **React Router (`react-router-dom`)**:
   - Handles client-side routing for navigating between pages (e.g., `/login`, `/signup`).
   - Provides components like `<Routes>` and `<Route>` for defining routes.

3. **Tailwind CSS**:
   - A utility-first CSS framework used for styling the application.
   - Provides responsive design utilities and modern styling features.

4. **State Management**:
   - React's `useState` hook is used for managing local state in components (e.g., form inputs).

5. **Form Handling**:
   - Form submission is handled using `onSubmit` events in React.
   - Basic validation is implemented to ensure required fields are filled.

6. **API Integration**:
   - The app is designed to interact with backend APIs for login and signup functionality.
   - `fetch` or `axios` can be used for making HTTP requests (not implemented in the current code).

---

## How It Works

1. **Signup Flow**:
   - The user or captain fills out the signup form.
   - On form submission, the data is validated and sent to the backend API.
   - If successful, the user or captain is redirected to the login page.

2. **Login Flow**:
   - The user or captain fills out the login form.
   - On form submission, the credentials are validated against the backend API.
   - If successful, the user or captain is authenticated, and a token is stored (e.g., in cookies or local storage).

3. **Routing**:
   - React Router is used to navigate between pages without reloading the app.
   - Routes are defined in the `App.jsx` file.

4. **Styling**:
   - Tailwind CSS is used for styling components.
   - Utility classes are added directly to JSX elements for a clean and responsive design.

---

## Notes
- All forms include basic validation for required fields.
- Pages are styled using Tailwind CSS for a responsive and modern design.
- Navigation between pages is handled using `react-router-dom`.
- The app includes separate login and signup flows for Users and Captains.

---

