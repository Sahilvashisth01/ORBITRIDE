# User Registration API Documentation

## Endpoint: `/users/register`

### Description
This endpoint allows users to register by providing their details. It validates the incoming request data, hashes the password, creates a new user in the database, and generates an authentication token for the user.

### Required Data
The following fields are required in the request body:

- **fullname**: An object containing:
  - **firstname**: A string with a minimum length of 3 characters (required).
  - **lastname**: A string (optional, minimum length of 3 characters).
- **email**: A string representing the user's email address (required, must be a valid email format).
- **password**: A string with a minimum length of 6 characters (required).

### Request Example
```json
{
  "fullname": {
    "firstname": "John",
    "lastname": "Doe"
  },
  "email": "john.doe@example.com",
  "password": "securepassword"
}
```

### Response
- **Success (201 Created)**: Returns a JSON object containing the generated authentication token and user details.
  - **Response Example**:
  ```json
  {
    "token": "your_jwt_token",
    "user": {
      "fullname": {
        "firstname": "John",
        "lastname": "Doe"
      },
      "email": "john.doe@example.com"
    }
  }
  ```

- **Error (400 Bad Request)**: If validation fails, returns a JSON object with an array of error messages.
  - **Response Example**:
  ```json
  {
    "errors": [
      {
        "msg": "First name must be at least 3 characters",
        "param": "fullname.firstname",
        "location": "body"
      }
    ]
  }
  ```

### Possible Status Codes
- **201 Created**: User successfully registered.
- **400 Bad Request**: Validation errors occurred.