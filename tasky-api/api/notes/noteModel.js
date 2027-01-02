import mongoose from "mongoose";

const Schema = mongoose.Schema;

const NoteSchema = new Schema({
    title: { type: String, required: true },
    body: { type: String, required: true },
      favorite: { type: Boolean, default: false },
    userId: {
        type: Schema.Types.ObjectId,
        ref: 'User'
    },
});

export default mongoose.model('Note', NoteSchema);