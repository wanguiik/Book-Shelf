from app import app, db
from models import User, Shelf, Book

with app.app_context():
    User.query.delete()
    Shelf.query.delete()
    Book.query.delete()

    user_anna = User(username="Anna")
    user_mark = User(username="Mark")
    db.session.add_all([user_anna, user_mark])
    db.session.commit()

    
    shelf_wishlist_anna = Shelf(name="Wishlist", user_id=user_anna.id)
    shelf_reading_anna = Shelf(name="Currently Reading", user_id=user_anna.id)
    shelf_finished_anna = Shelf(name="Finished", user_id=user_anna.id)
    db.session.add_all([shelf_wishlist_anna, shelf_reading_anna, shelf_finished_anna])
    db.session.commit()

   
    shelf_wishlist_mark = Shelf(name="Wishlist", user_id=user_mark.id)
    shelf_reading_mark = Shelf(name="Currently Reading", user_id=user_mark.id)
    shelf_finished_mark = Shelf(name="Finished", user_id=user_mark.id)
    db.session.add_all([shelf_wishlist_mark, shelf_reading_mark, shelf_finished_mark])
    db.session.commit()


    book_1984 = Book(title="1984", author="George Orwell", year="1949", shelf_id=shelf_wishlist_anna.id)
    book_hp = Book(
        title="Harry Potter and the Philosopher's Stone",
        author="J.K. Rowling",
        year="1997",
        shelf_id=shelf_finished_anna.id
    )
    book_hobbit = Book(
        title="The Hobbit",
        author="J.R.R. Tolkien",
        year="1937",
        shelf_id=shelf_reading_anna.id
    )
    db.session.add_all([book_1984, book_hp, book_hobbit])
    db.session.commit()

    book_dune = Book(title="Dune", author="Frank Herbert", year="1965", shelf_id=shelf_reading_mark.id)
    book_foundation = Book(title="Foundation", author="Isaac Asimov", year="1951", shelf_id=shelf_wishlist_mark.id)
    db.session.add_all([book_dune, book_foundation])
    db.session.commit()

    print("Database seeding successfully!")
