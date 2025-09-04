from flask_sqlalchemy import SQLAlchemy

db = SQLAlchemy()


class User(db.Model):
    id = db.Column(db.Integer, primary_key=True)
    username = db.Column(db.String(50), nullable=False,)
    shelves = db.relationship("Shelf", backref="user", cascade="all, delete-orphan")

    def __repr__(self):
        return f"<User :{self.username}"


class Shelf(db.Model):
    id = db.Column(db.Integer, primary_key=True)
    name = db.Column(db.String(50), nullable=False)

    user_id = db.Column(db.Integer, db.ForeignKey("user.id"), nullable=False)

    # one shelf → many books
    books = db.relationship("Book", backref="shelf", cascade="all, delete-orphan")

    def __repr__(self):
        return f":Shelf {self.name} {self.user_id})"


class Book(db.Model):
    id = db.Column(db.Integer, primary_key=True)
    title = db.Column(db.String(200), nullable=False)
    author = db.Column(db.String(100), nullable=False)
    year = db.Column(db.String(10))

    shelf_id = db.Column(db.Integer, db.ForeignKey("shelf.id"), nullable=False)

    def __repr__(self):
        return f"Book :{self.title} {self.author}"
