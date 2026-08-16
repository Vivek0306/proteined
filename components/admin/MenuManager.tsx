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
            <div className="min-h-screen">
                <div className="mx-auto max-w-7xl px-4 py-4 sm:px-6 sm:py-6 lg:px-8 lg:py-8">

                    {/* =====================================================
                    HEADER
                ====================================================== */}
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

                                <span className="text-xs font-bold uppercase tracking-[0.2em] text-gray-500 cursor-pointer" onClick={() => window.location.href = '/'}>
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
                    {/* =====================================================
                    COMPACT STATS
                ====================================================== */}
                    <div className="mb-6 flex flex-row justify-between overflow-hidden px-5 rounded-2xl border border-gray-200 bg-white shadow-[0_1px_2px_rgba(0,0,0,0.03)] sm:mb-8">
                        <div className="px-3 py-4 sm:px-2">
                            <p className="text-[10px] font-bold uppercase tracking-wider text-gray-400">
                                Dishes
                            </p>

                            <p className="mt-1 text-2xl font-semibold tracking-tight text-gray-950">
                                {menu.length}
                            </p>
                        </div>

                        <div className="px-5 py-4 sm:px-4">
                            <p className="text-[10px] font-bold uppercase tracking-wider text-gray-400">
                                Live
                            </p>

                            <p className="mt-1 text-2xl font-semibold tracking-tight text-gray-950">
                                {availableCount}
                            </p>
                        </div>

                        <div className="px-3 py-4 sm:px-2">
                            <p className="text-[10px] font-bold uppercase tracking-wider text-gray-400">
                                Categories
                            </p>

                            <p className="mt-1 text-2xl font-semibold tracking-tight text-gray-950">
                                {categories}
                            </p>
                        </div>
                    </div>

                    {/* =====================================================
                    MOBILE MENU
                ====================================================== */}
                    <section className="lg:hidden">

                        <div className="mb-3 flex items-center justify-between px-1">
                            <h2 className="text-xs font-bold uppercase tracking-[0.15em] text-gray-400">
                                Menu items
                            </h2>

                            {unavailableCount > 0 && (
                                <span className="text-[11px] text-gray-400">
                                    {unavailableCount} hidden
                                </span>
                            )}
                        </div>

                        <div className="space-y-2.5">
                            {menu.map((dish) => (
                                <div
                                    key={dish.id}
                                    className={`rounded-2xl border border-gray-200 bg-white p-3.5 shadow-[0_1px_2px_rgba(0,0,0,0.03)] ${!dish.is_available
                                        ? "opacity-65"
                                        : ""
                                        }`}
                                >
                                    {/* Main dish information */}
                                    <div className="flex gap-3">

                                        {/* Image */}
                                        <div className="relative h-[68px] w-[68px] shrink-0 overflow-hidden rounded-xl bg-gray-100">
                                            {dish.img ? (
                                                <img
                                                    src={dish.img}
                                                    alt={dish.n}
                                                    className={`h-full w-full object-cover ${!dish.is_available
                                                        ? "grayscale"
                                                        : ""
                                                        }`}
                                                />
                                            ) : (
                                                <div className="flex h-full w-full items-center justify-center text-gray-400">
                                                    <UtensilsCrossed
                                                        size={18}
                                                    />
                                                </div>
                                            )}

                                            {!dish.is_available && (
                                                <div className="absolute inset-x-1 bottom-1 rounded-md bg-black/70 py-0.5 text-center text-[8px] font-bold uppercase tracking-wide text-white">
                                                    Offline
                                                </div>
                                            )}
                                        </div>

                                        {/* Details */}
                                        <div className="min-w-0 flex-1">

                                            <div className="flex items-start justify-between gap-2">
                                                <div className="min-w-0">
                                                    <h3 className="truncate text-sm font-semibold text-gray-950">
                                                        {dish.n}
                                                    </h3>

                                                    <div className="mt-1 flex items-center gap-1.5">
                                                        <span className="truncate text-[11px] text-gray-400">
                                                            {dish.cat}
                                                        </span>

                                                        {dish.veg ===
                                                            1 && (
                                                                <>
                                                                    <span className="text-gray-300">
                                                                        ·
                                                                    </span>

                                                                    <span className="text-[10px] font-semibold text-green-600">
                                                                        Veg
                                                                    </span>
                                                                </>
                                                            )}
                                                    </div>
                                                </div>

                                                <span className="shrink-0 text-sm font-bold text-gray-950">
                                                    ₹{dish.p}
                                                </span>
                                            </div>

                                            <p className="mt-2 text-[11px] text-gray-400">
                                                {dish.pro > 0
                                                    ? `${dish.pro}g protein`
                                                    : "Protein N/A"}

                                                <span className="mx-1 text-gray-300">
                                                    ·
                                                </span>

                                                {dish.kcal > 0
                                                    ? `${dish.kcal} kcal`
                                                    : "Calories N/A"}
                                            </p>
                                        </div>
                                    </div>

                                    {/* Actions */}
                                    <div className="mt-3 flex items-center gap-2 border-t border-gray-100 pt-3">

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
                                            className={`flex h-8 flex-1 items-center justify-center gap-1.5 rounded-lg text-[11px] font-semibold transition ${dish.is_available
                                                ? "bg-emerald-50 text-emerald-700 hover:bg-emerald-100"
                                                : "bg-gray-100 text-gray-600 hover:bg-gray-200"
                                                }`}
                                        >
                                            {dish.is_available ? (
                                                <Eye size={13} />
                                            ) : (
                                                <EyeOff
                                                    size={13}
                                                />
                                            )}

                                            {updatingId ===
                                                dish.id
                                                ? "Updating..."
                                                : dish.is_available
                                                    ? "Live"
                                                    : "Hidden"}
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
                                            className="flex h-8 flex-1 items-center justify-center gap-1.5 rounded-lg bg-blue-50 text-[11px] font-semibold text-blue-700 transition hover:bg-blue-100"
                                        >
                                            <Pencil
                                                size={13}
                                            />
                                            Edit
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
                                            className="flex h-8 w-9 shrink-0 items-center justify-center rounded-lg bg-red-50 text-red-600 transition hover:bg-red-100"
                                            aria-label={`Delete ${dish.n}`}
                                        >
                                            <Trash2
                                                size={14}
                                            />
                                        </button>
                                    </div>
                                </div>
                            ))}
                        </div>

                        {/* Mobile empty state */}
                        {menu.length === 0 && (
                            <div className="rounded-2xl border border-gray-200 bg-white px-5 py-12 text-center">
                                <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-xl bg-gray-100 text-gray-400">
                                    <UtensilsCrossed
                                        size={21}
                                    />
                                </div>

                                <h3 className="mt-3 text-sm font-semibold text-gray-900">
                                    No dishes yet
                                </h3>

                                <p className="mt-1 text-xs text-gray-500">
                                    Add your first dish to
                                    start building your menu.
                                </p>

                                <button
                                    type="button"
                                    onClick={openCreate}
                                    className="mt-4 inline-flex h-9 items-center gap-1.5 rounded-lg bg-black px-4 text-xs font-semibold text-white"
                                >
                                    <Plus size={14} />
                                    Add Dish
                                </button>
                            </div>
                        )}
                    </section>

                    {/* =====================================================
                    DESKTOP MENU
                ====================================================== */}
                    <section className="hidden lg:block">

                        <div className="overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-[0_1px_3px_rgba(0,0,0,0.04)]">

                            {/* Table header */}
                            <div className="grid grid-cols-[minmax(300px,1fr)_150px_100px_250px] items-center border-b border-gray-100 bg-gray-50/70 px-6 py-3.5 text-[11px] font-bold uppercase tracking-wider text-gray-400">
                                <span>Dish</span>
                                <span>Category</span>
                                <span>Price</span>
                                <span>Actions</span>
                            </div>

                            {menu.map((dish) => (
                                <div
                                    key={dish.id}
                                    className={`group grid grid-cols-[minmax(300px,1fr)_150px_100px_250px] items-center gap-0 border-b border-gray-100 px-6 py-4 transition last:border-b-0 ${!dish.is_available
                                        ? "bg-gray-50/60"
                                        : "hover:bg-gray-50/70"
                                        }`}
                                >
                                    {/* Dish */}
                                    <div className="flex min-w-0 items-center gap-4">
                                        <div className="relative h-[64px] w-[64px] shrink-0 overflow-hidden rounded-xl border border-gray-200 bg-gray-100">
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
                                                <div className="flex h-full w-full items-center justify-center text-gray-400">
                                                    <UtensilsCrossed
                                                        size={18}
                                                    />
                                                </div>
                                            )}
                                        </div>

                                        <div className="min-w-0">
                                            <div className="flex items-center gap-2">
                                                <p className="truncate text-sm font-semibold text-gray-950">
                                                    {dish.n}
                                                </p>

                                                {dish.veg ===
                                                    1 && (
                                                        <span className="rounded-md bg-green-50 px-1.5 py-0.5 text-[9px] font-bold uppercase tracking-wide text-green-700">
                                                            Veg
                                                        </span>
                                                    )}
                                            </div>

                                            <p className="mt-1 text-xs text-gray-400">
                                                {dish.pro > 0
                                                    ? `${dish.pro}g protein`
                                                    : "Protein N/A"}

                                                {" · "}

                                                {dish.kcal > 0
                                                    ? `${dish.kcal} kcal`
                                                    : "Calories N/A"}
                                            </p>
                                        </div>
                                    </div>

                                    {/* Category */}
                                    <div>
                                        <span className="inline-flex rounded-lg bg-gray-100 px-2.5 py-1.5 text-xs font-medium text-gray-600">
                                            {dish.cat}
                                        </span>
                                    </div>

                                    {/* Price */}
                                    <span className="text-sm font-semibold text-gray-950">
                                        ₹{dish.p}
                                    </span>

                                    {/* Actions */}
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
                                            className={`inline-flex h-8 items-center gap-1.5 rounded-lg border px-2.5 text-[11px] font-semibold transition ${dish.is_available
                                                ? "border-emerald-200 bg-emerald-50 text-emerald-700 hover:bg-emerald-100"
                                                : "border-gray-200 bg-gray-100 text-gray-600 hover:bg-gray-200"
                                                }`}
                                        >
                                            {dish.is_available ? (
                                                <Eye
                                                    size={13}
                                                />
                                            ) : (
                                                <EyeOff
                                                    size={13}
                                                />
                                            )}

                                            {dish.is_available
                                                ? "Available"
                                                : "Unavailable"}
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
                                            className="inline-flex h-8 items-center gap-1.5 rounded-lg border border-blue-200 bg-blue-50 px-2.5 text-[11px] font-semibold text-blue-700 transition hover:bg-blue-100"
                                        >
                                            <Pencil
                                                size={13}
                                            />
                                            Edit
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
                                            className="inline-flex h-8 items-center justify-center rounded-lg border border-red-200 bg-red-50 px-2.5 text-red-600 transition hover:bg-red-100"
                                            aria-label={`Delete ${dish.n}`}
                                        >
                                            <Trash2
                                                size={13}
                                            />
                                        </button>
                                    </div>
                                </div>
                            ))}

                            {menu.length === 0 && (
                                <div className="flex min-h-[300px] flex-col items-center justify-center px-6 text-center">
                                    <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gray-100 text-gray-400">
                                        <UtensilsCrossed
                                            size={24}
                                        />
                                    </div>

                                    <h3 className="mt-4 text-base font-semibold text-gray-900">
                                        No dishes yet
                                    </h3>

                                    <p className="mt-1 max-w-sm text-sm text-gray-500">
                                        Start building your menu
                                        by adding your first
                                        dish.
                                    </p>

                                    <button
                                        type="button"
                                        onClick={openCreate}
                                        className="mt-5 inline-flex items-center gap-2 rounded-xl bg-black px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-gray-800"
                                    >
                                        <Plus size={16} />
                                        Add your first dish
                                    </button>
                                </div>
                            )}
                        </div>
                    </section>

                    {/* Footer */}
                    {menu.length > 0 && (
                        <div className="mt-3 flex items-center justify-between px-1 text-[10px] text-gray-400 sm:text-xs">
                            <span>
                                {availableCount} of{" "}
                                {menu.length} live
                            </span>

                            {unavailableCount > 0 && (
                                <span>
                                    {unavailableCount} hidden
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