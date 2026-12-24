# VANTAGE X COMMUNITY
## Backend Integration Contract

**Project:** VANTAGE X GROUP LTD  
**Module:** VANTAGE X Community  
**Status:** Frontend development — backend integration pending

---

## 1. PURPOSE

This document defines the technical requirements for connecting VANTAGE X Community to the shared Supabase backend, the main VANTAGE X website, and the VANTAGE X Super Admin Centre.

All integrations must use consistent authentication, database structures, permissions, and security policies.

## 2. PLATFORM ACCESS

### Public visitors
Visitors without accounts may:
- Browse publicly available posts.
- View public member profiles.
- Watch publicly available videos.
- Search public community content.

They must not be able to:
- Like or react to posts.
- Comment on posts.
- Follow members.
- Publish content.
- Upload media.
- Send private messages.
- Save or bookmark posts.

### Authenticated members

Registered and authenticated members may:
- Create and manage their profiles.
- Publish text, image, and video posts.
- Like and react to posts.
- Comment and reply.
- Follow and unfollow members.
- Save posts.
- Report inappropriate content.
- Manage their own content.

All permissions must be enforced by the backend, not just JavaScript.

## 3. SUPABASE INTEGRATION

The Community should use the approved shared VANTAGE X Supabase project.

Required services:

- Supabase Authentication.
- PostgreSQL database.
- Row Level Security (RLS).
- Supabase Storage.
- Database functions where necessary.
- Realtime subscriptions where appropriate.

The Community must not create a separate authentication system without approval.

## 4. DATABASE REQUIREMENTS

The following entities are required. Final table names and relationships must be agreed upon before implementation.

### Profiles
- User ID.
- Username.
- Display name.
- Profile photo.
- Biography.
- Account creation date.
- Account status.

### Posts
- Post ID.
- Author ID.
- Caption or text.
- Media references.
- Post type.
- Visibility.
- Creation date.
- Moderation status.

### Comments
- Comment ID.
- Post ID.
- Author ID.
- Comment text.
- Parent comment ID, where applicable.
- Creation date.

### Reactions
- Reaction ID.
- Post ID.
- User ID.
- Reaction type.
- Creation date.

### Follows
- Follower ID.
- Following ID.
- Creation date.

### Saved Posts
- User ID.
- Post ID.
- Creation date.

### Reports
- Report ID.
- Reporting user.
- Reported content.
- Reason.
- Review status.
- Review date.

These are requirements, not confirmation that the tables already exist.

## 5. SECURITY REQUIREMENTS

Security must be implemented before public production launch.

- Enable RLS on all user-related tables.
- Public users may only read approved public content.
- Members may only modify their own profiles and content, subject to moderation rules.
- Users must not impersonate other members.
- Restrict administrative operations to authorised administrators.
- Never expose Supabase service-role keys in frontend files.
- Validate user input on the server.
- Apply reasonable rate limits to prevent spam and abuse.
- Protect private information from public queries.

The frontend must never be treated as the security boundary.

## 6. MEDIA UPLOADS

Image and video uploads must:

- Require authentication.
- Validate file type and size.
- Use approved storage buckets.
- Restrict upload permissions.
- Prevent unauthorised file deletion.
- Use safe media URLs.
- Apply moderation and reporting procedures.

Storage limits and accepted file formats must be agreed upon before implementation.

## 7. SUPER ADMIN INTEGRATION

The Community must eventually support authorised administration through:

https://vantage-x-super-admin.vercel.app/

The authorised administration system should support:

- Member management.
- Post management.
- Comment moderation.
- Report review.
- Content removal.
- Account suspension.
- Account restriction.
- Community statistics.
- Administrative activity logs.

Administrative permissions must be verified server-side.

The Community must not grant administrator access based solely on a browser-side role value.

## 8. MAIN WEBSITE INTEGRATION

The Community must connect to the official VANTAGE X website.

Integration requirements:

- Consistent branding.
- Consistent authentication where supported.
- Clear navigation between the website and Community.
- Consistent member identity.
- Secure session handling.
- No unnecessary duplicate user accounts.

Main website:
https://abubakaraliyudanfulani.github.io/vantage-x-website-investor.html/

## 9. CONFIGURATION

Configuration must be centralised and consistent across the application.

Required values include:

- Supabase project URL.
- Supabase publishable key.
- Main website URL.
- Super Admin URL.

Only public configuration values may be included in frontend JavaScript.

Never include:
- Service-role keys.
- Database passwords.
- Private API secrets.
- Administrator credentials.

The existing example configuration and JavaScript client initialisation must be reconciled before live integration.

## 10. MODERATION AND CONTENT GOVERNANCE

The platform should support:

- Reporting inappropriate content.
- Reviewing reported posts and comments.
- Removing content that violates platform rules.
- Restricting abusive accounts.
- Recording moderation actions.
- Providing an appeal process where appropriate.

Content moderation decisions must be recorded and restricted to authorised personnel.

## 11. INTEGRATION TESTING

Before production launch, verify:

1. Public visitors can browse permitted content.
2. Unauthenticated users cannot perform member-only actions.
3. Registration works correctly.
4. Sign-in and sign-out work correctly.
5. Members can create and manage permitted posts.
6. Members cannot modify another user's private content.
7. Media uploads respect storage restrictions.
8. RLS policies prevent unauthorised access.
9. Administrative permissions work correctly.
10. The Community and main website use the approved authentication arrangement.
11. Mobile and desktop layouts work correctly.
12. Errors and failed requests are handled safely.

## 12. CURRENT IMPLEMENTATION STATUS

The current Community frontend contains a demonstration feed and basic interface interactions.

The following are not yet confirmed as implemented:

- Live Supabase authentication.
- Database-backed posts.
- Real-time comments and reactions.
- Member registration and profiles.
- Media uploads.
- Following system.
- Production moderation tools.
- Live Super Admin integration.
- Shared authentication with the main website.

These features must be implemented and tested before being described as operational.

---

**Document owner:** VANTAGE X GROUP LTD  
**Project:** VANTAGE X Community  
**Document type:** Backend Integration Contract
