
import Link from "next/link";

export default function Home() {
  return (
    <main className="min-h-screen flex flex-col items-center justify-center bg-gray-50 p-6">
      <h1 className="text-3xl font-bold text-gray-800 mb-2">
        Product Inventory
      </h1>

      <p className="text-gray-500 mb-10">
        Manage your inventory items
      </p>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 w-full max-w-xl">

        <Link
          href="/items/add"
          className="bg-white p-8 rounded-xl shadow-sm border
          hover:shadow-md transition text-center"
        >
          <h2 className="text-xl font-semibold text-green-600 mb-3">
            Add an Item
          </h2>
          <p className="text-gray-500 text-sm">
            Add a new item to your inventory.
          </p>
        </Link>

        <Link
          href="/items"
          className="bg-white p-8 rounded-xl shadow-sm border
          hover:shadow-md transition text-center"
        >
          <h2 className="text-xl font-semibold text-blue-600 mb-3">
            View Items
          </h2>
          <p className="text-gray-500 text-sm">
            View and manage your inventory items.
          </p>
        </Link>

      </div>
    </main>
  );
}
