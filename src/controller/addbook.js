const book = require('../model/bookschema')

const addbook = async (req, res) => {
    const { title, author, price, description } = req.body;

    try {
        const newBook = new book({
            title,
            author,
            price,
            description
        });

        await newBook.save();
        res.status(201).json({ message: 'Book added successfully' });
    } catch (error) {
        res.status(500).json({ error: 'Failed to add book' });
    }
}

module.exports = addbook