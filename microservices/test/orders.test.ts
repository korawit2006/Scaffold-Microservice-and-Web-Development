
import { beforeEach, afterEach, describe, expect, test } from "bun:test";
import { Database } from "bun:sqlite";
import { drizzle, type BunSQLiteDatabase } from "drizzle-orm/bun-sqlite";
import { eq } from "drizzle-orm";

import * as schema from "../src/db/schema";
import { products, orders, orderItems } from "../src/db/schema";
import { createOrder, cancelOrder } from "../src/orders";


type DB = BunSQLiteDatabase<typeof schema>;

let sqlite: Database;
let db: DB;

const actorId = "user-001";
const productId = "pen-01";

function seedProduct() {
  db.insert(products)
    .values({
      id: productId,
      sku: "PEN-01",
      name: "Pen",
      priceCents: 12900,
      createdAt: new Date(),
    })
    .run();
}

beforeEach(() => {
  // สร้างฐานข้อมูลจำลองใหม่ทุก Test
  sqlite = new Database(":memory:");
  sqlite.exec("PRAGMA foreign_keys = ON;");

  db = drizzle(sqlite, { schema });

  // สร้างตารางสำหรับฐานข้อมูลทดสอบ
  sqlite.exec(`
    CREATE TABLE products (
      id TEXT PRIMARY KEY NOT NULL,
      sku TEXT NOT NULL UNIQUE,
      name TEXT NOT NULL,
      price_cents INTEGER NOT NULL,
      created_at INTEGER NOT NULL
    );

    CREATE TABLE orders (
      id TEXT PRIMARY KEY NOT NULL,
      owner_id TEXT NOT NULL,
      status TEXT DEFAULT 'pending' NOT NULL,
      created_at INTEGER NOT NULL,
      total_cents INTEGER NOT NULL
    );

    CREATE TABLE order_items (
      id TEXT PRIMARY KEY NOT NULL,
      order_id TEXT NOT NULL REFERENCES orders(id) ON DELETE CASCADE,
      product_id TEXT NOT NULL REFERENCES products(id),
      product_name_snapshot TEXT NOT NULL,
      unit_price_cents INTEGER NOT NULL,
      quantity INTEGER NOT NULL,
      subtotal_cents INTEGER NOT NULL
    );
  `);

  seedProduct();
});

afterEach(() => {
  sqlite.close();
});

describe("createOrder", () => {
  test("1. สร้าง Order สำเร็จ", () => {
    const result = createOrder(db, actorId, {
      productId,
      quantity: 2,
    });

    expect(result.status).toBe("pending");
    expect(result.totalCents).toBe(25800);

    const savedOrders = db.select().from(orders).all();
    const savedItems = db.select().from(orderItems).all();

    expect(savedOrders).toHaveLength(1);
    expect(savedItems).toHaveLength(1);

    expect(savedOrders).toHaveLength(1);
expect(savedItems).toHaveLength(1);

const savedOrder = savedOrders[0]!;
const savedItem = savedItems[0]!;

expect(savedOrder.ownerId).toBe(actorId);
expect(savedItem.quantity).toBe(2);
  });

  test("2. ปฏิเสธ quantity = 0", () => {
    expect(() =>
      createOrder(db, actorId, { productId, quantity: 0 }),
    ).toThrow();

    expect(db.select().from(orders).all()).toHaveLength(0);
  });

  test("3. ปฏิเสธ quantity = 6", () => {
    expect(() =>
      createOrder(db, actorId, { productId, quantity: 6 }),
    ).toThrow();

    expect(db.select().from(orders).all()).toHaveLength(0);
  });

  test("4. ปฏิเสธ quantity = 1.5", () => {
    expect(() =>
      createOrder(db, actorId, { productId, quantity: 1.5 }),
    ).toThrow();

    expect(db.select().from(orders).all()).toHaveLength(0);
  });

  test("5. ปฏิเสธเมื่อไม่พบสินค้า", () => {
    expect(() =>
      createOrder(db, actorId, {
        productId: "unknown",
        quantity: 2,
      }),
    ).toThrow("Product not found");

    expect(db.select().from(orders).all()).toHaveLength(0);
  });

  test("6. ใช้ชื่อและราคาจาก Database ไม่ใช้ข้อมูลปลอมจาก Browser", () => {
    const input = {
      productId,
      quantity: 2,
      ownerId: "fake-user",
      productName: "Fake Pen",
      priceCents: 1,
    };

    createOrder(db, actorId, input);

    const savedOrder = db.select().from(orders).get();
    const savedItem = db.select().from(orderItems).get();

    expect(savedOrder?.ownerId).toBe(actorId);
    expect(savedItem?.productNameSnapshot).toBe("Pen");
    expect(savedItem?.unitPriceCents).toBe(12900);
    expect(savedItem?.subtotalCents).toBe(25800);
  });

  test("7. Order เดิมต้องเก็บราคาเดิมเมื่อราคาสินค้าเปลี่ยน", () => {
    const result = createOrder(db, actorId, {
      productId,
      quantity: 2,
    });

    // เปลี่ยนราคาสินค้าใน Database
    db.update(products)
      .set({ priceCents: 14900 })
      .where(eq(products.id, productId))
      .run();

    const savedItem = db.select().from(orderItems).get();
    const savedOrder = db.select().from(orders).get();

    expect(savedItem?.unitPriceCents).toBe(12900);
    expect(savedItem?.subtotalCents).toBe(25800);
    expect(savedOrder?.totalCents).toBe(25800);
    expect(result.totalCents).toBe(25800);
  });

  test("8. Rollback เมื่อบันทึก Order Item ไม่สำเร็จ", () => {
    // จำลองให้ Database ปฏิเสธการ INSERT order_items
    sqlite.exec(`
      CREATE TRIGGER fail_order_item_insert
      BEFORE INSERT ON order_items
      BEGIN
        SELECT RAISE(ABORT, 'Simulated order item failure');
      END;
    `);

    expect(() =>
      createOrder(db, actorId, {
        productId,
        quantity: 2,
      }),
    ).toThrow();

    // ต้องไม่มี Order หรือ Order Item ค้าง
    expect(db.select().from(orders).all()).toHaveLength(0);
    expect(db.select().from(orderItems).all()).toHaveLength(0);
  });
});

describe("cancelOrder", () => {
  test("9. เจ้าของสามารถยกเลิก Order ที่เป็น pending ได้", () => {
    const result = createOrder(db, actorId, {
      productId,
      quantity: 2,
    });

    const cancelled = cancelOrder(db, actorId, result.orderId);

    expect(cancelled.status).toBe("cancelled");

    const savedOrder = db.select().from(orders).get();

    expect(savedOrder?.status).toBe("cancelled");
  });

  test("10. ผู้ใช้อื่นไม่สามารถยกเลิก Order ได้", () => {
    const result = createOrder(db, actorId, {
      productId,
      quantity: 2,
    });

    expect(() =>
      cancelOrder(db, "user-002", result.orderId),
    ).toThrow("Order not found");

    const savedOrder = db.select().from(orders).get();

    expect(savedOrder?.status).toBe("pending");
  });

  test("11. ไม่สามารถยกเลิก Order ที่ไม่ใช่ pending", () => {
    const result = createOrder(db, actorId, {
      productId,
      quantity: 2,
    });

    db.update(orders)
      .set({ status: "confirmed" })
      .where(eq(orders.id, result.orderId))
      .run();

    expect(() =>
      cancelOrder(db, actorId, result.orderId),
    ).toThrow("Order cannot be cancelled");

    const savedOrder = db.select().from(orders).get();

    expect(savedOrder?.status).toBe("confirmed");
  });
});
