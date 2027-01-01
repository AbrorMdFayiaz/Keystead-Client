# Keystead — Client

Keystead is a property rental and booking platform that helps tenants discover rental homes, submit reservation requests, and manage their bookings. Property owners can manage listings and booking requests, while administrators moderate platform activity.

This repository contains the **Next.js web application**, including its Better Auth integration and the user interface for the platform.

## Project links

| Resource | Link |
|---|---|
| Live application | [https://keystead-client.vercel.app](https://keystead-client.vercel.app) |
| Client repository | [AbrorMdFayiaz/Keystead-Client](https://github.com/AbrorMdFayiaz/Keystead-Client) |
| Backend repository | [AbrorMdFayiaz/keystead-server](https://github.com/AbrorMdFayiaz/keystead-server) |
| Backend API | [https://keystead-server.vercel.app](https://keystead-server.vercel.app) |

## Features

### Public property discovery

- Landing page with featured approved properties and customer reviews.
- Property search by location, property type, and minimum/maximum rent.
- All Properties page with backend-powered filtering, price sorting, and pagination.
- Property details are available to authenticated users.

### Authentication and access control

- Email-and-password registration and sign-in through [Better Auth](https://www.better-auth.com/).
- Google sign-in.
- New accounts receive the `tenant` role by default; users cannot select a privileged role during registration.
- Session-aware route protection for dashboard, property-detail, and payment routes.
- JWT retrieval from Better Auth and bearer-token authentication when calling the Express API.

### Tenant features

- View property details.
- Save and remove favorite properties.
- Start a reservation by submitting move-in details.
- Pay the reservation amount through Stripe Checkout.
- View personal bookings and their booking/payment statuses.
- Submit property reviews and ratings.
- Manage profile information.

### Owner features

- View an owner dashboard with property, booking, and earnings summaries.
- Review monthly earnings data.
- Create, update, and delete property listings.
- View booking requests and approve or reject them.

### Administrator features

- View and manage user accounts and roles.
- Review, approve, or reject property listings.
- Update or remove property listings.
- Monitor bookings and payment transactions.

## Technology stack

| Area | Technologies |
|---|---|
| Framework | Next.js 16.5.3 (App Router) |
| UI library | React 19.3.1, React DOM 19.3.1 |
| Styling | Tailwind CSS 4.3.3, DaisyUI 5.8.3 |
| Animation | Framer Motion 15 |
| Charts | Recharts 3 |
| Authentication | Better Auth 1.7, Better Auth JWT client plugin |
| Database access | MongoDB Node.js driver 7 |
| JWT utilities | `jose` 6 |
| Deployment integration | `@vercel/functions` |
| Code quality | ESLint 10, `eslint-config-next` |

The versions above reflect the dependency declarations currently listed in `package.json`. The lockfile should be used for reproducible installs.

## Getting started

### Prerequisites

- Node.js compatible with the installed Next.js version.
- npm.
- A MongoDB database/cluster.
- Google OAuth credentials if Google sign-in is required.
- The Keystead Express API running locally or available at its deployed URL.

### 1. Clone the repository

```bash
git clone https://github.com/AbrorMdFayiaz/Keystead-Client.git
cd Keystead-Client
```

### 2. Install dependencies

```bash
npm install
```

### 3. Configure environment variables

Create a `.env.local` file in the project root:

```dotenv
# Express API base URL. Do not add a trailing slash.
NEXT_PUBLIC_API_URL=http://localhost:5001

# MongoDB connection used by Better Auth
MONGODB_URI=mongodb+srv://<username>:<password>@<cluster-host>/<database>?retryWrites=true&w=majority
DB_NAME=keystead

# Better Auth secret — use a long, random value and keep it private.
BETTER_AUTH_SECRET=<your-long-random-secret>

# Google OAuth credentials
GOOGLE_CLIENT_ID=<your-google-oauth-client-id>
GOOGLE_CLIENT_SECRET=<your-google-oauth-client-secret>
```

Replace the example values with your own credentials. `MONGODB_URI`, `BETTER_AUTH_SECRET`, and `GOOGLE_CLIENT_SECRET` are server-side secrets: **do not rename them with a `NEXT_PUBLIC_` prefix and do not commit them to Git**.

For Google sign-in, configure the OAuth client for the local and production application origins and the Better Auth callback URL used by the application.

### 4. Start the development server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

### 5. Run production checks

Create an optimized production build:

```bash
npm run build
```

Run ESLint:

```bash
npm run lint
```

Start the production build locally after building:

```bash
npm run start
```

## Connecting the client to the API

The client communicates with the Express API using `NEXT_PUBLIC_API_URL`. Its API helper obtains a JWT from Better Auth and sends it with protected requests in the HTTP `Authorization` header:

```http
Authorization: Bearer <jwt>
```

Better Auth is hosted by this Next.js application under `/api/auth/*`. The Express API verifies JWTs using the public keys exposed by the client application at `/api/auth/jwks`.

For local development, use these matching origins:

| Setting | Value |
|---|---|
| Client URL | `http://localhost:3000` |
| `NEXT_PUBLIC_API_URL` | `http://localhost:5001` |
| Backend `CLIENT_URL` | `http://localhost:3000` |

For the current production deployment:

| Setting | Value |
|---|---|
| Client URL | `https://keystead-client.vercel.app` |
| `NEXT_PUBLIC_API_URL` | `https://keystead-server.vercel.app` |
| Backend `CLIENT_URL` | `https://keystead-client.vercel.app` |

The backend's `CLIENT_URL` must be the **client application's origin**, not the API origin. It is used for CORS, JWT issuer/audience validation, and retrieving the Better Auth JWKS. Keep it consistent with the origin used by the client and do not append a trailing slash.

## Deployment

The client is deployed on Vercel. To deploy another instance:

1. Import this repository into Vercel.
2. Select the repository root as the project root and use the Next.js framework preset.
3. Add the environment variables listed above in the Vercel project settings.
4. Set `NEXT_PUBLIC_API_URL` to the deployed Express API origin.
5. Set the MongoDB and Google OAuth credentials, and configure the OAuth client for the deployed domain.
6. Set a stable, private `BETTER_AUTH_SECRET` for the deployment, then deploy or redeploy the application.

The backend must use the same client origin in its `CLIENT_URL` environment variable so that JWT verification and CORS work correctly.

## NPM scripts

| Command | Description |
|---|---|
| `npm run dev` | Start the Next.js development server. |
| `npm run build` | Build the application for production. |
| `npm run start` | Start the production build. |
| `npm run lint` | Run ESLint. |

## Related project

For API implementation, database operations, authorization middleware, and Stripe Checkout handling, see the [Keystead Server repository](https://github.com/AbrorMdFayiaz/keystead-server).

---

**Note:** This repository contains the client application and its Better Auth server routes. The business API is maintained separately in the Keystead Server repository.
