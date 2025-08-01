// src/types/index.ts
export interface DataItem {
  id: number;
  item_id: number;
  item_code: string;
  item_name: string;
  qty: string;
  rgb_r: number;
  rgb_g: number;
  rgb_b: number;
  l_value: string;
  a_value: string;
  b_value: string;
  color_name: string;
  hex_colour: string;
  deltaE: number;
}

export interface PantoneColor {
  id: number;
  code: string;
  name: string;
  hex_colour: string;
  rgb: string;
  l_value: string;
  a_value: string;
  b_value: string;
  rgb_r: number;
  rgb_g: number;
  rgb_b: number;
}

export interface Item {
  id: number;
  item_code: string;
}

export interface Warehouse {
  id: number;
  name: string;
}

export interface ColorSample {
  x: number;
  y: number;
  color: string;
}

export interface ValidationState {
  isValid: boolean;
  message: string;
}
