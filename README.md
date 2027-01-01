# ARCHIVE / 01

<p align="center">
  <img src="Customer/public/wordmark.svg" alt="ARCHIVE / 01 Wordmark" width="420" />
</p>

<p align="center">
  <strong>WALAU BEKAS TERASA SEPERTI BRAND NEW</strong>
  <br />
  <em>A Curated Preloved & Vintage Clothing Catalog</em>
</p>

<p align="center">
  <a href="https://archive-01-xi.vercel.app/">Customer Website</a>
  ·
  <a href="https://archive01-admin.vercel.app/">Admin Panel</a>
  ·
  <a href="https://archive01-api.vercel.app/">Backend API</a>
</p>

---

## 01. About the Project

**ARCHIVE / 01** is a curated digital space for discovering preloved and vintage clothing. Designed to make secondhand fashion feel considered, accessible, and timeless.

The platform provides an editorial browsing experience where visitors can explore curated clothing collections, discover individual pieces, and contact the seller directly.

Rather than functioning as a full e-commerce marketplace, ARCHIVE / 01 focuses on presenting products through a clean catalog and making product discovery straightforward.

### Key Features

- **Product Catalog** — Browse available preloved and vintage clothing.
- **Category Filtering** — Explore products through organized categories.
- **Product Details** — View product information, prices, sizes, colors, and availability.
- **Stock Information** — Check product availability before contacting the seller.
- **WhatsApp Click-to-Chat** — Contact the seller directly through WhatsApp.
- **Admin Dashboard** — Manage product listings and categories through a dedicated administration panel.
- **Cloud Image Storage** — Product images are stored and delivered through Cloudinary.

## 02. Project Preview

A look into the ARCHIVE / 01 customer experience.

<p align="center">
  <img src="docs/images/home1.png" alt="ARCHIVE / 01 Homepage — Main Experience" width="100%" />
  <br />
  <em>Homepage — Main Experience</em>
</p>

<p align="center">
  <img src="docs/images/home2.png" alt="ARCHIVE / 01 Homepage — Product Presentation" width="100%" />
  <br />
  <em>Homepage — Product Presentation</em>
</p>

<p align="center">
  <img src="docs/images/home3.png" alt="ARCHIVE / 01 Homepage — Editorial Layout" width="100%" />
  <br />
  <em>Homepage — Editorial Layout</em>
</p>

<p align="center">
  <img src="docs/images/category.png" alt="ARCHIVE / 01 Category Page" width="100%" />
  <br />
  <em>Category Collection</em>
</p>

<p align="center">
  <img src="docs/images/new-arrivals.png" alt="ARCHIVE / 01 New Arrivals Page" width="100%" />
  <br />
  <em>New Arrivals</em>
</p>

<p align="center">
  <img src="docs/images/detail-product.png" alt="ARCHIVE / 01 Product Detail Page" width="100%" />
  <br />
  <em>Product Detail</em>
</p>

## 03. Technology Stack

ARCHIVE / 01 consists of three integrated applications supported by a cloud database and image storage service.

| Component | Technology |
|---|---|
| Customer | Next.js, React, TypeScript, Tailwind CSS |
| Admin | React, Vite, TypeScript, Tailwind CSS |
| Backend | Node.js, Express.js |
| Database | TiDB Cloud (MySQL Compatible) |
| Image Storage | Cloudinary |
| Deployment | Vercel |

## 04. Project Structure

The repository separates the Customer storefront, Admin dashboard, and Backend API into individual applications.

```text
archive01-platform/
├── Admin/
│   ├── src/
│   │   └── components/
│   ├── .env.example
│   └── package.json
│
├── Backend/
│   ├── middleware/
│   │   └── auth.js
│   ├── .env.example
│   ├── db.js
│   ├── server.js
│   ├── setup-admin.js
│   └── package.json
│
├── Customer/
│   ├── app/
│   ├── components/
│   ├── lib/
│   ├── public/
│   ├── .env.example
│   └── package.json
│
├── docs/
│   └── images/
│
├── .gitignore
└── README.md
```

## 05. Getting Started

Follow these instructions to run ARCHIVE / 01 locally.

### Prerequisites

- Node.js (18.18 or later recommended).
- npm.
- Git.
- MySQL or MariaDB compatible database.
- A database client such as phpMyAdmin.

### 1. Clone the Repository

```bash
git clone https://github.com/Olivernoeru/archive01-platform.git
cd archive01-platform
```

### 2. Install Dependencies

Install dependencies separately for each application.

**Backend**

```bash
cd Backend
npm install
```

**Admin**

```bash
cd ../Admin
npm install
```

**Customer**

```bash
cd ../Customer
npm install
```

### 3. Configure the Database

Create a database named `archive01`.

For a local MySQL or MariaDB installation, you can use:

```sql
CREATE DATABASE IF NOT EXISTS archive01
CHARACTER SET utf8mb4
COLLATE utf8mb4_unicode_ci;
```

Import the root `schema.sql` file into the database using phpMyAdmin or the MySQL command line.

```bash
mysql -u root -p archive01 < schema.sql
```

The schema contains the database structure and any included non-sensitive seed data.

### 4. Configure Environment Variables

Each application contains an `.env.example` file.

Create a local `.env` file in the corresponding application directory and configure the required values.

Refer to the Environment Configuration section below.

### 5. Create the Initial Administrator Account

The Backend provides a CLI setup script for creating the first administrator account.

From the Backend directory, run:

```bash
node setup-admin.js
```

Follow the terminal prompts to configure the administrator credentials.

Make sure the Backend environment and database connection are configured before running the script.

### 6. Run the Applications

Start each application in a separate terminal.

**Backend**

```bash
cd Backend
npm start
```

**Admin**

```bash
cd Admin
npm run dev
```

**Customer**

```bash
cd Customer
npm run dev
```

### Local Development Addresses

| Application | Address |
|---|---|
| Customer | http://localhost:3000 |
| Admin | http://localhost:3001 |
| Backend API | http://localhost:4000 |

## 06. Environment Configuration

Each application requires its own environment configuration.

Use the `.env.example` files as the reference for the required variables and their expected formats.

Never commit actual `.env` files, passwords, API keys, tokens, or private connection strings.

### Backend

The Backend environment configuration includes:

| Variable | Purpose |
|---|---|
| `PORT` | Backend server port |
| `DB_HOST` | Database host |
| `DB_PORT` | Database port |
| `DB_USER` | Database username |
| `DB_PASSWORD` | Database password |
| `DB_NAME` | Database name |
| `JWT_SECRET` | JWT signing secret |
| `JWT_EXPIRES_IN` | Token expiration |
| `WHATSAPP_NUMBER` | WhatsApp contact number |
| `CORS_ORIGIN` | Allowed frontend origins |
| `CLOUDINARY_CLOUD_NAME` | Cloudinary cloud account name |
| `CLOUDINARY_API_KEY` | Cloudinary API identification key |
| `CLOUDINARY_API_SECRET` | Private authentication secret for Cloudinary |

### Customer

| Variable | Purpose |
|---|---|
| `NEXT_PUBLIC_API_BASE` | Backend API base URL |
| `NEXT_PUBLIC_WHATSAPP_NUMBER` | WhatsApp contact number |

### Admin

| Variable | Purpose |
|---|---|
| `VITE_API_BASE` | Backend API base URL |

### Environment Security

- Keep real credentials inside local environment files or hosting-provider environment settings.
- Never upload `.env` files to GitHub.
- Use separate configuration values for local development and production.
- Do not expose database passwords, JWT secrets, or Cloudinary credentials in public source code.

## 07. Deployment Architecture

ARCHIVE / 01 uses a distributed deployment architecture. The Customer storefront and Admin dashboard communicate with the Backend API, while the Backend handles authentication, database operations, and product management.

### Production Services

| Component | Platform | Production URL |
|---|---|---|
| Customer | Vercel | [archive-01-xi.vercel.app](https://archive-01-xi.vercel.app/) |
| Admin | Vercel | [archive01-admin.vercel.app](https://archive01-admin.vercel.app/) |
| Backend API | Vercel | [archive01-api.vercel.app](https://archive01-api.vercel.app/) |
| Database | TiDB Cloud | MySQL Compatible |
| Image Storage | Cloudinary | Cloud Image Storage |

### Architecture Overview

```mermaid
flowchart TD
    A[Customer Website] --> D[Backend API]
    B[Admin Dashboard] --> D
    D --> E[(TiDB Cloud)]
    D --> F[Cloudinary]
```

- Customer retrieves product and category information through the Backend API.
- Admin manages products and categories through the Backend API.
- Backend communicates with TiDB Cloud for database operations.
- Cloudinary provides product image storage and delivery.

## 08. Project Scope & Limitations

ARCHIVE / 01 is designed as a **curated product catalog**, not a full e-commerce marketplace.

The platform focuses on product discovery, product presentation, and direct communication between visitors and the seller.

### Included Features

- Public product catalog.
- Product categories and filtering.
- Product detail pages.
- Product prices, sizes, colors, and stock information.
- WhatsApp Click-to-Chat.
- Administrator authentication.
- Product and category management.

### Outside the Project Scope

- Customer registration and accounts.
- Shopping cart and wishlist.
- Automated checkout.
- Online payment processing.
- Automated order management.
- Customer reviews and ratings.

Purchases and further communication are handled directly through WhatsApp rather than through an integrated checkout system.

## 09. Project Origin & Development Journey

ARCHIVE / 01 began in **September 2026** as an effort to create a curated digital catalog for preloved and vintage clothing.

The idea was to present secondhand fashion through a more considered and editorial experience, giving existing clothing pieces a fresh digital presentation.

What started as a concept gradually developed into an integrated platform consisting of a Customer storefront, an Admin dashboard, and a Backend API.

The development journey involved several stages:

- **Concept & Planning** — Establishing the project's direction, purpose, and functional scope.
- **Interface Design** — Exploring the visual identity and editorial browsing experience.
- **Database Development** — Designing the data structure for products, categories, and administration.
- **Implementation** — Developing the Customer, Admin, and Backend applications.
- **Integration** — Connecting the applications, database, and image storage.
- **Deployment** — Bringing the integrated platform online through cloud services.

ARCHIVE / 01 represents not only the finished platform, but also the learning process, experimentation, and decisions made throughout its development.

## 10. Credits & Acknowledgements

# A LITTLE THANK YOU

*THE PEOPLE & LITTLE THINGS BEHIND ARCHIVE / 01*

### OLIV — Creator & Developer

The person behind the idea, design direction, decisions, and development of ARCHIVE / 01.

### Kopi Kenangan — The Coffee Companion

For the coffee breaks and familiar cups that accompanied the development journey.

### Marlboro Black — The Late-Night Companion

A personal acknowledgement of the familiar companion during long development sessions.

*And to everyone and everything that made this journey possible, thank you.*

## 11. Project Information

| Detail | Information |
|---|---|
| Project Name | ARCHIVE / 01 |
| Category | Web Development |
| Project Type | Preloved & Vintage Clothing Catalog |
| Development | Oliv |
| GitHub Repository | [archive01-platform](https://github.com/Olivernoeru/archive01-platform) |
| Customer Website | [ARCHIVE / 01](https://archive-01-xi.vercel.app/) |

---

<p align="center">
  <strong>ARCHIVE / 01</strong>
  <br />
  <em>Walau Bekas Terasa Seperti Brand New.</em>
</p>