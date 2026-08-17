import { NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";

export async function POST(request: Request) {
  try {
    const supabase = await createClient();

    const {
      data: { user },
    } = await supabase.auth.getUser();

    if (!user) {
      return NextResponse.json(
        { error: "Unauthorized" },
        { status: 401 }
      );
    }

    const { data: admin } = await supabase
      .from("admin_users")
      .select("user_id")
      .eq("user_id", user.id)
      .maybeSingle();

    if (!admin) {
      return NextResponse.json(
        { error: "Forbidden" },
        { status: 403 }
      );
    }

    const body = await request.json();

    const {
      name,
      category,
      icon,
      price,
      kcal,
      protein,
      carbs,
      fat,
      oil,
      weight,
      vegetarian,
      description,
      ingredients,
      allergens
    } = body;

    if (
      !name ||
      !category ||
      price === undefined ||
      kcal === undefined ||
      protein === undefined ||
      carbs === undefined ||
      fat === undefined ||
      oil === undefined ||
      weight === undefined ||
      !description
    ) {
      return NextResponse.json(
        { error: "Missing required fields" },
        { status: 400 }
      );
    }

    const id = `dish_${crypto.randomUUID()}`;

    const { data, error } = await supabase
      .from("menu_items")
      .insert({
        id,
        category,
        icon,
        name,
        price: Number(price),
        calories:
          kcal === "" ? null : Number(kcal),
        protein:
          protein === "" ? null : Number(protein),
        carbs:
          carbs === "" ? null : Number(carbs),
        fat:
          fat === "" ? null : Number(fat),
        oil:
          oil === "" ? null : Number(oil),
        weight:
          weight === "" ? null : Number(weight),
        is_vegetarian: Boolean(vegetarian),
        description,
        ingredients: ingredients ?? [],
        image_url: null,
        is_available: true,
        allergens: Array.isArray(allergens) ? allergens : [],
      })
      .select()
      .single();

    if (error) {
      console.error("Menu insert failed:", error);

      return NextResponse.json(
        { error: error.message },
        { status: 500 }
      );
    }

    return NextResponse.json({
      success: true,
      dish: data,
    });
  } catch (error) {
    console.error("Unexpected menu error:", error);

    return NextResponse.json(
      { error: "Something went wrong" },
      { status: 500 }
    );
  }
}