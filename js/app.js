/**
 * App.js - Main Application Logic
 * Handles tab navigation and overall app coordination
 */

class TimeManagerApp {
    constructor() {
        this.init();
    }

    /**
     * Initialize the application
     */
    init() {
        this.setupTabNavigation();
    }

    /**
     * Setup tab navigation
     */
    setupTabNavigation() {
        const tabButtons = document.querySelectorAll('.tab-button');
        const tabPanes = document.querySelectorAll('.tab-pane');

        tabButtons.forEach(button => {
            button.addEventListener('click', (e) => {
                this.switchTab(e.target, tabButtons, tabPanes);
            });
        });
    }

    /**
     * Switch to a different tab
     * @param {HTMLElement} clickedButton - The clicked tab button
     * @param {NodeList} tabButtons - All tab buttons
     * @param {NodeList} tabPanes - All tab panes
     */
    switchTab(clickedButton, tabButtons, tabPanes) {
        // Remove active class from all buttons and panes
        tabButtons.forEach(btn => btn.classList.remove('active'));
        tabPanes.forEach(pane => pane.classList.remove('active'));

        // Add active class to clicked button and corresponding pane
        clickedButton.classList.add('active');
        const tabName = clickedButton.dataset.tab;
        const activePane = document.getElementById(tabName);
        if (activePane) {
            activePane.classList.add('active');
        }
    }
}

// Initialize the app when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
    window.app = new TimeManagerApp();

    // Add some sample data for demonstration
    if (storage.getEvents().length === 0) {
        addSampleData();
    }
});

/**
 * Add sample data for demonstration
 */
function addSampleData() {
    const sampleEvents = [
        {
            title: 'Morning Standup',
            day: 'monday',
            startTime: '09:00',
            endTime: '09:30',
            category: 'work'
        },
        {
            title: 'Focus Time',
            day: 'monday',
            startTime: '10:00',
            endTime: '12:00',
            category: 'work'
        },
        {
            title: 'Lunch Break',
            day: 'monday',
            startTime: '12:00',
            endTime: '13:00',
            category: 'break'
        },
        {
            title: 'Study Time',
            day: 'tuesday',
            startTime: '14:00',
            endTime: '16:00',
            category: 'study'
        },
        {
            title: 'Team Meeting',
            day: 'wednesday',
            startTime: '14:30',
            endTime: '15:30',
            category: 'work'
        },
        {
            title: 'Exercise',
            day: 'thursday',
            startTime: '17:00',
            endTime: '18:00',
            category: 'personal'
        },
        {
            title: 'Project Work',
            day: 'friday',
            startTime: '10:00',
            endTime: '12:00',
            category: 'work'
        }
    ];

    sampleEvents.forEach(event => {
        storage.addEvent(event);
    });

    // Refresh the timetable to show sample data
    if (window.timetable) {
        window.timetable.refreshTimetable();
    }
}
