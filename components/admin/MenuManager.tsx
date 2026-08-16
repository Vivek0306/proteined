"use client";

import { useState } from "react";
import MenuForm from "./MenuForm";
import type { AdminDish } from "@/lib/types";

export default function MenuManager({
    menu,
}: {
    menu: AdminDish[];
}) {
    const [showForm, setShowForm] = useState(false);
    const [editingDish, setEditingDish] =
        useState<AdminDish | null>(null);
    const [updatingId, setUpdatingId] =
        useState<string | null>(null);

    function openCreate() {
        setEditingDish(null);
        setShowForm(true);
    }

    function openEdit(dish: AdminDish) {
        setEditingDish(dish);
        setShowForm(true);
    }

    function closeForm() {
        setShowForm(false);
        setEditingDish(null);
    }

    async function toggleAvailability(dish: AdminDish) {
        setUpdatingId(dish.id);

        try {
            const response = await fetch(
                `/api/admin/menu/${dish.id}`,
                {
                    method: "PUT",
                    headers: {
                        "Content-Type": "application/json",
                    },
                    body: JSON.stringify({
                        name: dish.n,
                        category: dish.cat,
                        icon: dish.ic,
                        price: dish.p,
                        kcal: dish.kcal,
                        protein: dish.pro,
                        carbs: dish.carb,
                        fat: dish.fat,
                        oil: dish.oil,
                        weight: dish.wt,
                        vegetarian: dish.veg === 1,
                        description: dish.d,
                        ingredients: dish.ing,
                        isAvailable: !dish.is_available,
                    }),
                }
            );

            const result = await response.json();

            if (!response.ok) {
                throw new Error(
                    result.error || "Failed to update availability"
                );
            }

            window.location.reload();
        } catch (error) {
            console.error(error);
            alert(
                error instanceof Error
                    ? error.message
                    : "Failed to update availability"
            );
        } finally {
            setUpdatingId(null);
        }
    }

    async function deleteDish(dish: AdminDish) {
        const confirmed = window.confirm(
            `Delete "${dish.n}" permanently?\n\nThis cannot be undone.`
        );

        if (!confirmed) {
            return;
        }

        setUpdatingId(dish.id);

        try {
            const response = await fetch(
                `/api/admin/menu/${dish.id}`,
                {
                    method: "DELETE",
                }
            );

            const result = await response.json();

            if (!response.ok) {
                throw new Error(
                    result.error || "Failed to delete dish"
                );
            }

            window.location.reload();
        } catch (error) {
            console.error(error);

            alert(
                error instanceof Error
                    ? error.message
                    : "Failed to delete dish"
            );
        } finally {
            setUpdatingId(null);
        }
    }
    return (
        <>
            <div className="mb-8 flex items-center justify-between">
                <div>
                    <p className="text-sm uppercase tracking-[0.2em] text-gray-500">
                        Proteined
                    </p>

                    <h1 className="mt-2 text-4xl font-bold text-gray-900">
                        Menu Management
                    </h1>

                    <p className="mt-2 text-gray-600">
                        Manage the dishes shown on your restaurant menu.
                    </p>
                </div>

                <button
                    type="button"
                    onClick={openCreate}
                    className="rounded-full bg-black px-5 py-3 text-sm font-semibold text-white"
                >
                    + Add Dish
                </button>
            </div>

            <div className="mb-6 rounded-2xl border border-gray-200 bg-white p-5">
                <p className="text-sm text-gray-500">
                    Total dishes
                </p>

                <p className="mt-1 text-3xl font-bold">
                    {menu.length}
                </p>
            </div>

            <div className="overflow-hidden rounded-2xl border border-gray-200 bg-white">
                <div className="grid grid-cols-[1fr_140px_100px_180px] border-b border-gray-200 px-6 py-4 text-sm font-semibold text-gray-500">
                    <span>Dish</span>
                    <span>Category</span>
                    <span>Price</span>
                    <span>Actions</span>
                </div>

                {menu.map((dish) => (
                    <div
                        key={dish.id}
                        className={`grid grid-cols-[1fr_140px_100px_180px] items-center border-b border-gray-100 px-6 py-5 last:border-b-0 ${!dish.is_available
                                ? "opacity-60"
                                : ""
                            }`}
                    >
                        <div>
                            <p className="font-semibold text-gray-900">
                                {dish.n}
                            </p>

                            <p className="mt-1 text-sm text-gray-500">
                                {dish.pro}g protein · {dish.kcal} kcal
                            </p>
                        </div>

                        <span className="text-sm text-gray-600">
                            {dish.cat}
                        </span>

                        <span className="font-semibold">
                            ₹{dish.p}
                        </span>
                        <div className="flex items-center gap-4">
                            <button
                                type="button"
                                onClick={() =>
                                    toggleAvailability(dish)
                                }
                                disabled={updatingId === dish.id}
                                className={`rounded-full px-3 py-1.5 text-xs font-semibold ${dish.is_available
                                        ? "bg-green-100 text-green-700"
                                        : "bg-gray-200 text-gray-600"
                                    }`}
                            >
                                {updatingId === dish.id
                                    ? "Updating..."
                                    : dish.is_available
                                        ? "Available"
                                        : "Unavailable"}
                            </button>

                            <button
                                type="button"
                                onClick={() => openEdit(dish)}
                                disabled={updatingId === dish.id}
                                className="text-sm font-semibold underline"
                            >
                                Edit
                            </button>

                            <button
                                type="button"
                                onClick={() => deleteDish(dish)}
                                disabled={updatingId === dish.id}
                                className="text-sm font-semibold text-red-600 hover:text-red-800"
                            >
                                Delete
                            </button>
                        </div>
                    </div>
                ))}
            </div>

            {showForm && (
                <MenuForm
                    mode={editingDish ? "edit" : "create"}
                    dish={editingDish ?? undefined}
                    onClose={closeForm}
                />
            )}
        </>
    );
}