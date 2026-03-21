"use client";

import useSWR from "swr";
import { Animal } from "@/types";

const fetcher = (url: string) => fetch(url).then((res) => res.json());

export function useAnimals(params?: {
  species?: string;
  gender?: string;
  status?: string;
  limit?: number;
}) {
  const query = new URLSearchParams();
  if (params?.species) query.set("species", params.species);
  if (params?.gender) query.set("gender", params.gender);
  if (params?.status) query.set("status", params.status);
  if (params?.limit) query.set("limit", String(params.limit));

  const url = `/api/animals?${query.toString()}`;

  const { data, error, isLoading } = useSWR<Animal[]>(url, fetcher, {
    revalidateOnFocus: false,
    dedupingInterval: 30000,
  });

  return {
    animals: data ?? [],
    isLoading,
    isError: Boolean(error),
  };
}
