
import { and, eq } from "drizzle-orm";
import { BunSQLiteDatabase } from "drizzle-orm/bun-sqlite";
import * as schema from "./db/schema";

import {
  products,
  orders,
  orderItems,
} from "./db/schema";

type DB = BunSQLiteDatabase<typeof schema>;

// ข้อมูลที่ Browser ส่งเข้ามา
export type CreateOrderInput = {
  productId: string;
  quantity: number;
};

// สร้างคำสั่งซื้อ
export function createOrder(
  db: DB,
  actorId: string,
  input: CreateOrderInput,
) {
  // ตรวจสอบ quantity
  if (
    !Number.isInteger(input.quantity) ||
    input.quantity < 1 ||
    input.quantity > 5
  ) {
    throw new Error("Quantity must be an integer between 1 and 5");
  }

  if (!actorId) {
    throw new Error("Unauthorized");
  }

  // สร้าง ID
  const orderId = crypto.randomUUID();
  const itemId = crypto.randomUUID();

  // ทำงานทั้งหมดภายใน Transaction เดียว
  return db.transaction((tx) => {
    // ค้นหาสินค้าจาก Database
    const product = tx
      .select()
      .from(products)
      .where(eq(products.id, input.productId))
      .get();

    if (!product) {
      throw new Error("Product not found");
    }

    // ใช้ชื่อและราคาจาก Database เท่านั้น
    const unitPriceCents = product.priceCents;
    const subtotalCents = unitPriceCents * input.quantity;

    // สร้าง Order
    tx.insert(orders)
      .values({
        id: orderId,
        ownerId: actorId,
        status: "pending",
        totalCents: subtotalCents,
        createdAt: new Date(),
      })
      .run();

    // สร้าง Order Item
    tx.insert(orderItems)
      .values({
        id: itemId,
        orderId,
        productId: product.id,
        productNameSnapshot: product.name,
        unitPriceCents,
        quantity: input.quantity,
        subtotalCents,
      })
      .run();

    return {
      orderId,
      totalCents: subtotalCents,
      status: "pending",
    };
  });
}

// ยกเลิกคำสั่งซื้อ
export function cancelOrder(
  db: DB,
  actorId: string,
  orderId: string,
) {
  if (!actorId) {
    throw new Error("Unauthorized");
  }

  return db.transaction((tx) => {
    // ค้นหา Order ที่เป็นของผู้ใช้คนนี้เท่านั้น
    const order = tx
      .select()
      .from(orders)
      .where(
        and(
          eq(orders.id, orderId),
          eq(orders.ownerId, actorId),
        ),
      )
      .get();

    // ไม่พบ Order หรือไม่ใช่เจ้าของ
    if (!order) {
      throw new Error("Order not found");
    }

    // ยกเลิกได้เฉพาะ pending
    if (order.status !== "pending") {
      throw new Error("Order cannot be cancelled");
    }

    // เปลี่ยนสถานะ
    tx.update(orders)
      .set({
        status: "cancelled",
      })
      .where(
        and(
          eq(orders.id, orderId),
          eq(orders.ownerId, actorId),
          eq(orders.status, "pending"),
        ),
      )
      .run();

    return {
      orderId,
      status: "cancelled",
    };
  });
}
