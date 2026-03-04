# Bing Academy - Learning Management System (LMS)

A full-stack Learning Management System built with Django REST Framework and React.js. The platform enables teachers to create and manage courses, and students to browse, purchase, and enroll in courses.

## Tech Stack

### Backend
- **Framework:** Django 4.2 with Django REST Framework
- **Authentication:** JWT (Simple JWT) with token blacklisting
- **Database:** SQLite (development) / PostgreSQL (production)
- **Payment Integration:** Stripe
- **Email Service:** Mailgun via Django Anymail
- **API Documentation:** Swagger / ReDoc (drf-yasg)
- **Admin Panel:** Django Jazzmin
- **File Storage:** AWS S3 (django-storages + boto3)

### Frontend
- **Framework:** React 18 with Vite
- **Routing:** React Router DOM v6
- **State Management:** Zustand
- **UI:** React Bootstrap / Bootstrap 5
- **HTTP Client:** Axios
- **Rich Text Editor:** CKEditor 5
- **Charts:** Chart.js with react-chartjs-2
- **Video Player:** React Player
- **Payment UI:** PayPal React SDK

## Features

### Authentication & User Management
- User registration and login with JWT
- Password reset via email
- User profiles with image upload

### Student Features
- Browse and search courses by category
- Course detail view with curriculum, reviews, and Q&A
- Shopping cart with tax calculation and coupon support
- Stripe payment checkout
- Enrolled course dashboard with progress tracking
- Mark lessons as completed
- Take notes on courses
- Rate and review courses
- Wishlist
- Ask questions on courses

### Teacher Features
- Teacher dashboard with earnings summary
- Create and update courses with variants (sections) and lessons
- Video upload with automatic duration detection
- Manage student reviews and reply
- View enrolled students
- Monthly earnings and best-selling course analytics
- Create and manage discount coupons
- Notification system (new orders, reviews, questions)
- Course order history

### Platform
- Course categories with slugs
- Course search
- Multi-language support (English, Spanish, French)
- Course difficulty levels (Beginner, Intermediate, Advanced)
- Course publishing workflow (Draft, Review, Published, Rejected)
- Swagger and ReDoc API documentation at root URL

## Project Structure

```
├── api/                # REST API app (serializers, views, urls)
├── backend/            # Django project settings and configuration
├── core/               # Core app (empty models, placeholder)
├── userauths/          # Custom user model and profile
├── templates/          # Email templates
├── static/             # Static files (admin, jazzmin)
├── media/              # User uploaded files (gitignored)
├── Frontend/           # React frontend application
│   ├── src/
│   ├── public/
│   └── package.json
├── manage.py
├── requirements.txt
└── .gitignore
```

## Getting Started

### Prerequisites
- Python 3.10+
- Node.js 18+
- npm or yarn

### Backend Setup

1. Create and activate a virtual environment:
   ```bash
   python -m venv venv
   source venv/bin/activate  # On macOS/Linux
   venv\Scripts\activate     # On Windows
   ```

2. Install dependencies:
   ```bash
   pip install -r requirements.txt
   ```

3. Create a `.env` file in the root directory with the following variables:
   ```env
   MAILGUN_API_KEY=your_mailgun_api_key
   MAILERSEND_API_TOKEN=your_mailersend_token
   MAILGUN_SENDER_DOMAIN=your_domain
   STRIPE_SECRETE_KEY=your_stripe_secret_key
   PAYPAL_CLIENT_ID=your_paypal_client_id
   PAYPAL_SECRETE_ID=your_paypal_secret_id
   FRONTEND_SITE_URL=http://localhost:5173
   BACKEND_SITE_URL=http://localhost:8000
   FROM_EMAIL=your_email@example.com
   ```

4. Run migrations:
   ```bash
   python manage.py migrate
   ```

5. Create a superuser:
   ```bash
   python manage.py createsuperuser
   ```

6. Start the development server:
   ```bash
   python manage.py runserver
   ```

The API documentation will be available at `http://localhost:8000/` (Swagger UI) and `http://localhost:8000/redoc/` (ReDoc).

### Frontend Setup

1. Navigate to the frontend directory:
   ```bash
   cd Frontend
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the development server:
   ```bash
   npm run dev
   ```

The frontend will be available at `http://localhost:5173/`.

## API Endpoints

| Category | Endpoint | Description |
|----------|----------|-------------|
| Auth | `POST /api/v1/user/token/` | Obtain JWT token |
| Auth | `POST /api/v1/user/register/` | Register new user |
| Courses | `GET /api/v1/course/course-list/` | List all courses |
| Courses | `GET /api/v1/course/course-detail/<slug>/` | Course details |
| Cart | `POST /api/v1/course/cart/` | Add to cart |
| Payment | `POST /api/v1/payment/stripe-checkout/<oid>/` | Stripe checkout |
| Student | `GET /api/v1/student/course-list/<user_id>/` | Enrolled courses |
| Teacher | `GET /api/v1/teacher/summary/<teacher_id>/` | Teacher dashboard |
| Teacher | `POST /api/v1/teacher/course-create/` | Create a course |
