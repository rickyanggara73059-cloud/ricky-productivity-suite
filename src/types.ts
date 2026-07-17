/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface Transaction {
  id: string;
  type: "income" | "expense";
  category: string;
  amount: number;
  date: string;
  description: string;
}

export interface Ingredient {
  id: string;
  name: string;
  quantity: number;
  unit: string;
  pricePerUnit: number;
  totalCost: number;
  category?: "bahan" | "kemasan" | "saos";
}

export interface DimsumRecipe {
  id: string;
  recipeName: string;
  ingredients: Ingredient[];
  yieldCount: number; // Berapa pcs dimsum yang dihasilkan
  overheadGas: number;
  overheadLabor: number;
  overheadPackaging: number;
  markupPercent: number; // persentase markup keuntungan (misal 50%)
}

export interface SavedPrompt {
  id: string;
  category: "Business" | "Writing" | "Coding" | "Marketing" | "Umum";
  title: string;
  content: string;
  isCustom?: boolean;
}

export interface QRConfig {
  text: string;
  fgColor: string;
  bgColor: string;
  size: number;
  logoType: "none" | "instagram" | "whatsapp" | "globe" | "custom";
  customLogoUrl?: string;
  label: string;
}

export interface MockFile {
  id: string;
  name: string;
  size: number; // in bytes
  type: string; // e.g. image/png, application/pdf
  category: "Images" | "Documents" | "PDFs" | "Audio/Video" | "Others";
}

export interface DeploymentConfig {
  repoUrl: string;
  branch: string;
  remoteName: string;
  buildCommand: string;
  nodeVersion: string;
  envVars: { key: string; value: string }[];
}
