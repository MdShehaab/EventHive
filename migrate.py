#!/usr/bin/env python3
"""
EventHive Database Migration Script
This script handles database initialization and migrations
"""

import os
import sys
from datetime import datetime
from flask import Flask
from flask_sqlalchemy import SQLAlchemy
from werkzeug.security import generate_password_hash

# Add the current directory to Python path
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))

from app import app, db, User, Event, Club, EventRegistration, ClubMembership
from dotenv import load_dotenv

# Load environment variables
load_dotenv()

def init_database():
    """Initialize the database with tables and sample data"""
    print("🔄 Initializing database...")
    
    with app.app_context():
        # Create all tables
        db.create_all()
        print("✅ Database tables created")
        
        # Check if database is empty
        if User.query.count() > 0:
            print("ℹ️  Database already contains data, skipping sample data creation")
            return
        
        print("📝 Creating sample data...")
        
        # Create admin user
        admin = User(
            email=os.getenv('ADMIN_EMAIL', 'admin@eventhive.edu'),
            password_hash=generate_password_hash(os.getenv('ADMIN_PASSWORD', 'admin123')),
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
        print("✅ Sample users created")
        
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
        print("✅ Sample club created")
        
        # Create sample events
        from datetime import timedelta
        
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
        
        db.session.commit()
        print("✅ Sample events created")
        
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
            status='confirmed'
        )
        db.session.add(reg2)
        
        reg3 = EventRegistration(
            user_id=student.id,
            event_id=workshop_event.id,
            status='confirmed'
        )
        db.session.add(reg3)
        
        db.session.commit()
        print("✅ Sample registrations created")
        
        print("🎉 Database initialization completed successfully!")

def backup_database():
    """Create a backup of the current database"""
    print("💾 Creating database backup...")
    
    with app.app_context():
        backup_filename = f"backup_{datetime.now().strftime('%Y%m%d_%H%M%S')}.db"
        backup_path = os.path.join('instance', backup_filename)
        
        # Get database path
        db_path = app.config['SQLALCHEMY_DATABASE_URI'].replace('sqlite:///', '')
        
        if os.path.exists(db_path):
            import shutil
            shutil.copy2(db_path, backup_path)
            print(f"✅ Backup created: {backup_path}")
        else:
            print("❌ Database file not found")

def reset_database():
    """Reset the database (WARNING: This will delete all data)"""
    print("⚠️  WARNING: This will delete all data!")
    response = input("Are you sure you want to reset the database? (yes/no): ")
    
    if response.lower() == 'yes':
        with app.app_context():
            db.drop_all()
            db.create_all()
            print("✅ Database reset completed")
    else:
        print("❌ Database reset cancelled")

def show_stats():
    """Show database statistics"""
    print("📊 Database Statistics:")
    
    with app.app_context():
        users_count = User.query.count()
        events_count = Event.query.count()
        clubs_count = Club.query.count()
        registrations_count = EventRegistration.query.count()
        memberships_count = ClubMembership.query.count()
        
        print(f"   Users: {users_count}")
        print(f"   Events: {events_count}")
        print(f"   Clubs: {clubs_count}")
        print(f"   Event Registrations: {registrations_count}")
        print(f"   Club Memberships: {memberships_count}")

def main():
    """Main migration script"""
    if len(sys.argv) < 2:
        print("Usage: python migrate.py [init|backup|reset|stats]")
        print("  init   - Initialize database with sample data")
        print("  backup - Create database backup")
        print("  reset  - Reset database (WARNING: deletes all data)")
        print("  stats  - Show database statistics")
        sys.exit(1)
    
    command = sys.argv[1].lower()
    
    if command == 'init':
        init_database()
    elif command == 'backup':
        backup_database()
    elif command == 'reset':
        reset_database()
    elif command == 'stats':
        show_stats()
    else:
        print(f"Unknown command: {command}")
        sys.exit(1)

if __name__ == '__main__':
    main()
