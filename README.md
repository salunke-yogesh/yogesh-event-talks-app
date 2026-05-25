# Technical Event Schedule Application

This is a simple web application designed to display a schedule of technical talks. It features a Node.js Express backend to serve talk data and a static HTML/CSS/JavaScript frontend to render the schedule and allow filtering by category.

## Features

-   Displays a list of technical talks with speakers, categories, durations, and descriptions.
-   Allows filtering talks by category using a search input.
-   Dynamically calculates and displays talk times and breaks.

## Technologies Used

-   **Frontend:** HTML, CSS, JavaScript
-   **Backend:** Node.js, Express.js
-   **Data:** JSON (served via `talks.js`)

## Setup and Run Locally

Follow these steps to get the application up and running on your local machine:

### Prerequisites

-   Node.js (LTS version recommended)
-   npm (comes with Node.js)

### Installation

1.  **Clone the repository:**
    \`\`\`bash
    git clone https://github.com/salunke-yogesh/yogesh-event-talks-app.git
    cd yogesh-event-talks-app
    \`\`\`

2.  **Install backend dependencies:**
    \`\`\`bash
    npm install
    \`\`\`

### Running the Application

1.  **Start the backend server:**
    The server will listen on `http://localhost:3000`.
    \`\`\`bash
    npm start
    \`\`\`

2.  **Access the frontend:**
    Open your web browser and navigate to:
    \`\`\`
    http://localhost:3000/
    \`\`\`

    You should see the technical event schedule displayed. If you encounter any issues, ensure your backend server is running and try clearing your browser's cache.

## Project Structure

-   `server.js`: The main Express.js backend application.
-   `talks.js`: Contains the dummy data for the technical talks.
-   `public/`: Directory for static frontend files.
    -   `public/index.html`: The main frontend HTML file.
-   `.gitignore`: Specifies intentionally untracked files to ignore.
-   `package.json`: Project metadata and dependencies.
-   `eclipse-dates.txt`: (Optional) A sample text file.

## API Endpoint

The backend provides a single API endpoint:

-   \`GET /api/talks\`: Returns a JSON array of all technical talks.
