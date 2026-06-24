import { getAllCatalogAgents } from './agent-catalog';
import { getAgentRating } from './agent-ratings';

export function searchAgents(query: string) {
  const q = query.toLowerCase().trim();
  if (!q) return getAllCatalogAgents();
  return getAllCatalogAgents().filter((a) =>
    a.nameZh.toLowerCase().includes(q) ||
    a.nameEn.toLowerCase().includes(q) ||
    a.descriptionZh.toLowerCase().includes(q) ||
    a.descriptionEn.toLowerCase().includes(q) ||
    a.category.includes(q) ||
    a.highlightsZh.some((h) => h.toLowerCase().includes(q)) ||
    a.highlightsEn.some((h) => h.toLowerCase().includes(q)) ||
    a.compatibleTools.some((t) => t.toLowerCase().includes(q))
  );
}

export function searchWithScores(query: string) {
  const q = query.toLowerCase().trim();
  if (!q) return getAllCatalogAgents().map((a) => ({ agent: a, score: 1, rating: getAgentRating(a.slug) }));
  return getAllCatalogAgents().map((a) => {
    let score = 0;
    if (a.nameZh.toLowerCase().includes(q)) score += 10;
    if (a.nameEn.toLowerCase().includes(q)) score += 8;
    if (a.descriptionZh.toLowerCase().includes(q)) score += 5;
    if (a.descriptionEn.toLowerCase().includes(q)) score += 4;
    if (a.highlightsZh.some((h) => h.toLowerCase().includes(q))) score += 3;
    if (a.compatibleTools.some((t) => t.toLowerCase().includes(q))) score += 2;
    return { agent: a, score, rating: getAgentRating(a.slug) };
  }).filter((r) => r.score > 0).sort((a, b) => b.score - a.score);
}
