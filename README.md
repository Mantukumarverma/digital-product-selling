# Digital Product Marketplace

A full-stack digital product selling platform where customers can discover, purchase, and securely download digital products, while sellers can publish products and manage their sales.

Built as a learning and portfolio project around the MERN stack, TypeScript, Redis, microservices, payment integration, and AWS deployment.

> **Project status:** Update this section to reflect the actual implementation. The architecture and setup below are a documentation baseline; verify service names, commands, API routes, and environment variables against the source code before deployment.

## Contents

- [Overview](#overview)
- [Core features](#core-features)
- [Technology stack](#technology-stack)
- [Architecture](#architecture)
- [User roles](#user-roles)
- [Getting started](#getting-started)
- [Environment configuration](#environment-configuration)
- [Running the project](#running-the-project)
- [API documentation](#api-documentation)
- [Security considerations](#security-considerations)
- [Testing](#testing)
- [Deployment](#deployment)
- [Suggested repository structure](#suggested-repository-structure)
- [Roadmap](#roadmap)
- [Acknowledgements](#acknowledgements)

## Overview

The platform supports a digital-commerce workflow:

1. Sellers register and create a storefront.
2. Sellers upload digital products and set product details and pricing.
3. Customers browse product listings and product pages.
4. Customers complete checkout through an integrated payment provider.
5. The backend verifies payment events and records the order.
6. Customers receive authorized access to download purchased files.
7. Sellers review their products, orders, and sales performance.

The system is intended to use independently deployable services, with Redis for selected caching or temporary data workloads and AWS for cloud infrastructure and file storage.

## Core features

### Customer experience
- Account registration, sign-in, and profile management.
- Browse, search, filter, and view digital products.
- Product details, pricing, and seller information.
- Checkout and payment status.
- Customer order history.
- Secure access to purchased downloads.

### Seller experience
- Seller onboarding and profile/storefront management.
- Create, edit, publish, and archive products.
- Upload and manage digital product files.
- View orders and sales summaries.
- Manage product pricing and listing details.

### Platform administration
- Role-based access control.
- User, seller, product, and order administration.
- Product moderation and listing status management.
- Operational logs and error monitoring.

### Platform engineering
- Type-safe application code with TypeScript.
- REST API boundaries between services.
- Redis caching where it improves measured workloads.
- Payment webhook handling and order-state management.
- Cloud object storage for digital files.
- Containerized development and deployment.

> Only list a feature as complete after confirming it exists and works in the current codebase.

## Technology stack

| Area | Technology |
|---|---|
| Frontend | React, TypeScript |
| UI components | shadcn/ui |
| Backend | Node.js, Express.js, TypeScript |
| Database | MongoDB |
| Cache / temporary data | Redis |
| Architecture | Microservices |
| API style | REST |
| Authentication | Authentication and authorization layer (confirm implementation) |
| Payments | Payment provider integration (confirm provider) |
| Cloud | AWS (confirm services used) |
| Deployment | Confirm Docker / CI/CD / hosting configuration |

## Architecture

The following is a **logical reference architecture**, not a verified diagram of the supplied source code. Adjust it to match the actual services and communication paths.

```mermaid
flowchart TB
    U[Customer / Seller / Admin] --> FE[React + TypeScript Frontend]
    FE --> GW[API Gateway / Backend Entry Point]

    GW --> AUTH[Identity / Auth Service]
    GW --> PRODUCT[Product Service]
    GW --> ORDER[Order Service]
    GW --> PAYMENT[Payment Service]
    GW --> SELLER[Seller Service]

    AUTH --> DB[(MongoDB)]
    PRODUCT --> DB
    ORDER --> DB
    SELLER --> DB
    PAYMENT --> DB

    PRODUCT --> REDIS[(Redis Cache)]
    GW --> STORAGE[AWS Object Storage]
    PAYMENT <-->|Provider webhook| PSP[Payment Provider]
    ORDER --> STORAGE
```

### Important design flows

**Product publishing**
1. Seller submits product metadata and a file.
2. Backend validates seller permissions and file metadata.
3. File is stored in private object storage.
4. Product metadata is persisted.
5. Product becomes visible according to its publication status.

**Purchase and download**
1. Customer initiates checkout.
2. Backend creates a pending order and payment session.
3. Payment provider processes the payment.
4. Backend verifies the provider webhook signature.
5. The payment and order are updated idempotently.
6. Download authorization checks ownership of the completed order.
7. Backend issues a short-lived download URL or streams the file.

## User roles

| Role | Typical permissions |
|---|---|
| Customer | Browse products, purchase, view own orders, download purchased products |
| Seller | Manage own storefront and products, view own sales |
| Admin | Moderate listings and manage platform operations |

Enforce permissions on the backend. Hiding a frontend button is not authorization.

## Getting started

### Prerequisites

Install the versions required by the repository. At minimum, this type of application commonly needs:

- Node.js (use the version specified in `.nvmrc`, `package.json`, or CI configuration).
- npm, pnpm, or Yarn (use the repository's lockfile to identify the package manager).
- MongoDB.
- Redis.
- Git.
- Payment-provider test credentials for checkout testing.
- AWS credentials only if the local setup uses AWS services.

### Clone the repository

```bash
git clone <YOUR_REPOSITORY_URL>
cd <YOUR_PROJECT_DIRECTORY>
```

### Install dependencies

Use the package manager that matches the lockfile:

```bash
# npm
npm install

# or pnpm
pnpm install

# or Yarn
yarn install
```

If the repository is a monorepo, install dependencies from the workspace root and follow its workspace scripts.

## Environment configuration

Create local environment files from the examples provided by the repository:

```bash
cp .env.example .env
```

For a multi-service repository, each service may have its own environment file. Check the source code and deployment configuration for the exact names.

The table below is a **planning checklist**, not a claim that these exact variable names are used by the code.

| Configuration | Purpose |
|---|---|
| `NODE_ENV` | Runtime environment |
| `PORT` | Service port |
| `MONGODB_URI` | MongoDB connection string |
| `REDIS_URL` | Redis connection string |
| `JWT_SECRET` | Token signing secret, if JWT is used |
| `PAYMENT_SECRET_KEY` | Payment provider secret key |
| `PAYMENT_WEBHOOK_SECRET` | Webhook signature verification |
| `AWS_REGION` | AWS region |
| `AWS_S3_BUCKET` | Private product-file bucket |
| `AWS_ACCESS_KEY_ID` | AWS access key, if static credentials are used |
| `AWS_SECRET_ACCESS_KEY` | AWS secret key, if static credentials are used |
| `CLIENT_URL` | Frontend origin used for CORS or redirects |

**Never commit real secrets.** Keep `.env` files out of Git, use least-privilege cloud credentials, and use a secrets manager for production.

## Running the project

The exact commands depend on the scripts defined in the repository's root and service-level `package.json` files.

Inspect available scripts:

```bash
npm run
```

Typical development commands might look like:

```bash
# Examples only — replace with scripts that actually exist.
npm run dev
npm run build
npm run test
```

If services run independently, start the database and Redis first, then start each backend service and the frontend using the commands documented in those services.

## API documentation

Document the actual routes from the source code here. The following is a suggested API surface, **not a list of verified implemented endpoints**.

| Domain | Example responsibility |
|---|---|
| Authentication | Register, sign in, sign out, refresh session |
| Users | Read and update the current user's profile |
| Sellers | Seller onboarding and storefront management |
| Products | Create, update, publish, search, and retrieve products |
| Orders | Create and retrieve customer orders |
| Payments | Start checkout and receive payment webhooks |
| Downloads | Authorize and issue access to purchased files |
| Admin | Moderate users, sellers, and product listings |

If Swagger / OpenAPI is configured, link the live or locally hosted API documentation here.

## Security considerations

Digital products require careful access control because the downloadable file is the asset being sold.

- Keep original product files in private storage; do not expose permanent public object URLs.
- Authorize every download against the authenticated user and a paid order.
- Use short-lived, scoped download links where appropriate.
- Verify payment webhook signatures using the raw request body as required by the provider.
- Make payment-event processing idempotent to prevent duplicate order fulfillment.
- Never trust a frontend payment-success redirect as proof of payment.
- Validate file type, size, and upload permissions on the server.
- Apply rate limits to authentication, checkout, and download endpoints.
- Validate and sanitize user input.
- Store passwords using a suitable password-hashing algorithm if managing passwords directly.
- Use HTTPS and secure cookie settings in production.
- Avoid logging credentials, tokens, payment secrets, or private download URLs.

## Testing

Add and document tests for:

- Authentication and role permissions.
- Seller ownership of products.
- Product validation and upload limits.
- Checkout creation and payment failure.
- Valid, invalid, and duplicate payment webhooks.
- Order state transitions.
- Unauthorized and expired download attempts.
- Redis unavailable / cache-miss behavior.
- Service-to-service failure handling.

Example commands (confirm the actual scripts):

```bash
npm run test
npm run test:e2e
npm run lint
npm run build
```

## Deployment

A production deployment checklist:

1. Provision the required MongoDB and Redis services.
2. Build and deploy each backend service and the frontend.
3. Configure production environment variables through a secrets manager.
4. Configure a private AWS S3 bucket and narrowly scoped IAM permissions if S3 is used.
5. Configure payment-provider production credentials and webhook URLs.
6. Restrict CORS to approved frontend origins.
7. Enable HTTPS, application logging, metrics, and error monitoring.
8. Configure backups, retention, and recovery procedures.
9. Run database migrations or initialization steps if the project uses them.
10. Test a complete purchase and download flow before launch.

Document the actual AWS services, deployment topology, CI/CD workflow, and live URLs here once confirmed.

## Suggested repository structure

The actual source repository may use a different layout. Update this section after inspecting it.

```text
digital-product-marketplace/
├── apps/
│   └── web/                  # React frontend
├── services/
│   ├── auth-service/
│   ├── product-service/
│   ├── seller-service/
│   ├── order-service/
│   └── payment-service/
├── packages/
│   └── shared/               # Shared types and utilities
├── infrastructure/           # Deployment and cloud configuration
├── docs/                     # Architecture and API documentation
├── .env.example
├── .gitignore
└── README.md
```

## Roadmap

- [ ] Verify and document the actual service architecture.
- [ ] Complete customer and seller authentication flows.
- [ ] Complete seller product publishing and file uploads.
- [ ] Implement product discovery and search.
- [ ] Complete checkout and verified payment webhooks.
- [ ] Enforce order-based download authorization.
- [ ] Add automated unit, integration, and end-to-end tests.
- [ ] Add structured logs, metrics, and error monitoring.
- [ ] Document and test production deployment.
- [ ] Add screenshots, demo URL, and API documentation.

## Acknowledgements

This project is based on the digital product marketplace concept described in the learning resource below.

- Source code: https://rzp.io/rzp/WdNGu9Q3
- Setup video: https://www.youtube.com/watch?v=y12VtVYKFtg

## Author

**Mantu Kumar Verma**

Full Stack Developer | React | TypeScript | Node.js | MongoDB

- GitHub: https://github.com/Mantukumarverma
- LinkedIn: https://www.linkedin.com/in/mantu-kumar-verma-672879222/
- Email: mantukumarverma2004@gmail.com

---

If you find this project useful, consider giving the repository a star.
