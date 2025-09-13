from flask import Flask, render_template, request, jsonify, session, redirect, url_for, flash
from flask_sqlalchemy import SQLAlchemy
from werkzeug.security import generate_password_hash, check_password_hash
from datetime import datetime, timedelta
import os
import json
from dotenv import load_dotenv

# Load environment variables
load_dotenv()

app = Flask(__name__)

# Configuration for Vercel
app.config['SECRET_KEY'] = os.getenv('SECRET_KEY', 'your-secret-key-here')
app.config['SQLALCHEMY_DATABASE_URI'] = os.getenv('DATABASE_URL', 'sqlite:///eventhive.db')
app.config['SQLALCHEMY_TRACK_MODIFICATIONS'] = False

# Production security settings
if os.getenv('FLASK_ENV') == 'production':
    app.config['SESSION_COOKIE_SECURE'] = True
    app.config['SESSION_COOKIE_HTTPONLY'] = True
    app.config['SESSION_COOKIE_SAMESITE'] = 'Lax'

db = SQLAlchemy(app)

# Database Models
class User(db.Model):
    id = db.Column(db.Integer, primary_key=True)
    email = db.Column(db.String(120), unique=True, nullable=False)
    password_hash = db.Column(db.String(128), nullable=False)
    first_name = db.Column(db.String(50), nullable=False)
    last_name = db.Column(db.String(50), nullable=False)
    student_id = db.Column(db.String(20), unique=True, nullable=False)
    role = db.Column(db.String(20), default='student')  # student, admin, organizer
    created_at = db.Column(db.DateTime, default=datetime.utcnow)
    
    # Relationships
    event_registrations = db.relationship('EventRegistration', backref='user', lazy=True)
    club_memberships = db.relationship('ClubMembership', backref='user', lazy=True)

class Event(db.Model):
    id = db.Column(db.Integer, primary_key=True)
    title = db.Column(db.String(200), nullable=False)
    description = db.Column(db.Text, nullable=False)
    date = db.Column(db.Date, nullable=False)
    time = db.Column(db.Time, nullable=False)
    location = db.Column(db.String(200), nullable=False)
    category = db.Column(db.String(50), nullable=False)
    club_id = db.Column(db.Integer, db.ForeignKey('club.id'), nullable=True)
    capacity = db.Column(db.Integer, nullable=False)
    created_by = db.Column(db.Integer, db.ForeignKey('user.id'), nullable=False)
    created_at = db.Column(db.DateTime, default=datetime.utcnow)
    
    # Relationships
    registrations = db.relationship('EventRegistration', backref='event', lazy=True)
    club = db.relationship('Club', backref='events')

class Club(db.Model):
    id = db.Column(db.Integer, primary_key=True)
    name = db.Column(db.String(100), nullable=False)
    description = db.Column(db.Text, nullable=False)
    category = db.Column(db.String(50), nullable=False)
    president_id = db.Column(db.Integer, db.ForeignKey('user.id'), nullable=False)
    email = db.Column(db.String(120), nullable=False)
    created_at = db.Column(db.DateTime, default=datetime.utcnow)
    
    # Relationships
    memberships = db.relationship('ClubMembership', backref='club', lazy=True)
    president = db.relationship('User', backref='president_clubs')

class EventRegistration(db.Model):
    id = db.Column(db.Integer, primary_key=True)
    user_id = db.Column(db.Integer, db.ForeignKey('user.id'), nullable=False)
    event_id = db.Column(db.Integer, db.ForeignKey('event.id'), nullable=False)
    registration_date = db.Column(db.DateTime, default=datetime.utcnow)
    status = db.Column(db.String(20), default='confirmed')  # confirmed, cancelled, waitlist
    
    # Unique constraint to prevent duplicate registrations
    __table_args__ = (db.UniqueConstraint('user_id', 'event_id', name='unique_user_event'),)

class ClubMembership(db.Model):
    id = db.Column(db.Integer, primary_key=True)
    user_id = db.Column(db.Integer, db.ForeignKey('user.id'), nullable=False)
    club_id = db.Column(db.Integer, db.ForeignKey('club.id'), nullable=False)
    join_date = db.Column(db.DateTime, default=datetime.utcnow)
    status = db.Column(db.String(20), default='pending')  # pending, approved, rejected
    
    # Unique constraint to prevent duplicate memberships
    __table_args__ = (db.UniqueConstraint('user_id', 'club_id', name='unique_user_club'),)

# Routes
@app.route('/')
def index():
    return render_template('index.html')

@app.route('/events')
def events():
    return render_template('events.html')

@app.route('/clubs')
def clubs():
    return render_template('clubs.html')

@app.route('/contact')
def contact():
    return render_template('contact.html')

@app.route('/login')
def login():
    return render_template('login.html')

@app.route('/admin-login')
def admin_login():
    return render_template('admin-login.html')

@app.route('/admin-dashboard')
def admin_dashboard():
    return render_template('admin-dashboard.html')

# API Routes
@app.route('/api/events')
def api_events():
    events = Event.query.filter(Event.date >= datetime.now().date()).all()
    events_data = []
    
    for event in events:
        registrations_count = EventRegistration.query.filter_by(event_id=event.id, status='confirmed').count()
        events_data.append({
            'id': event.id,
            'title': event.title,
            'description': event.description,
            'date': event.date.strftime('%Y-%m-%d'),
            'time': event.time.strftime('%H:%M'),
            'location': event.location,
            'category': event.category,
            'capacity': event.capacity,
            'registered': registrations_count,
            'club_name': event.club.name if event.club else None
        })
    
    return jsonify(events_data)

@app.route('/api/clubs')
def api_clubs():
    clubs = Club.query.all()
    clubs_data = []
    
    for club in clubs:
        members_count = ClubMembership.query.filter_by(club_id=club.id, status='approved').count()
        events_count = Event.query.filter_by(club_id=club.id).count()
        clubs_data.append({
            'id': club.id,
            'name': club.name,
            'description': club.description,
            'category': club.category,
            'members': members_count,
            'events': events_count,
            'president': f"{club.president.first_name} {club.president.last_name}",
            'email': club.email
        })
    
    return jsonify(clubs_data)

@app.route('/api/register-event', methods=['POST'])
def register_event():
    data = request.get_json()
    
    # Check if user is logged in
    if 'user_id' not in session:
        return jsonify({'success': False, 'message': 'Please log in to register for events'}), 401
    
    user_id = session['user_id']
    event_id = data.get('event_id')
    
    # Check if event exists
    event = Event.query.get(event_id)
    if not event:
        return jsonify({'success': False, 'message': 'Event not found'}), 404
    
    # Check if already registered
    existing_registration = EventRegistration.query.filter_by(
        user_id=user_id, event_id=event_id
    ).first()
    
    if existing_registration:
        return jsonify({'success': False, 'message': 'You are already registered for this event'}), 400
    
    # Check capacity
    current_registrations = EventRegistration.query.filter_by(
        event_id=event_id, status='confirmed'
    ).count()
    
    if current_registrations >= event.capacity:
        return jsonify({'success': False, 'message': 'Event is full'}), 400
    
    # Create registration
    registration = EventRegistration(
        user_id=user_id,
        event_id=event_id,
        status='confirmed'
    )
    
    db.session.add(registration)
    db.session.commit()
    
    return jsonify({'success': True, 'message': 'Successfully registered for the event'})

@app.route('/api/join-club', methods=['POST'])
def join_club():
    data = request.get_json()
    
    # Check if user is logged in
    if 'user_id' not in session:
        return jsonify({'success': False, 'message': 'Please log in to join clubs'}), 401
    
    user_id = session['user_id']
    club_id = data.get('club_id')
    
    # Check if club exists
    club = Club.query.get(club_id)
    if not club:
        return jsonify({'success': False, 'message': 'Club not found'}), 404
    
    # Check if already a member
    existing_membership = ClubMembership.query.filter_by(
        user_id=user_id, club_id=club_id
    ).first()
    
    if existing_membership:
        return jsonify({'success': False, 'message': 'You are already a member of this club'}), 400
    
    # Create membership request
    membership = ClubMembership(
        user_id=user_id,
        club_id=club_id,
        status='pending'
    )
    
    db.session.add(membership)
    db.session.commit()
    
    return jsonify({'success': True, 'message': 'Your membership request has been submitted'})

@app.route('/api/login', methods=['POST'])
def api_login():
    data = request.get_json()
    email = data.get('email')
    password = data.get('password')
    
    user = User.query.filter_by(email=email).first()
    
    if user and check_password_hash(user.password_hash, password):
        session['user_id'] = user.id
        session['user_email'] = user.email
        session['user_role'] = user.role
        
        return jsonify({
            'success': True,
            'message': 'Login successful',
            'user': {
                'id': user.id,
                'email': user.email,
                'name': f"{user.first_name} {user.last_name}",
                'role': user.role
            }
        })
    else:
        return jsonify({'success': False, 'message': 'Invalid email or password'}), 401

@app.route('/api/logout', methods=['POST'])
def api_logout():
    session.clear()
    return jsonify({'success': True, 'message': 'Logged out successfully'})

@app.route('/api/contact', methods=['POST'])
def api_contact():
    data = request.get_json()
    
    # In a real application, you would save this to a database or send an email
    print(f"Contact form submission: {data}")
    
    return jsonify({'success': True, 'message': 'Thank you for your message! We\'ll get back to you within 24 hours.'})

@app.route('/api/dashboard-stats')
def api_dashboard_stats():
    # Get statistics for the dashboard
    total_events = Event.query.count()
    total_clubs = Club.query.count()
    total_users = User.query.count()
    total_registrations = EventRegistration.query.count()
    
    return jsonify({
        'total_events': total_events,
        'total_clubs': total_clubs,
        'total_users': total_users,
        'total_registrations': total_registrations
    })

@app.route('/api/users')
def api_users():
    users = User.query.all()
    users_data = []
    
    for user in users:
        users_data.append({
            'id': user.id,
            'first_name': user.first_name,
            'last_name': user.last_name,
            'email': user.email,
            'student_id': user.student_id,
            'role': user.role,
            'created_at': user.created_at.strftime('%Y-%m-%d')
        })
    
    return jsonify(users_data)

@app.route('/api/create-event', methods=['POST'])
def api_create_event():
    data = request.get_json()
    
    # Check if user is logged in as admin
    if 'user_id' not in session:
        return jsonify({'success': False, 'message': 'Please log in to create events'}), 401
    
    user = User.query.get(session['user_id'])
    if not user or user.role != 'admin':
        return jsonify({'success': False, 'message': 'Admin access required'}), 403
    
    try:
        # Create new event
        event = Event(
            title=data.get('title'),
            description=data.get('description'),
            date=datetime.strptime(data.get('date'), '%Y-%m-%d').date(),
            time=datetime.strptime(data.get('time'), '%H:%M').time(),
            location=data.get('location'),
            category=data.get('category'),
            capacity=int(data.get('capacity')),
            created_by=user.id
        )
        
        db.session.add(event)
        db.session.commit()
        
        return jsonify({'success': True, 'message': 'Event created successfully'})
    except Exception as e:
        return jsonify({'success': False, 'message': str(e)}), 400

@app.route('/api/create-club', methods=['POST'])
def api_create_club():
    data = request.get_json()
    
    # Check if user is logged in as admin
    if 'user_id' not in session:
        return jsonify({'success': False, 'message': 'Please log in to create clubs'}), 401
    
    user = User.query.get(session['user_id'])
    if not user or user.role != 'admin':
        return jsonify({'success': False, 'message': 'Admin access required'}), 403
    
    try:
        # Create new club
        club = Club(
            name=data.get('name'),
            description=data.get('description'),
            category=data.get('category'),
            email=data.get('email'),
            president_id=user.id  # Admin becomes president for now
        )
        
        db.session.add(club)
        db.session.commit()
        
        return jsonify({'success': True, 'message': 'Club created successfully'})
    except Exception as e:
        return jsonify({'success': False, 'message': str(e)}), 400

@app.route('/api/registrations')
def api_registrations():
    # Get all registrations with user and event details
    registrations = db.session.query(EventRegistration, User, Event).join(
        User, EventRegistration.user_id == User.id
    ).join(
        Event, EventRegistration.event_id == Event.id
    ).all()
    
    registrations_data = []
    for registration, user, event in registrations:
        registrations_data.append({
            'id': registration.id,
            'user_name': f"{user.first_name} {user.last_name}",
            'user_email': user.email,
            'user_phone': getattr(registration, 'phone', 'N/A'),
            'student_id': user.student_id,
            'event_title': event.title,
            'event_date': event.date.strftime('%Y-%m-%d'),
            'event_time': event.time.strftime('%H:%M'),
            'event_location': event.location,
            'registration_date': registration.registration_date.strftime('%Y-%m-%d %H:%M'),
            'status': registration.status,
            'notes': getattr(registration, 'notes', '') or ''
        })
    
    return jsonify(registrations_data)

# Initialize database
def init_db():
    with app.app_context():
        db.create_all()
        
        # Create sample data if database is empty
        if User.query.count() == 0:
            # Create admin user
            admin = User(
                email='belast1526@gmail.com',
                password_hash=generate_password_hash('Shehaab@123'),
                first_name='Admin',
                last_name='User',
                student_id='ADMIN001',
                role='admin'
            )
            db.session.add(admin)
            
            # Create sample student
            student = User(
                email='student@college.edu',
                password_hash=generate_password_hash('password123'),
                first_name='John',
                last_name='Doe',
                student_id='STU001',
                role='student'
            )
            db.session.add(student)
            
            # Create sample club president
            president = User(
                email='president@techclub.edu',
                password_hash=generate_password_hash('president123'),
                first_name='Sarah',
                last_name='Johnson',
                student_id='STU002',
                role='organizer'
            )
            db.session.add(president)
            
            db.session.commit()
            
            # Create sample club
            tech_club = Club(
                name='Tech Club',
                description='Explore the latest in technology, participate in hackathons, and build amazing projects.',
                category='tech',
                president_id=president.id,
                email='tech@college.edu'
            )
            db.session.add(tech_club)
            db.session.commit()
            
            # Create sample event
            sample_event = Event(
                title='Tech Conference 2024',
                description='Join us for the biggest tech conference of the year featuring industry leaders.',
                date=datetime.now().date() + timedelta(days=30),
                time=datetime.strptime('09:00', '%H:%M').time(),
                location='Main Auditorium',
                category='tech',
                club_id=tech_club.id,
                capacity=200,
                created_by=president.id
            )
            db.session.add(sample_event)
            
            # Create sample registrations
            reg1 = EventRegistration(
                user_id=student.id,
                event_id=sample_event.id,
                status='confirmed'
            )
            db.session.add(reg1)
            
            reg2 = EventRegistration(
                user_id=president.id,
                event_id=sample_event.id,
                status='pending'
            )
            db.session.add(reg2)
            
            # Create another event for more registrations
            workshop_event = Event(
                title='Python Workshop',
                description='Learn Python programming from basics to advanced concepts.',
                date=datetime.now().date() + timedelta(days=7),
                time=datetime.strptime('10:00', '%H:%M').time(),
                location='Computer Lab 3',
                category='workshop',
                club_id=tech_club.id,
                capacity=50,
                created_by=president.id
            )
            db.session.add(workshop_event)
            
            reg3 = EventRegistration(
                user_id=student.id,
                event_id=workshop_event.id,
                status='confirmed'
            )
            db.session.add(reg3)
            
            db.session.commit()
            
            print("Sample data created successfully!")

# Initialize database on startup
init_db()

# Export the app for Vercel
handler = app
