import { products } from '../../../../lib/week8/mockCatalog';
import type { RequestHandler } from './$types';

export const POST: RequestHandler = async ({ request }) => {
	await new Promise((resolve) => setTimeout(resolve, 1500));

	// ถ้า body ไม่ใช่ JSON ให้เป็น null แล้วไปตกที่ 422
	const body = await request.json().catch(() => null);
	const product = products.find((p) => p.id === body?.productId);
	const quantity = body?.quantity;

	// ตรวจซ้ำ เพราะ request อาจไม่ได้มาจากหน้าฟอร์ม
	if (!product || !Number.isInteger(quantity) || quantity < 1 || quantity > 99) {
		return Response.json({ message: 'ข้อมูลไม่ถูกต้อง' }, { status: 422 });
	}

	return Response.json({
		productName: product.name,
		quantity,
		total: product.price * quantity
	});
};