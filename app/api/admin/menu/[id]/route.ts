import { NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";

async function getAdminClient() {
    const supabase = await createClient();

    const {
        data: { user },
    } = await supabase.auth.getUser();

    if (!user) {
        return {
            supabase,
            authorized: false,
            status: 401,
        };
    }

    const { data: admin, error } = await supabase
        .from("admin_users")
        .select("user_id")
        .eq("user_id", user.id)
        .maybeSingle();

    if (error || !admin) {
        return {
            supabase,
            authorized: false,
            status: 403,
        };
    }

    return {
        supabase,
        authorized: true,
        status: 200,
    };
}

export async function PUT(
    request: Request,
    { params }: { params: { id: string } }
) {
    try {
        const { supabase, authorized, status } =
            await getAdminClient();

        if (!authorized) {
            return NextResponse.json(
                {
                    error:
                        status === 401
                            ? "Unauthorized"
                            : "Forbidden",
                },
                { status }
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
            image,
            isAvailable,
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

        const { data, error } = await supabase
            .from("menu_items")
            .update({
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

                image_url: image || null,

                is_available:
                    isAvailable === undefined
                        ? true
                        : Boolean(isAvailable),

                updated_at: new Date().toISOString(),
            })

        if (error) {
            console.error("Menu update failed:", error);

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
        console.error("Unexpected menu update error:", error);

        return NextResponse.json(
            { error: "Something went wrong" },
            { status: 500 }
        );
    }
}


export async function DELETE(
    request: Request,
    { params }: { params: { id: string } }
) {
    try {
        const { supabase, authorized, status } =
            await getAdminClient();

        if (!authorized) {
            return NextResponse.json(
                {
                    error:
                        status === 401
                            ? "Unauthorized"
                            : "Forbidden",
                },
                { status }
            );
        }

        const { data, error } = await supabase
            .from("menu_items")
            .delete()
            .eq("id", params.id)
            .select()
            .single();

        if (error) {
            console.error("Menu deletion failed:", error);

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
        console.error(
            "Unexpected menu deletion error:",
            error
        );

        return NextResponse.json(
            { error: "Something went wrong" },
            { status: 500 }
        );
    }
}