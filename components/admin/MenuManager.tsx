"use client";

import {
    Pencil,
    Plus,
    Trash2,
    UtensilsCrossed,
    Eye,
    EyeOff,
    LogOut,
} from "lucide-react";
import { useState } from "react";
import MenuForm from "./MenuForm";
import type { AdminDish } from "@/lib/types";
import { createClient } from "@/lib/supabase/client";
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
                    result.error ||
                    "Failed to update availability"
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
                    result.error ||
                    "Failed to delete dish"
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

    const availableCount = menu.filter(
        (dish) => dish.is_available
    ).length;

    const unavailableCount =
        menu.length - availableCount;

    const categories = new Set(
        menu.map((dish) => dish.cat)
    ).size;

    async function handleLogout() {

        const supabase = createClient();
        const { error } = await supabase.auth.signOut();

        if (error) {
            console.error("Logout failed:", error);
            alert("Failed to logout. Please try again.");
            return;
        }

        window.location.href = "/admin/login";
    }

    return (
        <>
            <div className="min-h-screen bg-[#f7f7f5]">
                <div className="mx-auto max-w-7xl px-5 py-8 lg:px-8">
                    {/* Header */}
                    <div className="mb-8 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
                        <div>
                            <div className="mb-3 flex items-center gap-2">
                                <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-black text-white">
                                    <UtensilsCrossed
                                        size={16}
                                        strokeWidth={2}
                                    />
                                </div>

                                <span className="text-xs font-bold uppercase tracking-[0.2em] text-gray-500">
                                    Proteined
                                </span>
                            </div>

                            <h1 className="text-3xl font-semibold tracking-tight text-gray-950 sm:text-4xl">
                                Menu Management
                            </h1>

                            <p className="mt-2 max-w-xl text-sm leading-6 text-gray-500 sm:text-base">
                                Manage your dishes, pricing, availability
                                and menu images from one place.
                            </p>
                        </div>

                        <div className="flex items-center gap-3">
                            <button
                                type="button"
                                onClick={handleLogout}
                                className="inline-flex h-10 items-center gap-2 rounded-xl border border-gray-200 bg-white px-3.5 text-sm font-medium text-gray-600 shadow-sm transition hover:border-gray-300 hover:bg-gray-50 hover:text-gray-900"
                            >
                                <LogOut size={15} />

                                <span>Logout</span>
                            </button>

                            <button
                                type="button"
                                onClick={openCreate}
                                className="inline-flex h-11 items-center justify-center gap-2 rounded-xl bg-black px-5 text-sm font-semibold text-white shadow-sm transition hover:bg-gray-800 active:scale-[0.98]"
                            >
                                <Plus size={17} />
                                Add Dish
                            </button>
                        </div>
                    </div>

                    {/* Stats */}
                    <div className="mb-8 grid grid-cols-1 gap-3 sm:grid-cols-3">
                        <div className="rounded-2xl border border-gray-200 bg-white p-5 shadow-[0_1px_2px_rgba(0,0,0,0.03)]">
                            <div className="flex items-center justify-between">
                                <div>
                                    <p className="text-xs font-semibold uppercase tracking-wider text-gray-400">
                                        Total dishes
                                    </p>

                                    <p className="mt-2 text-3xl font-semibold tracking-tight text-gray-950">
                                        {menu.length}
                                    </p>
                                </div>

                                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gray-100 text-gray-600">
                                    <UtensilsCrossed
                                        size={18}
                                    />
                                </div>
                            </div>
                        </div>

                        <div className="rounded-2xl border border-gray-200 bg-white p-5 shadow-[0_1px_2px_rgba(0,0,0,0.03)]">
                            <div className="flex items-center justify-between">
                                <div>
                                    <p className="text-xs font-semibold uppercase tracking-wider text-gray-400">
                                        Available
                                    </p>

                                    <p className="mt-2 text-3xl font-semibold tracking-tight text-gray-950">
                                        {availableCount}
                                    </p>
                                </div>

                                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600">
                                    <Eye size={18} />
                                </div>
                            </div>
                        </div>

                        <div className="rounded-2xl border border-gray-200 bg-white p-5 shadow-[0_1px_2px_rgba(0,0,0,0.03)]">
                            <div className="flex items-center justify-between">
                                <div>
                                    <p className="text-xs font-semibold uppercase tracking-wider text-gray-400">
                                        Categories
                                    </p>

                                    <p className="mt-2 text-3xl font-semibold tracking-tight text-gray-950">
                                        {categories}
                                    </p>
                                </div>

                                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
                                    <UtensilsCrossed
                                        size={18}
                                    />
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Menu card */}
                    <div className="overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-[0_1px_3px_rgba(0,0,0,0.04)]">
                        {/* Desktop header */}
                        <div className="hidden grid-cols-[minmax(300px,1fr)_150px_100px_250px] items-center border-b border-gray-100 bg-gray-50/70 px-6 py-3.5 text-[11px] font-bold uppercase tracking-wider text-gray-400 lg:grid">
                            <span>Dish</span>
                            <span>Category</span>
                            <span>Price</span>
                            <span>Actions</span>
                        </div>

                        {/* Rows */}
                        <div>
                            {menu.map((dish) => (
                                <div
                                    key={dish.id}
                                    className={`group border-b border-gray-100 px-4 py-4 transition last:border-b-0 sm:px-6 sm:py-5 ${!dish.is_available
                                        ? "bg-gray-50/60"
                                        : "hover:bg-gray-50/70"
                                        }`}
                                >
                                    <div className="grid gap-4 lg:grid-cols-[minmax(300px,1fr)_150px_100px_250px] lg:items-center">
                                        {/* Dish */}
                                        <div className="flex min-w-0 items-center gap-4">
                                            <div className="relative h-[72px] w-[72px] shrink-0 overflow-hidden rounded-2xl border border-gray-200 bg-gray-100 shadow-sm">
                                                {dish.img ? (
                                                    <img
                                                        src={dish.img}
                                                        alt={dish.n}
                                                        className={`h-full w-full object-cover transition duration-300 group-hover:scale-105 ${!dish.is_available
                                                            ? "grayscale"
                                                            : ""
                                                            }`}
                                                    />
                                                ) : (
                                                    <div className="flex h-full w-full flex-col items-center justify-center gap-1 text-gray-400">
                                                        <UtensilsCrossed
                                                            size={18}
                                                        />

                                                        <span className="text-[9px] font-medium">
                                                            No image
                                                        </span>
                                                    </div>
                                                )}

                                                {!dish.is_available && (
                                                    <div className="absolute inset-0 flex items-center justify-center bg-black/35">
                                                        <span className="rounded-full bg-white/90 px-2 py-1 text-[9px] font-bold uppercase tracking-wide text-gray-700">
                                                            Off menu
                                                        </span>
                                                    </div>
                                                )}
                                            </div>

                                            <div className="min-w-0">
                                                <div className="flex items-center gap-2">
                                                    <p className="truncate text-sm font-semibold text-gray-950 sm:text-[15px]">
                                                        {dish.n}
                                                    </p>

                                                    {dish.veg ===
                                                        1 && (
                                                            <span className="hidden rounded-md bg-green-50 px-1.5 py-0.5 text-[9px] font-bold uppercase tracking-wide text-green-700 sm:inline-flex">
                                                                Veg
                                                            </span>
                                                        )}
                                                </div>

                                                <p className="mt-1 line-clamp-1 text-xs text-gray-400 sm:text-sm">
                                                    {dish.pro >
                                                        0
                                                        ? `${dish.pro}g protein`
                                                        : "Protein N/A"}

                                                    {" · "}

                                                    {dish.kcal >
                                                        0
                                                        ? `${dish.kcal} kcal`
                                                        : "Calories N/A"}
                                                </p>
                                            </div>
                                        </div>

                                        {/* Category */}
                                        <div className="hidden lg:block">
                                            <span className="inline-flex rounded-lg bg-gray-100 px-2.5 py-1.5 text-xs font-medium text-gray-600">
                                                {dish.cat}
                                            </span>
                                        </div>

                                        {/* Price */}
                                        <div className="hidden lg:block">
                                            <span className="text-sm font-semibold text-gray-950">
                                                ₹
                                                {dish.p}
                                            </span>
                                        </div>

                                        {/* Actions */}
                                        <div className="flex items-center justify-between gap-2 lg:justify-start">
                                            <div className="flex items-center gap-2">
                                                <button
                                                    type="button"
                                                    onClick={() =>
                                                        toggleAvailability(
                                                            dish
                                                        )
                                                    }
                                                    disabled={
                                                        updatingId ===
                                                        dish.id
                                                    }
                                                    title={
                                                        dish.is_available
                                                            ? "Hide from customer menu"
                                                            : "Show on customer menu"
                                                    }
                                                    className={`inline-flex h-9 items-center gap-1.5 rounded-lg border px-3 text-xs font-semibold transition ${dish.is_available
                                                        ? "border-emerald-200 bg-emerald-50 text-emerald-700 hover:bg-emerald-100"
                                                        : "border-gray-200 bg-gray-100 text-gray-600 hover:bg-gray-200"
                                                        }`}
                                                >
                                                    {dish.is_available ? (
                                                        <Eye
                                                            size={
                                                                14
                                                            }
                                                        />
                                                    ) : (
                                                        <EyeOff
                                                            size={
                                                                14
                                                            }
                                                        />
                                                    )}

                                                    <span className="hidden sm:inline">
                                                        {dish.is_available
                                                            ? "Available"
                                                            : "Unavailable"}
                                                    </span>
                                                </button>

                                                <button
                                                    type="button"
                                                    onClick={() =>
                                                        openEdit(
                                                            dish
                                                        )
                                                    }
                                                    disabled={
                                                        updatingId ===
                                                        dish.id
                                                    }
                                                    title="Edit dish"
                                                    className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-blue-200 bg-blue-50 px-3 text-xs font-semibold text-blue-700 transition hover:bg-blue-100"
                                                >
                                                    <Pencil
                                                        size={
                                                            14
                                                        }
                                                    />

                                                    <span className="hidden sm:inline">
                                                        Edit
                                                    </span>
                                                </button>

                                                <button
                                                    type="button"
                                                    onClick={() =>
                                                        deleteDish(
                                                            dish
                                                        )
                                                    }
                                                    disabled={
                                                        updatingId ===
                                                        dish.id
                                                    }
                                                    title="Delete dish"
                                                    className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-red-200 bg-red-50 px-3 text-xs font-semibold text-red-600 transition hover:bg-red-100"
                                                >
                                                    <Trash2
                                                        size={
                                                            14
                                                        }
                                                    />

                                                    <span className="hidden sm:inline">
                                                        Delete
                                                    </span>
                                                </button>
                                            </div>

                                            {/* Mobile price/category */}
                                            <div className="flex flex-col items-end lg:hidden">
                                                <span className="text-sm font-semibold text-gray-950">
                                                    ₹
                                                    {dish.p}
                                                </span>

                                                <span className="mt-1 text-[11px] text-gray-400">
                                                    {dish.cat}
                                                </span>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>

                        {/* Empty state */}
                        {menu.length === 0 && (
                            <div className="flex min-h-[320px] flex-col items-center justify-center px-6 text-center">
                                <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gray-100 text-gray-400">
                                    <UtensilsCrossed
                                        size={24}
                                    />
                                </div>

                                <h3 className="mt-4 text-base font-semibold text-gray-900">
                                    No dishes yet
                                </h3>

                                <p className="mt-1 max-w-sm text-sm text-gray-500">
                                    Start building your
                                    menu by adding your
                                    first dish.
                                </p>

                                <button
                                    type="button"
                                    onClick={openCreate}
                                    className="mt-5 inline-flex items-center gap-2 rounded-xl bg-black px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-gray-800"
                                >
                                    <Plus
                                        size={16}
                                    />
                                    Add your first dish
                                </button>
                            </div>
                        )}
                    </div>

                    {/* Footer hint */}
                    {menu.length > 0 && (
                        <div className="mt-4 flex items-center justify-between px-1 text-xs text-gray-400">
                            <span>
                                {availableCount} of{" "}
                                {menu.length} dishes
                                currently visible
                            </span>

                            {unavailableCount >
                                0 && (
                                    <span>
                                        {
                                            unavailableCount
                                        } hidden from
                                        customers
                                    </span>
                                )}
                        </div>
                    )}
                </div>
            </div>

            {showForm && (
                <MenuForm
                    mode={
                        editingDish
                            ? "edit"
                            : "create"
                    }
                    dish={
                        editingDish ?? undefined
                    }
                    onClose={closeForm}
                />
            )}
        </>
    );
}