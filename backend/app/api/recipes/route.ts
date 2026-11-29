import { NextRequest, NextResponse } from "next/server";
import connectDB from "@/lib/mongodb";
import Recipe from "@/models/Recipe";

function escapeRegex(value: string) {
  return value.replace(/[.*+?^${}()|[\\]\\]/g, "\\$&");
}

// GET: Fetch, search, and filter recipes
export async function GET(request: NextRequest) {
  try {
    await connectDB();
    const { searchParams } = new URL(request.url);
    const search = searchParams.get("search")?.trim();
    const category = searchParams.get("category");
    const cuisine = searchParams.get("cuisine");
    const difficulty = searchParams.get("difficulty");
    const page = Math.max(1, Number(searchParams.get("page")) || 1);
    const limit = Math.min(50, Math.max(1, Number(searchParams.get("limit")) || 10));
    const skip = (page - 1) * limit;

    const query: Record<string, any> = {};
    if (search) {
      const searchRegex = new RegExp(escapeRegex(search), "i");
      query.$or = [
        { title: searchRegex },
        { "ingredients.name": searchRegex },
      ];
    }
    if (category && category !== "All") query.category = category;
    if (cuisine && cuisine !== "All") query.cuisine = cuisine;
    if (difficulty && difficulty !== "All") query.difficulty = difficulty;

    const recipes = await Recipe.find(query)
      .populate("author", "name profileImage")
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(limit)
      .lean();

    const totalRecipes = await Recipe.countDocuments(query);
    return NextResponse.json({
      success: true,
      count: recipes.length,
      totalRecipes,
      currentPage: page,
      totalPages: Math.ceil(totalRecipes / limit),
      recipes,
    });
  } catch (error) {
    console.error("GET Recipes Error:", error);
    return NextResponse.json({ success: false, message: "Failed to fetch recipes" }, { status: 500 });
  }
}

// POST: Create a recipe
export async function POST(request: NextRequest) {
  try {
    await connectDB();
    const body = await request.json();
    const { title, description, image, category, cuisine, prepTime, cookTime, difficulty, ingredients, instructions, author } = body;

    if (!title || !description || !category || prepTime === undefined || cookTime === undefined || !difficulty || !ingredients || !instructions) {
      return NextResponse.json({ success: false, message: "Please provide all required recipe fields" }, { status: 400 });
    }
    if (!Array.isArray(ingredients) || ingredients.length === 0) {
      return NextResponse.json({ success: false, message: "A recipe must contain at least one ingredient" }, { status: 400 });
    }
    if (!Array.isArray(instructions) || instructions.length === 0) {
      return NextResponse.json({ success: false, message: "A recipe must contain at least one instruction" }, { status: 400 });
    }
    if (Number(prepTime) < 0 || Number(cookTime) < 0 || !Number.isFinite(Number(prepTime)) || !Number.isFinite(Number(cookTime))) {
      return NextResponse.json({ success: false, message: "Preparation and cooking times must be valid numbers" }, { status: 400 });
    }

    const recipe = await Recipe.create({
      title: title.trim(),
      description: description.trim(),
      image: image || "",
      category,
      cuisine: cuisine || "Other",
      prepTime: Number(prepTime),
      cookTime: Number(cookTime),
      difficulty,
      ingredients,
      instructions,
      author: author || undefined,
    });

    return NextResponse.json({ success: true, message: "Recipe created successfully", recipe }, { status: 201 });
  } catch (error) {
    console.error("POST Recipe Error:", error);
    return NextResponse.json({ success: false, message: "Failed to create recipe" }, { status: 500 });
  }
}
