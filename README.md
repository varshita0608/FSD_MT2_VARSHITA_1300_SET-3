# Book Library (Set 3)

FSD practical MT2, by Varshita Singh

This is a small book library made with Node.js, Express and MongoDB (Mongoose).
You can search books, filter them and move between pages.

## Files

- server.js - the server and the routes
- models/Book.js - book schema
- sampleBooks.js - 12 sample books
- public/index.html - the page to see the books

## How to run

MongoDB should be running on your computer first.

```
npm install
npm start
```

Then open http://localhost:3000 and click on "Add Sample Books".

## Routes

/seed - adds the sample books (it removes the old ones first)

/books - shows the books

Things you can add to /books:

- search - title or author, capital or small letters both work
- category - like Fiction or Science
- maxPrice - books with this price or less
- page - page number, 1 by default
- limit - books on one page, 5 by default

Some links to try:

- http://localhost:3000/books?search=narayan
- http://localhost:3000/books?category=Programming&maxPrice=600
- http://localhost:3000/books?page=2&limit=3

The response also gives totalRecords and totalPages.
