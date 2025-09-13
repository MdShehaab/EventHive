// Events Page JavaScript
document.addEventListener('DOMContentLoaded', function() {
    // Events data will be loaded from API
    let eventsData = [];

    // DOM elements
    const eventsGrid = document.getElementById('eventsGrid');
    const eventsList = document.getElementById('eventsList');
    const categoryFilter = document.getElementById('categoryFilter');
    const dateFilter = document.getElementById('dateFilter');
    const clubFilter = document.getElementById('clubFilter');
    const searchInput = document.getElementById('searchInput');
    const clearFiltersBtn = document.getElementById('clearFilters');
    const viewToggle = document.querySelectorAll('.view-btn');
    const loadMoreBtn = document.getElementById('loadMoreBtn');
    const eventModal = document.getElementById('eventModal');
    const registrationModal = document.getElementById('registrationModal');

    // State
    let filteredEvents = [...eventsData];
    let currentView = 'grid';
    let displayedEvents = 6;
    let currentEvent = null;

    // Initialize
    loadEvents();
    setupEventListeners();

    // Load events from API
    async function loadEvents() {
        try {
            const response = await fetch('/api/events');
            const events = await response.json();
            
            // Transform API data to match expected format
            eventsData = events.map(event => ({
                id: event.id,
                title: event.title,
                description: event.description,
                date: event.date,
                time: event.time,
                location: event.location,
                category: event.category,
                club: event.club_name || 'general',
                capacity: event.capacity,
                registered: event.registered || 0,
                icon: getCategoryIcon(event.category)
            }));
            
            // Initialize filtered events
            filteredEvents = [...eventsData];
            
            // Render events
            renderEvents();
            
        } catch (error) {
            console.error('Error loading events:', error);
            showNotification('Failed to load events. Please try again.', 'error');
        }
    }

    // Get icon for category
    function getCategoryIcon(category) {
        const icons = {
            'academic': 'fas fa-graduation-cap',
            'sports': 'fas fa-basketball-ball',
            'cultural': 'fas fa-music',
            'tech': 'fas fa-laptop-code',
            'social': 'fas fa-users',
            'workshop': 'fas fa-tools'
        };
        return icons[category] || 'fas fa-calendar-alt';
    }

    function setupEventListeners() {
        // Filter event listeners
        categoryFilter.addEventListener('change', applyFilters);
        dateFilter.addEventListener('change', applyFilters);
        clubFilter.addEventListener('change', applyFilters);
        searchInput.addEventListener('input', debounce(applyFilters, 300));
        clearFiltersBtn.addEventListener('click', clearFilters);

        // View toggle
        viewToggle.forEach(btn => {
            btn.addEventListener('click', function() {
                viewToggle.forEach(b => b.classList.remove('active'));
                this.classList.add('active');
                currentView = this.dataset.view;
                renderEvents();
            });
        });

        // Load more
        loadMoreBtn.addEventListener('click', loadMoreEvents);

        // Modal event listeners
        setupModalListeners();
    }

    function setupModalListeners() {
        // Event modal
        const modalClose = document.getElementById('modalClose');
        const registrationModalClose = document.getElementById('registrationModalClose');
        const registerBtn = document.getElementById('registerBtn');
        const shareBtn = document.getElementById('shareBtn');
        const cancelRegistration = document.getElementById('cancelRegistration');
        const registrationForm = document.getElementById('registrationForm');

        modalClose.addEventListener('click', closeEventModal);
        registrationModalClose.addEventListener('click', closeRegistrationModal);
        cancelRegistration.addEventListener('click', closeRegistrationModal);
        registerBtn.addEventListener('click', openRegistrationModal);
        shareBtn.addEventListener('click', shareEvent);
        registrationForm.addEventListener('submit', handleRegistration);

        // Close modals when clicking outside
        eventModal.addEventListener('click', function(e) {
            if (e.target === eventModal) closeEventModal();
        });

        registrationModal.addEventListener('click', function(e) {
            if (e.target === registrationModal) closeRegistrationModal();
        });
    }

    function renderEvents() {
        const eventsToShow = filteredEvents.slice(0, displayedEvents);
        
        if (currentView === 'grid') {
            renderGridView(eventsToShow);
        } else {
            renderListView(eventsToShow);
        }

        // Show/hide load more button
        loadMoreBtn.style.display = displayedEvents >= filteredEvents.length ? 'none' : 'block';
    }

    function renderGridView(events) {
        eventsGrid.innerHTML = events.map(event => `
            <div class="event-card" onclick="openEventModal(${event.id})">
                <div class="event-card-header">
                    <i class="${event.icon}"></i>
                    <div class="event-category">${getCategoryName(event.category)}</div>
                </div>
                <div class="event-card-content">
                    <h3 class="event-title">${event.title}</h3>
                    <div class="event-meta">
                        <div class="event-meta-item">
                            <i class="fas fa-calendar"></i>
                            <span>${formatDate(event.date)}</span>
                        </div>
                        <div class="event-meta-item">
                            <i class="fas fa-clock"></i>
                            <span>${event.time}</span>
                        </div>
                        <div class="event-meta-item">
                            <i class="fas fa-map-marker-alt"></i>
                            <span>${event.location}</span>
                        </div>
                    </div>
                    <p class="event-description">${event.description}</p>
                    <div class="event-footer">
                        <div class="event-registered">
                            <i class="fas fa-users"></i>
                            <span>${event.registered}/${event.capacity} registered</span>
                        </div>
                        <div class="event-actions">
                            <button class="btn btn-primary btn-small" onclick="event.stopPropagation(); openEventModal(${event.id})">
                                View Details
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        `).join('');

        eventsGrid.style.display = 'grid';
        eventsList.style.display = 'none';
    }

    function renderListView(events) {
        eventsList.innerHTML = events.map(event => `
            <div class="event-list-item" onclick="openEventModal(${event.id})">
                <div class="event-list-image">
                    <i class="${event.icon}"></i>
                </div>
                <div class="event-list-content">
                    <h3 class="event-list-title">${event.title}</h3>
                    <div class="event-list-meta">
                        <div class="event-list-meta-item">
                            <i class="fas fa-calendar"></i>
                            <span>${formatDate(event.date)}</span>
                        </div>
                        <div class="event-list-meta-item">
                            <i class="fas fa-clock"></i>
                            <span>${event.time}</span>
                        </div>
                        <div class="event-list-meta-item">
                            <i class="fas fa-map-marker-alt"></i>
                            <span>${event.location}</span>
                        </div>
                        <div class="event-list-meta-item">
                            <i class="fas fa-tag"></i>
                            <span>${getCategoryName(event.category)}</span>
                        </div>
                    </div>
                    <p class="event-list-description">${event.description}</p>
                    <div class="event-list-actions">
                        <button class="btn btn-primary btn-small" onclick="event.stopPropagation(); openEventModal(${event.id})">
                            View Details
                        </button>
                    </div>
                </div>
            </div>
        `).join('');

        eventsGrid.style.display = 'none';
        eventsList.style.display = 'flex';
    }

    function applyFilters() {
        const category = categoryFilter.value;
        const date = dateFilter.value;
        const club = clubFilter.value;
        const search = searchInput.value.toLowerCase();

        filteredEvents = eventsData.filter(event => {
            const matchesCategory = !category || event.category === category;
            const matchesClub = !club || event.club === club;
            const matchesSearch = !search || 
                event.title.toLowerCase().includes(search) ||
                event.description.toLowerCase().includes(search) ||
                event.location.toLowerCase().includes(search);

            let matchesDate = true;
            if (date) {
                const eventDate = new Date(event.date);
                const today = new Date();
                const weekFromNow = new Date(today.getTime() + 7 * 24 * 60 * 60 * 1000);
                const monthFromNow = new Date(today.getTime() + 30 * 24 * 60 * 60 * 1000);

                switch (date) {
                    case 'today':
                        matchesDate = eventDate.toDateString() === today.toDateString();
                        break;
                    case 'week':
                        matchesDate = eventDate >= today && eventDate <= weekFromNow;
                        break;
                    case 'month':
                        matchesDate = eventDate >= today && eventDate <= monthFromNow;
                        break;
                    case 'upcoming':
                        matchesDate = eventDate >= today;
                        break;
                }
            }

            return matchesCategory && matchesClub && matchesSearch && matchesDate;
        });

        displayedEvents = 6;
        renderEvents();
    }

    function clearFilters() {
        categoryFilter.value = '';
        dateFilter.value = '';
        clubFilter.value = '';
        searchInput.value = '';
        applyFilters();
    }

    function loadMoreEvents() {
        displayedEvents += 6;
        renderEvents();
    }

    function openEventModal(eventId) {
        currentEvent = eventsData.find(event => event.id === eventId);
        if (!currentEvent) return;

        // Populate modal content
        document.getElementById('modalEventTitle').textContent = currentEvent.title;
        document.getElementById('modalEventIcon').className = currentEvent.icon;
        document.getElementById('modalEventDate').textContent = formatDate(currentEvent.date);
        document.getElementById('modalEventTime').textContent = currentEvent.time;
        document.getElementById('modalEventLocation').textContent = currentEvent.location;
        document.getElementById('modalEventCapacity').textContent = `${currentEvent.registered}/${currentEvent.capacity} registered`;
        document.getElementById('modalEventCategory').textContent = getCategoryName(currentEvent.category);
        document.getElementById('modalEventDescription').textContent = currentEvent.description;

        // Show modal
        eventModal.classList.add('show');
        document.body.style.overflow = 'hidden';
    }

    function closeEventModal() {
        eventModal.classList.remove('show');
        document.body.style.overflow = 'auto';
    }

    function openRegistrationModal() {
        closeEventModal();
        registrationModal.classList.add('show');
        document.body.style.overflow = 'hidden';
    }

    function closeRegistrationModal() {
        registrationModal.classList.remove('show');
        document.body.style.overflow = 'auto';
        document.getElementById('registrationForm').reset();
    }

    function handleRegistration(e) {
        e.preventDefault();
        
        const formData = new FormData(e.target);
        const registrationData = Object.fromEntries(formData.entries());

        // Simulate registration
        showNotification('Registration successful! You will receive a confirmation email shortly.', 'success');
        closeRegistrationModal();
        
        // In a real app, you would send this data to the server
        console.log('Registration data:', registrationData);
    }

    function shareEvent() {
        if (navigator.share) {
            navigator.share({
                title: currentEvent.title,
                text: currentEvent.description,
                url: window.location.href
            });
        } else {
            // Fallback: copy to clipboard
            const shareText = `${currentEvent.title}\n${currentEvent.description}\nDate: ${formatDate(currentEvent.date)}\nTime: ${currentEvent.time}\nLocation: ${currentEvent.location}`;
            navigator.clipboard.writeText(shareText).then(() => {
                showNotification('Event details copied to clipboard!', 'success');
            });
        }
    }

    // Utility functions
    function formatDate(dateString) {
        const date = new Date(dateString);
        return date.toLocaleDateString('en-US', {
            weekday: 'long',
            year: 'numeric',
            month: 'long',
            day: 'numeric'
        });
    }

    function getCategoryName(category) {
        const categories = {
            'academic': 'Academic',
            'sports': 'Sports',
            'cultural': 'Cultural',
            'tech': 'Technology',
            'social': 'Social',
            'workshop': 'Workshop'
        };
        return categories[category] || category;
    }

    function debounce(func, wait) {
        let timeout;
        return function executedFunction(...args) {
            const later = () => {
                clearTimeout(timeout);
                func(...args);
            };
            clearTimeout(timeout);
            timeout = setTimeout(later, wait);
        };
    }

    // Make functions globally available
    window.openEventModal = openEventModal;
    window.closeEventModal = closeEventModal;
    window.openRegistrationModal = openRegistrationModal;
    window.closeRegistrationModal = closeRegistrationModal;
    window.refreshEvents = loadEvents;

    console.log('Events page initialized successfully!');
});
