# Rwagh (رواق) Frontend

This repository contains the customer-facing web frontend for Rwagh, a Persian-language marketplace for buying and selling second-hand books. Readers can discover listings and sellers can publish books for sale; account, cart, invoice, payment, notification, and withdrawal workflows are backed by the separately hosted Rwagh API.

The repository is on the `develop` branch. It contains no backend service or database implementation, so API behavior and persistence are provided externally.

## Contents

- [Features](#features)
- [Technology stack](#technology-stack)
- [Architecture](#architecture)
- [Project structure](#project-structure)
- [Prerequisites](#prerequisites)
- [Setup and running](#setup-and-running)
- [Configuration](#configuration)
- [API integration](#api-integration)
- [Database](#database)
- [Testing and quality](#testing-and-quality)
- [Deployment](#deployment)
- [Security](#security)
- [Roadmap and status](#roadmap-and-status)
- [Contributing](#contributing)
- [License](#license)

## Features

The following user-facing workflows are implemented in the frontend. They rely on the external API for data and server-side decisions.

### Discover books and content

- **Home page:** Loads marketplace home data and presents popular categories, highlighted/newest books, editorial book introductions, and publication content where returned by the API.
- **Catalog and book details:** Browse book listings and open a listing with its images, book metadata (author, translator, publisher, page count, year, category, condition, and prices), seller information, and related books.
- **Search and filters:** Search listings and filter by category, province, and minimum/maximum price; results are paginated/infinite-loaded.
- **Seller listings:** Open a seller's public listing collection from a book detail view.
- **Articles:** Browse article entries and open individual articles, including rendered article content.
- **Informational pages:** About, contact, FAQ, and service rules/privacy pages are present in the route tree.

### Accounts and selling

- **OTP signup and login:** Signup requests a one-time password, verifies it, and login exchanges credentials with the API.
- **Session refresh and logout:** The header checks/refreshes the session using stored tokens and provides logout behavior.
- **Account dashboard:** View account information and access account-related features.
- **Create a book listing:** Submit book information and upload listing images; image cropping is provided in the posting flow.
- **Manage own listings:** View the user's books and their API-provided review statuses; update or remove a listing. Listing approval is performed by the backend.
- **Report a listing:** Submit a report from a book detail view.
- **Profile updates:** UI flows update account name, phone number, address, bank account/IBAN, or account-holder name through the account API.

### Purchase and account activity

- **Cart:** View paginated cart contents, remove items, and request invoice creation for the cart.
- **Book purchase actions:** Add or remove a listing from the cart; book owners get listing-management actions, while purchase actions follow the listing/invoice state.
- **Invoices:** Browse invoices, open invoice details, and use buyer/seller invoice actions exposed by the UI.
- **Payment result:** Display the payment result view and link to invoice details. Payment processing itself is handled by the external payment/API flow.
- **Withdrawals:** View withdrawal/account balance information, request a withdrawal, and update bank details.
- **Notifications:** View notifications, show unread count in the header, and mark notifications as read.

### Shared experience

- **Newsletter subscription:** Submit an email address from the footer form.
- **Responsive interface and navigation:** Shared header, category navigation, footer, loading/error/not-found states, dialogs, drawers, and toast feedback.
- **Persian localization support:** Persian text, bundled fonts, and Persian/English digit conversion helpers are included.
- **SEO metadata endpoints:** Next.js metadata, robots, and sitemap route implementations are present; sitemap article data comes from the API.

The repository also contains UI components for image cropping, pagination/infinite scrolling, carousels, and dark theme styling. These describe frontend implementation, not separate backend guarantees.

## Technology stack

| Category | Technology | Role |
|---|---|---|
| Frontend | Next.js 15, React 19, TypeScript | App Router pages, rendering, and UI |
| Styling/UI | Tailwind CSS 4, Radix UI, Material UI, Emotion | Styling and interface primitives |
| Client behavior | Axios, Formik, Yup, Swiper, Framer Motion | API calls, forms/validation, carousels, and animation |
| Backend | External Rwagh API | Authentication, catalog, account, cart, payment, notification, and other data operations |
| Database | Not present in this repository | The frontend does not define or connect directly to a database |
| Infrastructure | Dockerfile, Node.js | Containerized production build and runtime |
| Testing | No test framework or test files detected | No automated test command is configured |

## Architecture

This is a Next.js App Router frontend. Route components and shared UI render the marketplace experience. Client-side components issue HTTP requests with Axios or Fetch to the API base URL configured in source. Some routes fetch data during server rendering; authenticated browser requests attach a bearer access token read from local storage. The API is a separate deployment and owns server-side data and persistence.

```mermaid
flowchart LR
  Browser[Browser] --> Web[Next.js frontend]
  Web -->|HTTP / JSON; bearer token for authenticated calls| API[External Rwagh API]
  API --> Store[(API-managed persistence)]
```

The source does not establish the API's internal architecture or database technology. No background job or queue implementation is present in this frontend repository.

## Project structure

```text
src/
  app/                 App Router pages, layouts, and route-specific UI
    (root)/            Marketplace pages: catalog, book, cart, search, articles, etc.
    dashboard/         Account dashboard and user's books
    invoices/          Invoice list and detail pages
    login/ signup/     Authentication screens
    notification/      Notification page
    withdrawals/       Withdrawal screens
  components/          Shared layout, feature, and UI components
  context/             Application layout/context state
  hooks/               API request hooks
  const/config.ts      Remote API base URL
  types/               TypeScript data shapes
  assets/              Images, icons, and fonts
public/                Static public assets and metadata
Dockerfile             Build and run the Next.js app in a container
package.json           Scripts and dependency declarations
```

## Prerequisites

- Node.js 20 (the Dockerfile uses `node:20-alpine`).
- npm (the repository includes `package-lock.json`).
- Network access to the configured API, `https://api.rwagh.ir/api/v1`, for data-backed pages and workflows.
- Docker is optional and required only for the container workflow below.

## Setup and running

Clone and install dependencies:

```bash
git clone <repository-url>
cd Rwagh-Frontend
npm ci
```

Run the development server:

```bash
npm run dev
```

Then open http://localhost:3000. The API URL is currently fixed in `src/const/config.ts`; no environment-file setup is defined.

Build and run the production server locally:

```bash
npm run build
npm start
```

## Configuration

| Variable | Description | Required | Default |
|---|---|---|---|
| — | No environment variables are read by the application configuration found in this repository. | — | — |

The API base URL is a source constant, not an environment variable: `https://api.rwagh.ir/api/v1` in `src/const/config.ts`. Change it there to target another API deployment.

## API integration

The frontend's API base URL is `https://api.rwagh.ir/api/v1`. There is no OpenAPI/Swagger specification or backend route/controller source in this repository, so this README does not claim a complete API contract. The frontend calls API paths including:

| Method | Path | Frontend purpose |
|---|---|---|
| GET | `/bookcase/home/`, `/bookcase/books/` | Home data and book listings/search |
| GET | `/bookcase/books/{id}`, `/bookcase/books/{id}/related/` | Listing details and related books |
| POST / PATCH / DELETE | `/bookcase/books/`, `/bookcase/books/{id}/` | Create or update listings; delete listing requests |
| POST | `/auth/login/`, `/auth/signup/send-otp/`, `/auth/signup/verify-otp/`, `/auth/refresh/` | Login, OTP signup, and token refresh |
| GET / POST | `/cart/`, `/cart/add/`, `/cart/remove/`, `/cart/invoice/{id}/` | Cart and invoice initiation |
| GET | `/payment/invoices/`, `/payment/invoices/{id}/` | Invoice views |
| GET / PATCH | `/account/me/` | Read and update current account |
| GET / POST | `/account/withdrawals/` | Withdrawal workflow |
| GET / POST | `/notification/notifications/`, `/notification/mark-as-read/` | Notifications |
| GET | `/rwagh/articles`, `/rwagh/articles/{id}/` | Articles |
| POST | `/rwagh/newsletter/subscribe/` | Newsletter subscription |

Many account operations send `Authorization: Bearer <access-token>`. Request and response schemas are defined by the remote API and are not fully documented here.

## Database

No database schema, ORM, migrations, or database initialization scripts are present. The remote API owns persistence; its entities, relationships, and database engine cannot be verified from this repository.

## Testing and quality

No automated test files or test runner are configured. The package defines a lint script, `npm run lint`, invoking `next lint`; verify compatibility with the installed Next.js version if using it, as this legacy command may not be available in all Next.js 15 setups. No formatter script is declared.

## Deployment

The included Dockerfile builds and serves the production app on port 3000:

```bash
docker build -t rwagh-frontend .
docker run --rm -p 3000:3000 rwagh-frontend
```

The image uses Node 20 Alpine, installs dependencies with npm, runs `npm run build`, then starts with `npm start`. No Docker Compose file or deployment pipeline is included. Ensure the deployed frontend can reach the configured API; the base URL is currently compiled from source.

## Security

The frontend uses bearer access tokens for authenticated API calls and stores refresh tokens (and access tokens in application context) in browser local storage. This makes token handling part of the browser security boundary; the repository does not show HttpOnly-cookie handling. Authentication enforcement, authorization decisions, password/OTP verification, validation on the server, CORS policy, rate limiting, and secret storage are controlled by the external API and cannot be verified here. No frontend secret or API key is configured in the inspected source.

## Roadmap and status

- **Implemented:** The frontend workflows listed in [Features](#features), subject to remote API availability.
- **In progress:** No explicit in-progress status or roadmap was found in the repository.
- **Planned:** No maintained roadmap was found; no future work is asserted here.

## Contributing

Contributions should include a focused change and a clear description. Before opening a pull request, install dependencies and run the production build with `npm ci` and `npm run build`. Include reproduction steps for UI changes. No contribution policy or pull request template is currently present.

## License

No license file or license declaration was found. The project currently has no specified license.
