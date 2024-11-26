const Author = require("../models/author");
const Book = require('../models/book');

const deleteAllAuthors = async function (req, res) {

    try {
        const result = await Author.deleteMany({});
        if (result.deletedCount === 0) {
            return res.status(404).json({ message: 'No authors found to delete' });
        }
        return res.status(200).json({ message: 'All authors deleted successfully' });
    } catch (err) {
        return res.status(500).json({ message: 'Error deleting authors', error: err });
    }
};

const getAllAuthors = async (req, res) => {
    try {

        const { sort, fields, page = 1, limit = 6, ...filters } = req.query;

        //filter query
        
        if (filters.fullname) {
            filters.fullname = { $regex: `^${filters.fullname}`, $options: "i" }; // Case-insensitive, starts with 'name'
        }

        
        let query = Author.find(filters);

        query.populate("books", "synopsis");


        //use filtered query and sort it
        if (sort) {
            const sortBy = req.query.sort.split(',').join(' ');
            query = query.sort(sortBy);
        } else {
            query = query.sort("createdAt");
        }

        //use sorted query and select its fields
        if (fields) {
            const chosenFields = req.query.fields.split(',').join(' ');
            query = query.select(chosenFields);
        } else {
            query = query.select('-__v');
        }

        //paginate and retrive books
        const skip = (parseInt(page) - 1) * parseInt(limit);
        const authors = await query.skip(skip).limit(parseInt(limit));

        return res.status(200).json({ "Authors": authors });

    } catch (err) {
        return res.status(500).json({ message: 'Error fecthing authors', error: err });
    }
};

const getAuthorById = async (req, res) => {
    try {
        const author = await Author.findById(req.params._id);
        if (!author) {
            return res.status(404).json({ message: 'Author not found' });
        }
        return res.status(200).json(author);
    } catch (err) {
        return res.status(500).json({ message: 'Error fetching author', error: err });
    }
};

const getAuthorByName = async (req, res) => {
    try {
        const fullname = req.params._fullname;
        console.log(fullname);
        const author = await Author.findOne({ 'fullname': fullname });

        if (!author) {
            return res.status(404).json({ message: 'Author not found' })
        }

        return res.status(200).json(author);

    } catch (err) {
        return res.status(500).json({ message: 'Error fetching author', error: err });
    }
}

const createAuthor = async (req, res) => {
    try {
        var newAuthor = new Author(req.body);
        await newAuthor.save();
        console.log("Saved");
        return res.status(201).json(newAuthor);
    } catch (err) {
        return res.status(500).json({ message: 'Error creating author', error: err });
    }
};

const updateAuthor = async (req, res) => {
    try {
        const updatedAuthor = await Author.findByIdAndUpdate(
            req.params._id,
            req.body,
            { new: true, runValidators: true }
        );

        if (!updatedAuthor) {
            return res.status(404).json({ message: 'Author not found' });
        }

        return res.status(201).json(updatedAuthor);
    } catch (err) {
        return res.status(500).json({ message: 'Error updating author', error: err });
    }
};

const updateAuthorByName = async (req, res) => {
    try {
        const fullname = req.params._fullname;
        console.log(fullname);
        const updatedAuthor = await Author.findOne({ 'fullname': fullname });
        console.log(updatedAuthor);

        if (!updatedAuthor) {
            return res.status(404).json({ messages: 'Author not found' });
        }

        updatedAuthor.fullname = (req.body._fullname || updatedAuthor.fullname);
        updatedAuthor.birthdate = (req.body.birthdate || updatedAuthor.birthdate);
        updatedAuthor.deathdate = (req.body.deathdate || updatedAuthor.deathdate);
        updatedAuthor.bio = (req.body.bio || updatedAuthor.bio);
        updatedAuthor.books = (req.body.books || updatedAuthor.books);

        await updatedAuthor.save();
        return res.status(200).json(updatedAuthor);

    } catch (err) {
        return res.status(500).json({ message: 'Error updating author', error: err });
    }
}

const deleteAuthor = async (req, res) => {
    try {
        const deletedAuthor = await Author.findByIdAndDelete(req.params._id);
        if (!deletedAuthor) {
            return res.status(404).json({ message: 'Author not found' });
        }
        return res.status(200).json({ message: 'Author deleted successfully' });
    } catch (err) {
        return res.status(500).json({ message: 'Error deleting author', error: err });
    }
};

const getBooksByAuthor = async (req, res) => {
    try {
        const author = await Author.findById(req.params._id).populate('books');
        if (!author) {
            return res.status(404).json({ error: 'Author not found' });
        }
        return res.status(200).json(author);
    } catch (err) {
        return res.status(400).json({ error: err.message });
    }
};

const addNewBookToAuthor = async (req, res) => {
    try {

        const author = await Author.findById(req.params._id).populate('books');

        if (!author) {
            return res.status(404).json({ error: 'Author not found' });
        }

        const { name, isbn, genre, publication_date } = req.body;

        if (!isbn || !name) {
            return res.status(400).json({ error: 'isbn and name are required fields' });
        }

        const newBook = new Book({
            name,
            authors: [author._id],
            isbn,
            genre,
            publication_date
        });

        await newBook.save();

        author.books.push(newBook._id);
        await author.save();

        return res.status(201).json({ message: 'Book added to author successfully', newBook, author });
    } catch (err) {
        return res.status(400).json({ error: err.message });
    }
};

const addExistingBookToAuthor = async (req, res) => {
    try {
        const { _authorId, _bookId } = req.params;

        const book = await Book.findById(_bookId);
        const author = await Author.findById(_authorId);

        if (!author) {
            return res.status(404).json({ error: 'Author not found' });
        }
        if (!book) {
            return res.status(404).json({ error: 'Book not found' });
        }

        if (!book.authors.includes(author._id)) {
            book.authors.push(author._id);
            await book.save();
        }

        if (!author.books.includes(book._id)) {
            author.books.push(book._id);
            await author.save();
        }

        return res.status(201).json({ message: 'Author linked to book successfully', book, author });
    } catch (err) {
        return res.status(400).json({ error: err.message });
    }
};

const getBook = async (req, res) => {
    try {
        const { _authorId, _bookId } = req.params;
        const author = await Author.findById(_authorId).populate('books');

        if (!author) {
            return res.status(404).json({ error: 'Author not found' });
        }

        const book = author.books.find(book => book._id.toString() === _bookId);

        if (!book) {
            return res.status(404).json({ error: 'Book not found for this author' });
        }

        return res.status(200).json(book);
    } catch (err) {
        return res.status(400).json({ error: err.message });
    }
};

const deleteBook = async (req, res) => {
    try {
        const { _authorId, _bookId } = req.params;

        const author = await Author.findById(_authorId);

        if (!author) {
            return res.status(404).json({ error: 'Author not found' });
        }

        const bookIndex = author.books.indexOf(_bookId);
        if (bookIndex === -1) {
            return res.status(404).json({ error: 'Book not found in author\'s list' });
        }

        author.books.splice(bookIndex, 1);
        await author.save();

        return res.status(200).json({ message: 'Book removed from author\'s list successfully' });
    } catch (err) {
        return res.status(400).json({ error: err.message });
    }
};



module.exports = {
    deleteAllAuthors,
    getAllAuthors,
    getAuthorById,
    getAuthorByName,
    createAuthor,
    updateAuthor,
    updateAuthorByName,
    deleteAuthor,
    getBooksByAuthor,
    addNewBookToAuthor,
    addExistingBookToAuthor,
    getBook,
    deleteBook
};

