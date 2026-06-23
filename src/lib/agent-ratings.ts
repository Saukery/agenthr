// AgentHR Trust Layer — Mock platform scores and verified user reviews
// V0.7B.3: All data is mock for demo. Production: only verified purchasers can rate.

export interface PlatformScore {
  overall: number; // 0-100
  breakdown: {
    taskClarity: number;
    outputStability: number;
    safetyBoundary: number;
    integrationEase: number;
    reuseValue: number;
  };
}

export interface UserReview {
  reviewerRoleEn: string;
  reviewerRoleZh: string;
  useCaseEn: string;
  useCaseZh: string;
  rating: number; // 1-5
  timeSavedEn: string;
  timeSavedZh: string;
  commentEn: string;
  commentZh: string;
  verifiedPurchase: true;
  purchasedAt: string;
}

export interface AgentRating {
  slug: string;
  platformScore: PlatformScore;
  userRatingAvg: number;
  userRatingCount: number;
  verifiedReviewCount: number;
  reviews: UserReview[];
}

const RATINGS: Record<string, AgentRating> = {
  'commit-review-agent': {
    slug: 'commit-review-agent',
    platformScore: { overall: 72, breakdown: { taskClarity: 78, outputStability: 70, safetyBoundary: 82, integrationEase: 65, reuseValue: 65 } },
    userRatingAvg: 4.0, userRatingCount: 2, verifiedReviewCount: 0,
    reviews: [],
  },
  'claude-code-workorder-reviewer': {
    slug: 'claude-code-workorder-reviewer',
    platformScore: { overall: 88, breakdown: { taskClarity: 92, outputStability: 85, safetyBoundary: 95, integrationEase: 82, reuseValue: 86 } },
    userRatingAvg: 4.7, userRatingCount: 12, verifiedReviewCount: 8,
    reviews: [
      { reviewerRoleEn: 'Engineering Lead', reviewerRoleZh: '工程负责人', useCaseEn: 'Pre-deploy work order review', useCaseZh: '部署前工单审查',
        rating: 5, timeSavedEn: '~20 min per review', timeSavedZh: '每次审查节省约20分钟',
        commentEn: 'Caught 3 red-line violations in our first run. The revised work order was immediately usable.', commentZh: '第一次运行就发现3处红线违规。修订后的工单可以直接使用。',
        verifiedPurchase: true, purchasedAt: '2026-06-15' },
      { reviewerRoleEn: 'Solo Developer', reviewerRoleZh: '独立开发者', useCaseEn: 'Personal project CI review', useCaseZh: '个人项目 CI 审查',
        rating: 4, timeSavedEn: '~10 min per review', timeSavedZh: '每次审查节省约10分钟',
        commentEn: 'Good for catching obvious misses. The auto-generated revised work order is a nice touch.', commentZh: '适合检查明显遗漏。自动生成修订工单是个不错的亮点。',
        verifiedPurchase: true, purchasedAt: '2026-06-18' },
    ],
  },
  'contract-risk-summarizer': {
    slug: 'contract-risk-summarizer',
    platformScore: { overall: 82, breakdown: { taskClarity: 85, outputStability: 80, safetyBoundary: 90, integrationEase: 75, reuseValue: 80 } },
    userRatingAvg: 4.3, userRatingCount: 8, verifiedReviewCount: 5,
    reviews: [
      { reviewerRoleEn: 'Project Manager', reviewerRoleZh: '项目经理', useCaseEn: 'Supplier contract review', useCaseZh: '供应商合同审查',
        rating: 4, timeSavedEn: '~45 min vs manual skimming', timeSavedZh: '比人工浏览节省约45分钟',
        commentEn: 'Extracted all key payment terms correctly. The asymmetric clause detection flagged two items I would have missed.', commentZh: '正确提取了所有关键付款条款。不对等条款检测标记了我可能遗漏的两项。',
        verifiedPurchase: true, purchasedAt: '2026-06-20' },
    ],
  },
  'meeting-notes-action-agent': {
    slug: 'meeting-notes-action-agent',
    platformScore: { overall: 85, breakdown: { taskClarity: 90, outputStability: 82, safetyBoundary: 88, integrationEase: 80, reuseValue: 85 } },
    userRatingAvg: 4.5, userRatingCount: 6, verifiedReviewCount: 4,
    reviews: [
      { reviewerRoleEn: 'Team Lead', reviewerRoleZh: '团队负责人', useCaseEn: 'Weekly standup notes to tasks', useCaseZh: '每周站会记录转任务',
        rating: 5, timeSavedEn: '~15 min per meeting', timeSavedZh: '每次会议节省约15分钟',
        commentEn: 'Turns our messy meeting transcripts into clear task lists with owners. Team adopted it immediately.', commentZh: '把杂乱的会议记录变成有负责人的清晰任务清单。团队立刻采用了。',
        verifiedPurchase: true, purchasedAt: '2026-06-22' },
    ],
  },
  'xiaohongshu-content-planner': {
    slug: 'xiaohongshu-content-planner',
    platformScore: { overall: 78, breakdown: { taskClarity: 80, outputStability: 75, safetyBoundary: 85, integrationEase: 72, reuseValue: 78 } },
    userRatingAvg: 4.0, userRatingCount: 5, verifiedReviewCount: 3,
    reviews: [
      { reviewerRoleEn: 'Content Creator', reviewerRoleZh: '内容创作者', useCaseEn: 'Product launch content plan', useCaseZh: '新品发布内容规划',
        rating: 4, timeSavedEn: '~30 min per plan', timeSavedZh: '每次规划节省约30分钟',
        commentEn: 'Good topic variety and title hooks. Wish it had more platform-specific formatting tips.', commentZh: '选题和标题钩子不错。希望能有更多平台特定的排版建议。',
        verifiedPurchase: true, purchasedAt: '2026-06-21' },
    ],
  },
  'sales-followup-agent': {
    slug: 'sales-followup-agent',
    platformScore: { overall: 75, breakdown: { taskClarity: 78, outputStability: 72, safetyBoundary: 80, integrationEase: 70, reuseValue: 75 } },
    userRatingAvg: 3.8, userRatingCount: 4, verifiedReviewCount: 2,
    reviews: [
      { reviewerRoleEn: 'Sales Rep', reviewerRoleZh: '销售代表', useCaseEn: 'Post-demo follow-up', useCaseZh: '演示后跟进',
        rating: 4, timeSavedEn: '~10 min per follow-up', timeSavedZh: '每次跟进节省约10分钟',
        commentEn: 'Scripts are context-aware. Need CRM integration to really shine.', commentZh: '话术有上下文感知。需要 CRM 集成才能真正发挥。',
        verifiedPurchase: true, purchasedAt: '2026-06-19' },
    ],
  },
  'customer-ticket-router': {
    slug: 'customer-ticket-router',
    platformScore: { overall: 80, breakdown: { taskClarity: 85, outputStability: 78, safetyBoundary: 82, integrationEase: 76, reuseValue: 79 } },
    userRatingAvg: 4.2, userRatingCount: 7, verifiedReviewCount: 5,
    reviews: [
      { reviewerRoleEn: 'Operations Manager', reviewerRoleZh: '运营经理', useCaseEn: 'Support ticket triage', useCaseZh: '客服工单分流',
        rating: 4, timeSavedEn: '~2 hours/day for 3-person team', timeSavedZh: '3人团队每天节省约2小时',
        commentEn: 'Priority routing is accurate. Would be great with Slack/Zendesk integration.', commentZh: '优先级分流准确。希望能有 Slack/Zendesk 集成。',
        verifiedPurchase: true, purchasedAt: '2026-06-17' },
    ],
  },
  'quote-comparison-agent': {
    slug: 'quote-comparison-agent',
    platformScore: { overall: 83, breakdown: { taskClarity: 86, outputStability: 80, safetyBoundary: 85, integrationEase: 78, reuseValue: 86 } },
    userRatingAvg: 4.4, userRatingCount: 5, verifiedReviewCount: 3,
    reviews: [
      { reviewerRoleEn: 'Procurement Manager', reviewerRoleZh: '采购经理', useCaseEn: 'Supplier comparison for office equipment', useCaseZh: '办公设备供应商对比',
        rating: 5, timeSavedEn: '~1 hour per comparison', timeSavedZh: '每次对比节省约1小时',
        commentEn: 'Side-by-side comparison is exactly what we needed. The missing info flags saved us from a bad deal.', commentZh: '并排对比正是我们需要的。缺失信息标记帮我们避免了一笔糟糕的交易。',
        verifiedPurchase: true, purchasedAt: '2026-06-16' },
    ],
  },
  'construction-claim-reviewer': {
    slug: 'construction-claim-reviewer',
    platformScore: { overall: 76, breakdown: { taskClarity: 80, outputStability: 72, safetyBoundary: 88, integrationEase: 65, reuseValue: 75 } },
    userRatingAvg: 3.9, userRatingCount: 3, verifiedReviewCount: 2,
    reviews: [
      { reviewerRoleEn: 'Project Manager', reviewerRoleZh: '项目经理', useCaseEn: 'Visa claim completeness check', useCaseZh: '签证索赔完整性检查',
        rating: 4, timeSavedEn: '~30 min per claim', timeSavedZh: '每次索赔节省约30分钟',
        commentEn: 'Good document checklist. Needs more contract-type templates (FIDIC/NEC/JCT).', commentZh: '资料清单不错。需要更多合同类型模板（FIDIC/NEC/JCT）。',
        verifiedPurchase: true, purchasedAt: '2026-06-14' },
    ],
  },
};

export function getAgentRating(slug: string): AgentRating | undefined {
  return RATINGS[slug];
}
