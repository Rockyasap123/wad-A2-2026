import express from "express";
import Note from "./noteModel";
import asyncHandler from "express-async-handler";

const router = express.Router();

//Get user's notes
router.get("/", async (req, res) => {
    const notes = await Note.find({ userId: `${req.user._id}` });
    res.status(200).json(notes);
});

//Create a note
router.post("/", asyncHandler(async (req, res) => {
    const newNote = req.body;
    newNote.userId = req.user._id;
    const note = await Note(newNote).save();
    res.status(201).json(note);
}));

//Update note
router.put("/:id", async (req, res) => {
    if (req.body._id) delete req.body._id;
    const result = await Note.updateOne({
        _id: req.params.id,
    }, req.body);
    if (result.matchedCount) {
        res.status(200).json({ code: 200, msg: 'Note Updated Successfully' });
    } else {
        res.status(404).json({ code: 404, msg: 'Unable to find Note' });
    }
});

//Delete note      
router.delete("/:id", async (req, res) => {
    const result = await Note.deleteOne({
        _id: req.params.id,
    });
    if (result.deletedCount) {
        res.status(204).json();
    } else {
        res.status(404).json({ code: 404, msg: 'Unable to find Note' });
    }       
});

export default router;