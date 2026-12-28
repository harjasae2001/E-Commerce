import sanityClient from "@sanity/client";
import { dataset } from "./client";

// Only import this client in Next.js data loaders and API routes.
export const client = sanityClient({
  ...dataset,
  apiVersion: "2022-03-10",
  useCdn: true,
  token: process.env.SANITY_TOKEN || undefined,
});
