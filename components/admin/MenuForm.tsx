"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import type { AdminDish } from "@/lib/types";

interface IngredientRow {
  name: string;
  quantity: string;
}

interface MenuFormProps {
  mode: "create" | "edit";
  dish?: AdminDish;
  onClose: () => void;
}

const categories = [ "Burgers", "Wraps", "Sandos", "Rice bowls", "Noodle bowls", "Oat bowls", "French toast",];
const allergens = ["Milk", "Egg", "Wheat", "Gluten", "Soy", "Peanuts", "Tree nuts", "Fish", "Shellfish", "Sesame"];

const icons = [
  { value: "burger", label: "Burger" },
  { value: "wrap", label: "Wrap" },
  { value: "sando", label: "Sando" },
  { value: "bowl", label: "Bowl" },
  { value: "noodle", label: "Noodle" },
  { value: "oats", label: "Oats" },
  { value: "toast", label: "Toast" },
];

export default function MenuForm({
  mode,
  dish,
  onClose,
}: MenuFormProps) {
  const router = useRouter();

  const isEdit = mode === "edit";

  const [name, setName] = useState(dish?.n ?? "");
  const [category, setCategory] = useState(dish?.cat ?? "Burgers");
  const [icon, setIcon] = useState(dish?.ic ?? "burger");
  const [selectedAllergens, setSelectedAllergens] = useState<string[]>(dish?.allergens ?? []);

  const [price, setPrice] = useState(
    dish ? String(dish.p) : ""
  );

  const [kcal, setKcal] = useState(
    dish ? String(dish.kcal) : ""
  );

  const [protein, setProtein] = useState(
    dish ? String(dish.pro) : ""
  );

  const [carbs, setCarbs] = useState(
    dish ? String(dish.carb) : ""
  );

  const [fat, setFat] = useState(
    dish ? String(dish.fat) : ""
  );

  const [oil, setOil] = useState(
    dish ? String(dish.oil) : ""
  );

  const [weight, setWeight] = useState(
    dish ? String(dish.wt) : ""
  );

  const [vegetarian, setVegetarian] = useState(
    dish?.veg === 1
  );

  const [description, setDescription] = useState(
    dish?.d ?? ""
  );

  const [ingredients, setIngredients] = useState<
    IngredientRow[]
  >(
    dish?.ing?.length
      ? dish.ing.map(([name, quantity]) => ({
        name,
        quantity,
      }))
      : [{ name: "", quantity: "" }]
  );

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const [imageFile, setImageFile] =
    useState<File | null>(null);

  const [imagePreview, setImagePreview] =
    useState<string | null>(
      dish?.img ?? null
    );

  const [uploadingImage, setUploadingImage] =
    useState(false);

  useEffect(() => {
    if (!dish) return;

    setName(dish.n);
    setCategory(dish.cat);
    setIcon(dish.ic);
    setPrice(String(dish.p));
    setKcal(String(dish.kcal));
    setProtein(String(dish.pro));
    setCarbs(String(dish.carb));
    setFat(String(dish.fat));
    setOil(String(dish.oil));
    setWeight(String(dish.wt));
    setVegetarian(dish.veg === 1);
    setDescription(dish.d);
    setSelectedAllergens(dish.allergens ?? []);
    setIngredients(
      dish.ing.length
        ? dish.ing.map(([name, quantity]) => ({
          name,
          quantity,
        }))
        : [{ name: "", quantity: "" }]
    );
  }, [dish]);

  function updateIngredient(
    index: number,
    field: keyof IngredientRow,
    value: string
  ) {
    setIngredients((current) =>
      current.map((ingredient, i) =>
        i === index
          ? {
            ...ingredient,
            [field]: value,
          }
          : ingredient
      )
    );
  }

  function addIngredient() {
    setIngredients((current) => [
      ...current,
      {
        name: "",
        quantity: "",
      },
    ]);
  }

  function removeIngredient(index: number) {
    setIngredients((current) =>
      current.filter((_, i) => i !== index)
    );
  }

  async function handleSubmit(
    e: React.FormEvent<HTMLFormElement>
  ) {
    e.preventDefault();

    setLoading(true);
    setError("");
    setUploadingImage(false);

    const cleanIngredients = ingredients
      .filter(
        (ingredient) =>
          ingredient.name.trim() !== ""
      )
      .map(
        (ingredient) =>
          [
            ingredient.name.trim(),
            ingredient.quantity.trim(),
          ] as [string, string]
      );

    const payload = {
      name: name.trim(),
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
      description: description.trim(),
      ingredients: cleanIngredients,
      allergens: selectedAllergens,
    };

    try {
      /*
       * STEP 1
       * Create or update the dish.
       */
      const url = isEdit
        ? `/api/admin/menu/${dish?.id}`
        : "/api/admin/menu";

      const response = await fetch(url, {
        method: isEdit ? "PUT" : "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(payload),
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(
          result.error ||
          `Failed to ${isEdit ? "update" : "create"
          } dish`
        );
      }

      /*
       * The ID is generated by the POST API
       * when creating a new dish.
       */
      const dishId = isEdit
        ? dish?.id
        : result.dish?.id;

      if (!dishId) {
        throw new Error(
          "Dish was saved but no dish ID was returned."
        );
      }

      /*
       * STEP 2
       * Upload image if the admin selected one.
       */
      if (imageFile) {
        setUploadingImage(true);

        const imageData = new FormData();

        imageData.append("file", imageFile);
        imageData.append("dishId", dishId);

        const imageResponse = await fetch(
          "/api/admin/images",
          {
            method: "POST",
            body: imageData,
          }
        );

        const imageResult =
          await imageResponse.json();

        if (!imageResponse.ok) {
          throw new Error(
            imageResult.error ||
            "Dish saved, but image upload failed."
          );
        }

        /*
         * STEP 3
         * Save the returned public URL
         * against the dish.
         */
        const imageUpdateResponse =
          await fetch(
            `/api/admin/menu/${dishId}`,
            {
              method: "PUT",
              headers: {
                "Content-Type": "application/json",
              },
              body: JSON.stringify({
                ...payload,
                image: imageResult.imageUrl,
                isAvailable:
                  isEdit
                    ? dish?.is_available
                    : true,
              }),
            }
          );

        const imageUpdateResult =
          await imageUpdateResponse.json();

        if (!imageUpdateResponse.ok) {
          throw new Error(
            imageUpdateResult.error ||
            "Image uploaded, but the dish image URL could not be saved."
          );
        }
      }

      router.refresh();
      onClose();
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Something went wrong"
      );
    } finally {
      setLoading(false);
      setUploadingImage(false);
    }
  }
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-6">
      <div className="max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-3xl bg-white p-8">
        <div className="mb-8 flex items-start justify-between">
          <div>
            <p className="text-xs uppercase tracking-[0.2em] text-gray-400">
              Proteined
            </p>

            <h2 className="mt-2 text-2xl font-bold">
              {isEdit ? "Edit Dish" : "Add Dish"}
            </h2>

            <p className="mt-1 text-sm text-gray-500">
              {isEdit
                ? `Update ${dish?.n}`
                : "Add a new dish to the restaurant menu."}
            </p>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="text-2xl text-gray-400 hover:text-black"
          >
            x
          </button>
        </div>

        <form
          onSubmit={handleSubmit}
          className="space-y-6"
        >
          <div>
            <label className="mb-3 block text-sm font-medium">
              Dish Image
            </label>

            <div className="flex flex-col gap-4 sm:flex-row sm:items-start">
              <div className="flex h-48 w-48 shrink-0 items-center justify-center overflow-hidden rounded-2xl border border-dashed border-gray-300 bg-gray-50">
                {imagePreview ? (
                  <img
                    src={imagePreview}
                    alt={name || "Dish preview"}
                    className="h-full w-full object-cover"
                  />
                ) : (
                  <div className="text-center text-sm text-gray-400">
                    <p>No image</p>

                    <p className="mt-1 text-xs">
                      JPG, PNG or WebP
                    </p>
                  </div>
                )}
              </div>

              <div className="flex flex-col gap-3">
                <label className="cursor-pointer rounded-xl border border-gray-300 px-4 py-3 text-center text-sm font-semibold hover:bg-gray-50">
                  {imageFile
                    ? "Choose another image"
                    : "Choose image"}

                  <input
                    type="file"
                    accept="image/jpeg,image/png,image/webp"
                    className="hidden"
                    onChange={(e) => {
                      const file =
                        e.target.files?.[0] ?? null;

                      if (!file) {
                        return;
                      }

                      if (file.size > 5 * 1024 * 1024) {
                        setError(
                          "Image must be smaller than 5 MB."
                        );

                        return;
                      }

                      setError("");
                      setImageFile(file);

                      const previewUrl =
                        URL.createObjectURL(file);

                      setImagePreview(previewUrl);
                    }}
                  />
                </label>

                <p className="text-xs text-gray-500">
                  JPG, PNG or WebP · Maximum 5 MB
                </p>
              </div>
            </div>
          </div>
          <div className="grid gap-5 md:grid-cols-2">
            <Field
              label="Dish name"
              value={name}
              onChange={setName}
              placeholder="Tandoori Nights"
              required
            />

            <SelectField
              label="Category"
              value={category}
              onChange={setCategory}
              options={categories.map((value) => ({
                value,
                label: value,
              }))}
            />

            <Field
              label="Price"
              value={price}
              onChange={setPrice}
              type="number"
              step="0.01"
              placeholder="219"
              required
            />

            <Field
              label="Calories"
              value={kcal}
              onChange={setKcal}
              type="number"
              step="0.1"
              placeholder="410"
              required
            />

            <Field
              label="Protein (g)"
              value={protein}
              onChange={setProtein}
              type="number"
              step="0.1"
              placeholder="30"
              required
            />

            <Field
              label="Carbs (g)"
              value={carbs}
              onChange={setCarbs}
              type="number"
              step="0.1"
              placeholder="38"
              required
            />

            <Field
              label="Fat (g)"
              value={fat}
              onChange={setFat}
              type="number"
              step="0.1"
              placeholder="15"
              required
            />

            <Field
              label="Oil"
              value={oil}
              onChange={setOil}
              type="number"
              step="0.1"
              placeholder="6"
            />

            <Field
              label="Weight (g)"
              value={weight}
              onChange={setWeight}
              type="number"
              step="0.1"
              placeholder="245"
            />

            <SelectField
              label="Icon"
              value={icon}
              onChange={setIcon}
              options={icons}
            />
          </div>

          <div>
            <label className="mb-2 block text-sm font-medium">
              Description
            </label>

            <textarea
              value={description}
              onChange={(e) =>
                setDescription(e.target.value)
              }
              rows={4}
              required
              className="w-full rounded-xl border border-gray-300 px-4 py-3 outline-none focus:border-black"
              placeholder="Describe the dish..."
            />
          </div>
          <div>
            <div className="mb-3">
              <label className="block text-sm font-medium">Allergens</label>
              <p className="mt-1 text-xs text-gray-500">Select all allergens present in this dish.</p>
            </div>

            <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
              {allergens.map((allergen) => {
                const selected = selectedAllergens.includes(allergen);

                return (
                  <label key={allergen} className={`flex cursor-pointer items-center gap-3 rounded-xl border px-4 py-3 text-sm transition ${selected ? "border-black bg-gray-50" : "border-gray-200 hover:border-gray-400"}`}>
                    <input
                      type="checkbox"
                      checked={selected}
                      onChange={() => setSelectedAllergens((current) => selected ? current.filter((item) => item !== allergen) : [...current, allergen])}
                      className="h-4 w-4"
                    />
                    <span>{allergen}</span>
                  </label>
                );
              })}
            </div>
          </div>
          <div>
            <div className="mb-3 flex items-center justify-between">
              <label className="text-sm font-medium">
                Ingredients
              </label>
              <label className="text-sm font-medium text-gray-500">
                (NO NEED TO FILL IF YOU DON'T WANT TO)
              </label>

              <button
                type="button"
                onClick={addIngredient}
                className="text-sm font-semibold underline"
              >
                + Add ingredient
              </button>
            </div>

            <div className="space-y-3">
              {ingredients.map(
                (ingredient, index) => (
                  <div
                    key={index}
                    className="flex gap-3"
                  >
                    <input
                      value={ingredient.name}
                      onChange={(e) =>
                        updateIngredient(
                          index,
                          "name",
                          e.target.value
                        )
                      }
                      placeholder="Ingredient"
                      className="flex-1 rounded-xl border border-gray-300 px-4 py-3 outline-none focus:border-black"
                    />

                    <input
                      value={ingredient.quantity}
                      onChange={(e) =>
                        updateIngredient(
                          index,
                          "quantity",
                          e.target.value
                        )
                      }
                      placeholder="110 g"
                      className="w-32 rounded-xl border border-gray-300 px-4 py-3 outline-none focus:border-black"
                    />

                    {ingredients.length > 1 && (
                      <button
                        type="button"
                        onClick={() =>
                          removeIngredient(index)
                        }
                        className="px-3 text-gray-400 hover:text-red-600"
                      >
                        ×
                      </button>
                    )}
                  </div>
                )
              )}
            </div>
          </div>

          <label className="flex items-center gap-3">
            <input
              type="checkbox"
              checked={vegetarian}
              onChange={(e) =>
                setVegetarian(e.target.checked)
              }
              className="h-4 w-4"
            />

            <span className="text-sm">
              Vegetarian
            </span>
          </label>

          {error && (
            <div className="rounded-xl bg-red-50 px-4 py-3 text-sm text-red-700">
              {error}
            </div>
          )}

          <div className="flex justify-end gap-3 border-t pt-6">
            <button
              type="button"
              onClick={onClose}
              className="rounded-xl border px-5 py-3 font-medium"
            >
              Cancel
            </button>

            <button
              type="submit"
              disabled={loading}
              className="rounded-xl bg-black px-5 py-3 font-semibold text-white disabled:opacity-50"
            >
              {loading
                ? uploadingImage
                  ? "Uploading image..."
                : isEdit
                  ? "Saving..."
                  : "Adding..."
                : isEdit
                  ? "Save Changes"
                  : "Add Dish"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

function Field({
  label,
  value,
  onChange,
  type = "text",
  placeholder,
  required = false,
  step,
}: {
  label: string;
  value: string;
  onChange: (value: string) => void;
  type?: string;
  placeholder?: string;
  required?: boolean;
  step?: string;
}) {
  return (
    <div>
      <label className="mb-2 block text-sm font-medium">
        {label}
      </label>

      <input
        type={type}
        value={value}
        onChange={(e) =>
          onChange(e.target.value)
        }
        placeholder={placeholder}
        required={required}
        step={step}
        className="w-full rounded-xl border border-gray-300 px-4 py-3 outline-none focus:border-black"
      />
    </div>
  );
}

function SelectField({
  label,
  value,
  onChange,
  options,
}: {
  label: string;
  value: string;
  onChange: (value: string) => void;
  options: {
    value: string;
    label: string;
  }[];
}) {
  return (
    <div>
      <label className="mb-2 block text-sm font-medium">
        {label}
      </label>

      <select
        value={value}
        onChange={(e) =>
          onChange(e.target.value)
        }
        className="w-full rounded-xl border border-gray-300 px-4 py-3"
      >
        {options.map((option) => (
          <option
            key={option.value}
            value={option.value}
          >
            {option.label}
          </option>
        ))}
      </select>
    </div>
  );
}