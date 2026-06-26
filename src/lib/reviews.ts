import { prisma } from './prisma';

export async function getReviewsForAgent(agentSlug: string) {
  return prisma.review.findMany({ where: { agentSlug, status: 'PUBLISHED' }, orderBy: { createdAt: 'desc' } });
}
export async function getMyReviews(userId: string) {
  return prisma.review.findMany({ where: { userId, status: { not: 'DELETED' } }, orderBy: { createdAt: 'desc' } });
}
export async function createReview(data: { userId: string; agentSlug: string; rating: number; title: string; body: string }) {
  return prisma.review.create({ data: { ...data, status: 'PUBLISHED' } });
}
export async function updateReview(id: string, data: { rating?: number; title?: string; body?: string }) {
  return prisma.review.update({ where: { id }, data });
}
export async function deleteReview(id: string) {
  return prisma.review.update({ where: { id }, data: { status: 'DELETED' } });
}
export async function canReviewAgent(userId: string, agentSlug: string): Promise<boolean> {
  const hasEntitlement = await prisma.downloadGrant.findFirst({ where: { userId, agentId: agentSlug, status: 'ACTIVE' } });
  const hasRun = await prisma.agentRun.findFirst({ where: { developerId: userId, agentId: agentSlug, status: 'SUCCEEDED' } });
  return !!(hasEntitlement || hasRun);
}

export async function calculateTrustMetric(agentSlug: string) {
  const reviews = await getReviewsForAgent(agentSlug);
  const avgRating = reviews.length > 0 ? reviews.reduce((s, r) => s + r.rating, 0) / reviews.length : 0;
  return prisma.trustMetric.upsert({
    where: { agentSlug },
    update: { reviewCount: reviews.length, avgRating, updatedAt: new Date() },
    create: { agentSlug, platformScore: 80, reviewCount: reviews.length, avgRating },
  });
}
