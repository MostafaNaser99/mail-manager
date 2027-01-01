# Mail Manager: AI-Powered Email Classifier

An AI-powered assistant that helps organize your inbox by automatically classifying email content into meaningful categories.

Mail Manager uses the Gemini API to analyze user-submitted emails and identify whether they belong to **Marketing, Social, Work, or Other**.

## Features

- **AI Email Classification:** Uses Google's Gemini API to classify email content.
- **Four Categories:** Organizes emails into Marketing, Social, Work, and Other.
- **Simple Interface:** React frontend with an email input area and clear classification results.
- **Backend API:** FastAPI handles requests and communicates with the Gemini-powered classification service.
- **Containerized Setup:** Docker and Docker Compose support application setup and execution.

## Screenshots

### Application Interface

![Mail Manager Interface](docs/screenshots/interface.png)

### Email Classification Result

![Classified Email](docs/screenshots/answer.png)

## Tech Stack

| Component | Technology |
|---|---|
| Frontend | React, JavaScript, HTML, CSS |
| Backend | Python, FastAPI |
| AI Integration | Google Gemini API |
| Containerization | Docker, Docker Compose |
| Version Control | Git |

## How It Works

1. The user pastes an email's subject and body into the application.
2. The React frontend sends the email content to the FastAPI backend.
3. The backend passes the content to the classification service.
4. The Gemini API analyzes the email and determines its category.
5. The frontend displays the detected category and a short description.

## Project Structure

```text
mail-manager/
├── frontend/
│   ├── src/
│   │   ├── App.jsx
│   │   └── App.css
│   └── package.json
│
├── backend/
│   ├── main.py
│   ├── classifier_service.py
│   └── requirements.txt
│
├── docker-compose.yml
└── README.md
```

## Running the Project

### Prerequisites

- Docker
- Docker Compose
- Gemini API key

### Environment Variables

Configure the required environment variables in your backend environment file:

```env
GEMINI_API_KEY=your_gemini_api_key
REACT_SERVER=http://localhost:5173
```

Configure the frontend API URL:

```env
VITE_API_URL=http://localhost:8000
```

### Start the Application

Run the following command from the project root:

```bash
docker compose up --build
```

The frontend and backend will start according to the Docker Compose configuration.

## Example Categories

- **Marketing:** Promotions, advertisements, and special offers.
- **Social:** Social notifications, messages, and interactions.
- **Work:** Professional messages and work-related updates.
- **Other:** Emails that do not fit the other categories.

---

**Mail Manager**: Making email organization simpler with AI.
