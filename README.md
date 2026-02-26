Orange Kitchen – Full Stack Recipe Explorer

Orange Kitchen is a full-stack web application for browsing and exploring recipes.
It is built using React for the frontend and Flask with SQLite for the backend.

The application supports search, server-side pagination, rating display, nutritional information viewing, and a dynamic sidebar interface for detailed recipe information.

Project Overview

The backend reads a cleaned JSON dataset and initializes a SQLite database.
The frontend fetches recipe data from the Flask REST API and renders it dynamically.

The system demonstrates integration between a React client application and a Python Flask backend with database support.

Tech Stack
Frontend

React (Functional Components)

React Hooks (useState, useEffect)

JavaScript (ES6+)

Fetch API

Dynamic inline styling

Conditional rendering

Backend

Python

Flask

Flask-CORS

SQLite

JSON data handling

Features

Search recipes by title or cuisine

Server-side pagination using LIMIT and OFFSET

Rating-based sorting

Dynamic sidebar for detailed recipe view

Nutritional information rendering

Database initialization from JSON dataset

REST API design with query parameters

API Endpoint

GET /api/recipes?search=<keyword>&page=<number>&limit=<number>

Query Parameters:

search: Filters recipes by title or cuisine

page: Page number for pagination

limit: Number of results per page

Response Format:

{
"page": 1,
"limit": 12,
"total": 200,
"data": [ ...recipe objects... ]
}

Database Schema

Table: recipes

Columns:

id (Primary Key)

title

cuisine

rating

prep_time

cook_time

total_time

description

nutrients (stored as JSON string)

serves

Folder Structure

Backend (Fully Included)

Flask application

Database initialization logic

SQLite database integration

API routes

Frontend (Core Files Included)

Main React component

State management logic

API integration

UI rendering logic

Note: Only essential frontend source files are included. Build files and non-critical assets are excluded.

How to Run the Project
Backend Setup

Install dependencies:

pip install flask flask-cors

Run the Flask server:

python app.py

The backend will run at:
http://localhost:5000

Frontend Setup

Navigate to the frontend folder

Install dependencies:

npm install

Start the React application:

npm start

The frontend will run at:
http://localhost:3000

Concepts Demonstrated

REST API development using Flask

Server-side pagination

SQL queries with filtering and sorting

React state management

useEffect lifecycle handling

Asynchronous data fetching

Conditional rendering

Integration between frontend and backend

Database initialization from JSON

Future Improvements

Add user authentication

Add favorites feature

Add caching for performance

Improve UI component modularization

Add deployment configuration (Docker / Cloud)

Implement debounced search

Add loading and error states handling improvements

Author

Shalom Rakshana
