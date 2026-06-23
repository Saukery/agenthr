export type AgentCategory = 'all' | 'ai-workflow-dev' | 'docs-business' | 'content-ecommerce' | 'sales-support' | 'industry-vertical';

export const CATEGORIES: { key: AgentCategory; enLabel: string; zhLabel: string }[] = [
  { key: 'all', enLabel: 'All', zhLabel: '全部' },
  { key: 'ai-workflow-dev', enLabel: 'AI Workflow', zhLabel: 'AI 工作流' },
  { key: 'docs-business', enLabel: 'Docs & Business', zhLabel: '文档与商务' },
  { key: 'content-ecommerce', enLabel: 'Content & E-commerce', zhLabel: '内容与电商' },
  { key: 'sales-support', enLabel: 'Sales & Support', zhLabel: '销售与客服' },
  { key: 'industry-vertical', enLabel: 'Industry Solutions', zhLabel: '行业方案' },
];

/** Map real agent slugs to categories */
export const AGENT_CATEGORY_MAP: Record<string, AgentCategory> = {
  'claude-code-workorder-reviewer': 'ai-workflow-dev',
  'commit-review-agent': 'ai-workflow-dev',
  'contract-risk-summarizer': 'docs-business',
  'meeting-notes-action-agent': 'docs-business',
  'quote-comparison-agent': 'docs-business',
  'xiaohongshu-content-planner': 'content-ecommerce',
  'sales-followup-agent': 'sales-support',
  'customer-ticket-router': 'sales-support',
  'construction-claim-reviewer': 'industry-vertical',
};

export function getAgentCategory(slug: string): AgentCategory {
  return AGENT_CATEGORY_MAP[slug] || 'ai-workflow-dev';
}
