
"use client";

import { Suspense, useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import Link from "next/link";
import { getItem, updateItem } from "../../../../lib/api";

const categories = [
  "Shirt",
  "T-Shirt",
  "Pants",
  "Jeans",
  "Shoes",
  "Shorts",
  "Jackets",
  "Accessories",
  "Other",
];

const sizes = ["XS", "S", "M", "L", "XL", "XXL"];

export default function EditItemPage() {
  return (
    <Suspense fallback={<p className="p-8">Loading item details...</p>}>
      <EditItemContent />
    </Suspense>
  );
}

function EditItemContent() {
  const params = useParams<{ id: string }>();
  const router = useRouter();

  const itemId = Number(params.id);
  const hasValidItemId = Number.isInteger(itemId) && itemId > 0;

  const [formData, setFormData] = useState({
    name: "",
    category: "",
    size: "",
    color: "",
    stock: "",
    price: "",
  });

  const [loading, setLoading] = useState(hasValidItemId);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState(
    hasValidItemId ? "" : "Invalid item ID."
  );

  useEffect(() => {
    async function fetchItem() {
      try {
        const item = await getItem(itemId);

        setFormData({
          name: item.name,
          category: item.category,
          size: item.size,
          color: item.color,
          stock: String(item.stock),
          price: String(item.price),
        });
      } catch (error) {
        console.error("Error fetching item:", error);
        setError("Failed to load item details.");
      } finally {
        setLoading(false);
      }
    }

    if (hasValidItemId) {
      fetchItem();
    }
  }, [hasValidItemId, itemId]);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    setSaving(true);

    try {
      await updateItem(itemId, {
        name: formData.name,
        category: formData.category,
        size: formData.size,
        color: formData.color,
        stock: Number(formData.stock),
        price: formData.price,
      });

      alert("Item updated successfully!");
      router.push("/items");
    } catch (error) {
      console.error("Error updating item:", error);
      alert("Failed to update item. Please try again.");
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return <p className="p-8">Loading item details...</p>;
  }

  if (error) {
    return (
      <div className="p-8">
        <p className="mb-4 text-red-600">{error}</p>
        <Link href="/items" className="text-blue-600 hover:underline">
          Back to Items
        </Link>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 p-8">
      <div className="mx-auto max-w-xl">
        <div className="mb-6">
          <Link
            href="/items"
            className="text-blue-600 hover:underline"
          >
            ← Back to Items
          </Link>

          <h1 className="mt-4 text-2xl font-bold text-gray-900">
            Edit Item
          </h1>

          <p className="mt-2 text-gray-600">
            Update your inventory item details.
          </p>
        </div>

        <form
          onSubmit={handleSubmit}
          className="space-y-5 rounded-lg bg-white p-6 shadow"
        >
          <div>
            <label className="mb-2 block font-medium text-gray-900">
              Item Name
            </label>

            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              required
              className="w-full rounded-lg border border-gray-300 bg-white px-4 py-2 text-gray-900 outline-none focus:border-blue-500"
            />
          </div>

          <div>
            <label className="mb-2 block font-medium text-gray-900">
              Category
            </label>

            <select
              name="category"
              value={formData.category}
              onChange={handleChange}
              required
              className="w-full rounded-lg border border-gray-300 bg-white px-4 py-2 text-gray-900 outline-none focus:border-blue-500"
            >
              <option value="">Select a category</option>

              {categories.map((category) => (
                <option key={category} value={category}>
                  {category}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="mb-2 block font-medium text-gray-900">
              Number of Stock
            </label>

            <input
              type="number"
              name="stock"
              value={formData.stock}
              onChange={handleChange}
              min="0"
              required
              className="w-full rounded-lg border border-gray-300 bg-white px-4 py-2 text-gray-900 outline-none focus:border-blue-500"
            />
          </div>

          <div>
            <label className="mb-2 block font-medium text-gray-900">
              Size
            </label>

            <select
              name="size"
              value={formData.size}
              onChange={handleChange}
              className="w-full rounded-lg border border-gray-300 bg-white px-4 py-2 text-gray-900 placeholder:text-gray-400 outline-none focus:border-blue-500"
            >
              <option value="">Select a size</option>
              {sizes.map((size) => (
                <option key={size} value={size}>
                  {size}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="mb-2 block font-medium text-gray-900">
              Color
            </label>

            <input
              type="text"
              name="color"
              value={formData.color}
              onChange={handleChange}
              placeholder="Enter item color"
              className="w-full rounded-lg border border-gray-300 bg-white px-4 py-2 text-gray-900 placeholder:text-gray-400 outline-none focus:border-blue-500"
            />
          </div>

          <div>
            <label className="mb-2 block font-medium text-gray-900">
              Price (₹)
            </label>

            <input
              type="number"
              name="price"
              value={formData.price}
              onChange={handleChange}
              min="0"
              step="0.01"
              required
              className="w-full rounded-lg border border-gray-300 bg-white px-4 py-2 text-gray-900 outline-none focus:border-blue-500"
            />
          </div>

          <div className="flex gap-3 pt-2">
            <button
              type="submit"
              disabled={saving}
              className="rounded-lg bg-blue-600 px-5 py-2 text-white hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-50"
            >
              {saving ? "Updating..." : "Update Item"}
            </button>

            <Link
              href="/items"
              className="rounded-lg border border-gray-300 px-5 py-2 text-gray-700 hover:bg-gray-100"
            >
              Cancel
            </Link>
          </div>
        </form>
      </div>
    </div>
  );
}
