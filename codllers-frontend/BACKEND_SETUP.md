# Backend Setup Guide

This guide explains how to set up and configure the backend for the Codllers website.

## 📁 Project Structure

```
Codllers - Copy/
├── api/                    # Vercel Serverless Functions
│   ├── subscribe.js       # Email subscription endpoint
│   ├── join.js            # Join request endpoint
│   ├── events.js          # Events data endpoint
│   └── sponsors.js         # Sponsors data endpoint
├── src/
│   └── utils/
│       └── api.js         # Frontend API utility functions
└── vercel.json            # Vercel configuration
```

## 🚀 Quick Start

### 1. Local Development Setup

1. **Install dependencies** (if not already done):
   ```bash
   npm install
   ```

2. **Create environment file**:
   ```bash
   cp .env.example .env.local
   ```

3. **Configure environment variables** in `.env.local`:
   ```env
   VITE_API_BASE_URL=/api
   # Add your API keys here (see Configuration section)
   ```

4. **Run development server**:
   ```bash
   npm run dev
   ```

### 2. Vercel Deployment Setup

1. **Push your code to GitHub/GitLab/Bitbucket**

2. **Import project to Vercel**:
   - Go to [vercel.com](https://vercel.com)
   - Click "New Project"
   - Import your repository

3. **Configure Environment Variables** in Vercel Dashboard:
   - Go to Project Settings → Environment Variables
   - Add all variables from `.env.example`
   - Set them for Production, Preview, and Development environments

4. **Deploy**:
   - Vercel will automatically deploy on push
   - Or trigger manual deployment from dashboard

## ⚙️ Configuration

### Email Service Integration

Choose one of the following email service providers:

#### Option 1: Resend (Recommended)
1. Sign up at [resend.com](https://resend.com)
2. Get your API key
3. Add to environment variables:
   ```env
   RESEND_API_KEY=re_xxxxxxxxxxxxx
   ```
4. Update `api/subscribe.js` and `api/join.js` to use Resend API

#### Option 2: SendGrid
1. Sign up at [sendgrid.com](https://sendgrid.com)
2. Get your API key
3. Add to environment variables:
   ```env
   SENDGRID_API_KEY=SG.xxxxxxxxxxxxx
   ```
4. Update API files to use SendGrid

#### Option 3: Mailchimp
1. Sign up at [mailchimp.com](https://mailchimp.com)
2. Get your API key and List ID
3. Add to environment variables:
   ```env
   MAILCHIMP_API_KEY=xxxxxxxxxxxxx
   MAILCHIMP_LIST_ID=xxxxxxxxxxxxx
   ```
4. Update API files to use Mailchimp

### Database Integration (Optional)

For dynamic events and sponsors data, you can integrate a database:

#### Option 1: Vercel Postgres (Recommended)
1. In Vercel Dashboard, go to Storage → Create Database → Postgres
2. Get connection strings from Vercel
3. Add to environment variables:
   ```env
   POSTGRES_URL=postgres://...
   POSTGRES_PRISMA_URL=postgres://...
   POSTGRES_URL_NON_POOLING=postgres://...
   ```
4. Install Postgres client:
   ```bash
   npm install @vercel/postgres
   ```
5. Update `api/events.js` and `api/sponsors.js` to query database

#### Option 2: MongoDB
1. Create MongoDB Atlas account
2. Get connection string
3. Add to environment variables:
   ```env
   MONGODB_URI=mongodb+srv://...
   ```
4. Install MongoDB driver:
   ```bash
   npm install mongodb
   ```
5. Update API files to use MongoDB

#### Option 3: Supabase
1. Create Supabase project
2. Get connection details
3. Add to environment variables:
   ```env
   SUPABASE_URL=https://...
   SUPABASE_ANON_KEY=...
   ```
4. Install Supabase client:
   ```bash
   npm install @supabase/supabase-js
   ```
5. Update API files to use Supabase

## 📡 API Endpoints

### POST `/api/subscribe`
Subscribe to newsletter.

**Request Body:**
```json
{
  "email": "user@example.com"
}
```

**Response:**
```json
{
  "success": true,
  "message": "Successfully subscribed!"
}
```

### POST `/api/join`
Submit join request.

**Request Body:**
```json
{
  "name": "John Doe",
  "email": "john@example.com",
  "message": "I'd like to join...",
  "interest": "Web Development"
}
```

**Response:**
```json
{
  "success": true,
  "message": "Thank you for your interest! We'll get back to you soon."
}
```

### GET `/api/events`
Fetch upcoming events.

**Response:**
```json
{
  "success": true,
  "events": [
    {
      "id": 1,
      "title": "Event Name",
      "date": "2025-01-15",
      "desc": "Event description",
      "status": "upcoming",
      "location": "Location"
    }
  ]
}
```

### GET `/api/sponsors`
Fetch sponsors list.

**Response:**
```json
{
  "success": true,
  "sponsors": [
    {
      "id": 1,
      "name": "Sponsor Name",
      "logo": "/sponsors/logo.png",
      "website": "https://example.com",
      "tier": "gold",
      "description": "Sponsor description"
    }
  ]
}
```

## 🔧 Customization

### Adding New Endpoints

1. Create a new file in `api/` directory:
   ```javascript
   // api/new-endpoint.js
   export default async function handler(req, res) {
     if (req.method !== 'POST') {
       return res.status(405).json({ error: 'Method not allowed' })
     }
     
     // Your logic here
     return res.status(200).json({ success: true })
   }
   ```

2. Add utility function in `src/utils/api.js`:
   ```javascript
   export async function newEndpoint(data) {
     return apiRequest('/new-endpoint', {
       method: 'POST',
       body: data,
     })
   }
   ```

3. Use in your components:
   ```javascript
   import { newEndpoint } from '../utils/api'
   
   const handleSubmit = async () => {
     const result = await newEndpoint({ data: 'value' })
   }
   ```

### Error Handling

All API endpoints include error handling. The frontend automatically catches and displays errors. You can customize error messages in:
- API endpoints: `api/*.js`
- Frontend utilities: `src/utils/api.js`
- Components: Individual component files

## 🧪 Testing

### Test API Endpoints Locally

1. Start development server:
   ```bash
   npm run dev
   ```

2. Test endpoints using curl or Postman:
   ```bash
   # Test subscribe
   curl -X POST http://localhost:5173/api/subscribe \
     -H "Content-Type: application/json" \
     -d '{"email":"test@example.com"}'
   ```

### Test in Production

After deployment, test endpoints at:
- `https://your-domain.vercel.app/api/subscribe`
- `https://your-domain.vercel.app/api/join`
- `https://your-domain.vercel.app/api/events`
- `https://your-domain.vercel.app/api/sponsors`

## 🔒 Security Best Practices

1. **Environment Variables**: Never commit `.env` files. Use Vercel's environment variables for production.

2. **Input Validation**: All endpoints validate input. Add additional validation as needed.

3. **Rate Limiting**: Consider adding rate limiting for production:
   - Use Vercel's built-in rate limiting
   - Or implement custom rate limiting in API functions

4. **CORS**: Configure CORS if needed in `vercel.json`:
   ```json
   {
     "headers": [
       {
         "source": "/api/(.*)",
         "headers": [
           { "key": "Access-Control-Allow-Origin", "value": "*" }
         ]
       }
     ]
   }
   ```

## 📝 Next Steps

1. **Integrate Email Service**: Choose and configure an email service provider
2. **Set Up Database**: Add database for dynamic content (events, sponsors)
3. **Add Authentication**: If needed, add user authentication
4. **Monitor**: Set up error monitoring (e.g., Sentry, LogRocket)
5. **Analytics**: Add analytics tracking for API usage

## 🆘 Troubleshooting

### API endpoints return 404
- Ensure `api/` directory is in project root
- Check `vercel.json` configuration
- Verify deployment includes `api/` directory

### Environment variables not working
- Check variable names match exactly (case-sensitive)
- Ensure variables are set in Vercel dashboard
- Redeploy after adding new variables

### CORS errors
- Add CORS headers in `vercel.json` or API functions
- Check API base URL configuration

### Email not sending
- Verify API keys are correct
- Check email service provider dashboard for errors
- Review API function logs in Vercel dashboard

## 📚 Resources

- [Vercel Serverless Functions Docs](https://vercel.com/docs/functions)
- [Vercel Environment Variables](https://vercel.com/docs/concepts/projects/environment-variables)
- [Vercel Postgres Docs](https://vercel.com/docs/storage/vercel-postgres)

