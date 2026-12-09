import { create } from "axios";

export const apiClinent = create({
  baseURL: process.env.EXPO_PUBLIC_API_URL,
});
