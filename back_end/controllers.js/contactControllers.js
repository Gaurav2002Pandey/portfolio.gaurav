const Contact = require("../models.js/Contact");

const createContact = async (req, res) => {
    try {
        const { name, email, message } = req.body;

        const newContact = await Contact.create({
            name,
            email,
            message,
        });

        res.status(201).json({ message: "Contact created successfully", contact: newContact });
    } catch (error) {
        res.status(500).json({ message: "Error creating contact", error: error.message });
    }
};

module.exports = { createContact };
