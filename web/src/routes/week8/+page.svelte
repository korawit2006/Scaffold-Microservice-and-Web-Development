<script lang="ts">
/* global fetch, SubmitEvent */
	import { products } from '../../lib/week8/mockCatalog';

	let productId = $state('');
	let quantity = $state<number | null>(1);
	let sending = $state(false);
	let message = $state('');
	let isError = $state(false);

	function show(text: string, error = false) {
		message = text;
		isError = error;
	}

	async function submitOrder(event: SubmitEvent) {
		event.preventDefault(); // ไม่ให้หน้าเว็บ reload ค่าในฟอร์มจึงยังอยู่
		if (sending) return;

		// 1) ตรวจใน browser ถ้าไม่ผ่านจะไม่ส่ง request
		if (!productId) return show('กรุณาเลือกสินค้า', true);
		if (quantity === null || !Number.isInteger(quantity) || quantity < 1 || quantity > 99) {
			return show('กรุณาระบุจำนวนตั้งแต่ 1 ถึง 99', true);
		}

		// 2) สถานะระหว่างรอ
		sending = true;
		show('กำลังส่งคำสั่งซื้อ…');

		try {
			// 3) ส่งเฉพาะ productId กับ quantity
			const response = await fetch('/api/week8/orders', {
				method: 'POST',
				headers: { 'Content-Type': 'application/json' },
				body: JSON.stringify({ productId, quantity })
			});

			// 4) fetch ไม่ throw เมื่อได้ 422 หรือ 500 จึงต้องเช็กเอง
			if (response.status === 422) {
				show('ข้อมูลไม่ถูกต้อง กรุณาตรวจสอบสินค้าและจำนวน', true);
			} else if (!response.ok) {
				show('ระบบขัดข้อง กรุณาลองใหม่ภายหลัง', true);
			} else {
				const order = await response.json();
				show(
					`${order.productName} ${order.quantity} เล่ม รวม ${order.total.toLocaleString('th-TH')} บาท`
				);
			}
		} catch {
			// 5) ไม่ได้รับ response ที่ใช้ได้
			show('เชื่อมต่อไม่ได้ กรุณาตรวจสอบเครือข่าย', true);
		} finally {
			sending = false; // เปิดปุ่มกลับทุกกรณี
		}
	}
</script>

<main>
	<h1>สั่งซื้อสินค้า</h1>

	<form onsubmit={submitOrder} novalidate>
		<label for="product">สินค้า</label>
		<select id="product" bind:value={productId}>
			<option value="">เลือกสินค้า</option>
			{#each products as product (product.id)}
				<option value={product.id}>{product.name}</option>
			{/each}
		</select>

		<label for="quantity">จำนวน (1–99)</label>
		<input id="quantity" type="number" min="1" max="99" step="1" bind:value={quantity} />

		<button type="submit" disabled={sending}>สั่งซื้อ</button>
	</form>

	<p aria-live="polite" class:error={isError}>{message}</p>
</main>

<style>
	main {
		max-width: 22rem;
		margin: 2rem auto;
		padding: 0 1rem;
	}
	form {
		display: grid;
		gap: 0.5rem;
	}
	select,
	input,
	button {
		font: inherit;
		padding: 0.5rem;
	}
	.error {
		color: #b00020;
	}
</style>
