import mongoose from "mongoose";

const commentSchema = new mongoose.Schema(
  {
    comment_body: {
      type: String,
      required: [true, "Comment is required"],
      trim: true,
      minlength: [1, "Comment is required"],
      maxlength: [1000, "Comment must be at most 1000 characters long"],
    },
    comment_writer: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
  },
  { timestamps: true },
);

const blogSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, "Title is required"],
      trim: true,
      minlength: [3, "Title must be at least 3 characters long"],
      maxlength: [200, "Title must be at most 200 characters long"],
    },
    body: {
      type: String,
      required: [true, "Body is required"],
      trim: true,
      minlength: [1, "Body is required"],
      maxlength: [10000, "Body must be at most 10000 characters long"],
    },
    author: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
      index: true,
    },
    tags: {
      type: [{ type: String, trim: true, lowercase: true }],
      default: [],
    },
    liked_by: {
      type: [{ type: mongoose.Schema.Types.ObjectId, ref: "User" }],
      default: [],
    },
    disliked_by: {
      type: [{ type: mongoose.Schema.Types.ObjectId, ref: "User" }],
      default: [],
    },
    comments: {
      type: [commentSchema],
      default: [],
    },
  },
  { timestamps: true },
);

if (mongoose.models.Blog) {
  delete mongoose.models.Blog;
}

const Blog = mongoose.model("Blog", blogSchema);

export default Blog;
