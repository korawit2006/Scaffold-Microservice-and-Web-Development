import { test, expect, type Page } from '@playwright/test';

const ENDPOINT = '/api/week8/orders';
const ROUTE = '**' + ENDPOINT;

// เปิดหน้า รอให้โหลดเสร็จ แล้วกรอกฟอร์ม
async function openForm(page: Page, quantity = '2') {
	await page.goto('/week8', { waitUntil: 'networkidle' });
	await page.getByLabel('สินค้า').selectOption('notebook');
	await page.getByLabel('จำนวน').fill(quantity);
}

// นับ POST ที่ส่งไปยัง endpoint
function countOrders(page: Page) {
	const counter = { total: 0 };
	page.on('request', (request) => {
		if (request.method() === 'POST' && new URL(request.url()).pathname === ENDPOINT) {
			counter.total += 1;
		}
	});
	return counter;
}

const submitButton = (page: Page) => page.getByRole('button', { name: 'สั่งซื้อ' });

test('shows pending, then the summary from the response', async ({ page }) => {
	let release!: () => void;
	const gate = new Promise<void>((resolve) => (release = resolve));
	// กัก request ไว้ก่อน แล้วปล่อยต่อไปยัง mock จริง
	await page.route(ROUTE, async (route) => {
		await gate;
		await route.continue();
	});
	await openForm(page);
	await submitButton(page).click();

	await expect(page.getByText('กำลังส่งคำสั่งซื้อ…')).toBeVisible();
	release();
	await expect(page.getByText('สมุด 2 เล่ม รวม 258 บาท')).toBeVisible();
});

for (const quantity of ['', '0', '100', '1.5']) {
	test(`rejects quantity "${quantity}" without sending`, async ({ page }) => {
		const orders = countOrders(page);
		await openForm(page, quantity);
		await submitButton(page).click();

		await expect(page.getByText('กรุณาระบุจำนวนตั้งแต่ 1 ถึง 99')).toBeVisible();
		expect(orders.total).toBe(0);
	});
}

test('mock answers 422 to invalid data sent directly', async ({ request }) => {
	const invalid = [
		{ productId: 'unknown', quantity: 2 },
		{ productId: 'notebook', quantity: 0 },
		{ productId: 'notebook', quantity: 100 },
		{ productId: 'notebook', quantity: 1.5 }
	];
	for (const data of invalid) {
		const response = await request.post(ENDPOINT, { data });
		expect(response.status()).toBe(422);
	}
});

test('disables the button while pending and sends only once', async ({ page }) => {
	const orders = countOrders(page);
	let release!: () => void;
	const gate = new Promise<void>((resolve) => (release = resolve));
	await page.route(ROUTE, async (route) => {
		await gate;
		await route.continue();
	});
	await openForm(page);
	await submitButton(page).click();

	await expect(page.getByText('กำลังส่งคำสั่งซื้อ…')).toBeVisible();
	await expect(submitButton(page)).toBeDisabled();
	// พยายามส่งซ้ำทั้งการกดปุ่มและกด Enter
	await submitButton(page).click({ force: true });
	await page.getByLabel('จำนวน').press('Enter');

	release();
	await expect(page.getByText('สมุด 2 เล่ม รวม 258 บาท')).toBeVisible();
	await expect(submitButton(page)).toBeEnabled();
	expect(orders.total).toBe(1);
});

test('shows a server error on HTTP 500 and keeps the values', async ({ page }) => {
	await page.route(ROUTE, (route) => route.fulfill({ status: 500, json: {} }));
	await openForm(page);
	await submitButton(page).click();

	await expect(page.getByText('ระบบขัดข้อง กรุณาลองใหม่ภายหลัง')).toBeVisible();
	await expect(page.getByLabel('สินค้า')).toHaveValue('notebook');
	await expect(page.getByLabel('จำนวน')).toHaveValue('2');
	await expect(submitButton(page)).toBeEnabled();
});

test('shows a network error and allows a retry', async ({ page }) => {
	await page.route(ROUTE, (route) => route.abort('failed'));
	await openForm(page);
	await submitButton(page).click();

	await expect(page.getByText('เชื่อมต่อไม่ได้ กรุณาตรวจสอบเครือข่าย')).toBeVisible();
	await expect(page.getByLabel('จำนวน')).toHaveValue('2');
	await expect(submitButton(page)).toBeEnabled();

	// ยกเลิกการจำลอง แล้วลองส่งใหม่
	await page.unroute(ROUTE);
	await submitButton(page).click();
	await expect(page.getByText('สมุด 2 เล่ม รวม 258 บาท')).toBeVisible();
});