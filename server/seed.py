from app import app, db
from models import User, Shelf, Book
from models import db, User, Shelf, Book, Comment, Rating

from werkzeug.security import generate_password_hash

with app.app_context():
    
    db.drop_all()
    db.create_all()
    

    user1 = User(
        username='Shannon',
        email='shannon@gmail.com',
        password_hash=generate_password_hash('Shannon123'),
        role='user'
    )
    
    user2 = User(
        username='Johhny',
        email='johhny@gmail.com',
        password_hash=generate_password_hash('Johhny123'),
        role='user'
    )
    
    admin = User(
        username='Admin',
        email='admin@gmail.com',
        password_hash=generate_password_hash('admin123'),
        role='admin'
    )
    
    db.session.add_all([user1, user2, admin])
    db.session.commit()
    
    shelf1 = Shelf(name='Fiction', user_id=user1.id)
    shelf2 = Shelf(name='Romance', user_id=user1.id)
    shelf3 = Shelf(name='Mystery', user_id=user2.id)
    
    db.session.add_all([shelf1, shelf2, shelf3])
    db.session.commit()
    
    book1 = Book(
        title='Pride and Prejudice',
        author='Jane Austen',
        year=1813,
        shelf_id=shelf1.id
    )
    
    book2 = Book(
        title='Binding 13',
        author='Chloe Walsh',
        year=2018,
        shelf_id=shelf2.id
    )
    
    book3 = Book(
        title='Then Naturals',
        author='Jennifer Lynn Barnes',
        year=2013,
        shelf_id=shelf3.id
    )
    
    db.session.add_all([book1, book2, book3])
    db.session.commit()
    
    
    comment1 = Comment(
        body='A classic American novel!',
        user_id=user2.id,
        book_id=book1.id
    )
    
    comment2 = Comment(
        body='One of the best sci-fi books ever written.',
        user_id=user1.id,
        book_id=book2.id
    )
    
    db.session.add_all([comment1, comment2])
    db.session.commit()
    

    rating1 = Rating(
        score=5,
        user_id=user2.id,
        book_id=book1.id
    )
    
    rating2 = Rating(
        score=4,
        user_id=user1.id,
        book_id=book2.id
    )
    
    rating3 = Rating(
        score=5,
        user_id=admin.id,
        book_id=book2.id
    )
    
    db.session.add_all([rating1, rating2, rating3])
    db.session.commit()
    
    print("Database seeded successfully!")