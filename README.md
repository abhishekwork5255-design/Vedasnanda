# Vedas Ananda — Pure Ayurveda, Timeless Wellness

A modern, responsive e-commerce and brand showcase website for **Vedas Ananda**, built with a strictly separated **Frontend** (`frontend/`) and **Backend** (`server/`) architecture — with **zero database** required.

## Folder Structure

```text
vedas-ananda/
├── frontend/                  # React (Vite) + Tailwind CSS + Lucide-React
│   ├── public/
│   │   └── images/            # Local logo & product/banner image drop-in folder
│   ├── src/
│   │   ├── components/        # Modular UI sections, modal, toast, floating WhatsApp
│   │   ├── data/              # Static JS data (products, testimonials, FAQs, herbs, brand)
│   │   ├── App.jsx
│   │   ├── index.css
│   │   └── main.jsx
│   ├── .env.example
│   ├── index.html
│   ├── package.json
│   ├── tailwind.config.js
│   └── vite.config.js
└── server/                    # Node.js + Express + Nodemailer API (No Database)
    ├── controllers/
    │   └── enquiryController.js
    ├── routes/
    │   └── enquiryRoutes.js
    ├── .env.example
    ├── index.js
    └── package.json
```

## Quick Start (Local Development)

### 1. Start the Express Backend (`server/`)
```bash
cd server
npm install
cp .env.example .env   # Optional: add SMTP_USER & SMTP_PASS for live emails
npm run dev
```
The API server starts at `http://localhost:5001` (`GET /api/health` and `POST /api/enquiry`).
> Without `SMTP_USER` and `SMTP_PASS`, the backend runs in **Sandbox Mode**, validates every enquiry, logs it to the server console, and returns a clean `200 OK` JSON response so you can test end-to-end immediately.

### 2. Start the React Frontend (`frontend/`)
```bash
cd frontend
npm install
npm run dev
```
The frontend starts at `http://localhost:5173`. Vite proxies `/api/*` requests directly to `http://localhost:5001`, and `VITE_API_URL` in `frontend/.env` configures direct cross-origin API calls for production deployments.

## Plugging In Real Email Credentials
Edit `server/.env`:
```env
SMTP_HOST=smtp.gmail.com
SMTP_PORT=465
SMTP_SECURE=true
SMTP_USER=vedasananda@gmail.com
SMTP_PASS=your-16-char-gmail-app-password
ENQUIRY_TO_EMAILS=vedasananda@gmail.com,vedasnanda95@gmail.com
```
