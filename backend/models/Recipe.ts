import mongoose, { Schema, models, model } from "mongoose";

const IngredientSchema = new Schema(
  {
    name: { type: String, required: true },
    quantity: { type: String, required: true },
    unit: { type: String, default: "" },
  },
  { _id: false }
);

const RecipeSchema = new Schema(
  {
    title: { type: String, required: true, trim: true },
    description: { type: String, required: true },
    image: { type: String, default: "" },
    category: {
      type: String,
      enum: ["Breakfast", "Lunch", "Dinner", "Dessert", "Snack"],
      required: true,
    },
    cuisine: { type: String, default: "Other" },
    prepTime: { type: Number, required: true },
    cookTime: { type: Number, required: true },
    difficulty: {
      type: String,
      enum: ["Easy", "Medium", "Hard"],
      required: true,
    },
    ingredients: { type: [IngredientSchema], required: true },
    instructions: { type: [String], required: true },
    author: { type: Schema.Types.ObjectId, ref: "User" },
    likes: [{ type: Schema.Types.ObjectId, ref: "User" }],
  },
  { timestamps: true }
);

const Recipe = models.Recipe || model("Recipe", RecipeSchema);
export default Recipe;
