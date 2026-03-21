export type Species = "dog" | "cat" | "other";
export type Gender = "male" | "female";

export interface Animal {
  id: number;
  name: string;
  species: Species;
  breed?: string | null;
  age: number;
  gender: Gender;
  description: string;
  imageUrl: string;
  status: "available" | "adopted" | "reserved";
  createdAt: string;
  updatedAt: string;
}

export interface Adoption {
  id: number;
  animalId: number;
  fullName: string;
  email: string;
  phone: string;
  address: string;
  message?: string | null;
  status: "pending" | "approved" | "rejected";
  createdAt: string;
}

export interface Donation {
  id: number;
  fullName: string;
  email: string;
  amount: number;
  currency: "MXN";
  message?: string | null;
  anonymous: boolean;
  createdAt: string;
}

export interface ShelterStats {
  id: number;
  animalsRescued: number;
  animalsAdopted: number;
  activeDonors: number;
  yearsActive: number;
}
