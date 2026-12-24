VANTAGE X Community

VANTAGE X Community is the social platform of VANTAGE X GROUP LTD, designed to connect members, encourage discussions, and provide a space for sharing ideas, images, videos, and other content.

Project Structure

vantage-x-community/
│
├── index.html
├── README.md
│
├── assets/
│   ├── css/
│   │   └── community.css
│   │
│   ├── js/
│   │   ├── community.js
│   │   └── config.example.js
│   │
│   └── images/
│
└── database/
    └── INTEGRATION_CONTRACT.md

Core Features

- Public access to view community posts.
- Member registration and sign-in.
- Social feed for text, images, and videos.
- Member profiles.
- Likes, reactions, comments, and follows.
- Search and content discovery.
- Responsive desktop and mobile interface.
- Future connection to the VANTAGE X Super Admin Centre.

Access Rules

Visitors

- Can browse public posts and profiles.
- Must create an account or sign in before interacting.

Registered Members

- Can publish content.
- Can like and react to posts.
- Can comment and follow other members.
- Can manage their profiles.

Technology

- HTML5
- CSS3
- JavaScript
- Supabase (planned backend integration)

Main Website

https://abubakaraliyudanfulani.github.io/vantage-x-website-investor.html/

Super Admin Centre

https://vantage-x-super-admin.vercel.app/

Development Status

The current project contains the initial frontend structure and demonstration interface.

The following require implementation and testing before production:

- Supabase authentication.
- Database connection and feed loading.
- Post creation and media uploads.
- Persistent likes, reactions, comments, and follows.
- Member profile management.
- Content moderation.
- Secure Super Admin integration.

Security

- Never expose Supabase service-role keys in frontend files.
- Enforce permissions through backend policies.
- Verify administrator privileges on the server.
- Validate uploaded files and user-generated content.

Project Ownership

VANTAGE X GROUP LTD

Building connections. Creating opportunities. Developing the future.
