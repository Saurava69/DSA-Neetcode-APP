require('dotenv').config({ path: require('path').join(__dirname, '../.env') });

const express = require('express');
const cors = require('cors');
const path = require('path');

const app = express();

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname, '../public')));

// Single-user storage via JSONBin.io (FREE)
const JSONBIN_API_KEY = process.env.JSONBIN_API_KEY || '';
const JSONBIN_BIN_ID = process.env.JSONBIN_BIN_ID || '';

// In-memory cache
let userData = null;

// Default user data structure
function getDefaultUserData() {
    return {
        progress: {
            solvedProblems: [],
            dayNotes: {},
            startDate: null,
            streak: 0,
            lastActiveDate: null,
            failedProblems: [],
            timeSpent: {}
        },
        settings: {
            morningReminder: '07:00',
            lunchReminder: '12:30',
            eveningReminder: '19:00',
            notificationsEnabled: false
        },
        updatedAt: new Date().toISOString()
    };
}

// Load from JSONBin
async function loadData() {
    if (!JSONBIN_API_KEY || !JSONBIN_BIN_ID) {
        console.log('JSONBin not configured');
        if (!userData) userData = getDefaultUserData();
        return userData;
    }
    
    try {
        const response = await fetch(`https://api.jsonbin.io/v3/b/${JSONBIN_BIN_ID}/latest`, {
            headers: {
                'X-Master-Key': JSONBIN_API_KEY
            }
        });
        
        if (response.ok) {
            const data = await response.json();
            userData = data.record || getDefaultUserData();
            console.log('Data loaded from JSONBin');
        }
    } catch (error) {
        console.error('Error loading from JSONBin:', error.message);
        if (!userData) userData = getDefaultUserData();
    }
    
    return userData;
}

// Save to JSONBin
async function saveData() {
    if (!JSONBIN_API_KEY || !JSONBIN_BIN_ID || !userData) return;
    
    userData.updatedAt = new Date().toISOString();
    
    try {
        const response = await fetch(`https://api.jsonbin.io/v3/b/${JSONBIN_BIN_ID}`, {
            method: 'PUT',
            headers: {
                'Content-Type': 'application/json',
                'X-Master-Key': JSONBIN_API_KEY
            },
            body: JSON.stringify(userData)
        });
        
        if (response.ok) {
            console.log('Data saved to JSONBin');
        }
    } catch (error) {
        console.error('Error saving to JSONBin:', error.message);
    }
}

// Initialize
loadData();

// API Routes

// Get all data
app.get('/api/data', async (req, res) => {
    const data = await loadData();
    res.json({
        success: true,
        data: data
    });
});

// Toggle problem solved status
app.post('/api/toggle-problem', async (req, res) => {
    const { problemId } = req.body;
    
    await loadData();
    
    // Ensure userData is initialized
    if (!userData) {
        userData = getDefaultUserData();
    }
    if (!userData.progress) {
        userData.progress = getDefaultUserData().progress;
    }
    if (!userData.progress.solvedProblems) {
        userData.progress.solvedProblems = [];
    }
    
    const solvedProblems = userData.progress.solvedProblems;
    const index = solvedProblems.indexOf(problemId);
    
    if (index > -1) {
        solvedProblems.splice(index, 1);
    } else {
        solvedProblems.push(problemId);
        // Update streak
        const today = new Date().toDateString();
        const lastActive = userData.progress.lastActiveDate;
        
        if (lastActive !== today) {
            const yesterday = new Date();
            yesterday.setDate(yesterday.getDate() - 1);
            
            if (lastActive === yesterday.toDateString()) {
                userData.progress.streak++;
            } else {
                userData.progress.streak = 1;
            }
            userData.progress.lastActiveDate = today;
        }
    }
    
    await saveData();
    
    res.json({
        success: true,
        solved: index === -1,
        data: userData
    });
});

// Update settings
app.put('/api/settings', async (req, res) => {
    const { settings } = req.body;
    
    await loadData();
    userData.settings = { ...userData.settings, ...settings };
    await saveData();
    
    res.json({
        success: true,
        data: userData
    });
});

// Save day notes
app.put('/api/notes/:day', async (req, res) => {
    const { day } = req.params;
    const { notes } = req.body;
    
    await loadData();
    userData.progress.dayNotes[day] = notes;
    await saveData();
    
    res.json({
        success: true,
        data: userData
    });
});

// Set start date
app.put('/api/start-date', async (req, res) => {
    const { startDate } = req.body;
    
    await loadData();
    userData.progress.startDate = startDate;
    await saveData();
    
    res.json({
        success: true,
        data: userData
    });
});

// Import data
app.post('/api/import', async (req, res) => {
    const { progress, settings } = req.body;
    
    await loadData();
    if (progress) userData.progress = progress;
    if (settings) userData.settings = settings;
    await saveData();
    
    res.json({
        success: true,
        data: userData
    });
});

// Reset progress
app.delete('/api/progress', async (req, res) => {
    userData = getDefaultUserData();
    await saveData();
    
    res.json({
        success: true,
        data: userData
    });
});

// Export data
app.get('/api/export', async (req, res) => {
    const data = await loadData();
    res.json({
        success: true,
        data: data,
        exportDate: new Date().toISOString()
    });
});

// Health check
app.get('/api/health', async (req, res) => {
    res.json({
        success: true,
        message: 'NeetCode 250 Tracker API is running',
        storageConfigured: !!(JSONBIN_API_KEY && JSONBIN_BIN_ID),
        lastUpdated: userData?.updatedAt
    });
});

// Serve index.html for all other routes
app.get('*', (req, res) => {
    res.sendFile(path.join(__dirname, '../public/index.html'));
});

// Start server
const PORT = process.env.PORT || 3000;
if (process.env.NODE_ENV !== 'production') {
    app.listen(PORT, () => {
        console.log(`Server running on http://localhost:${PORT}`);
        console.log(`JSONBin storage: ${JSONBIN_API_KEY ? 'Configured' : 'Not configured'}`);
    });
}

module.exports = app;