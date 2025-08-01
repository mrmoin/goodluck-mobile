// src/services/api.ts
import { DataItem, PantoneColor, Item, Warehouse } from "../types";

const API_BASE_URL = "http://194.238.22.154:4003/api/v1";

export const apiService = {
  async fetchStockItems(
    page: number = 1,
    limit: number = 20
  ): Promise<DataItem[]> {
    const response = await fetch(
      `${API_BASE_URL}/item-rgb-color-stock?page=${page}&limit=${limit}`
    );
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    return response.json();
  },

  async fetchPantoneColors(): Promise<PantoneColor[]> {
    const response = await fetch(`${API_BASE_URL}/pantone-colors`);
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    return response.json();
  },

  async fetchItems(): Promise<Item[]> {
    const response = await fetch(`${API_BASE_URL}/items`);
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    return response.json();
  },

  async fetchWarehouses(): Promise<Warehouse[]> {
    const response = await fetch(`${API_BASE_URL}/warehouses`);
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    return response.json();
  },

  async searchByHexColor(hexValue: string): Promise<DataItem[]> {
    const response = await fetch(
      `${API_BASE_URL}/item-rgb-color-stock/closest-hex`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ hexValue }),
      }
    );
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    return response.json();
  },

  async addItemStock(data: {
    item_id: number;
    color_id: number;
    warehouse_id: number;
    qty: number;
  }): Promise<boolean> {
    const response = await fetch(`${API_BASE_URL}/item-stocks`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(data),
    });
    return response.ok;
  },
};
