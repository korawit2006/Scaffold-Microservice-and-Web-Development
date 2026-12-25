import { basename } from "node:path";
import { Elysia } from "elysia";
import { config } from "./config";
import { sqlite } from "./db/client";

export const app = new Elysia().get("/health", ({ set }) => {
  try {
    const probe = sqlite.query("SELECT 1 AS ready").get() as { ready: number } | null;
    if (probe?.ready === 1) {
      return { service: config.serviceName, database: basename(config.databasePath), status: "ok" };
    }
  } catch (error) {
    console.error(error);
  }
  set.status = 503;
  return { service: config.serviceName, status: "unavailable" };
});