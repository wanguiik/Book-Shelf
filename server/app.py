from flask import Flask, request, jsonify
from flask_cors import CORS
from flask_migrate import Migrate
from models import db, User, Shelf, Book

app = Flask(__name__)
app.config["SQLALCHEMY_DATABASE_URI"] = "sqlite:///database.db"
app.config["SQLALCHEMY_TRACK_MODIFICATIONS"] = False

db.init_app(app)
CORS(app)

migrate = Migrate(app, db)

@app.route("/")
def home():
    return {"message": "Welcome to Book Shelf API "}


@app.route("/ping")
def ping():
    return {"status": "ok"}


@app.route("/users", methods=["POST"])
def create_user():
    data = request.get_json(force=True)
    new_user = User(username=data["username"])
    db.session.add(new_user)
    db.session.commit()
    return jsonify({"id": new_user.id, "username": new_user.username}), 201


@app.route("/users", methods=["GET"])
def get_users():
    all_users = User.query.all()
    return jsonify([{"id": user.id, "username": user.username} for user in all_users])

@app.route("/users/<int:user_id>/shelves", methods=["POST"])
def create_shelf(user_id):
    data = request.get_json(force=True)
    new_shelf = Shelf(name=data["name"], user_id=user_id)
    db.session.add(new_shelf)
    db.session.commit()
    return jsonify({"id": new_shelf.id, "name": new_shelf.name}), 201


@app.route("/users/<int:user_id>/shelves", methods=["GET"])
def get_shelves(user_id):
    shelves_for_user = Shelf.query.filter_by(user_id=user_id).all()
    return jsonify([
        {
            "id": shelf.id,
            "name": shelf.name,
            "books": [
                {"id": book.id, "title": book.title, "author": book.author, "year": book.year}
                for book in shelf.books
            ]
        }
        for shelf in shelves_for_user
    ])

@app.route("/shelves/<int:shelf_id>/books", methods=["POST"])
def add_book(shelf_id):
    data = request.get_json(force=True)
    new_book = Book(
        title=data["title"],
        author=data.get("author", "Unknown"),
        year=data.get("year"),
        shelf_id=shelf_id
    )
    db.session.add(new_book)
    db.session.commit()
    return jsonify({"id": new_book.id, "title": new_book.title}), 201


@app.route("/shelves/<int:shelf_id>/books/<int:book_id>", methods=["DELETE"])
def remove_book(shelf_id, book_id):
    book_to_delete = Book.query.filter_by(id=book_id, shelf_id=shelf_id).first_or_404()
    db.session.delete(book_to_delete)
    db.session.commit()
    return jsonify({"message": "Book removed"}), 200


if __name__ == "__main__":
    with app.app_context():   
     app.run(debug=True)