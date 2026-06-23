// Unified Agent Catalog — single source of truth for the marketplace
// Covers both DB-seeded mock agents and real deliverable packages

export type AgentStatus = 'ready' | 'demo' | 'coming-soon' | 'blocked';
export type AgentCatalogCategory = 'ai-workflow-dev' | 'docs-business' | 'content-ecommerce' | 'sales-support' | 'industry-vertical';

export interface DeliveryMethod {
  icon: string; labelEn: string; labelZh: string;
}
export interface CatalogAgent {
  slug: string;
  nameEn: string; nameZh: string;
  descriptionEn: string; descriptionZh: string;
  category: AgentCatalogCategory;
  riskLevel: string; status: AgentStatus;
  packagePath?: string;
  deliveryMethods: DeliveryMethod[];
  apiEndpoint: string; // POST /api/v1/agents/{slug}/runs or empty
  targetUsersEn: string; targetUsersZh: string;
  highlightsEn: string[]; highlightsZh: string[];
  compatibleTools: string[];
  notJustChatbotEn: string; notJustChatbotZh: string;
  source: 'db' | 'catalog';
}

const DM = {
  download: { icon:'📦', labelEn:'Package Download', labelZh:'Package 下载' },
  api: { icon:'🔌', labelEn:'API Call', labelZh:'API 调用' },
  web: { icon:'🌐', labelEn:'Web App', labelZh:'网页运行' },
  claude: { icon:'🟠', labelEn:'Claude Code Skill', labelZh:'Claude Code Skill' },
  upload: { icon:'📤', labelEn:'File Upload', labelZh:'文件上传' },
};

const CATALOG: CatalogAgent[] = [
  {
    slug: 'claude-code-workorder-reviewer', nameEn: 'Claude Code Workorder Reviewer',
    nameZh: 'Claude Code 工单审查 Agent',
    descriptionEn: 'Reviews Claude Code work orders for scope clarity, red-line compliance, and risk coverage.',
    descriptionZh: '审查 Claude Code 工单的范围清晰度、红线合规性和风险覆盖。输出 PASS/CONDITIONAL/FAIL 评定及修订后的工单。',
    category: 'ai-workflow-dev', riskLevel: 'R1', status: 'ready',
    packagePath: 'packages/real-agents/claude-code-workorder-reviewer',
    deliveryMethods: [DM.claude, DM.api, DM.download],
    apiEndpoint: 'POST /api/v1/agents/claude-code-workorder-reviewer/runs',
    targetUsersEn: 'Developers and AI automation users.', targetUsersZh: '开发者和 AI 自动化用户。',
    highlightsEn: ['Red-line checklist','Commit safety review','Revised work order output','Boss auth gate'],
    highlightsZh: ['红线检查清单','Commit 安全审查','修订后工单输出','Boss 授权关卡'],
    notJustChatbotEn: 'Unlike a generic chatbot, this agent outputs a structured PASS/CONDITIONAL/FAIL assessment with a revised work order that can be fed directly back to Claude Code. It enforces red-line rules that a general-purpose LLM would forget.',
    notJustChatbotZh: '不同于通用聊天机器人，此 Agent 输出结构化的 PASS/CONDITIONAL/FAIL 评定和可直接交回 Claude Code 执行的修订后工单。它强制执行通用 LLM 会遗忘的红线规则。',
    compatibleTools: ['claude-code','cursor'], source: 'catalog',
  },
  {
    slug: 'commit-review-agent', nameEn: 'Commit Review Agent', nameZh: 'Commit 审查 Agent',
    descriptionEn: 'Reviews staged git commits for security and best practices before pushing.',
    descriptionZh: '在 push 前审查 git 暂存提交的安全性和最佳实践。',
    category: 'ai-workflow-dev', riskLevel: 'R1', status: 'coming-soon',
    deliveryMethods: [DM.upload, DM.api, DM.claude],
    apiEndpoint: '',
    targetUsersEn: 'Developers.', targetUsersZh: '开发者。',
    highlightsEn: ['Security scan','Style check','Breaking change detection'],
    highlightsZh: ['安全扫描','代码风格检查','Breaking change 检测'],
    notJustChatbotEn: 'This agent runs against real git diffs with fixed security rules.',
    notJustChatbotZh: '此 Agent 针对真实 git diff 运行，使用固定安全规则。',
    compatibleTools: ['claude-code'], source: 'catalog',
  },
  {
    slug: 'contract-risk-summarizer', nameEn: 'Contract Risk Summarizer',
    nameZh: '合同风险摘要 Agent',
    descriptionEn: 'Extracts key contract terms and identifies asymmetric clauses. Not legal advice.',
    descriptionZh: '提取合同关键条款，识别不对等条款，汇总风险点。不构成法律意见。',
    category: 'docs-business', riskLevel: 'R1', status: 'ready',
    packagePath: 'packages/real-agents/contract-risk-summarizer',
    deliveryMethods: [DM.upload, DM.api, DM.download],
    apiEndpoint: 'POST /api/v1/agents/contract-risk-summarizer/runs',
    targetUsersEn: 'SME owners and project managers.', targetUsersZh: '中小企业主和项目经理。',
    highlightsEn: ['Key term extraction','Asymmetric clause detection','Risk rating','Modification suggestions'],
    highlightsZh: ['关键条款提取','不对等条款检测','风险等级评定','修改建议'],
    notJustChatbotEn: 'Uses a fixed checklist of 9 contract dimensions with standardized output format. Every review covers the same structure, ensuring team-wide consistency that a generic chatbot cannot guarantee.',
    notJustChatbotZh: '使用固定的 9 维合同检查清单和标准化输出格式。每次审查覆盖相同结构，确保团队一致性——通用聊天机器人无法保证这一点。',
    compatibleTools: ['claude-code','gpts'], source: 'catalog',
  },
  {
    slug: 'meeting-notes-action-agent', nameEn: 'Meeting Notes Action Agent',
    nameZh: '会议纪要行动项 Agent',
    descriptionEn: 'Turns meeting notes into structured task lists with owners, deadlines, and risk flags.',
    descriptionZh: '将会议记录转化为结构化任务清单，含负责人、截止日期和风险标记。',
    category: 'docs-business', riskLevel: 'R1', status: 'ready',
    packagePath: 'packages/real-agents/meeting-notes-action-agent',
    deliveryMethods: [DM.web, DM.api, DM.download],
    apiEndpoint: 'POST /api/v1/agents/meeting-notes-action-agent/runs',
    targetUsersEn: 'Managers and team leads.', targetUsersZh: '管理者和团队负责人。',
    highlightsEn: ['Action extraction','Owner assignment','Deadline tracking','Ambiguity flagging'],
    highlightsZh: ['行动项提取','负责人分配','截止日期跟踪','模糊问题标记'],
    notJustChatbotEn: 'Outputs a structured task table with explicit owner and deadline columns, ready to paste into project management tools. A chatbot would produce prose that needs manual reformatting.',
    notJustChatbotZh: '输出结构化的任务表格，明确包含负责人和截止日期列，可直接粘贴到项目管理工具。聊天机器人会产生需要手动重新排版的纯文本。',
    compatibleTools: ['claude-code','cursor'], source: 'catalog',
  },
  {
    slug: 'quote-comparison-agent', nameEn: 'Quote Comparison Agent',
    nameZh: '报价对比 Agent',
    descriptionEn: 'Compares supplier quotes across price, delivery, payment terms, and risks.',
    descriptionZh: '对比供应商报价，涵盖价格、交付、付款条件和风险。',
    category: 'docs-business', riskLevel: 'R1', status: 'ready',
    packagePath: 'packages/real-agents/quote-comparison-agent',
    deliveryMethods: [DM.upload, DM.api, DM.download],
    apiEndpoint: 'POST /api/v1/agents/quote-comparison-agent/runs',
    targetUsersEn: 'Procurement teams.', targetUsersZh: '采购团队。',
    highlightsEn: ['Multi-quote comparison','Price breakdown','Risk identification','Missing info flags'],
    highlightsZh: ['多份报价对比','价格明细','风险识别','缺失信息标记'],
    notJustChatbotEn: 'Performs side-by-side comparison in a fixed table format with calculated variance columns. A chatbot would produce narrative comparisons that make cross-referencing difficult.',
    notJustChatbotZh: '以固定表格格式进行并排对比，含计算后的差异列。聊天机器人会产生难以交叉对照的叙述性对比。',
    compatibleTools: ['claude-code','cursor'], source: 'catalog',
  },
  {
    slug: 'xiaohongshu-content-planner', nameEn: 'Xiaohongshu Content Planner',
    nameZh: '小红书内容策划 Agent',
    descriptionEn: 'Generates content plans with topic ideas, title hooks, outlines, and cover copy.',
    descriptionZh: '生成内容规划，含选题、标题钩子、大纲和封面文案。',
    category: 'content-ecommerce', riskLevel: 'R1', status: 'ready',
    packagePath: 'packages/real-agents/xiaohongshu-content-planner',
    deliveryMethods: [DM.web, DM.api, DM.download],
    apiEndpoint: 'POST /api/v1/agents/xiaohongshu-content-planner/runs',
    targetUsersEn: 'Content creators and marketers.', targetUsersZh: '内容创作者和市场营销人员。',
    highlightsEn: ['Topic generation','Title hook variants','Cover copy','Compliance guardrails'],
    highlightsZh: ['选题生成','标题钩子变体','封面文案','合规护栏'],
    notJustChatbotEn: 'Includes built-in compliance guardrails (no false efficacy claims, no illegal ads). Outputs a structured content calendar, not just ideas.',
    notJustChatbotZh: '内置合规护栏（无虚假功效承诺、无违法广告）。输出结构化内容日历，而不只是灵感点子。',
    compatibleTools: ['claude-code','gpts','coze'], source: 'catalog',
  },
  {
    slug: 'sales-followup-agent', nameEn: 'Sales Follow-up Agent',
    nameZh: '销售跟进 Agent',
    descriptionEn: 'Generates follow-up strategies and scripts based on customer stage and context.',
    descriptionZh: '根据客户阶段和上下文生成跟进策略和话术。',
    category: 'sales-support', riskLevel: 'R1', status: 'ready',
    packagePath: 'packages/real-agents/sales-followup-agent',
    deliveryMethods: [DM.web, DM.api],
    apiEndpoint: 'POST /api/v1/agents/sales-followup-agent/runs',
    targetUsersEn: 'Sales teams.', targetUsersZh: '销售团队。',
    highlightsEn: ['Stage-based strategy','Personalized scripts','Follow-up timing'],
    highlightsZh: ['分阶段策略','个性化话术','跟进时机建议'],
    notJustChatbotEn: 'Outputs a CRM-ready follow-up card with suggested timing, channel, and script. A chatbot gives general advice; this agent gives an executable play.',
    notJustChatbotZh: '输出 CRM 就绪的跟进卡片，含建议时机、渠道和话术。聊天机器人给通用建议，此 Agent 给出可执行的动作卡。',
    compatibleTools: ['claude-code','cursor'], source: 'catalog',
  },
  {
    slug: 'customer-ticket-router', nameEn: 'Customer Ticket Router',
    nameZh: '客服工单分流 Agent',
    descriptionEn: 'Classifies support tickets by priority, department, and response template.',
    descriptionZh: '按优先级、负责部门和回复模板对客服工单进行分类。',
    category: 'sales-support', riskLevel: 'R1', status: 'ready',
    packagePath: 'packages/real-agents/customer-ticket-router',
    deliveryMethods: [DM.api, DM.web],
    apiEndpoint: 'POST /api/v1/agents/customer-ticket-router/runs',
    targetUsersEn: 'Customer service teams.', targetUsersZh: '客服团队。',
    highlightsEn: ['Priority classification','Department routing','Response templates','Escalation flags'],
    highlightsZh: ['优先级分类','部门分流','回复模板','升级标记'],
    notJustChatbotEn: 'Classifies tickets into fixed categories with SLA-based priority rules. API-first design means it integrates into existing helpdesk pipelines, unlike a standalone chatbot.',
    notJustChatbotZh: '按固定分类和 SLA 优先级规则分流工单。API 优先设计意味着可集成到现有客服管道中，而非独立聊天机器人。',
    compatibleTools: ['claude-code','dify','coze'], source: 'catalog',
  },
  {
    slug: 'construction-claim-reviewer', nameEn: 'Construction Claim Reviewer',
    nameZh: '工程签证索赔资料审查 Agent',
    descriptionEn: 'Reviews construction visa claims for document completeness. Not legal advice.',
    descriptionZh: '审查工程签证索赔资料的完整性。不构成法律意见。',
    category: 'industry-vertical', riskLevel: 'R1', status: 'ready',
    packagePath: 'packages/real-agents/construction-claim-reviewer',
    deliveryMethods: [DM.upload, DM.download, DM.web],
    apiEndpoint: 'POST /api/v1/agents/construction-claim-reviewer/runs',
    targetUsersEn: 'Construction PMs and quantity surveyors.', targetUsersZh: '建筑项目经理和造价工程师。',
    highlightsEn: ['Document completeness','Contract basis check','Timeline analysis','Risk identification'],
    highlightsZh: ['资料完整性检查','合同依据核对','时间线分析','风险点识别'],
    notJustChatbotEn: 'Uses FIDIC/NEC contract checklists with industry-specific evidence requirements. A general chatbot lacks construction contract domain knowledge.',
    notJustChatbotZh: '使用 FIDIC/NEC 合同检查清单和行业特定的证据要求。通用聊天机器人缺乏建筑工程合同领域知识。',
    compatibleTools: ['claude-code','dify'], source: 'catalog',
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
