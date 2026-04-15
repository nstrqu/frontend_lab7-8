const BASE_URL = 'https://dummyjson.com';

// Адаптер: перетворює продукт dummyjson у формат інвентарю
const adapt = (p) => ({
  id: p.id,
  inventory_name: p.title,
  description: p.description,
  thumbnail: p.thumbnail,
});

export const inventoryApi = {
  getAll: async () => {
    const res = await fetch(`${BASE_URL}/products?limit=30`);
    if (!res.ok) throw new Error('Помилка завантаження інвентарю');
    const data = await res.json();
    return data.products.map(adapt);
  },

  getById: async (id) => {
    const res = await fetch(`${BASE_URL}/products/${id}`);
    if (!res.ok) throw new Error('Помилка завантаження позиції');
    const p = await res.json();
    return adapt(p);
  },

  create: async (formData) => {
    const res = await fetch(`${BASE_URL}/products/add`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        title: formData.get('inventory_name'),
        description: formData.get('description'),
      }),
    });
    if (!res.ok) throw new Error('Помилка створення позиції');
    const p = await res.json();
    return adapt(p);
  },

  update: async (id, data) => {
    const res = await fetch(`${BASE_URL}/products/${id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        title: data.inventory_name,
        description: data.description,
      }),
    });
    if (!res.ok) throw new Error('Помилка оновлення позиції');
    const p = await res.json();
    return adapt(p);
  },

  updatePhoto: async (id, _formData) => {
    // dummyjson не підтримує реальний upload, симулюємо PUT
    const res = await fetch(`${BASE_URL}/products/${id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ thumbnail: 'updated' }),
    });
    if (!res.ok) throw new Error('Помилка оновлення фото');
    return res.json();
  },

  delete: async (id) => {
    const res = await fetch(`${BASE_URL}/products/${id}`, { method: 'DELETE' });
    if (!res.ok) throw new Error('Помилка видалення позиції');
    return true;
  },

  getPhotoUrl: (_id, thumbnail) =>
    thumbnail || `https://dummyjson.com/image/400x300?text=No+Photo`,
};
