# HackMate - Remaining Work (TODO)

The core app (auth, profiles, teammates list, schemas, seed data, and UI) is ready.
The items below are left to build later.

## 1. Posts API (`routes/posts.js`)
- [ ] `GET /api/posts` — list all team request posts
- [ ] `POST /api/posts` — create a new team request post (`authMiddleware` required; set `owner = req.user.id` and include owner in `members`)
- [ ] `GET /api/posts/:id` — view a single post with populated `owner` and `members` (without passwords)
- [ ] `PUT /api/posts/:id` — edit a post (only `owner` allowed)
- [ ] `DELETE /api/posts/:id` — delete a post (only `owner` allowed)
- [ ] `POST /api/posts/:id/join` — create a `JoinRequest` for a post (`authMiddleware` required; prevent duplicate requests and prevent owners from joining their own post)

## 2. Join Requests API (`routes/requests.js`)
- [ ] `GET /api/requests/received` — list join requests received on posts owned by the logged-in user
- [ ] `GET /api/requests/sent` — list join requests sent by the logged-in user
- [ ] `PUT /api/requests/:id` — allow post owner to set status to `accepted` or `rejected` (when `accepted`, add applicant to `post.members`)

## 3. Contact Details Visibility
- [ ] Only return teammate `email` / contact details after a `JoinRequest` between the two users has `status: 'accepted'` (or when they are in the same `post.members` array)

## 4. Frontend Pages
- [ ] Replace `public/posts.html` "Coming soon" page with:
  - List of open team request posts
  - Create Post form for logged-in users
  - Request to Join form calling `POST /api/posts/:id/join`
- [ ] Replace `public/dashboard.html` "Coming soon" page with:
  - **My Posts** section (edit/delete/close)
  - **Requests Received** section (Accept / Reject buttons)
  - **Requests Sent** section (pending / accepted / rejected status)
  - **Joined Teams** section (show accepted teammate contact details)
- [ ] Create small frontend JS files: `public/js/posts.js` and `public/js/dashboard.js`

## 5. Seed & Testing
- [ ] Optionally add sample posts to `seed.js`
- [ ] Test end-to-end: create post -> send join request -> accept request -> verify member added & contact details visible
