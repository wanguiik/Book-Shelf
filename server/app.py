from flask import Flask, request, jsonify, session
from flask_cors import CORS
from flask_migrate import Migrate
from models import db, User, Shelf, Book, Comment, Rating 

app = Flask(__name__)

app.config["SQLALCHEMY_DATABASE_URI"] = "sqlite:///bookshelf.db"
app.config["SQLALCHEMY_TRACK_MODIFICATIONS"] = False

db.init_app(app)
migrate = Migrate(app, db)
CORS(app)

@app.route("/")
def home():
    return "📚 Welcome to the Book Club API!"


@app.route("/users", methods=["GET"])
def get_users():
    users = User.query.all()
    return jsonify([{"id": u.id, "username": u.username} for u in users])


@app.route("/users/<int:user_id>", methods=["GET"])
def get_user(user_id):
    user = User.query.get_or_404(user_id)
    return jsonify({"id": user.id, "username": user.username})


@app.route("/users", methods=["POST"])
def create_user():
    data = request.get_json()
    new_user = User(username=data["username"])
    db.session.add(new_user)
    db.session.commit()
    return jsonify({"id": new_user.id, "username": new_user.username})


@app.route("/users/<int:user_id>", methods=["PUT"])
def update_user(user_id):
    data = request.get_json()
    user = User.query.get_or_404(user_id)
    user.username = data.get("username", user.username)
    db.session.commit()
    return jsonify({"id": user.id, "username": user.username})


@app.route("/users/<int:user_id>", methods=["DELETE"])
def delete_user(user_id):
    user = User.query.get_or_404(user_id)
    db.session.delete(user)
    db.session.commit()
    return jsonify({"message": "User deleted"})


@app.route("/users/<int:user_id>/shelves", methods=["GET"])
def get_user_shelves(user_id):
    shelves = Shelf.query.filter_by(user_id=user_id).all()
    return jsonify([{"id": s.id, "name": s.name} for s in shelves])


@app.route("/shelves/<int:shelf_id>", methods=["GET"])
def get_shelf(shelf_id):
    shelf = Shelf.query.get_or_404(shelf_id)
    return jsonify({"id": shelf.id, "name": shelf.name, "user_id": shelf.user_id})


@app.route("/users/<int:user_id>/shelves", methods=["POST"])
def create_shelf(user_id):
    data = request.get_json()
    new_shelf = Shelf(name=data["name"], user_id=user_id)
    db.session.add(new_shelf)
    db.session.commit()
    return jsonify({"id": new_shelf.id, "name": new_shelf.name})


@app.route("/shelves/<int:shelf_id>", methods=["PUT"])
def update_shelf(shelf_id):
    data = request.get_json()
    shelf = Shelf.query.get_or_404(shelf_id)
    shelf.name = data.get("name", shelf.name)
    db.session.commit()
    return jsonify({"id": shelf.id, "name": shelf.name})


@app.route("/shelves/<int:shelf_id>", methods=["DELETE"])
def delete_shelf(shelf_id):
    shelf = Shelf.query.get_or_404(shelf_id)
    db.session.delete(shelf)
    db.session.commit()
    return jsonify({"message": "Shelf deleted"})


# ---------------- BOOKS ----------------
@app.route("/shelves/<int:shelf_id>/books", methods=["GET"])
def get_shelf_books(shelf_id):
    books = Book.query.filter_by(shelf_id=shelf_id).all()
    return jsonify([{"id": b.id, "title": b.title, "author": b.author, "year": b.year} for b in books])


@app.route("/books/<int:book_id>", methods=["GET"])
def get_book(book_id):
    book = Book.query.get_or_404(book_id)
    return jsonify({"id": book.id, "title": book.title, "author": book.author, "year": book.year, "shelf_id": book.shelf_id})


@app.route("/shelves/<int:shelf_id>/books", methods=["POST"])
def create_book(shelf_id):
    data = request.get_json()
    new_book = Book(title=data["title"], author=data["author"], year=data.get("year"), shelf_id=shelf_id)
    db.session.add(new_book)
    db.session.commit()
    return jsonify({"id": new_book.id, "title": new_book.title, "author": new_book.author, "year": new_book.year})


@app.route("/books/<int:book_id>", methods=["PUT"])
def update_book(book_id):
    data = request.get_json()
    book = Book.query.get_or_404(book_id)
    book.title = data.get("title", book.title)
    book.author = data.get("author", book.author)
    book.year = data.get("year", book.year)
    db.session.commit()
    return jsonify({"id": book.id, "title": book.title, "author": book.author, "year": book.year})


@app.route("/books/<int:book_id>", methods=["DELETE"])
def delete_book(book_id):
    book = Book.query.get_or_404(book_id)
    db.session.delete(book)
    db.session.commit()
    return jsonify({"message": "Book deleted"})


@app.route("/books/<int:book_id>/comments", methods=["GET"])
def get_comments(book_id):
    comments = Comment.query.filter_by(book_id=book_id).all()
    return jsonify([{"id": c.id, "user_id": c.user_id, "body": c.body} for c in comments])


@app.route("/books/<int:book_id>/comments", methods=["POST"])
def add_comment(book_id):
    data = request.get_json()
    new_comment = Comment(body=data["body"], user_id=data["user_id"], book_id=book_id)
    db.session.add(new_comment)
    db.session.commit()
    return jsonify({"id": new_comment.id, "body": new_comment.body, "user_id": new_comment.user_id})


@app.route("/comments/<int:comment_id>", methods=["DELETE"])
def delete_comment(comment_id):
    comment = Comment.query.get_or_404(comment_id)
    db.session.delete(comment)
    db.session.commit()
    return jsonify({"message": "Comment deleted"})


@app.route("/books/<int:book_id>/ratings", methods=["GET"])
def get_ratings(book_id):
    ratings = Rating.query.filter_by(book_id=book_id).all()
    if not ratings:
        return jsonify({"average": None, "ratings": []})
    avg_score = sum(r.score for r in ratings) / len(ratings)
    return jsonify({"average": round(avg_score, 2), "ratings": [{"id": r.id, "user_id": r.user_id, "score": r.score} for r in ratings]})


@app.route("/books/<int:book_id>/ratings", methods=["POST"])
def add_rating(book_id):
    data = request.get_json()
    new_rating = Rating(score=data["score"], user_id=data["user_id"], book_id=book_id)
    db.session.add(new_rating)
    db.session.commit()
    return jsonify({"id": new_rating.id, "score": new_rating.score, "user_id": new_rating.user_id})


@app.route("/ratings/<int:rating_id>", methods=["DELETE"])
def delete_rating(rating_id):
    rating = Rating.query.get_or_404(rating_id)
    db.session.delete(rating)
    db.session.commit()
    return jsonify({"message": "Rating deleted"})


@app.route("/explore", methods=["GET"])
def explore():
    shelves = Shelf.query.all()
    data = []
    for shelf in shelves:
        data.append({
            "shelf_id": shelf.id,
            "shelf_name": shelf.name,
            "user_id": shelf.user_id,
            "books": [{"id": b.id, "title": b.title, "author": b.author} for b in shelf.books]
        })
    return jsonify(data)

@app.route("/register", methods=['POST'])
def register():
    data = request.get_json()

    required_fields = ["username", "email", "password_hash"]
    for field in required_fields:
        if field not in data or not data[field]:
            return jsonify({"message": f"Missing {field}"}), 400
    
    if User.query.filter(
        (User.username == data["username"]) | 
        (User.email == data["email"])
    ).first():
        return jsonify({"message": "Username or email already exists"}), 400

    new_user = User(
        username=data["username"],
        email=data["email"],
        role='user'  
    )
    new_user.set_password(data["password_hash"])

    db.session.add(new_user)
    db.session.commit()

    return jsonify({
        "message": "User created Successfully",
        "user_id": new_user.id
    }), 201


@app.route("/login", methods=['POST'])
def login():
    data = request.get_json()

    if not data or not data.get("username") or not data.get("email") or not data.get("password_hash"):
        return jsonify({"error": "Missing username, email or password"}), 400

    user = User.query.filter_by(username=data["username"]).first()

    if user and user.check_password(password=data["password_hash"]) and user.email == data["email"]:
    
        session['user_id'] = user.id

        return jsonify({'message': 'Log in Successful'}), 201
    
    return jsonify({'error':'Invalid Credentials'}), 400

@app.route("/profile")
def profile():
    user_id = session.get('user_id')

    if not user_id:
        return jsonify({'message':'Not Logged in'})
    
    user = User.query.get(user_id)

    return jsonify({'message': f"Hello {user.username}."})


@app.route('/logout', methods=['POST'])
def logout():
    session.pop('user_id', None) 
    return jsonify({'message': "Logged out successfully"})


@app.route('/admin/dashboard')
def admin_dashboard():
    user_id = session.get('user_id')
    if not user_id :
        return jsonify ({'error':'Not Logged in'}), 401
  
    user = user.query.get(user_id)
    if user.role != 'admin':
       return jsonify ({'message': 'Unauthorized'}), 403

if __name__ == "__main__":
    app.run(port=5000,debug=True)