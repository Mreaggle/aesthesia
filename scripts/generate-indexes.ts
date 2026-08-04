import pantheon from '../src/data/pantheon.json' with { type: 'json' };
const index = pantheon.map(({ slug, name, domain, symbols }) => ({ slug, name, domain, symbols }));
console.log(JSON.stringify(index));
