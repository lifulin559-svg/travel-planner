const fs = require('fs');
const path = require('path');
const data = require('./city_data.js');

const GUIDES_PATH = path.join(__dirname, '..', 'public', 'data', 'guides.json');
const existing = JSON.parse(fs.readFileSync(GUIDES_PATH, 'utf8'));
const have = new Set(existing.map(g => g.slug));

let added = 0;
for (const c of data) {
  if (have.has(c.slug)) { console.log('SKIP (exists):', c.slug); continue; }
  existing.push({
    slug: c.slug,
    name: c.name,
    icon: c.icon,
    country: c.country,
    days: c.days,
    season: c.season,
    cover: c.cover,
    intro: c.intro,
    highlights: c.highlights,
    foods: c.foods,
    stays: c.stays,
    transport: c.transport,
    budget: c.budget,
    tips: c.tips
  });
  have.add(c.slug);
  added++;
  console.log('APPENDED:', c.slug, c.name);
}

fs.writeFileSync(GUIDES_PATH, JSON.stringify(existing, null, 2), 'utf8');
console.log(`\n完成：追加 ${added} 城，guides.json 现共 ${existing.length} 条。`);
