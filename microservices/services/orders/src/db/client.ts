import { Database } from "bun:sqlite";
import { drizzle } from "drizzle-orm/bun-sqlite";
import { config } from "../config";

export const sqlite = new Database(config.databasePath);
sqlite.run("PRAGMA foreign_keys = ON"); // ให้ FK ระหว่าง orders กับ order_items ทำงาน
export const db = drizzle({ client: sqlite });