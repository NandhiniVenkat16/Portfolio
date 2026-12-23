const files = import.meta.glob('/assets/**/*.{png,jpg,jpeg,webp,avif,gif}', { eager: true, query: '?url', import: 'default' });
export const img = (path) => (path ? files[`/assets/${path}`] ?? null : null);
