export async function GET() {
  const items = [
    [
      'The First Illumination',
      'The five foundational books of The Aesthesiad are preserved together.',
    ],
    [
      'The Six Foundations',
      'The elemental powers that raised the living body enter the canonical record.',
    ],
  ];
  const body = `<?xml version="1.0" encoding="UTF-8"?><rss version="2.0"><channel><title>Aesthesia</title><link>https://mreaggle.github.io/aesthesia/</link><description>The living record of the Aesthesic Communion.</description>${items.map(([title, description]) => `<item><title>${title}</title><description>${description}</description><link>https://mreaggle.github.io/aesthesia/</link><guid>${title}</guid></item>`).join('')}</channel></rss>`;
  return new Response(body, { headers: { 'Content-Type': 'application/rss+xml; charset=utf-8' } });
}
