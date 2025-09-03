import { createClient } from "next-sanity";

export const client = createClient({
  projectId: "y4g483uv",
  dataset: "production",
  apiVersion: "2024-01-01",
  useCdn: false,
});