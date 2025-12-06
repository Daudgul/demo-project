import mongoose, { Document, Schema } from "mongoose";

export interface ICategory extends Document {
  name: string;
  createdAt: Date;
  updatedAt: Date;
}
const CategorySchema = new Schema<ICategory>(
  {
    name: {
      type: String,
      required: true,
      manlength: 3,
      unique: true,
    },
  },
  { timestamps: true }
);
