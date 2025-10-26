# Feedback-Flow API Reference

Backend-only API for exit-intent feedback. All endpoints are listed here with request/response examples so you can build the frontend easily.

## Conventions
- Base URL: http://localhost:3000 (local) or your deployed domain
- Authentication: Bearer JWT for protected routes
- Error format: `{ "error": "message" }`
- Rate limits: Public feedback submission is rate-limited by IP and key
- Domain checks: Enforced in production unless `DOMAIN_CHECK_OFF=true`

Headers
- Protected routes: `Authorization: Bearer <token>`
- Public submit/questions/settings: `x-feedback-flow-key: <site_key or api_key>`

---

## Auth (Public)

### POST /api/auth/signup
Create an account.

Request
```json
{
  "email": "demo@feedback-flow.test",
  "password": "Password123!",
  "name": "Demo User"
}
```

Response
```json
{
  "token": "<JWT>",
  "user": {
    "id": "<uuid>",
    "email": "demo@feedback-flow.test",
    "name": "Demo User",
    "api_key": "<uuid>",
    "site_key": "<uuid>"
  }
}
```

Curl
```bash
curl -X POST http://localhost:3000/api/auth/signup \
  -H "Content-Type: application/json" \
  -d '{"email":"demo@feedback-flow.test","password":"Password123!","name":"Demo User"}'
```

### POST /api/auth/login
Login and get a JWT.

Request
```json
{ "email": "demo@feedback-flow.test", "password": "Password123!" }
```

Response: same shape as signup.

---

## Health (Public)

### GET /api/health
Response
```json
{ "status": "ok", "uptime": 12.345 }
```

---

## Embed System (Public)

### GET /embed/:site_key.js
Returns the loader JavaScript that preloads the iframe and detects exit intent.

Example include
```html
<script src="https://your-domain.com/embed/<SITE_KEY>.js"></script>
```

Notes
- In production, domain must be whitelisted unless `DOMAIN_CHECK_OFF=true`.
- In non-production, domain check is skipped.

### GET /embed-frame?key=:site_key
Serves the popup iframe HTML with your design, settings, and active questions.

Notes
- Loaded by the loader script into an overlay iframe
- Not typically called directly from the frontend app

---

## Public Content APIs (No JWT)

Headers for these: `x-feedback-flow-key: <site_key or api_key>`

### GET /api/public/questions
Returns active questions for the key owner.

Response
```json
[
  { "id": "<uuid>", "text": "What stopped you from completing your purchase?", "placeholder": "Optional details…", "type": "multiple" }
]
```

Curl
```bash
curl -H "x-feedback-flow-key: <SITE_OR_API_KEY>" \
  http://localhost:3000/api/public/questions
```

### GET /api/public/settings
Returns popup behavior settings used by the loader/popup.

Response
```json
{
  "close_button_enabled": false,
  "close_button_behavior": "simple",
  "close_button_delay": 5,
  "show_on_every_page_load": true
}
```

Curl
```bash
curl -H "x-feedback-flow-key: <SITE_OR_API_KEY>" \
  http://localhost:3000/api/public/settings
```

### POST /api/feedback
Submit feedback (public, rate-limited, domain-validated in production).

Headers
- `Content-Type: application/json`
- `x-feedback-flow-key: <SITE_OR_API_KEY>`

Request
```json
{
  "content": "Selected: Price is high, Confusing checkout\n\nComments: I couldn't find discount codes.",
  "page_url": "https://example.com/checkout",
  "selected_questions": ["Price is high", "Confusing checkout"]
}
```

Response
```json
{
  "id": "<uuid>",
  "user_id": "<uuid>",
  "content": "Selected: Price is high, Confusing checkout\n\nComments: I couldn't find discount codes.",
  "page_url": "https://example.com/checkout",
  "selected_questions": ["Price is high", "Confusing checkout"],
  "created_at": "2025-10-05T12:34:56.000Z"
}
```

Curl
```bash
curl -X POST http://localhost:3000/api/feedback \
  -H "Content-Type: application/json" \
  -H "x-feedback-flow-key: <SITE_OR_API_KEY>" \
  -d '{"content":"Selected: Price is high","page_url":"https://example.com/product","selected_questions":["Price is high"]}'
```

Notes
- Production domain checks can be disabled with `DOMAIN_CHECK_OFF=true`.

---

## Protected APIs (JWT)

All endpoints below require `Authorization: Bearer <token>`.

### GET /api/questions
List all questions (owned by the authenticated user).

Response
```json
[
  {
    "id": "<uuid>",
    "user_id": "<uuid>",
    "question_text": "What stopped you from completing your purchase?",
    "placeholder_text": "Tell us more…",
    "question_type": "multiple",
    "is_active": true,
    "created_at": "2025-10-05T00:00:00.000Z",
    "updated_at": "2025-10-05T00:00:00.000Z"
  }
]
```

### POST /api/questions
Create a question. Default `question_type` is `multiple`.

Request
```json
{
  "question_text": "Why are you leaving?",
  "placeholder_text": "Optional details",
  "question_type": "multiple"
}
```

Response: created question object.

### PUT /api/questions/:id
Update a question.

Request (any subset)
```json
{
  "question_text": "What stopped you today?",
  "placeholder_text": "Optional details",
  "question_type": "multiple",
  "is_active": true
}
```

Response: updated question object.

### DELETE /api/questions/:id
Response
```json
{ "success": true }
```

---

### GET /api/feedback
List submitted feedback (owned by the authenticated user).

Response
```json
[
  {
    "id": "<uuid>",
    "user_id": "<uuid>",
    "content": "Selected: Price is high",
    "page_url": "https://example.com/product",
    "selected_questions": ["Price is high"],
    "created_at": "2025-10-05T12:34:56.000Z"
  }
]
```

---

### GET /api/settings
Get popup behavior settings.

Response
```json
{
  "id": "<uuid>",
  "user_id": "<uuid>",
  "survey_question": "What stopped you from completing your purchase/signup today?",
  "placeholder_text": "Your feedback is valuable...",
  "close_button_enabled": false,
  "close_button_behavior": "simple",
  "close_button_delay": 5,
  "show_on_every_page_load": true,
  "updated_at": "2025-10-05T00:00:00.000Z"
}
```

### PUT /api/settings
Only fields provided are updated; others remain unchanged.

Request (any subset)
```json
{
  "survey_question": "What could we improve?",
  "placeholder_text": "Optional details",
  "close_button_enabled": true,
  "close_button_behavior": "delayed",
  "close_button_delay": 8,
  "show_on_every_page_load": false
}
```

Response: updated settings object.

---

### GET /api/domains
Returns whitelisted domains.

Response
```json
{ "domains": ["example.com", "www.example.com", "localhost:3000"] }
```

### PUT /api/domains
Update allowed domains.

Request
```json
{ "domains": ["example.com", "www.example.com", "localhost:3000"] }
```

Response
```json
{ "domains": ["example.com", "www.example.com", "localhost:3000"] }
```

Notes
- Accepted forms: exact domain, subdomain, or `localhost[:port]`
- In production, this gates the embed and public feedback submission

---

### POST /api/upload/logo
Upload a logo; returns a public URL (Supabase Storage).

Request
```json
{ "logoData": "data:image/png;base64,iVBORw0KGgo..." }
```

Response
```json
{ "url": "https://<supabase>/storage/v1/object/public/feedback-flow-logos/<user>/<uuid>.png" }
```

### DELETE /api/upload/logo
Delete a previously uploaded logo by public URL.

Request
```json
{ "logoUrl": "https://.../feedback-flow-logos/<user>/<file>.png" }
```

Response
```json
{ "success": true }
```

---

### GET /api/apikey
Fetch the current API key.

Response
```json
{ "api_key": "<uuid>" }
```

### POST /api/apikey/regenerate
Regenerate a new API key.

Response
```json
{ "api_key": "<uuid>", "message": "API key regenerated successfully. Update your website snippet with the new key." }
```

---

## Example frontend auth flow

1) Login → store token
```bash
TOKEN=$(curl -s -X POST http://localhost:3000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"demo@feedback-flow.test","password":"Password123!"}' | jq -r .token)
```

2) Create a question
```bash
curl -X POST http://localhost:3000/api/questions \
  -H "Authorization: Bearer $TOKEN" -H "Content-Type: application/json" \
  -d '{"question_text":"Why are you leaving?","placeholder_text":"Optional details"}'
```

3) Update settings
```bash
curl -X PUT http://localhost:3000/api/settings \
  -H "Authorization: Bearer $TOKEN" -H "Content-Type: application/json" \
  -d '{"close_button_enabled":true,"close_button_behavior":"delayed","close_button_delay":8,"show_on_every_page_load":false}'
```

4) Get API key
```bash
curl -H "Authorization: Bearer $TOKEN" http://localhost:3000/api/apikey
```

5) Use embed script
```html
<script src="https://your-domain.com/embed/<SITE_KEY>.js"></script>
```


