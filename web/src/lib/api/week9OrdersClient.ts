/* global fetch */
export type OrderRequest = { productId: string; quantity: number };
export type Order = { productName: string; quantity: number; total: number };
export type OrderResult =
	| { kind: 'success'; order: Order }
	| { kind: 'http-error'; status: number }
	| { kind: 'network-error' };

export async function createOrder({ productId, quantity }: OrderRequest): Promise<OrderResult> {
	try {
		const response = await fetch('/api/week8/orders', {
			method: 'POST',
			headers: { 'Content-Type': 'application/json' },
			body: JSON.stringify({ productId, quantity })
		});

		// fetch ไม่ throw เมื่อได้ 422 หรือ 500
		if (!response.ok) return { kind: 'http-error', status: response.status };

		return { kind: 'success', order: (await response.json()) as Order };
	} catch {
		// ไม่ได้รับ response ที่ใช้ได้
		return { kind: 'network-error' };
	}
}
