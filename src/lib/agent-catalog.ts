// Unified Agent Catalog — single source of truth for the marketplace
// Covers both DB-seeded mock agents and real deliverable packages

export type AgentStatus = 'ready' | 'demo' | 'coming-soon' | 'blocked';
export type AgentCatalogCategory = 'ai-workflow-dev' | 'docs-business' | 'content-ecommerce' | 'sales-support' | 'industry-vertical';

export interface CatalogAgent {
  slug: string;
  nameEn: string;
  nameZh: string;
  descriptionEn: string;
  descriptionZh: string;
  category: AgentCatalogCategory;
  riskLevel: string;   // R1/R2/R3/R4
  status: AgentStatus;
  packagePath?: string; // real package dir under packages/real-agents/
  deliveryTypesEn: string[];
  deliveryTypesZh: string[];
  targetUsersEn: string;
  targetUsersZh: string;
  highlightsEn: string[];
  highlightsZh: string[];
  compatibleTools: string[];
  source: 'db' | 'catalog'; // db = mock agent in prisma, catalog = real package only
}

const CATALOG: CatalogAgent[] = [
  // ─── AI Workflow & Developers ─────────────────────────────
  {
    slug: 'claude-code-workorder-reviewer',
    nameEn: 'Claude Code Workorder Reviewer',
    nameZh: 'Claude Code 工单审查 Agent',
    descriptionEn: 'Reviews Claude Code work orders for scope clarity, red-line compliance, and risk coverage. Outputs PASS/CONDITIONAL/FAIL with revised work orders.',
    descriptionZh: '审查 Claude Code 工单的范围清晰度、红线合规性和风险覆盖。输出 PASS/CONDITIONAL/FAIL 评定及修订后的工单。',
    category: 'ai-workflow-dev', riskLevel: 'R1', status: 'ready',
    packagePath: 'packages/real-agents/claude-code-workorder-reviewer',
    deliveryTypesEn: ['Claude Code Skill', 'Download'], deliveryTypesZh: ['Claude Code Skill', '下载'],
    targetUsersEn: 'Developers and AI automation users who write Claude Code work orders.',
    targetUsersZh: '编写 Claude Code 工单的开发者和 AI 自动化用户。',
    highlightsEn: ['Red line checklist', 'Commit safety review', 'Revised work order output', 'Boss authorization gate'],
    highlightsZh: ['红线检查清单', 'Commit 安全审查', '修订后工单输出', 'Boss 授权关卡'],
    compatibleTools: ['claude-code', 'cursor'], source: 'catalog',
  },
  {
    slug: 'commit-review-agent',
    nameEn: 'Commit Review Agent',
    nameZh: 'Commit 审查 Agent',
    descriptionEn: 'Reviews staged git commits for security, compliance, and best practices before pushing.',
    descriptionZh: '在 push 前审查 git 暂存提交的安全性、合规性和最佳实践。',
    category: 'ai-workflow-dev', riskLevel: 'R1', status: 'coming-soon',
    deliveryTypesEn: ['Claude Code Skill'], deliveryTypesZh: ['Claude Code Skill'],
    targetUsersEn: 'Developers who want automated pre-commit review.',
    targetUsersZh: '需要自动化提交前审查的开发者。',
    highlightsEn: ['Security pattern scan', 'Style guide check', 'Breaking change detection'],
    highlightsZh: ['安全模式扫描', '代码风格检查', 'Breaking change 检测'],
    compatibleTools: ['claude-code'], source: 'catalog',
  },
  // ─── Docs & Business ──────────────────────────────────────
  {
    slug: 'contract-risk-summarizer',
    nameEn: 'Contract Risk Summarizer',
    nameZh: '合同风险摘要 Agent',
    descriptionEn: 'Extracts key contract terms, identifies asymmetric clauses, and summarizes risks. Does NOT provide legal opinions.',
    descriptionZh: '提取合同关键条款，识别不对等条款，汇总风险点。不构成法律意见。',
    category: 'docs-business', riskLevel: 'R1', status: 'ready',
    packagePath: 'packages/real-agents/contract-risk-summarizer',
    deliveryTypesEn: ['Claude Code Skill', 'Download', 'GPT Custom'], deliveryTypesZh: ['Claude Code Skill', '下载', 'GPT 定制'],
    targetUsersEn: 'SME owners, project managers, and procurement staff.',
    targetUsersZh: '中小企业主、项目经理和采购人员。',
    highlightsEn: ['Key term extraction', 'Asymmetric clause detection', 'Risk level rating', 'Modification suggestions'],
    highlightsZh: ['关键条款提取', '不对等条款检测', '风险等级评定', '修改建议'],
    compatibleTools: ['claude-code', 'gpts'], source: 'catalog',
  },
  {
    slug: 'meeting-notes-action-agent',
    nameEn: 'Meeting Notes Action Agent',
    nameZh: '会议纪要行动项 Agent',
    descriptionEn: 'Turns meeting notes, chat logs, and voice transcripts into structured task lists with owners, deadlines, and risk flags.',
    descriptionZh: '将会议记录、聊天记录和语音转写转化为结构化任务清单，含负责人、截止日期和风险标记。',
    category: 'docs-business', riskLevel: 'R1', status: 'ready',
    packagePath: 'packages/real-agents/meeting-notes-action-agent',
    deliveryTypesEn: ['Claude Code Skill', 'Download'], deliveryTypesZh: ['Claude Code Skill', '下载'],
    targetUsersEn: 'Managers and team leads who run frequent meetings.',
    targetUsersZh: '频繁开会的管理者和团队负责人。',
    highlightsEn: ['Action item extraction', 'Owner assignment', 'Deadline tracking', 'Ambiguity flagging'],
    highlightsZh: ['行动项提取', '负责人分配', '截止日期跟踪', '模糊问题标记'],
    compatibleTools: ['claude-code', 'cursor'], source: 'catalog',
  },
  {
    slug: 'quote-comparison-agent',
    nameEn: 'Quote Comparison Agent',
    nameZh: '报价对比 Agent',
    descriptionEn: 'Compares multiple supplier quotes across price, delivery, payment terms, risks, and missing information.',
    descriptionZh: '对比多份供应商报价，涵盖价格、交付、付款条件、风险和缺失信息。',
    category: 'docs-business', riskLevel: 'R1', status: 'ready',
    packagePath: 'packages/real-agents/quote-comparison-agent',
    deliveryTypesEn: ['Claude Code Skill', 'Download'], deliveryTypesZh: ['Claude Code Skill', '下载'],
    targetUsersEn: 'Procurement teams and small business owners.',
    targetUsersZh: '采购团队和中小企业主。',
    highlightsEn: ['Multi-quote comparison', 'Price breakdown', 'Risk identification', 'Missing info flags'],
    highlightsZh: ['多份报价对比', '价格明细', '风险识别', '缺失信息标记'],
    compatibleTools: ['claude-code', 'cursor'], source: 'catalog',
  },
  // ─── Content & E-commerce ─────────────────────────────────
  {
    slug: 'xiaohongshu-content-planner',
    nameEn: 'Xiaohongshu Content Planner',
    nameZh: '小红书内容策划 Agent',
    descriptionEn: 'Generates Xiaohongshu content plans with topic ideas, title hooks, outlines, cover copy, and comment prompts.',
    descriptionZh: '生成小红书内容规划，含选题、标题钩子、大纲、封面文案和评论引导。',
    category: 'content-ecommerce', riskLevel: 'R1', status: 'ready',
    packagePath: 'packages/real-agents/xiaohongshu-content-planner',
    deliveryTypesEn: ['Claude Code Skill', 'Download', 'GPT Custom'], deliveryTypesZh: ['Claude Code Skill', '下载', 'GPT 定制'],
    targetUsersEn: 'Content creators, e-commerce operators, and marketers.',
    targetUsersZh: '内容创作者、电商运营和市场营销人员。',
    highlightsEn: ['Topic generation', 'Title hook variants', 'Cover copy', 'Comment prompts', 'Compliance guardrails'],
    highlightsZh: ['选题生成', '标题钩子变体', '封面文案', '评论引导', '合规护栏'],
    compatibleTools: ['claude-code', 'gpts', 'coze'], source: 'catalog',
  },
  // ─── Sales & Support ──────────────────────────────────────
  {
    slug: 'sales-followup-agent',
    nameEn: 'Sales Follow-up Agent',
    nameZh: '销售跟进 Agent',
    descriptionEn: 'Generates sales follow-up strategies and scripts based on customer stage, chat history, and quote status.',
    descriptionZh: '根据客户阶段、聊天记录和报价状态，生成销售跟进策略和话术。',
    category: 'sales-support', riskLevel: 'R1', status: 'ready',
    packagePath: 'packages/real-agents/sales-followup-agent',
    deliveryTypesEn: ['Claude Code Skill', 'Download'], deliveryTypesZh: ['Claude Code Skill', '下载'],
    targetUsersEn: 'Sales teams and business development representatives.',
    targetUsersZh: '销售团队和商务拓展人员。',
    highlightsEn: ['Stage-based strategy', 'Personalized scripts', 'Follow-up timing'],
    highlightsZh: ['分阶段策略', '个性化话术', '跟进时机建议'],
    compatibleTools: ['claude-code', 'cursor'], source: 'catalog',
  },
  {
    slug: 'customer-ticket-router',
    nameEn: 'Customer Ticket Router',
    nameZh: '客服工单分流 Agent',
    descriptionEn: 'Classifies customer service tickets by priority, responsible department, and suggested response template.',
    descriptionZh: '按优先级、负责部门和建议回复模板对客服工单进行分类。',
    category: 'sales-support', riskLevel: 'R1', status: 'ready',
    packagePath: 'packages/real-agents/customer-ticket-router',
    deliveryTypesEn: ['Claude Code Skill', 'Download', 'API'], deliveryTypesZh: ['Claude Code Skill', '下载', 'API'],
    targetUsersEn: 'Customer service teams and operations managers.',
    targetUsersZh: '客服团队和运营管理者。',
    highlightsEn: ['Priority classification', 'Department routing', 'Response templates', 'Escalation flags'],
    highlightsZh: ['优先级分类', '部门分流', '回复模板', '升级标记'],
    compatibleTools: ['claude-code', 'dify', 'coze'], source: 'catalog',
  },
  // ─── Industry Verticals ───────────────────────────────────
  {
    slug: 'construction-claim-reviewer',
    nameEn: 'Construction Claim Reviewer',
    nameZh: '工程签证索赔资料审查 Agent',
    descriptionEn: 'Reviews construction visa claims for document completeness, contract compliance, and risk identification. Not legal advice.',
    descriptionZh: '审查工程签证索赔资料的完整性、合同依据和风险点。不构成法律意见。',
    category: 'industry-vertical', riskLevel: 'R1', status: 'ready',
    packagePath: 'packages/real-agents/construction-claim-reviewer',
    deliveryTypesEn: ['Claude Code Skill', 'Download'], deliveryTypesZh: ['Claude Code Skill', '下载'],
    targetUsersEn: 'Construction project managers, general contractors, and quantity surveyors.',
    targetUsersZh: '建筑项目经理、总包单位和造价工程师。',
    highlightsEn: ['Document completeness', 'Contract basis check', 'Timeline analysis', 'Risk identification'],
    highlightsZh: ['资料完整性检查', '合同依据核对', '时间线分析', '风险点识别'],
    compatibleTools: ['claude-code', 'dify'], source: 'catalog',
  },
];

export function getCatalogAgent(slug: string): CatalogAgent | undefined {
  return CATALOG.find((a) => a.slug === slug);
}

export function getAllCatalogAgents(): CatalogAgent[] {
  return CATALOG;
}

export function getCatalogByCategory(category: string): CatalogAgent[] {
  if (category === 'all') return CATALOG;
  return CATALOG.filter((a) => a.category === category);
}

export function getCatalogByStatus(status: string): CatalogAgent[] {
  if (status === 'all') return CATALOG;
  return CATALOG.filter((a) => a.status === status);
}
