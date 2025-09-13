// Clubs Page JavaScript
document.addEventListener('DOMContentLoaded', function() {
    // Sample clubs data
    const clubsData = [
        {
            id: 'tech-club',
            name: 'Tech Club',
            description: 'Explore the latest in technology, participate in hackathons, and build amazing projects with fellow tech enthusiasts. We organize coding competitions, tech talks, and hands-on workshops.',
            category: 'tech',
            members: 250,
            events: 15,
            president: 'Sarah Johnson',
            email: 'tech@college.edu',
            icon: 'fas fa-laptop-code',
            size: 'large',
            activity: 'high',
            activities: [
                { title: 'Weekly Coding Meetup', date: '2024-03-20', icon: 'fas fa-code' },
                { title: 'AI Workshop', date: '2024-03-18', icon: 'fas fa-robot' },
                { title: 'Hackathon 2024', date: '2024-03-15', icon: 'fas fa-trophy' }
            ]
        },
        {
            id: 'music-club',
            name: 'Music Club',
            description: 'Express your musical talents, join jam sessions, and perform at campus events. All skill levels welcome! We have practice rooms, instruments, and regular performances.',
            category: 'arts',
            members: 120,
            events: 8,
            president: 'Michael Chen',
            email: 'music@college.edu',
            icon: 'fas fa-music',
            size: 'medium',
            activity: 'medium',
            activities: [
                { title: 'Open Mic Night', date: '2024-03-22', icon: 'fas fa-microphone' },
                { title: 'Band Practice', date: '2024-03-19', icon: 'fas fa-guitar' },
                { title: 'Music Theory Class', date: '2024-03-17', icon: 'fas fa-music' }
            ]
        },
        {
            id: 'art-club',
            name: 'Art Club',
            description: 'Unleash your creativity through various art forms. Participate in exhibitions and collaborative projects. We provide materials and studio space for all members.',
            category: 'arts',
            members: 80,
            events: 12,
            president: 'Emma Rodriguez',
            email: 'art@college.edu',
            icon: 'fas fa-paint-brush',
            size: 'medium',
            activity: 'high',
            activities: [
                { title: 'Art Exhibition', date: '2024-03-28', icon: 'fas fa-palette' },
                { title: 'Painting Workshop', date: '2024-03-25', icon: 'fas fa-brush' },
                { title: 'Sculpture Class', date: '2024-03-21', icon: 'fas fa-cube' }
            ]
        },
        {
            id: 'sports-club',
            name: 'Sports Club',
            description: 'Stay active and competitive with various sports activities. We organize tournaments, fitness sessions, and recreational games for all skill levels.',
            category: 'sports',
            members: 180,
            events: 20,
            president: 'David Kim',
            email: 'sports@college.edu',
            icon: 'fas fa-basketball-ball',
            size: 'large',
            activity: 'high',
            activities: [
                { title: 'Basketball Tournament', date: '2024-04-05', icon: 'fas fa-basketball-ball' },
                { title: 'Fitness Bootcamp', date: '2024-03-30', icon: 'fas fa-dumbbell' },
                { title: 'Soccer Match', date: '2024-03-27', icon: 'fas fa-futbol' }
            ]
        },
        {
            id: 'debate-club',
            name: 'Debate Club',
            description: 'Develop critical thinking and public speaking skills through competitive debate. We participate in tournaments and organize practice sessions.',
            category: 'academic',
            members: 45,
            events: 6,
            president: 'Alex Thompson',
            email: 'debate@college.edu',
            icon: 'fas fa-comments',
            size: 'small',
            activity: 'medium',
            activities: [
                { title: 'Debate Competition', date: '2024-04-18', icon: 'fas fa-trophy' },
                { title: 'Public Speaking Workshop', date: '2024-04-10', icon: 'fas fa-microphone' },
                { title: 'Practice Session', date: '2024-04-05', icon: 'fas fa-comments' }
            ]
        },
        {
            id: 'environmental-club',
            name: 'Environmental Club',
            description: 'Make a positive impact on the environment through awareness campaigns, clean-up drives, and sustainable initiatives on campus.',
            category: 'social',
            members: 65,
            events: 10,
            president: 'Lisa Park',
            email: 'environment@college.edu',
            icon: 'fas fa-leaf',
            size: 'medium',
            activity: 'medium',
            activities: [
                { title: 'Campus Cleanup', date: '2024-04-25', icon: 'fas fa-recycle' },
                { title: 'Sustainability Workshop', date: '2024-04-15', icon: 'fas fa-seedling' },
                { title: 'Tree Planting', date: '2024-04-08', icon: 'fas fa-tree' }
            ]
        },
        {
            id: 'photography-club',
            name: 'Photography Club',
            description: 'Capture moments and learn photography techniques. We organize photo walks, exhibitions, and workshops on various photography styles.',
            category: 'arts',
            members: 90,
            events: 9,
            president: 'James Wilson',
            email: 'photo@college.edu',
            icon: 'fas fa-camera',
            size: 'medium',
            activity: 'medium',
            activities: [
                { title: 'Photo Walk', date: '2024-04-12', icon: 'fas fa-camera' },
                { title: 'Portrait Workshop', date: '2024-04-05', icon: 'fas fa-user' },
                { title: 'Photo Exhibition', date: '2024-03-30', icon: 'fas fa-images' }
            ]
        },
        {
            id: 'career-club',
            name: 'Career Development Club',
            description: 'Prepare for your professional future with resume workshops, interview preparation, and networking events with industry professionals.',
            category: 'professional',
            members: 110,
            events: 7,
            president: 'Rachel Green',
            email: 'career@college.edu',
            icon: 'fas fa-briefcase',
            size: 'medium',
            activity: 'high',
            activities: [
                { title: 'Career Fair', date: '2024-05-02', icon: 'fas fa-handshake' },
                { title: 'Resume Workshop', date: '2024-04-20', icon: 'fas fa-file-alt' },
                { title: 'Networking Event', date: '2024-04-12', icon: 'fas fa-users' }
            ]
        }
    ];

    // DOM elements
    const clubsGrid = document.getElementById('clubsGrid');
    const clubsList = document.getElementById('clubsList');
    const categoryFilter = document.getElementById('categoryFilter');
    const sizeFilter = document.getElementById('sizeFilter');
    const activityFilter = document.getElementById('activityFilter');
    const searchInput = document.getElementById('searchInput');
    const clearFiltersBtn = document.getElementById('clearFilters');
    const viewToggle = document.querySelectorAll('.view-btn');
    const clubModal = document.getElementById('clubModal');
    const joinModal = document.getElementById('joinModal');

    // State
    let filteredClubs = [...clubsData];
    let currentView = 'grid';
    let currentClub = null;

    // Initialize
    renderClubs();
    setupEventListeners();

    function setupEventListeners() {
        // Filter event listeners
        categoryFilter.addEventListener('change', applyFilters);
        sizeFilter.addEventListener('change', applyFilters);
        activityFilter.addEventListener('change', applyFilters);
        searchInput.addEventListener('input', debounce(applyFilters, 300));
        clearFiltersBtn.addEventListener('click', clearFilters);

        // View toggle
        viewToggle.forEach(btn => {
            btn.addEventListener('click', function() {
                viewToggle.forEach(b => b.classList.remove('active'));
                this.classList.add('active');
                currentView = this.dataset.view;
                renderClubs();
            });
        });

        // Modal event listeners
        setupModalListeners();
    }

    function setupModalListeners() {
        // Club modal
        const modalClose = document.getElementById('modalClose');
        const joinModalClose = document.getElementById('joinModalClose');
        const joinClubBtn = document.getElementById('joinClubBtn');
        const followClubBtn = document.getElementById('followClubBtn');
        const cancelJoin = document.getElementById('cancelJoin');
        const joinForm = document.getElementById('joinForm');

        modalClose.addEventListener('click', closeClubModal);
        joinModalClose.addEventListener('click', closeJoinModal);
        cancelJoin.addEventListener('click', closeJoinModal);
        joinClubBtn.addEventListener('click', openJoinModal);
        followClubBtn.addEventListener('click', followClub);
        joinForm.addEventListener('submit', handleJoinApplication);

        // Close modals when clicking outside
        clubModal.addEventListener('click', function(e) {
            if (e.target === clubModal) closeClubModal();
        });

        joinModal.addEventListener('click', function(e) {
            if (e.target === joinModal) closeJoinModal();
        });
    }

    function renderClubs() {
        if (currentView === 'grid') {
            renderGridView();
        } else {
            renderListView();
        }
    }

    function renderGridView() {
        clubsGrid.innerHTML = filteredClubs.map(club => `
            <div class="club-card" onclick="openClubModal('${club.id}')">
                <div class="club-card-header">
                    <i class="${club.icon}"></i>
                    <div class="club-category">${getCategoryName(club.category)}</div>
                </div>
                <div class="club-card-content">
                    <h3 class="club-title">${club.name}</h3>
                    <div class="club-meta">
                        <div class="club-meta-item">
                            <i class="fas fa-users"></i>
                            <span>${club.members} members</span>
                        </div>
                        <div class="club-meta-item">
                            <i class="fas fa-calendar"></i>
                            <span>${club.events} events</span>
                        </div>
                        <div class="club-meta-item">
                            <i class="fas fa-user-tie"></i>
                            <span>${club.president}</span>
                        </div>
                    </div>
                    <p class="club-description">${club.description}</p>
                    <div class="club-footer">
                        <div class="club-members">
                            <i class="fas fa-users"></i>
                            <span>${club.members} members</span>
                        </div>
                        <div class="club-actions">
                            <button class="btn btn-primary btn-small" onclick="event.stopPropagation(); openClubModal('${club.id}')">
                                View Details
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        `).join('');

        clubsGrid.style.display = 'grid';
        clubsList.style.display = 'none';
    }

    function renderListView() {
        clubsList.innerHTML = filteredClubs.map(club => `
            <div class="club-list-item" onclick="openClubModal('${club.id}')">
                <div class="club-list-image">
                    <i class="${club.icon}"></i>
                </div>
                <div class="club-list-content">
                    <h3 class="club-list-title">${club.name}</h3>
                    <div class="club-list-meta">
                        <div class="club-list-meta-item">
                            <i class="fas fa-users"></i>
                            <span>${club.members} members</span>
                        </div>
                        <div class="club-list-meta-item">
                            <i class="fas fa-calendar"></i>
                            <span>${club.events} events</span>
                        </div>
                        <div class="club-list-meta-item">
                            <i class="fas fa-tag"></i>
                            <span>${getCategoryName(club.category)}</span>
                        </div>
                        <div class="club-list-meta-item">
                            <i class="fas fa-user-tie"></i>
                            <span>${club.president}</span>
                        </div>
                    </div>
                    <p class="club-list-description">${club.description}</p>
                    <div class="club-list-actions">
                        <button class="btn btn-primary btn-small" onclick="event.stopPropagation(); openClubModal('${club.id}')">
                            View Details
                        </button>
                    </div>
                </div>
            </div>
        `).join('');

        clubsGrid.style.display = 'none';
        clubsList.style.display = 'flex';
    }

    function applyFilters() {
        const category = categoryFilter.value;
        const size = sizeFilter.value;
        const activity = activityFilter.value;
        const search = searchInput.value.toLowerCase();

        filteredClubs = clubsData.filter(club => {
            const matchesCategory = !category || club.category === category;
            const matchesSize = !size || club.size === size;
            const matchesActivity = !activity || club.activity === activity;
            const matchesSearch = !search || 
                club.name.toLowerCase().includes(search) ||
                club.description.toLowerCase().includes(search) ||
                club.president.toLowerCase().includes(search);

            return matchesCategory && matchesSize && matchesActivity && matchesSearch;
        });

        renderClubs();
    }

    function clearFilters() {
        categoryFilter.value = '';
        sizeFilter.value = '';
        activityFilter.value = '';
        searchInput.value = '';
        applyFilters();
    }

    function openClubModal(clubId) {
        currentClub = clubsData.find(club => club.id === clubId);
        if (!currentClub) return;

        // Populate modal content
        document.getElementById('modalClubName').textContent = currentClub.name;
        document.getElementById('modalClubIcon').className = currentClub.icon;
        document.getElementById('modalClubMembers').textContent = `${currentClub.members} members`;
        document.getElementById('modalClubEvents').textContent = `${currentClub.events} events this year`;
        document.getElementById('modalClubCategory').textContent = getCategoryName(currentClub.category);
        document.getElementById('modalClubPresident').textContent = currentClub.president;
        document.getElementById('modalClubEmail').textContent = currentClub.email;
        document.getElementById('modalClubDescription').textContent = currentClub.description;

        // Populate activities
        const activitiesContainer = document.getElementById('modalClubActivities');
        activitiesContainer.innerHTML = currentClub.activities.map(activity => `
            <div class="activity-item">
                <div class="activity-icon">
                    <i class="${activity.icon}"></i>
                </div>
                <div class="activity-content">
                    <div class="activity-title">${activity.title}</div>
                    <div class="activity-date">${formatDate(activity.date)}</div>
                </div>
            </div>
        `).join('');

        // Show modal
        clubModal.classList.add('show');
        document.body.style.overflow = 'hidden';
    }

    function closeClubModal() {
        clubModal.classList.remove('show');
        document.body.style.overflow = 'auto';
    }

    function openJoinModal() {
        closeClubModal();
        joinModal.classList.add('show');
        document.body.style.overflow = 'hidden';
    }

    function closeJoinModal() {
        joinModal.classList.remove('show');
        document.body.style.overflow = 'auto';
        document.getElementById('joinForm').reset();
    }

    function followClub() {
        showNotification(`You're now following ${currentClub.name}! You'll receive updates about their activities.`, 'success');
    }

    function handleJoinApplication(e) {
        e.preventDefault();
        
        const formData = new FormData(e.target);
        const applicationData = Object.fromEntries(formData.entries());

        // Simulate application submission
        showNotification(`Your application to join ${currentClub.name} has been submitted! You'll hear back within 2-3 business days.`, 'success');
        closeJoinModal();
        
        // In a real app, you would send this data to the server
        console.log('Join application data:', applicationData);
    }

    // Utility functions
    function formatDate(dateString) {
        const date = new Date(dateString);
        return date.toLocaleDateString('en-US', {
            month: 'short',
            day: 'numeric',
            year: 'numeric'
        });
    }

    function getCategoryName(category) {
        const categories = {
            'academic': 'Academic',
            'arts': 'Arts & Culture',
            'sports': 'Sports & Fitness',
            'tech': 'Technology',
            'social': 'Social & Community',
            'professional': 'Professional'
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
    window.openClubModal = openClubModal;
    window.closeClubModal = closeClubModal;
    window.openJoinModal = openJoinModal;
    window.closeJoinModal = closeJoinModal;

    console.log('Clubs page initialized successfully!');
});
