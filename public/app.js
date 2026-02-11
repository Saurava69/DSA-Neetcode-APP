// NeetCode 250 - 35 Day Challenge Application
// Single-user mode - data syncs across all devices automatically

const API_BASE = '/api';

class NeetCodeTracker {
    constructor() {
        this.progress = null;
        this.settings = null;
        this.timerInterval = null;
        this.timerSeconds = 0;
        this.timerRunning = false;
        
        this.init();
    }

    // Initialize the application
    async init() {
        await this.loadData();
        this.renderCalendar();
        this.renderProblemsList();
        this.renderAnalytics();
        this.updateStats();
        this.setupEventListeners();
        this.setupNotifications();
        this.renderTodaySchedule();
        this.populateCategoryFilter();
        this.checkAndShowReminders();
    }

    // Load data from server
    async loadData() {
        try {
            this.setSyncStatus('syncing');
            
            const response = await fetch(`${API_BASE}/data`);
            const data = await response.json();
            
            if (data.success) {
                this.progress = data.data.progress;
                this.settings = data.data.settings;
                this.setSyncStatus('synced');
            } else {
                throw new Error('Failed to load data');
            }
        } catch (error) {
            console.error('Load error:', error);
            this.setSyncStatus('error');
            this.loadFromLocalStorage();
        }
    }

    // Fallback to localStorage
    loadFromLocalStorage() {
        const savedProgress = localStorage.getItem('neetcode250_progress');
        const savedSettings = localStorage.getItem('neetcode250_settings');
        
        this.progress = savedProgress ? JSON.parse(savedProgress) : {
            solvedProblems: [],
            dayNotes: {},
            startDate: null,
            streak: 0,
            lastActiveDate: null,
            failedProblems: [],
            timeSpent: {}
        };
        
        this.settings = savedSettings ? JSON.parse(savedSettings) : {
            morningReminder: '07:00',
            lunchReminder: '12:30',
            eveningReminder: '19:00',
            notificationsEnabled: false
        };
    }

    // Set sync status indicator
    setSyncStatus(status) {
        const syncText = document.getElementById('syncText');
        const syncBtn = document.getElementById('syncStatus');
        
        switch(status) {
            case 'syncing':
                syncText.textContent = 'Syncing...';
                syncBtn.style.color = 'var(--warning)';
                break;
            case 'synced':
                syncText.textContent = 'Synced';
                syncBtn.style.color = 'var(--success)';
                break;
            case 'error':
                syncText.textContent = 'Offline';
                syncBtn.style.color = 'var(--danger)';
                break;
        }
    }

    // Get current day of the challenge
    getCurrentDay() {
        if (!this.progress?.startDate) return 1;
        const start = new Date(this.progress.startDate);
        const now = new Date();
        const diffTime = now - start;
        const diffDays = Math.floor(diffTime / (1000 * 60 * 60 * 24)) + 1;
        return Math.min(Math.max(diffDays, 1), 35);
    }

    // Update statistics display
    updateStats() {
        const solved = this.progress?.solvedProblems?.length || 0;
        const total = getTotalProblemCount();
        const percent = total > 0 ? Math.round((solved / total) * 100) : 0;

        document.getElementById('currentDay').textContent = this.getCurrentDay();
        document.getElementById('solvedCount').textContent = solved;
        document.getElementById('progressPercent').textContent = `${percent}%`;
        document.getElementById('streakCount').textContent = this.progress?.streak || 0;
        document.getElementById('progressText').textContent = `${solved} / ${total} problems`;
        document.getElementById('progressFill').style.width = `${percent}%`;
    }

    // Render today's schedule
    renderTodaySchedule() {
        const currentDay = this.getCurrentDay();
        const dayType = STUDY_PLAN.dayTypes[currentDay];
        const timeAlloc = STUDY_PLAN.timeAllocation[dayType];
        const dayData = PROBLEMS_BY_DAY[currentDay];

        const container = document.getElementById('scheduleContent');
        let html = '';

        if (dayData.isRevision) {
            html = `
                <div class="schedule-block revision">
                    <div class="schedule-time">${timeAlloc.session?.start || '10:00'} - ${timeAlloc.session?.end || '14:00'}</div>
                    <div class="schedule-title">📚 Revision Session</div>
                    <div class="schedule-tasks">${timeAlloc.session?.tasks || 'Revision tasks'}</div>
                </div>
                <div class="schedule-block">
                    <div class="schedule-title">📝 Revision Tasks</div>
                    <div class="schedule-tasks">
                        <ul style="margin-left: 20px; margin-top: 8px;">
                            ${dayData.revisionTasks.map(task => `<li>${task}</li>`).join('')}
                        </ul>
                    </div>
                </div>
            `;
        } else {
            const typeClass = dayType === 'wfh' ? 'wfh' : (dayType === 'office' ? 'office' : '');
            
            if (timeAlloc.morning) {
                html += `
                    <div class="schedule-block ${typeClass}">
                        <div class="schedule-time">${timeAlloc.morning.start} - ${timeAlloc.morning.end}</div>
                        <div class="schedule-title">🌅 Morning Session</div>
                        <div class="schedule-tasks">${timeAlloc.morning.tasks}</div>
                    </div>
                `;
            }
            if (timeAlloc.lunch) {
                html += `
                    <div class="schedule-block ${typeClass}">
                        <div class="schedule-time">${timeAlloc.lunch.start} - ${timeAlloc.lunch.end}</div>
                        <div class="schedule-title">🍽️ Lunch Break</div>
                        <div class="schedule-tasks">${timeAlloc.lunch.tasks}</div>
                    </div>
                `;
            }
            if (timeAlloc.afternoon) {
                html += `
                    <div class="schedule-block ${typeClass}">
                        <div class="schedule-time">${timeAlloc.afternoon.start} - ${timeAlloc.afternoon.end}</div>
                        <div class="schedule-title">☀️ Afternoon Session</div>
                        <div class="schedule-tasks">${timeAlloc.afternoon.tasks}</div>
                    </div>
                `;
            }
            if (timeAlloc.evening) {
                html += `
                    <div class="schedule-block ${typeClass}">
                        <div class="schedule-time">${timeAlloc.evening.start} - ${timeAlloc.evening.end}</div>
                        <div class="schedule-title">🌙 Evening Session</div>
                        <div class="schedule-tasks">${timeAlloc.evening.tasks}</div>
                    </div>
                `;
            }
            html += `
                <div class="schedule-block">
                    <div class="schedule-title">🎯 Today's Target</div>
                    <div class="schedule-tasks">${timeAlloc.target}</div>
                </div>
            `;
        }

        container.innerHTML = html;
    }

    // Render calendar view
    renderCalendar() {
        const container = document.getElementById('calendarGrid');
        const currentDay = this.getCurrentDay();
        const startDate = this.progress?.startDate;
        let html = '';

        for (let day = 1; day <= 35; day++) {
            const dayData = PROBLEMS_BY_DAY[day];
            // Use dynamic day type based on actual start date
            const dayType = STUDY_PLAN.getDayType(day, startDate);
            const actualDate = STUDY_PLAN.getDateForDay(day, startDate);
            const dateStr = STUDY_PLAN.formatDate(actualDate);
            const category = CATEGORIES[dayData.category];
            
            const dayProblems = dayData.problems || [];
            const solvedInDay = dayProblems.filter(p => 
                this.progress?.solvedProblems?.includes(p.id)
            ).length;
            const dayProgress = dayProblems.length > 0 ? 
                Math.round((solvedInDay / dayProblems.length) * 100) : 0;
            
            const isCompleted = dayProgress === 100 && dayProblems.length > 0;
            const isCurrent = day === currentDay;
            const isRevision = dayData.isRevision;

            let classes = 'day-card';
            if (isCompleted) classes += ' completed';
            if (isCurrent) classes += ' current';
            if (isRevision) classes += ' revision';

            let typeLabel = '';
            let typeClass = '';
            switch(dayType) {
                case 'wfh': typeLabel = 'WFH'; typeClass = 'wfh'; break;
                case 'office': typeLabel = 'Office'; typeClass = 'office'; break;
                case 'heavy': typeLabel = 'Heavy'; typeClass = 'heavy'; break;
                case 'revision': typeLabel = 'Revision'; typeClass = 'revision'; break;
            }

            html += `
                <div class="${classes}" data-day="${day}" onclick="app.openDayModal(${day})">
                    <div class="day-header">
                        <span class="day-number">Day ${day}</span>
                        <span class="day-type ${typeClass}">${typeLabel}</span>
                    </div>
                    <div class="day-category" style="color: ${category?.color || '#fff'}">
                        ${category?.name || 'Revision'}
                    </div>
                    <div class="day-problems">
                        ${isRevision ? '📚 Revision Day' : `${solvedInDay}/${dayProblems.length} problems`}
                    </div>
                    ${!isRevision ? `
                        <div class="day-progress">
                            <div class="day-progress-fill" style="width: ${dayProgress}%"></div>
                        </div>
                    ` : ''}
                </div>
            `;
        }

        container.innerHTML = html;
    }

    // Populate category filter
    populateCategoryFilter() {
        const select = document.getElementById('categoryFilter');
        const categories = getAllCategories();
        
        categories.forEach(cat => {
            const option = document.createElement('option');
            option.value = cat;
            option.textContent = CATEGORIES[cat]?.name || cat;
            select.appendChild(option);
        });
    }

    // Render problems list
    renderProblemsList(filters = {}) {
        const container = document.getElementById('problemsList');
        let problems = getAllProblems();

        if (filters.category && filters.category !== 'all') {
            problems = problems.filter(p => p.category === filters.category);
        }
        if (filters.status === 'solved') {
            problems = problems.filter(p => this.progress?.solvedProblems?.includes(p.id));
        } else if (filters.status === 'unsolved') {
            problems = problems.filter(p => !this.progress?.solvedProblems?.includes(p.id));
        }
        if (filters.search) {
            const search = filters.search.toLowerCase();
            problems = problems.filter(p => 
                p.name.toLowerCase().includes(search) || 
                p.pattern?.toLowerCase().includes(search)
            );
        }

        let html = '';
        problems.forEach(problem => {
            const isSolved = this.progress?.solvedProblems?.includes(problem.id);
            const category = CATEGORIES[problem.category];

            html += `
                <div class="problem-item ${isSolved ? 'solved' : ''}" data-id="${problem.id}">
                    <div class="problem-checkbox ${isSolved ? 'checked' : ''}" 
                         onclick="app.toggleProblem(${problem.id}, event)"></div>
                    <div class="problem-info">
                        <div class="problem-name">${problem.name}</div>
                        <div class="problem-meta">
                            <span class="problem-difficulty ${problem.difficulty}">${problem.difficulty}</span>
                            <span>Day ${problem.day}</span>
                            <span style="color: ${category?.color || '#fff'}">${category?.name || ''}</span>
                            ${problem.pattern ? `<span class="pattern-tag">${problem.pattern}</span>` : ''}
                        </div>
                    </div>
                    <a href="${problem.leetcode}" target="_blank" class="problem-link" onclick="event.stopPropagation()">
                        Solve →
                    </a>
                </div>
            `;
        });

        container.innerHTML = html || '<p style="text-align: center; color: var(--text-secondary);">No problems found</p>';
    }

    // Toggle problem solved status
    async toggleProblem(id, event) {
        if (event) event.stopPropagation();
        
        try {
            this.setSyncStatus('syncing');
            
            const response = await fetch(`${API_BASE}/toggle-problem`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ problemId: id })
            });
            
            const data = await response.json();
            
            if (data.success) {
                this.progress = data.data.progress;
                this.settings = data.data.settings;
                this.setSyncStatus('synced');
                this.showToast(data.solved ? 'Problem completed! 🎉' : 'Problem unmarked', 'success');
            } else {
                throw new Error('Toggle failed');
            }
        } catch (error) {
            console.error('Toggle error:', error);
            const index = this.progress.solvedProblems.indexOf(id);
            if (index > -1) {
                this.progress.solvedProblems.splice(index, 1);
            } else {
                this.progress.solvedProblems.push(id);
            }
            this.setSyncStatus('error');
            this.showToast('Saved locally (offline mode)', 'warning');
        }
        
        this.updateStats();
        this.renderProblemsList(this.getCurrentFilters());
        this.renderCalendar();
        this.renderAnalytics();
    }

    // Get current filters
    getCurrentFilters() {
        return {
            category: document.getElementById('categoryFilter').value,
            status: document.getElementById('statusFilter').value,
            search: document.getElementById('searchInput').value
        };
    }

    // Render analytics
    renderAnalytics() {
        this.renderCategoryProgress();
        this.renderDailyChart();
        this.renderWeakAreas();
        this.renderTimeStats();
    }

    // Render category progress
    renderCategoryProgress() {
        const container = document.getElementById('categoryProgress');
        const categoryStats = {};

        Object.entries(PROBLEMS_BY_DAY).forEach(([day, data]) => {
            if (data.isRevision) return;
            
            const cat = data.category;
            if (!categoryStats[cat]) {
                categoryStats[cat] = { total: 0, solved: 0 };
            }
            
            data.problems.forEach(p => {
                categoryStats[cat].total++;
                if (this.progress?.solvedProblems?.includes(p.id)) {
                    categoryStats[cat].solved++;
                }
            });
        });

        let html = '';
        Object.entries(categoryStats).forEach(([cat, stats]) => {
            const percent = stats.total > 0 ? Math.round((stats.solved / stats.total) * 100) : 0;
            const category = CATEGORIES[cat];

            html += `
                <div class="category-progress-item">
                    <div class="category-progress-header">
                        <span>${category?.name || cat}</span>
                        <span>${stats.solved}/${stats.total} (${percent}%)</span>
                    </div>
                    <div class="category-progress-bar">
                        <div class="category-progress-fill" style="width: ${percent}%; background: ${category?.color || '#6366f1'}"></div>
                    </div>
                </div>
            `;
        });

        container.innerHTML = html;
    }

    // Render daily progress chart
    renderDailyChart() {
        const container = document.getElementById('dailyChart');
        let html = '<div class="daily-bar-chart">';

        for (let day = 1; day <= 35; day++) {
            const dayData = PROBLEMS_BY_DAY[day];
            if (dayData.isRevision) {
                html += `<div class="daily-bar" style="height: 10px; background: var(--surface-light);" title="Day ${day}: Revision"></div>`;
                continue;
            }

            const dayProblems = dayData.problems || [];
            const solvedInDay = dayProblems.filter(p => 
                this.progress?.solvedProblems?.includes(p.id)
            ).length;
            const percent = dayProblems.length > 0 ? (solvedInDay / dayProblems.length) * 100 : 0;
            
            let barClass = '';
            if (percent === 100) barClass = 'completed';
            else if (percent > 0) barClass = 'partial';

            html += `<div class="daily-bar ${barClass}" style="height: ${Math.max(percent, 5)}%;" title="Day ${day}: ${solvedInDay}/${dayProblems.length}"></div>`;
        }

        html += '</div>';
        html += '<div style="display: flex; justify-content: space-between; font-size: 0.75rem; color: var(--text-secondary); margin-top: 8px;"><span>Day 1</span><span>Day 18</span><span>Day 35</span></div>';
        container.innerHTML = html;
    }

    // Render weak areas
    renderWeakAreas() {
        const container = document.getElementById('weakAreas');
        const categoryStats = {};

        Object.entries(PROBLEMS_BY_DAY).forEach(([day, data]) => {
            if (data.isRevision) return;
            
            const cat = data.category;
            if (!categoryStats[cat]) {
                categoryStats[cat] = { total: 0, solved: 0 };
            }
            
            data.problems.forEach(p => {
                categoryStats[cat].total++;
                if (this.progress?.solvedProblems?.includes(p.id)) {
                    categoryStats[cat].solved++;
                }
            });
        });

        const sorted = Object.entries(categoryStats)
            .map(([cat, stats]) => ({
                cat,
                name: CATEGORIES[cat]?.name || cat,
                percent: stats.total > 0 ? Math.round((stats.solved / stats.total) * 100) : 0
            }))
            .sort((a, b) => a.percent - b.percent)
            .slice(0, 5);

        let html = '';
        sorted.forEach(item => {
            html += `
                <div class="weak-area-item">
                    <span class="weak-area-name">${item.name}</span>
                    <span class="weak-area-score">${item.percent}%</span>
                </div>
            `;
        });

        container.innerHTML = html || '<p style="color: var(--text-secondary);">Complete some problems to see weak areas</p>';
    }

    // Render time stats
    renderTimeStats() {
        const container = document.getElementById('timeStats');
        const solved = this.progress?.solvedProblems?.length || 0;
        const total = getTotalProblemCount();
        const currentDay = this.getCurrentDay();
        const daysRemaining = 35 - currentDay;
        const problemsRemaining = total - solved;
        const avgPerDay = daysRemaining > 0 ? Math.ceil(problemsRemaining / daysRemaining) : 0;

        const html = `
            <div class="time-stat-item">
                <span>Problems Remaining</span>
                <span>${problemsRemaining}</span>
            </div>
            <div class="time-stat-item">
                <span>Days Remaining</span>
                <span>${daysRemaining}</span>
            </div>
            <div class="time-stat-item">
                <span>Avg Problems/Day Needed</span>
                <span>${avgPerDay}</span>
            </div>
            <div class="time-stat-item">
                <span>Current Streak</span>
                <span>🔥 ${this.progress?.streak || 0} days</span>
            </div>
            <div class="time-stat-item">
                <span>Estimated Completion</span>
                <span>${solved >= total ? '✅ Complete!' : (avgPerDay <= 12 ? '✅ On Track' : '⚠️ Behind')}</span>
            </div>
        `;

        container.innerHTML = html;
    }

    // Open day modal
    openDayModal(day) {
        const modal = document.getElementById('dayModal');
        const dayData = PROBLEMS_BY_DAY[day];
        const startDate = this.progress?.startDate;
        const dayType = STUDY_PLAN.getDayType(day, startDate);
        const actualDate = STUDY_PLAN.getDateForDay(day, startDate);
        const dateStr = STUDY_PLAN.formatDate(actualDate);
        const category = CATEGORIES[dayData.category];

        document.getElementById('modalTitle').textContent = `Day ${day} - ${dayData.title}`;

        let bodyHtml = `
            <div class="modal-day-info">
                <div class="modal-info-item">
                    <span class="modal-info-label">Type</span>
                    <span class="modal-info-value">${dayType.toUpperCase()}</span>
                </div>
                <div class="modal-info-item">
                    <span class="modal-info-label">Category</span>
                    <span class="modal-info-value" style="color: ${category?.color || '#fff'}">${category?.name || 'Revision'}</span>
                </div>
                <div class="modal-info-item">
                    <span class="modal-info-label">Problems</span>
                    <span class="modal-info-value">${dayData.problems?.length || 0}</span>
                </div>
            </div>
            <p style="color: var(--text-secondary); margin-bottom: 20px;"><strong>Focus:</strong> ${dayData.focus}</p>
        `;

        if (dayData.isRevision) {
            bodyHtml += `
                <h4 style="margin-bottom: 12px;">📋 Revision Tasks</h4>
                <div class="modal-problems-list">
                    ${dayData.revisionTasks.map(task => `
                        <div class="problem-item">
                            <div class="problem-checkbox" onclick="this.classList.toggle('checked')"></div>
                            <div class="problem-info">
                                <div class="problem-name">${task}</div>
                            </div>
                        </div>
                    `).join('')}
                </div>
            `;
        } else {
            bodyHtml += `
                <h4 style="margin-bottom: 12px;">📝 Problems</h4>
                <div class="modal-problems-list">
                    ${dayData.problems.map(p => {
                        const isSolved = this.progress?.solvedProblems?.includes(p.id);
                        return `
                            <div class="problem-item ${isSolved ? 'solved' : ''}">
                                <div class="problem-checkbox ${isSolved ? 'checked' : ''}" 
                                     onclick="app.toggleProblem(${p.id}, event)"></div>
                                <div class="problem-info">
                                    <div class="problem-name">${p.name}</div>
                                    <div class="problem-meta">
                                        <span class="problem-difficulty ${p.difficulty}">${p.difficulty}</span>
                                        ${p.pattern ? `<span class="pattern-tag">${p.pattern}</span>` : ''}
                                    </div>
                                </div>
                                <a href="${p.leetcode}" target="_blank" class="problem-link" onclick="event.stopPropagation()">
                                    Solve →
                                </a>
                            </div>
                        `;
                    }).join('')}
                </div>
            `;
        }

        bodyHtml += `
            <div class="notes-section">
                <h4>📝 Notes</h4>
                <textarea class="notes-textarea" placeholder="Add your notes for this day..."
                    onchange="app.saveDayNotes(${day}, this.value)">${this.progress?.dayNotes?.[day] || ''}</textarea>
            </div>
        `;

        document.getElementById('modalBody').innerHTML = bodyHtml;
        modal.classList.add('active');
    }

    // Save day notes
    async saveDayNotes(day, notes) {
        try {
            this.setSyncStatus('syncing');
            
            const response = await fetch(`${API_BASE}/notes/${day}`, {
                method: 'PUT',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ notes })
            });
            
            const data = await response.json();
            
            if (data.success) {
                this.progress = data.data.progress;
                this.setSyncStatus('synced');
            }
        } catch (error) {
            console.error('Save notes error:', error);
            if (!this.progress.dayNotes) this.progress.dayNotes = {};
            this.progress.dayNotes[day] = notes;
            this.setSyncStatus('error');
        }
    }

    // Close modal
    closeModal() {
        document.getElementById('dayModal').classList.remove('active');
    }

    // Setup event listeners
    setupEventListeners() {
        // Tab navigation
        document.querySelectorAll('.tab').forEach(tab => {
            tab.addEventListener('click', () => {
                document.querySelectorAll('.tab').forEach(t => t.classList.remove('active'));
                document.querySelectorAll('.tab-content').forEach(c => c.classList.remove('active'));
                
                tab.classList.add('active');
                document.getElementById(tab.dataset.tab).classList.add('active');
            });
        });

        // Filters
        document.getElementById('categoryFilter').addEventListener('change', () => {
            this.renderProblemsList(this.getCurrentFilters());
        });
        document.getElementById('statusFilter').addEventListener('change', () => {
            this.renderProblemsList(this.getCurrentFilters());
        });
        document.getElementById('searchInput').addEventListener('input', () => {
            this.renderProblemsList(this.getCurrentFilters());
        });

        // Modal close
        document.getElementById('closeModal').addEventListener('click', () => this.closeModal());
        document.getElementById('dayModal').addEventListener('click', (e) => {
            if (e.target.id === 'dayModal') this.closeModal();
        });

        // Notifications
        document.getElementById('notificationBtn').addEventListener('click', () => this.requestNotificationPermission());

        // Reset progress
        document.getElementById('resetBtn').addEventListener('click', () => this.resetProgress());

        // Settings - Reminders
        document.getElementById('saveReminders').addEventListener('click', () => this.saveReminders());

        // Settings - Start Date
        document.getElementById('saveStartDate').addEventListener('click', () => this.saveStartDate());

        // Set default start date
        if (!this.progress?.startDate) {
            document.getElementById('startDate').valueAsDate = new Date();
        } else {
            document.getElementById('startDate').value = this.progress.startDate;
        }

        // Load saved reminder times
        document.getElementById('morningReminder').value = this.settings?.morningReminder || '07:00';
        document.getElementById('lunchReminder').value = this.settings?.lunchReminder || '12:30';
        document.getElementById('eveningReminder').value = this.settings?.eveningReminder || '19:00';

        // Export/Import
        document.getElementById('exportData').addEventListener('click', () => this.exportData());
        document.getElementById('importData').addEventListener('click', () => {
            document.getElementById('importFile').click();
        });
        document.getElementById('importFile').addEventListener('change', (e) => this.importData(e));

        // Timer
        document.getElementById('startTimer').addEventListener('click', () => this.startTimer());
        document.getElementById('pauseTimer').addEventListener('click', () => this.pauseTimer());
        document.getElementById('resetTimer').addEventListener('click', () => this.resetTimerDisplay());
        document.getElementById('toggleTimer').addEventListener('click', () => {
            document.getElementById('floatingTimer').classList.toggle('collapsed');
        });

        // Sync button
        document.getElementById('syncStatus').addEventListener('click', () => this.manualSync());

        // Calendar export
        document.getElementById('exportCalendar').addEventListener('click', () => this.exportCalendar());

        // Keyboard shortcuts
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape') this.closeModal();
        });
    }

    // Manual sync
    async manualSync() {
        await this.loadData();
        this.renderCalendar();
        this.renderProblemsList();
        this.renderAnalytics();
        this.updateStats();
        this.showToast('Synced with server', 'success');
    }

    // Save reminders
    async saveReminders() {
        const settings = {
            morningReminder: document.getElementById('morningReminder').value,
            lunchReminder: document.getElementById('lunchReminder').value,
            eveningReminder: document.getElementById('eveningReminder').value
        };

        try {
            this.setSyncStatus('syncing');
            
            const response = await fetch(`${API_BASE}/settings`, {
                method: 'PUT',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ settings })
            });
            
            const data = await response.json();
            
            if (data.success) {
                this.settings = data.data.settings;
                this.setSyncStatus('synced');
                this.showToast('Reminders saved', 'success');
            }
        } catch (error) {
            console.error('Save reminders error:', error);
            this.settings = { ...this.settings, ...settings };
            this.setSyncStatus('error');
            this.showToast('Saved locally', 'warning');
        }
    }

    // Save start date
    async saveStartDate() {
        const startDate = document.getElementById('startDate').value;
        if (!startDate) return;

        try {
            this.setSyncStatus('syncing');
            
            const response = await fetch(`${API_BASE}/start-date`, {
                method: 'PUT',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ startDate })
            });
            
            const data = await response.json();
            
            if (data.success) {
                this.progress = data.data.progress;
                this.setSyncStatus('synced');
                this.renderCalendar();
                this.renderTodaySchedule();
                this.updateStats();
                this.showToast('Start date set', 'success');
            }
        } catch (error) {
            console.error('Save start date error:', error);
            this.progress.startDate = startDate;
            this.setSyncStatus('error');
            this.showToast('Saved locally', 'warning');
        }
    }

    // Reset progress
    async resetProgress() {
        if (!confirm('Are you sure you want to reset all progress? This cannot be undone.')) {
            return;
        }

        try {
            this.setSyncStatus('syncing');
            
            const response = await fetch(`${API_BASE}/progress`, {
                method: 'DELETE'
            });
            
            const data = await response.json();
            
            if (data.success) {
                this.progress = data.data.progress;
                this.settings = data.data.settings;
                this.setSyncStatus('synced');
            }
        } catch (error) {
            console.error('Reset error:', error);
            this.progress = {
                solvedProblems: [],
                dayNotes: {},
                startDate: null,
                streak: 0,
                lastActiveDate: null,
                failedProblems: [],
                timeSpent: {}
            };
            this.setSyncStatus('error');
        }

        this.renderCalendar();
        this.renderProblemsList();
        this.renderAnalytics();
        this.updateStats();
        this.showToast('Progress reset', 'success');
    }

    // Timer functions
    startTimer() {
        if (this.timerRunning) return;
        this.timerRunning = true;
        this.timerInterval = setInterval(() => {
            this.timerSeconds++;
            this.updateTimerDisplay();
        }, 1000);
    }

    pauseTimer() {
        this.timerRunning = false;
        if (this.timerInterval) {
            clearInterval(this.timerInterval);
            this.timerInterval = null;
        }
    }

    resetTimerDisplay() {
        this.pauseTimer();
        this.timerSeconds = 0;
        this.updateTimerDisplay();
    }

    updateTimerDisplay() {
        const hours = Math.floor(this.timerSeconds / 3600);
        const minutes = Math.floor((this.timerSeconds % 3600) / 60);
        const seconds = this.timerSeconds % 60;
        document.getElementById('timerValue').textContent = 
            `${hours.toString().padStart(2, '0')}:${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
    }

    // Notification functions
    setupNotifications() {
        if ('Notification' in window && Notification.permission === 'granted') {
            this.settings = this.settings || {};
            this.settings.notificationsEnabled = true;
            document.getElementById('notificationBtn').innerHTML = '<span class="icon">🔔</span> Notifications On';
        }
    }

    requestNotificationPermission() {
        if (!('Notification' in window)) {
            this.showToast('Notifications not supported in this browser', 'error');
            return;
        }

        Notification.requestPermission().then(permission => {
            if (permission === 'granted') {
                if (!this.settings) this.settings = {};
                this.settings.notificationsEnabled = true;
                document.getElementById('notificationBtn').innerHTML = '<span class="icon">🔔</span> Notifications On';
                this.showToast('Notifications enabled!', 'success');
                this.scheduleReminders();
            }
        });
    }

    scheduleReminders() {
        setInterval(() => this.checkAndShowReminders(), 60000);
    }

    checkAndShowReminders() {
        if (!this.settings?.notificationsEnabled) return;

        const now = new Date();
        const currentTime = `${now.getHours().toString().padStart(2, '0')}:${now.getMinutes().toString().padStart(2, '0')}`;

        if (currentTime === this.settings.morningReminder) {
            this.showNotification('🌅 Morning Study Session', 'Time to solve 2 problems before work!');
        } else if (currentTime === this.settings.lunchReminder) {
            this.showNotification('🍽️ Lunch Break Study', 'Quick review session - 30 minutes!');
        } else if (currentTime === this.settings.eveningReminder) {
            this.showNotification('🌙 Evening Study Session', 'Time for your main study session!');
        }
    }

    showNotification(title, body) {
        if (Notification.permission === 'granted') {
            new Notification(title, {
                body: body,
                icon: '🎯',
                badge: '🎯'
            });
        }
    }

    // Export data
    async exportData() {
        try {
            const response = await fetch(`${API_BASE}/export`);
            const data = await response.json();

            if (data.success) {
                const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
                const url = URL.createObjectURL(blob);
                const a = document.createElement('a');
                a.href = url;
                a.download = `neetcode250_progress_${new Date().toISOString().split('T')[0]}.json`;
                a.click();
                URL.revokeObjectURL(url);
                this.showToast('Progress exported!', 'success');
            }
        } catch (error) {
            console.error('Export error:', error);
            const data = {
                progress: this.progress,
                settings: this.settings,
                exportDate: new Date().toISOString()
            };
            const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
            const url = URL.createObjectURL(blob);
            const a = document.createElement('a');
            a.href = url;
            a.download = `neetcode250_progress_${new Date().toISOString().split('T')[0]}.json`;
            a.click();
            URL.revokeObjectURL(url);
            this.showToast('Progress exported (local)!', 'success');
        }
    }

    // Import data
    async importData(event) {
        const file = event.target.files[0];
        if (!file) return;

        const reader = new FileReader();
        reader.onload = async (e) => {
            try {
                const data = JSON.parse(e.target.result);
                
                this.setSyncStatus('syncing');
                
                const response = await fetch(`${API_BASE}/import`, {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({ 
                        progress: data.progress || data.data?.progress,
                        settings: data.settings || data.data?.settings 
                    })
                });
                
                const result = await response.json();
                
                if (result.success) {
                    this.progress = result.data.progress;
                    this.settings = result.data.settings;
                    this.setSyncStatus('synced');
                }
                
                this.renderCalendar();
                this.renderProblemsList();
                this.renderAnalytics();
                this.updateStats();
                this.showToast('Progress imported!', 'success');
            } catch (err) {
                this.showToast('Invalid file format', 'error');
            }
        };
        reader.readAsText(file);
        event.target.value = '';
    }

    // Export calendar as ICS file
    exportCalendar() {
        const startDate = this.progress?.startDate;
        if (!startDate) {
            this.showToast('Please set a start date first in Settings', 'error');
            return;
        }

        let icsContent = [
            'BEGIN:VCALENDAR',
            'VERSION:2.0',
            'PRODID:-//NeetCode 250 Tracker//EN',
            'CALSCALE:GREGORIAN',
            'METHOD:PUBLISH',
            'X-WR-CALNAME:NeetCode 250 - 35 Day Challenge'
        ];

        for (let day = 1; day <= 35; day++) {
            const dayData = PROBLEMS_BY_DAY[day];
            const dayDate = STUDY_PLAN.getDateForDay(day, startDate);
            const dayType = STUDY_PLAN.getDayType(day, startDate);
            const timeAlloc = STUDY_PLAN.timeAllocation[dayType];
            
            // Format date for ICS (YYYYMMDD)
            const dateStr = dayDate.toISOString().split('T')[0].replace(/-/g, '');
            
            // Create event for the day
            const uid = `neetcode250-day${day}-${dateStr}@tracker`;
            const summary = `Day ${day}: ${dayData.title} (${dayType.toUpperCase()})`;
            
            let description = `Focus: ${dayData.focus}\\n\\n`;
            
            if (dayData.isRevision) {
                description += 'REVISION DAY\\n';
                description += dayData.revisionTasks.map((t, i) => `${i+1}. ${t}`).join('\\n');
            } else {
                description += `Problems (${dayData.problems.length}):\\n`;
                description += dayData.problems.map(p => `- ${p.name} (${p.difficulty})`).join('\\n');
            }
            
            description += `\\n\\nTarget: ${timeAlloc.target}`;

            // Morning event (if exists)
            if (timeAlloc.morning) {
                const startTime = timeAlloc.morning.start.replace(':', '') + '00';
                const endTime = timeAlloc.morning.end.replace(':', '') + '00';
                icsContent.push(
                    'BEGIN:VEVENT',
                    `UID:${uid}-morning`,
                    `DTSTAMP:${dateStr}T000000Z`,
                    `DTSTART:${dateStr}T${startTime}`,
                    `DTEND:${dateStr}T${endTime}`,
                    `SUMMARY:🌅 NeetCode Day ${day} - Morning`,
                    `DESCRIPTION:${timeAlloc.morning.tasks}`,
                    'END:VEVENT'
                );
            }

            // Lunch event (if exists)
            if (timeAlloc.lunch) {
                const startTime = timeAlloc.lunch.start.replace(':', '') + '00';
                const endTime = timeAlloc.lunch.end.replace(':', '') + '00';
                icsContent.push(
                    'BEGIN:VEVENT',
                    `UID:${uid}-lunch`,
                    `DTSTAMP:${dateStr}T000000Z`,
                    `DTSTART:${dateStr}T${startTime}`,
                    `DTEND:${dateStr}T${endTime}`,
                    `SUMMARY:🍽️ NeetCode Day ${day} - Lunch Review`,
                    `DESCRIPTION:${timeAlloc.lunch.tasks}`,
                    'END:VEVENT'
                );
            }

            // Afternoon event (if exists)
            if (timeAlloc.afternoon) {
                const startTime = timeAlloc.afternoon.start.replace(':', '') + '00';
                const endTime = timeAlloc.afternoon.end.replace(':', '') + '00';
                icsContent.push(
                    'BEGIN:VEVENT',
                    `UID:${uid}-afternoon`,
                    `DTSTAMP:${dateStr}T000000Z`,
                    `DTSTART:${dateStr}T${startTime}`,
                    `DTEND:${dateStr}T${endTime}`,
                    `SUMMARY:☀️ NeetCode Day ${day} - Afternoon`,
                    `DESCRIPTION:${timeAlloc.afternoon.tasks}`,
                    'END:VEVENT'
                );
            }

            // Evening event (main study session)
            if (timeAlloc.evening) {
                const startTime = timeAlloc.evening.start.replace(':', '') + '00';
                const endTime = timeAlloc.evening.end.replace(':', '') + '00';
                icsContent.push(
                    'BEGIN:VEVENT',
                    `UID:${uid}-evening`,
                    `DTSTAMP:${dateStr}T000000Z`,
                    `DTSTART:${dateStr}T${startTime}`,
                    `DTEND:${dateStr}T${endTime}`,
                    `SUMMARY:🌙 NeetCode Day ${day} - ${dayData.title}`,
                    `DESCRIPTION:${description}`,
                    'END:VEVENT'
                );
            }

            // Revision session
            if (timeAlloc.session) {
                const startTime = timeAlloc.session.start.replace(':', '') + '00';
                const endTime = timeAlloc.session.end.replace(':', '') + '00';
                icsContent.push(
                    'BEGIN:VEVENT',
                    `UID:${uid}-revision`,
                    `DTSTAMP:${dateStr}T000000Z`,
                    `DTSTART:${dateStr}T${startTime}`,
                    `DTEND:${dateStr}T${endTime}`,
                    `SUMMARY:📚 NeetCode Day ${day} - REVISION`,
                    `DESCRIPTION:${description}`,
                    'END:VEVENT'
                );
            }
        }

        icsContent.push('END:VCALENDAR');

        const blob = new Blob([icsContent.join('\r\n')], { type: 'text/calendar;charset=utf-8' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = 'neetcode250_35day_challenge.ics';
        a.click();
        URL.revokeObjectURL(url);
        
        this.showToast('Calendar downloaded! Import to Google Calendar, Outlook, or Apple Calendar.', 'success');
    }

    // Show toast notification
    showToast(message, type = 'success') {
        const existing = document.querySelector('.toast');
        if (existing) existing.remove();

        const toast = document.createElement('div');
        toast.className = `toast ${type}`;
        toast.textContent = message;
        document.body.appendChild(toast);

        setTimeout(() => toast.classList.add('show'), 10);
        setTimeout(() => {
            toast.classList.remove('show');
            setTimeout(() => toast.remove(), 300);
        }, 3000);
    }
}

// Initialize app
let app;
document.addEventListener('DOMContentLoaded', () => {
    app = new NeetCodeTracker();
});