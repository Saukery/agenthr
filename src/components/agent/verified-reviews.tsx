import { type UserReview } from '@/lib/agent-ratings';

interface VerifiedReviewsProps {
  reviews: UserReview[];
}

function StarRating({ rating }: { rating: number }) {
  const rounded = Math.round(rating);
  const stars: string[] = [];
  for (let i = 0; i < 5; i++) {
    stars.push(i < rounded ? '★' : '☆');
  }
  return <span className="text-amber-400 text-sm">{stars.join('')}</span>;
}

export function VerifiedReviews({ reviews }: VerifiedReviewsProps) {
  return (
    <div className="premium-card p-6 space-y-4">
      <h3 className="text-base font-semibold text-white">已验证用户评价</h3>

      <div className="section-divider" />

      {reviews.length === 0 ? (
        <p className="text-sm text-slate-400">暂无评价。</p>
      ) : (
        <div className="space-y-4">
          {reviews.map((review, i) => (
            <div
              key={i}
              className="p-4 rounded-xl bg-white/[0.02] border border-white/[0.04] space-y-2.5"
            >
              {/* Reviewer info + rating */}
              <div className="flex items-center justify-between gap-3">
                <div className="flex items-center gap-2 min-w-0">
                  <span className="text-sm font-medium text-white whitespace-nowrap">
                    {review.reviewerRoleZh}
                  </span>
                  <span className="text-xs text-slate-500 flex-shrink-0">&middot;</span>
                  <span className="text-xs text-slate-400 truncate">{review.useCaseZh}</span>
                </div>
                <StarRating rating={review.rating} />
              </div>

              {/* Time saved badge */}
              <div className="inline-flex items-center gap-1 px-2 py-0.5 rounded text-xs bg-indigo-950/30 text-indigo-300 border border-indigo-800/30">
                {review.timeSavedZh}
              </div>

              {/* Comment */}
              <p className="text-sm text-slate-300 leading-relaxed">{review.commentZh}</p>
            </div>
          ))}
        </div>
      )}

      {/* Disclaimer */}
      <div className="px-3.5 py-2.5 rounded-xl bg-white/[0.02] border border-white/[0.04] text-xs text-slate-500 leading-relaxed">
        正式上线后只有购买或实际使用过的用户可以评价。当前为 mock 演示数据。
      </div>
    </div>
  );
}
