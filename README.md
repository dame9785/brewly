# Brewly ☕
 
A modern coffee shop e-commerce application built with **TanStack Start**, **React**, **TypeScript**, and **PostgreSQL**. Brewly is designed to provide a smooth shopping experience for discovering coffee products, exploring categories, and managing a shopping cart.

> Brewly is an ongoing project. Features and implementation may evolve as development continues.

## ✨ Features

- **Product catalogue** – Browse coffee products and view individual product details.
- **Product categories** – Explore products through category pages and category navigation.
- **Shopping cart** – Add products to the cart and manage cart contents.
- **Authentication** – Register, sign in, and use password reset functionality.
- **Admin area** – Manage the catalogue through administration routes, including category management.
- **Product data management** – Store product information such as price, stock, SKU, brand, weight, and images.
- **Responsive UI** – Layout and components built to work across desktop and mobile screen sizes.
- **Validated forms** – Zod is used for schema validation.
- **Image storage** – Product images can be uploaded using Vercel Blob.

## 🧰 Tech Stack

| Area | Technologies |
| --- | --- |
| Framework | TanStack Start |
| Routing | TanStack Router (file-based routing) |
| UI | React 19, TypeScript |
| Styling | Tailwind CSS v4 |
| Server state | TanStack Query |
| Client state | Zustand |
| Forms | TanStack Form |
| Validation | Zod |
| Database | PostgreSQL |
| ORM | Prisma |
| Authentication | Better Auth |
| File storage | Vercel Blob |
| Email | Resend |
| Icons | Lucide React |
| Notifications | Sonner |
| Code quality | ESLint, Prettier |
| Deployment | Vercel |

## 🚀 Getting Started

### Prerequisites

Make sure you have the following installed:

- [Node.js](https://nodejs.org/) (a current supported release)
- npm
- [PostgreSQL](https://www.postgresql.org/) database
- A package manager compatible with the project's lockfile

### 1. Clone the repository

```bash
git clone https://github.com/dame9785/brewly.git
cd brewly
```

### 2. Install dependencies

```bash
npm install
```

### 3. Configure environment variables

Create a `.env` file in the project root.

At minimum, configure your PostgreSQL connection:

```env
DATABASE_URL="postgresql://USER:PASSWORD@HOST:5432/DATABASE?schema=public"
```

The application also integrates with external services for image uploads and email delivery. Configure the relevant credentials when using those features:

- **Vercel Blob** – Blob read/write token for product image uploads.
- **Resend** – API key and a verified sender address for password reset emails.

Keep all credentials in environment variables. Never commit your real `.env` file or expose server secrets through variables prefixed with `VITE_`.

### 4. Set up the database

Apply the Prisma migrations:

```bash
npx prisma migrate dev
```

Generate the Prisma Client if needed:

```bash
npx prisma generate
```

To populate the database with the project seed data:

```bash
npx prisma db seed
```

### 5. Start the development server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## 📜 Available Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Starts the Vite development server on port 3000. |
| `npm run build` | Builds the application for production. |
| `npm run preview` | Previews the production build locally. |
| `npm run lint` | Runs ESLint. |
| `npm run format` | Formats files with Prettier and applies ESLint fixes. |
| `npm run check` | Checks formatting with Prettier. |
| `npm run generate-routes` | Runs the Vite build, including route generation. |

## 📁 Project Structure

The project uses TanStack Router's file-based routing approach.

```text
brewly/
├── prisma/
│   ├── migrations/          # Database migrations
│   ├── schema.prisma        # Database models
│   ├── seed.ts              # Seed data
│   └── upload-product-images.ts
├── public/                  # Static assets
├── src/
│   ├── components/
│   │   ├── admin/            # Admin UI components
│   │   ├── auth/             # Authentication components
│   │   ├── categories/       # Category components
│   │   ├── home/             # Homepage components
│   │   ├── layout/           # Shared layout components
│   │   ├── products/         # Product components
│   │   └── ui/               # Reusable UI components
│   ├── hooks/                # Custom React hooks
│   ├── integrations/         # External integrations
│   ├── lib/                  # Shared libraries and configuration
│   ├── routes/
│   │   ├── (auth)/           # Login, registration and password reset
│   │   ├── admin/            # Admin pages
│   │   ├── api/              # API routes
│   │   ├── products/         # Product detail routes
│   │   ├── cart.tsx          # Shopping cart page
│   │   └── index.tsx         # Homepage
│   ├── server/               # Server-side product and category logic
│   ├── stores/               # Zustand stores
│   ├── styles/               # Design tokens
│   ├── types/                # Shared TypeScript types
│   └── validations/          # Zod validation schemas
├── .env                      # Local environment variables (not committed)
├── prisma.config.ts
├── vite.config.ts
└── package.json
```

## 🗄️ Database

Brewly uses PostgreSQL with Prisma ORM.

The current Prisma schema includes these main models:

- **Category** – Product categories, including name, slug, description, image, and active state.
- **Product** – Product details such as name, slug, SKU, price, stock, brand, weight, and category relation.
- **User** – User accounts and role information.
- **Session** – Authentication sessions.
- **Account** – Authentication provider and credential data.
- **Verification** – Verification records used by the authentication system.

Database changes should be made in `prisma/schema.prisma` and applied through Prisma migrations.

## 🔐 Authentication & Roles

Authentication is handled by [Better Auth](https://www.better-auth.com/) using the Prisma adapter.

The application currently defines two user roles:

- `USER`
- `ADMIN`

Email and password authentication is enabled. Password reset emails are sent through Resend.

## 🎨 UI & Styling

The interface is built with Tailwind CSS v4 and a small set of central design tokens.

Theme values such as colors, typography, and border radii are maintained in:

`src/styles/tokens.css`

This makes it easier to keep the visual design consistent across components.

## ☁️ Deployment

The project is configured for deployment to [Vercel](https://vercel.com/).

A typical deployment process:

1. Push the repository to GitHub.
2. Import the repository into Vercel.
3. Configure the required environment variables in the Vercel project settings.
4. Ensure the production PostgreSQL database is reachable by the application.
5. Deploy the application.

Do not use development database credentials or local-only environment values in production.

## 🛣️ Roadmap

Brewly is actively being developed. Potential next steps include:

- Expanding product discovery, filtering, and sorting.
- Improving the checkout and order flow.
- Extending admin tools for product management.
- Adding order and customer management.
- Improving automated testing and deployment checks.

## 👨‍💻 Author

Created by [dame9785](https://github.com/dame9785).

---

Built with ☕ and a passion for development.
