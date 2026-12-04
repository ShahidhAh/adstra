const API_URL = "http://127.0.0.1:8000/api/items/";

export interface Item {
  id: number;
  name: string;
  category: string;
  size: string;
  color: string;
  stock: number;
  price: string;
}

export type ItemPayload = Omit<Item, "id" | "size" | "color"> & {
  size?: string;
  color?: string;
};

export async function getItems(): Promise<Item[]> {
  const response = await fetch(API_URL);

  if (!response.ok) {
    throw new Error("Failed to fetch items");
  }

  return response.json();
}

export async function getItem(id: number): Promise<Item> {
  const response = await fetch(`${API_URL}${id}/`);

  if (!response.ok) {
    throw new Error("Failed to fetch item");
  }

  return response.json();
}

export async function createItem(data: ItemPayload) {
  const response = await fetch(API_URL, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(data),
  });

  if (!response.ok) {
    throw new Error("Failed to create item");
  }

  return response.json();
}

export async function updateItem(id: number, data: ItemPayload) {
  const response = await fetch(`${API_URL}${id}/`, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(data),
  });

  if (!response.ok) {
    throw new Error("Failed to update item");
  }

  return response.json();
}

export async function deleteItem(id: number) {
  const response = await fetch(`${API_URL}${id}/`, {
    method: "DELETE",
  });

  if (!response.ok) {
    throw new Error("Failed to delete item");
  }
}
