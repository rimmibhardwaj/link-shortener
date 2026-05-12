<!-- BEGIN:nextjs-agent-rules -->
# Next.js Application

This is a standard Next.js 16 application using the App Router with TypeScript and Tailwind CSS.
<!-- END:nextjs-agent-rules -->

<!-- BEGIN:app-auth-rules -->
# Authentication Rules

- All authentication in this app is handled exclusively by Clerk. No other authentication methods should be used.
- The `/dashboard` page is a protected route and requires the user to be logged in to access it.
- If a logged-in user attempts to access the homepage (`/`), they should be redirected to the `/dashboard` page.
<!-- END:app-auth-rules -->
