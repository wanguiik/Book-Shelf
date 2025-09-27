from flask import Flask, request, jsonify, session
from model import User, Shelf, Book, db
from flask_sqlalchemy import SQLAlchemy
from flask_migrate import Migrate
from flask_cors import CORS
from werkzeug.security import generate_password_hash, check_password_hash

app = Flask(__name__)
app.config["SQLALCHEMY_DATABASE_URI"] = "sqlite:///books.db"
app.config["SQLALCHEMY_TRACK_MODIFICATIONS"] = False

db.init_app(app)
CORS(app, origins=["http://localhost:3000"])

@app.route("/", methods=["GET"])
def home():
    return jsonify({"message": "Welcome to the BookShelf API!"})

@app.route("/register", methods=["POST"])
def register():
    data = request.get_json()
    username = data.get("username")
    email = data.get("email")
    password = data.get("password")

    if not username or not email or not password:
        return jsonify({"message": "All fields are required"}), 400

    existing = User.query.filter(
        (User.username == username) | (User.email == email)
    ).first()
    if existing:
        return jsonify({"message": "User already exists"}), 400

    hashed_pw = generate_password_hash(password)
    new_user = User(username=username, email=email, password_hash=hashed_pw)

    db.session.add(new_user)
    db.session.commit()

    return jsonify({
        "message": "User registered successfully!",
        "user": {
            "id": new_user.id,
            "username": new_user.username,
            "email": new_user.email
        }
    }), 201

@app.route("/login", methods=["POST"])
def login():
    data = request.get_json()
    email = data.get("email")
    password = data.get("password")

    if not email or not password:
        return jsonify({"message": "Email and password are required"}), 400

    user = User.query.filter_by(email=email).first()

    if not user or not check_password_hash(user.password_hash, password):
        return jsonify({"message": "Invalid email or password"}), 401

    return jsonify({
        "message": "Login successful",
        "user": {
            "id": user.id,
            "username": user.username,
            "email": user.email,
            "role": user.role
        }
    }), 200

@app.route("/users", methods=["GET"])
def get_users():
    users = User.query.all()
    return jsonify([
        {"id": u.id, "username": u.username, "email": u.email}
        for u in users
    ]), 200

@app.route("/users/<int:user_id>", methods=["GET"])
def get_user(user_id):
    user = User.query.get(user_id)
    if not user:
        return jsonify({"message": "User not found"}), 404
    return jsonify({
        "id": user.id,
        "username": user.username,
        "email": user.email
    }), 200

@app.route("/users/<int:user_id>", methods=["PUT"])
def update_user(user_id):
    user = User.query.get(user_id)
    if not user:
        return jsonify({"message": "User not found"}), 404

    data = request.get_json()
    username = data.get("username", user.username)
    email = data.get("email", user.email)
    password = data.get("password")

    user.username = username
    user.email = email
    if password:
        user.password_hash = generate_password_hash(password)

    db.session.commit()
    return jsonify({"message": "User updated successfully!"}), 200

@app.route("/users/<int:user_id>", methods=["DELETE"])
def delete_user(user_id):
    user = User.query.get(user_id)
    if not user:
        return jsonify({"message": "User not found"}), 404

    db.session.delete(user)
    db.session.commit()
    return jsonify({"message": "User deleted successfully!"}), 200

@app.route('/books', methods=['GET'])
def get_all_books():
    """Get all books"""
    try:
        books = Book.query.all()
        return jsonify({
            'success': True,
            'books': [{
                'id': book.id,
                'title': book.title,
                'author': book.author,
                'year': book.year
            } for book in books],
            'count': len(books)
        })
    except Exception as e:
        return jsonify({
            'success': False,
            'error': str(e)
        }), 500

@app.route('/books', methods=['POST'])
def add_book():
    """Add a new book"""
    try:
        data = request.get_json()
        
        if not data or not data.get('title') or not data.get('author'):
            return jsonify({
                'success': False,
                'error': 'Title and author are required'
            }), 400
        
        new_book = Book(
            title=data['title'],
            author=data['author'],
            year=data.get('year'),
            shelf_id=data['shelf_id'] 
        )
        
        db.session.add(new_book)
        db.session.commit()
        
        return jsonify({
            'success': True,
            'message': 'Book added successfully',
            'book': {
                'id': new_book.id,
                'title': new_book.title,
                'author': new_book.author,
                'year': new_book.year
            }
        }), 201
        
    except Exception as e:
        db.session.rollback()
        return jsonify({
            'success': False,
            'error': str(e)
        }), 500

@app.route('/books/<int:book_id>', methods=['GET'])
def get_book(book_id):
    """Get a specific book"""
    try:
        book = Book.query.get(book_id)
        if not book:
            return jsonify({
                'success': False,
                'error': 'Book not found'
            }), 404
            
        return jsonify({
            'success': True,
            'book': {
                'id': book.id,
                'title': book.title,
                'author': book.author,
                'year': book.year
            }
        })
        
    except Exception as e:
        return jsonify({
            'success': False,
            'error': str(e)
        }), 500

@app.route('/books/<int:book_id>', methods=['PUT'])
def update_book(book_id):
    """Update a book"""
    try:
        book = Book.query.get(book_id)
        if not book:
            return jsonify({'success': False, 'error': 'Book not found'}), 404

        data = request.get_json()
        if not data:
            return jsonify({'success': False, 'error': 'No data provided'}), 400

        if 'title' in data:
            book.title = data['title']
        if 'author' in data:
            book.author = data['author']
        if 'year' in data:
            book.year = data['year']
        if 'shelf_id' in data:
            book.shelf_id = data['shelf_id']

        db.session.commit()

        return jsonify({
            'success': True,
            'message': 'Book updated successfully',
            'book': {
                'id': book.id,
                'title': book.title,
                'author': book.author,
                'year': book.year,
                'shelf_id': book.shelf_id
            }
        })

    except Exception as e:
        db.session.rollback()
        return jsonify({'success': False, 'error': str(e)}), 500

@app.route('/books/<int:book_id>', methods=['DELETE'])
def delete_book(book_id):
    """Delete a book"""
    try:
        book = Book.query.get(book_id)
        if not book:
            return jsonify({
                'success': False,
                'error': 'Book not found'
            }), 404
        
        db.session.delete(book)
        db.session.commit()
        
        return jsonify({
            'success': True,
            'message': 'Book deleted successfully'
        })
        
    except Exception as e:
        db.session.rollback()
        return jsonify({
            'success': False,
            'error': str(e)
        }), 500

@app.route("/shelves", methods=["POST"])
def create_shelf():
    data = request.get_json()
    if not data or not data.get('name'):
        return jsonify({"error": "Shelf name is required"}), 400
        
    new_shelf = Shelf(name=data["name"])
    db.session.add(new_shelf)
    db.session.commit()
    return jsonify({"id": new_shelf.id, "name": new_shelf.name}), 201

@app.route("/shelves", methods=["GET"])
def get_shelves():
    shelves = Shelf.query.all()
    return jsonify([{"id": s.id, "name": s.name} for s in shelves])

@app.route("/shelves/<int:id>", methods=["GET"])
def get_shelf(id):
    shelf = Shelf.query.get(id)
    if not shelf:
        return jsonify({"error": "Shelf not found"}), 404
    return jsonify({"id": shelf.id, "name": shelf.name})

@app.route("/shelves/<int:id>", methods=["PUT"])
def update_shelf(id):
    shelf = Shelf.query.get(id)
    if not shelf:
        return jsonify({"error": "Shelf not found"}), 404
        
    data = request.get_json()
    shelf.name = data.get("name", shelf.name)
    db.session.commit()
    return jsonify({"id": shelf.id, "name": shelf.name})

@app.route("/shelves/<int:id>", methods=["DELETE"])
def delete_shelf(id):
    shelf = Shelf.query.get(id)
    if not shelf:
        return jsonify({"error": "Shelf not found"}), 404
        
    db.session.delete(shelf)
    db.session.commit()
    return jsonify({"message": "Shelf deleted"}), 200

if __name__ == "__main__":
    app.run(debug=True, port=5000)