import mongoose, { Document, Schema, Types } from "mongoose";

export interface IProduct extends Document {
  name: string;
  price: number;
  categoryId: Types.ObjectId;
  createdAt: Date;
  updatedAt: Date;
}
const ProductSchema = new Schema<IProduct>(
  {
    name: {
      type: String,
      required: true,
      manlength: 3,
    },
    price: {
      type: Number,
      required: true,
      min: 0.01,
    },
    categoryId: {
      type: Schema.Types.ObjectId,
      ref: "Category",
      required: true,
    },
  },
  { timestamps: { createdAt: true, updatedAt: true } }
);
