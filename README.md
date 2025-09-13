# EventHive - College Events & Club Management System

A modern, responsive, and user-friendly website for managing college events and clubs. Built with HTML, CSS, JavaScript, and Flask.

## Features

### 🏠 Home Page
- Overview of the platform
- Featured upcoming events
- Quick navigation links
- Announcements and latest updates
- Interactive floating cards with animations

### 📅 Events Page
- List of upcoming and past events
- Advanced filtering by category, date, and club
- Event details with registration functionality
- Grid and list view options
- Event registration modal with form validation

### 👥 Clubs Page
- Directory of clubs with descriptions
- Join or follow clubs based on interests
- Club recommendations
- Detailed club information with activities
- Membership application system

### 🔐 Authentication System
- Secure login and signup functionality
- Admin login portal with beautiful gradient design
- Admin dashboard with real-time statistics
- Support for multiple user roles (students, organizers, faculty)
- Remember me functionality
- Social login options (UI ready)

### 📞 Contact Page
- Inquiry and support form
- FAQ section with expandable items
- Contact information and office hours
- Social media links

### 🎨 Design Features
- Modern gradient design (pink → purple → blue)
- Responsive layout for all devices
- Smooth animations and transitions
- Clean typography with Inter font
- Accessible color contrast
- Mobile-first approach

## Technology Stack

- **Frontend**: HTML5, CSS3, JavaScript (ES6+)
- **Backend**: Flask (Python)
- **Database**: SQLite (development)
- **Styling**: Custom CSS with CSS Grid and Flexbox
- **Icons**: Font Awesome
- **Fonts**: Google Fonts (Inter)

## Installation & Setup

### Prerequisites
- Python 3.7 or higher
- pip (Python package installer)

### Installation Steps

1. **Clone or download the project**
   ```bash
   git clone <repository-url>
   cd eventhive
   ```

2. **Create a virtual environment (recommended)**
   ```bash
   python -m venv venv
   
   # On Windows
   venv\Scripts\activate
   
   # On macOS/Linux
   source venv/bin/activate
   ```

3. **Install dependencies**
   ```bash
   pip install -r requirements.txt
   ```

4. **Run the application**
   ```bash
   python app.py
   ```

5. **Open your browser**
   Navigate to `http://localhost:5000`

### Project Structure
```
eventhive/
├── app.py                 # Flask application
├── requirements.txt       # Python dependencies
├── README.md             # Project documentation
├── templates/            # HTML templates
│   ├── index.html        # Home page
│   ├── events.html       # Events page
│   ├── clubs.html        # Clubs page
│   ├── contact.html      # Contact page
│   ├── login.html        # User login page
│   └── admin-login.html  # Admin login page
├── static/               # Static files
│   ├── styles/           # CSS files
│   └── scripts/          # JavaScript files
└── instance/             # Database files (auto-created)
```

## Default Login Credentials

### Admin Login
- **Email**: belast1526@gmail.com
- **Password**: Shehaab@123

### Student Login
- **Email**: student@college.edu
- **Password**: password123

### Club President Login
- **Email**: president@techclub.edu
- **Password**: president123

## Project Structure

```
eventhive/
├── app.py                 # Flask application
├── requirements.txt       # Python dependencies
├── README.md             # Project documentation
├── templates/            # HTML templates
│   ├── index.html        # Home page
│   ├── events.html       # Events page
│   ├── clubs.html        # Clubs page
│   ├── contact.html      # Contact page
│   ├── login.html        # User login page
│   └── admin-login.html  # Admin login page
├── static/               # Static files
│   ├── styles/           # CSS files
│   │   ├── main.css      # Main stylesheet
│   │   ├── admin.css     # Admin login styles
│   │   ├── events.css    # Events page styles
│   │   ├── clubs.css     # Clubs page styles
│   │   ├── contact.css   # Contact page styles
│   │   └── login.css     # Login page styles
│   └── scripts/          # JavaScript files
│       ├── main.js       # Main JavaScript
│       ├── admin.js      # Admin login functionality
│       ├── events.js     # Events page functionality
│       ├── clubs.js      # Clubs page functionality
│       └── contact.js    # Contact page functionality
└── instance/             # Database files (auto-created)
```

## Key Features Implementation

### 🎨 Gradient Design
The admin login portal features a beautiful pink → purple → blue gradient background with floating shapes and smooth animations.

### 📱 Responsive Design
- Mobile-first approach
- Flexible grid layouts
- Touch-friendly buttons and forms
- Optimized for all screen sizes

### 🔒 Security Features
- Password hashing with Werkzeug
- Session management
- Input validation and sanitization
- CSRF protection ready

### ⚡ Performance
- Optimized CSS and JavaScript
- Lazy loading for images
- Efficient database queries
- Minimal external dependencies

## API Endpoints

- `GET /api/events` - Get all events
- `GET /api/clubs` - Get all clubs
- `GET /api/users` - Get all users (admin only)
- `GET /api/dashboard-stats` - Get dashboard statistics
- `POST /api/register-event` - Register for an event
- `POST /api/join-club` - Join a club
- `POST /api/create-event` - Create new event (admin only)
- `POST /api/create-club` - Create new club (admin only)
- `POST /api/login` - User login
- `POST /api/logout` - User logout
- `POST /api/contact` - Submit contact form

## Customization

### Colors
The gradient colors can be customized in the CSS variables:
```css
:root {
    --primary-gradient: linear-gradient(135deg, #ff6b9d, #c44569, #4ecdc4);
    --secondary-gradient: linear-gradient(135deg, #667eea, #764ba2);
    --accent-gradient: linear-gradient(135deg, #f093fb, #f5576c);
}
```

### Database
The application uses SQLite by default. To use a different database, update the `SQLALCHEMY_DATABASE_URI` in `app.py`.

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## License

This project is open source and available under the [MIT License](LICENSE).

## Support

For support or questions, please contact:
- Email: support@eventhive.edu
- Phone: +1 (555) 123-4567

## Future Enhancements

- [ ] Google Calendar integration
- [ ] Email notifications
- [ ] Social media sharing
- [ ] Advanced search functionality
- [ ] Event feedback system
- [ ] Mobile app development
- [ ] Real-time notifications
- [ ] File upload for events/clubs
- [ ] Advanced admin dashboard
- [ ] Analytics and reporting

---

**EventHive** - Connecting students through events and clubs for a vibrant campus life! 🎓✨
