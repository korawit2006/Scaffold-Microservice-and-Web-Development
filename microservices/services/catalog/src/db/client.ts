import { Database } from "bun:sqlite";
import { drizzle } from "drizzle-orm/bun-sqlite";
import { config } from "../config";

export const sqlite = new Database(config.databasePath);
export const db = drizzle({ client: sqlite });