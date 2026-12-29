import { expect, test, type Page } from '@playwright/test';

async function submit(page: Page) {
	await page.goto('/week8', { waitUntil: 'networkidle' });
	await page.getByLabel('สินค้า').selectOption('notebook');
	await page.getByLabel('จำนวน (1–99)').fill('2');
	await page.getByRole('button', { name: 'สั่งซื้อ' }).click();
}

const success = { productName: 'สมุด', quantity: 2, total: 258 };
const successText = 'สมุด 2 เล่ม รวม 258 บาท';

// mock จริงตอบ 200 ส่วน 201 เป็นกรณีที่โจทย์กำหนด
const cases = [
	{ status: 200, body: success, text: successText },
	{ status: 201, body: success, text: successText },
	{ status: 422, body: {}, text: 'ข้อมูลไม่ถูกต้อง กรุณาตรวจสอบสินค้าและจำนวน' },
	{ status: 500, body: {}, text: 'ระบบขัดข้อง กรุณาลองใหม่ภายหลัง' }
];

for (const { status, body, text } of cases) {
	test(`mock ตอบ ${status}`, async ({ page }) => {
		let sent: { method: string; body: unknown } | undefined;
		await page.route('**/api/week8/orders', async (route) => {
			const request = route.request();
			sent = { method: request.method(), body: request.postDataJSON() };
			await route.fulfill({ status, json: body });
		});

		await submit(page);

		await expect(page.locator('p[aria-live="polite"]')).toHaveText(text);
		await expect(page.getByRole('button', { name: 'สั่งซื้อ' })).toBeEnabled();
		expect(sent).toEqual({ method: 'POST', body: { productId: 'notebook', quantity: 2 } });
	});
}

test('เชื่อมต่อไม่ได้', async ({ page }) => {
	await page.route('**/api/week8/orders', (route) => route.abort());

	await submit(page);

	await expect(page.locator('p[aria-live="polite"]')).toHaveText(
		'เชื่อมต่อไม่ได้ กรุณาตรวจสอบเครือข่าย'
	);
	await expect(page.getByRole('button', { name: 'สั่งซื้อ' })).toBeEnabled();
});