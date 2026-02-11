# NeetCode 250 - 30 Day Challenge Tracker

A web application to track your progress through the NeetCode 250 problems in 30 days.

## Features

- 📅 30-day structured study plan with daily schedules
- ✅ Track solved problems across all categories
- 📊 Analytics and progress visualization
- 🔔 Browser notifications for study reminders
- ⏱️ Built-in study timer
- 🔑 Session token for cross-device access
- 📤 Export/Import progress data
- 🌙 Dark mode UI

## Local Development

```bash
# Install dependencies
npm install

# Run the development server
npm run dev

# Open http://localhost:3000
```

## Deployment to Vercel with FREE Persistent Storage

### Step 1: Create JSONBin.io Account (FREE)

1. Go to [https://jsonbin.io](https://jsonbin.io) and sign up (free)
2. After login, go to **API Keys** in your dashboard
3. Copy your **Master Key** (looks like: `$2a$10$xxxxx...`)
4. Create a new bin:
   - Click "Create a Bin" or use API
   - Set initial content: `{"users": {}}`
   - Copy the **Bin ID** (looks like: `65f1234567890abc`)

### Step 2: Deploy to Vercel

```bash
# Install Vercel CLI
npm install -g vercel

# Initialize git repository
git init
git add .
git commit -m "Initial commit"

# Deploy
vercel
```

### Step 3: Configure Environment Variables

In Vercel dashboard:
1. Go to your project → Settings → Environment Variables
2. Add these variables:
   - `JSONBIN_API_KEY` = Your JSONBin Master Key
   - `JSONBIN_BIN_ID` = Your Bin ID
3. Redeploy: `vercel --prod`

**That's it!** Your data is now persistent and FREE!

## Free Tier Limits

| Service | Free Tier |
|---------|-----------|
| **JSONBin.io** | 10,000 requests/month, unlimited storage |
| **Vercel** | 100GB bandwidth, unlimited deployments |

For a single user tracking ~250 problems, this is more than enough.

## How to Use

### Accessing from Multiple Devices

**Option 1: With JSONBin configured** (recommended)
- Your progress syncs automatically across all devices
- Just use the same session token

**Option 2: Using Session Token**
1. Go to Settings → Copy your session token
2. On another device, paste in "Load Progress" field
3. Click "Load Progress" button

### Study Schedule

The app follows a structured 30-day plan:
- **Mon-Tue (WFH)**: Heavy study days (7-8 problems)
- **Wed-Thu (Office)**: Moderate days (5 problems)
- **Friday**: Light day (3-4 problems)
- **Saturday**: Heavy grind day (8-10 problems)
- **Sunday**: Revision day (no new problems)

## Project Structure

```
├── api/
│   └── index.js          # Express server with API routes
├── public/
│   ├── index.html        # Main HTML file
│   ├── app.js            # Frontend JavaScript
│   ├── data.js           # Problems data (250 problems)
│   └── styles.css        # Styles
├── package.json
├── vercel.json           # Vercel configuration
└── README.md
```

## Environment Variables

| Variable | Description | Required |
|----------|-------------|----------|
| `JSONBIN_API_KEY` | Your JSONBin.io Master Key | For persistence |
| `JSONBIN_BIN_ID` | Your JSONBin.io Bin ID | For persistence |

## Quick Setup Commands

```bash
# Clone and install
git clone <your-repo>
cd neetcode-250-tracker
npm install

# Local development
npm run dev

# Deploy to Vercel
vercel

# Production deploy with env vars
vercel --prod
```

## License

MIT