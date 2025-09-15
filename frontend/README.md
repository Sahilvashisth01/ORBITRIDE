# Frontend Documentation

## Overview
This is the frontend for the Uber Clone project, built using **React.js**. It provides separate login and signup flows for **Users** and **Captains**, along with form validation, routing, and authentication.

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
- Sends a POST request to the backend API to create a new user.
- Stores the authentication token in `localStorage` after successful signup.
- Redirects to the `/home` page after successful signup.

---

### 2. User Login (`/login`)

#### Description
This page allows users to log in to their account by providing their email and password.

#### Required Fields
- **Email**: A valid email address (required).
- **Password**: A string with a minimum length of 6 characters (required).

#### Features
- Form validation for required fields.
- Sends a POST request to the backend API to authenticate the user.
- Stores the authentication token in `localStorage` after successful login.
- Redirects to the `/home` page after successful login.
- Displays error messages for invalid credentials.

---

### 3. User Logout (`/logout`)

#### Description
This page allows users to log out of their account.

#### Features
- Sends a GET request to the backend API to invalidate the user's token.
- Removes the authentication token from `localStorage`.
- Redirects to the `/login` page after successful logout.

---

### 4. Captain Signup (`/captain-signup`)

#### Description
This page allows Captains to create a new account by providing their first name, last name, email, password, and vehicle details.

#### Required Fields
- **First Name**: A string with a minimum length of 3 characters (required).
- **Last Name**: A string (optional).
- **Email**: A valid email address (required).
- **Password**: A string with a minimum length of 6 characters (required).
- **Vehicle Details**:
  - **Color**: A string representing the vehicle's color (required).
  - **Plate**: A string representing the vehicle's plate number (required).
  - **Capacity**: An integer representing the vehicle's capacity (required).
  - **Vehicle Type**: A string representing the type of vehicle (e.g., `car`, `motorcycle`, `auto`) (required).

#### Features
- Form validation for required fields.
- Sends a POST request to the backend API to create a new Captain.
- Stores the authentication token in `localStorage` after successful signup.
- Redirects to the Captain login page after successful signup.

---

### 5. Captain Login (`/captain-login`)

#### Description
This page allows Captains to log in to their account by providing their email and password.

#### Required Fields
- **Email**: A valid email address (required).
- **Password**: A string with a minimum length of 6 characters (required).

#### Features
- Form validation for required fields.
- Sends a POST request to the backend API to authenticate the Captain.
- Stores the authentication token in `localStorage` after successful login.
- Redirects to the Captain's dashboard after successful login.

---

### 6. Captain Logout (`/captain-logout`)

#### Description
This page allows Captains to log out of their account.

#### Features
- Sends a GET request to the backend API to invalidate the Captain's token.
- Removes the authentication token from `localStorage`.
- Redirects to the `/captain-login` page after successful logout.

---

### 7. User Protection Wrapper

#### Description
This is a higher-order component (HOC) that protects routes by ensuring the user is authenticated.

#### Features
- Checks for the presence of a valid authentication token in `localStorage`.
- Sends a GET request to the backend API to validate the token and fetch the user's profile.
- Redirects to the `/login` page if the token is invalid or missing.
- Displays a loading state while the authentication check is in progress.

---

### 8. Captain Protection Wrapper

#### Description
This is a higher-order component (HOC) that protects routes by ensuring the Captain is authenticated.

#### Features
- Checks for the presence of a valid authentication token in `localStorage`.
- Sends a GET request to the backend API to validate the token and fetch the Captain's profile.
- Redirects to the `/captain-login` page if the token is invalid or missing.
- Displays a loading state while the authentication check is in progress.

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

4. **Axios**:
   - Used for making HTTP requests to the backend API.
   - Simplifies API integration with features like request/response interceptors.

5. **State Management**:
   - React's `useState` and `useContext` hooks are used for managing local and global state in components.

6. **Authentication**:
   - Tokens are stored in `localStorage` for session management.
   - Protected routes are implemented using higher-order components (HOCs) to ensure only authenticated users or Captains can access certain pages.

---

## How It Works

1. **Signup Flow**:
   - The user or Captain fills out the signup form.
   - On form submission, the data is validated and sent to the backend API.
   - If successful, the user or Captain is redirected to the login page.

2. **Login Flow**:
   - The user or Captain fills out the login form.
   - On form submission, the credentials are validated against the backend API.
   - If successful, the user or Captain is authenticated, and a token is stored in `localStorage`.

3. **Logout Flow**:
   - The user or Captain clicks the logout button.
   - A request is sent to the backend API to invalidate the token.
   - The token is removed from `localStorage`, and the user or Captain is redirected to the login page.

4. **Protected Routes**:
   - Routes are wrapped with the `UserProtectionWrapper` or `CaptainProtectionWrapper` component.
   - The wrapper checks for a valid token and fetches the profile from the backend.
   - If the token is invalid or missing, the user or Captain is redirected to the login page.

5. **Styling**:
   - Tailwind CSS is used for styling components.
   - Utility classes are added directly to JSX elements for a clean and responsive design.

---

## Notes
- All forms include basic validation for required fields.
- Pages are styled using Tailwind CSS for a responsive and modern design.
- Navigation between pages is handled using `react-router-dom`.
- The app includes separate login and signup flows for Users and Captains.
- Protected routes ensure only authenticated users or Captains can access certain pages.