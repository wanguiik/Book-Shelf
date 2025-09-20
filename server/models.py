from flask_bcrypt import Bcrypt
from flask_sqlalchemy import SQLAlchemy

db = SQLAlchemy()
bcrypt = Bcrypt()


class User(db.Model):
    id = db.Column(db.Integer, primary_key=True)
    username = db.Column(db.String(80), unique=True, nullable=False)
    email = db.Column(db.String, unique=True, nullable=False)
    password_hash = db.Column(db.String, nullable=False)
    role = db.Column (db.String, nullable=False, default='user')

    def set_password(self, password):
    
        self.password_hash = bcrypt.generate_password_hash(password).decode("utf-8")


    
    def check_password(self, password):
       
        return bcrypt.check_password_hash(self.password_hash, password)

    
    shelves = db.relationship("Shelf", back_populates="user", cascade="all, delete-orphan")
    comments = db.relationship("Comment", back_populates="user", cascade="all, delete-orphan")
    ratings = db.relationship("Rating", back_populates="user", cascade="all, delete-orphan")

    def __repr__(self):
        return f"<User {self.username}>"


class Shelf(db.Model):
    id = db.Column(db.Integer, primary_key=True)
    name = db.Column(db.String(100), nullable=False)


    user_id = db.Column(db.Integer, db.ForeignKey("user.id"), nullable=False)
    user = db.relationship("User", back_populates="shelves")


    books = db.relationship("Book", back_populates="shelf", cascade="all, delete-orphan")

    def __repr__(self):
        return f"<Shelf {self.name}>"


class Book(db.Model):
    id = db.Column(db.Integer, primary_key=True)
    title = db.Column(db.String(120), nullable=False)
    author = db.Column(db.String(120), nullable=False)
    year = db.Column(db.String(4))

    shelf_id = db.Column(db.Integer, db.ForeignKey("shelf.id"), nullable=False)
    shelf = db.relationship("Shelf", back_populates="books")

    comments = db.relationship("Comment", back_populates="book", cascade="all, delete-orphan")
    ratings = db.relationship("Rating", back_populates="book", cascade="all, delete-orphan")

    def __repr__(self):
        return f"<Book {self.title} by {self.author}>"


class Comment(db.Model):
    id = db.Column(db.Integer, primary_key=True)
    body = db.Column(db.String(1000), nullable=False)

    user_id = db.Column(db.Integer, db.ForeignKey("user.id"), nullable=False)
    book_id = db.Column(db.Integer, db.ForeignKey("book.id"), nullable=False)

    user = db.relationship("User", back_populates="comments")
    book = db.relationship("Book", back_populates="comments")

    def __repr__(self):
        return f"<Comment {self.id} user={self.user_id} book={self.book_id}>"


class Rating(db.Model):
    id = db.Column(db.Integer, primary_key=True)
    score = db.Column(db.Integer, nullable=False) 


    user_id = db.Column(db.Integer, db.ForeignKey("user.id"), nullable=False)
    book_id = db.Column(db.Integer, db.ForeignKey("book.id"), nullable=False)

    user = db.relationship("User", back_populates="ratings")
    book = db.relationship("Book", back_populates="ratings")

    def __repr__(self):
        return f"<Rating {self.score} by user={self.user_id} on book={self.book_id}>"