import { User } from "@/lib/types/user";

export async function getProfile(): Promise<User> {
  await new Promise((resolve) => setTimeout(resolve, 500));

  const stored = localStorage.getItem("user");

  if (!stored) {
    throw new Error("NOT_AUTHENTICATED");
  }

  return JSON.parse(stored);
}