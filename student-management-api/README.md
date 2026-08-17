# Student Management API

A simple RESTful API for managing students, built with **Node.js**, **Express**, and **MongoDB** (using Mongoose).  
Supports CRUD operations, data validation, and error handling.

---

## Features

- List all students
- Create new students
- View a student by ID
- Update student details
- Delete a student
- Data validation on input
- Centralized error handling
- MongoDB for persistent storage

---

## Prerequisites

- [Node.js](https://nodejs.org/en/download/)
- [npm](https://www.npmjs.com/get-npm)
- [MongoDB](https://www.mongodb.com/try/download/community) (running locally or remotely)
- [Postman](https://www.postman.com/downloads/) or `curl` for API testing

---

## Getting Started

### 1. Clone the repository

```sh
git clone https://github.com/<your-username>/student-management-api.git
cd student-management-api
```

### 2. Install dependencies

```sh
npm install
```

### 3. Start MongoDB

Make sure MongoDB is running on your machine.  
(Default URI: `mongodb://localhost:27017/studentdb`)

### 4. Start the server

```sh
node app.js
```

The server will run on [http://localhost:3000](http://localhost:3000).

---

## API Endpoints

### List all students

- **GET** `/students`
- **Response:** Array of student objects

### Add a new student

- **POST** `/students`
- **Body (JSON):**
  ```json
  {
    "name": "Alice",
    "age": 20,
    "class": "12A",
    "marks": 85
  }
  ```
- **Response:** Created student object

### Get a student by ID

- **GET** `/students/:id`
- **Response:** Student object

### Update a student by ID

- **PUT** `/students/:id`
- **Body (JSON):** Any subset of student fields
  ```json
  {
    "marks": 90
  }
  ```
- **Response:** Updated student object

### Delete a student by ID

- **DELETE** `/students/:id`
- **Response:** Confirmation message and deleted student data

---

## Data Validation

- All endpoints validate input data (name, age, class, marks).
- Invalid requests return JSON errors.

---

## Error Handling

- Centralized error middleware.
- Non-existent resources return 404.
- Validation and server errors return proper status codes and messages.

---

## Testing the API with Postman

1. **Start the server** (`node app.js`)
2. Open Postman and create requests to the endpoints above.
3. For POST/PUT, set Body type to **raw** and format as **JSON**.

---

## Project Structure

```
student-management-api/
├── app.js
├── controllers/
│   └── studentsController.js
├── models/
│   └── student.js
├── routes/
│   └── students.js
├── utils/
│   └── validator.js
├── middlewares/
│   └── errorHandler.js
├── package.json
└── README.md
```

---

## License

MIT

---

## Author

Thangadurai2830