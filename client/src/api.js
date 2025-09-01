const API_BASE = import.meta.env.VITE_API_BASE || 'http://localhost:5000';

export async function fetchOrders(status = 'active', q = '') {
  const url = new URL(`${API_BASE}/api/orders`);
  url.searchParams.set('status', status);
  if (q) url.searchParams.set('q', q);
  const res = await fetch(url);
  if (!res.ok) throw new Error('Failed to fetch orders');
  return res.json();
}

export async function track(courier, numbers) {
  const res = await fetch(`${API_BASE}/api/track`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ courier, numbers }),
  });
  if (!res.ok) throw new Error('Tracking error');
  return res.json();
}

export async function submitReview(payload) {
  const res = await fetch(`${API_BASE}/api/reviews`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  });
  if (!res.ok) throw new Error('Review submit failed');
  return res.json();
}
