import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

async function main() {
  console.log('🌱 Seeding AgentHR database...');

  // ─── 风险等级 ────────────────────────────────────────────────
  const riskLevels = await Promise.all([
    prisma.riskLevel.create({ data: { slug: 'r0', code: 'R0', name: 'Prompt Only', nameZh: '仅提示词', description: '只通过提示词工程实现。无工具调用、无外部访问、无副作用。适合内容生成、分类、摘要等纯文本任务。', color: '#22c55e', availableForMVP: true } }),
    prisma.riskLevel.create({ data: { slug: 'r1', code: 'R1', name: 'Read-only', nameZh: '只读访问', description: '可读取文件/API/数据库，但不能写入或修改。适合代码审查、数据分析、信息检索等场景。', color: '#3b82f6', availableForMVP: true } }),
    prisma.riskLevel.create({ data: { slug: 'r2', code: 'R2', name: 'Workspace Write', nameZh: '工作区写入', description: '可在隔离工作区内创建/修改文件，运行代码。不能访问外部系统。适合代码生成、文档创建等。', color: '#f59e0b', availableForMVP: true } }),
    prisma.riskLevel.create({ data: { slug: 'r3', code: 'R3', name: 'External Action', nameZh: '外部操作', description: '可调用外部 API、发送消息、操作第三方系统。需要身份认证和审计日志。', color: '#ef4444', availableForMVP: false } }),
    prisma.riskLevel.create({ data: { slug: 'r4', code: 'R4', name: 'Regulated / High Risk', nameZh: '受监管/高风险', description: '涉及金融交易、医疗诊断、法律结论、自动驾驶等受监管领域。需要合规审查和专业监督。', color: '#7c3aed', availableForMVP: false } }),
  ]);
  const [R0, R1, R2, R3, R4] = riskLevels;
  console.log('  ✓ Risk levels');

  // ─── 岗位 ────────────────────────────────────────────────────
  const roles = await Promise.all([
    prisma.role.create({ data: { slug: 'project-management', name: 'Project Management', nameZh: '项目管理', description: '负责项目规划、进度跟踪、资源协调和风险管理的 Agent 模板', icon: '📋' } }),
    prisma.role.create({ data: { slug: 'coding', name: 'Coding / Development', nameZh: 'Coding / 开发', description: '负责代码编写、Review、调试和技术文档的 Agent 模板', icon: '💻' } }),
    prisma.role.create({ data: { slug: 'documentation', name: 'Document Processing', nameZh: '文档处理', description: '负责文档生成、格式化、翻译和知识管理的 Agent 模板', icon: '📄' } }),
    prisma.role.create({ data: { slug: 'sales-support', name: 'Sales & Support', nameZh: '销售客服', description: '负责客户沟通、售前咨询和售后支持的 Agent 模板', icon: '💬' } }),
    prisma.role.create({ data: { slug: 'finance', name: 'Finance & Operations', nameZh: '财务经营', description: '负责财务报表、预算管理和经营分析的 Agent 模板', icon: '💰' } }),
    prisma.role.create({ data: { slug: 'hr-recruiting', name: 'HR & Recruiting', nameZh: '人事招聘', description: '负责简历筛选、面试安排和员工入职的 Agent 模板', icon: '👥' } }),
    prisma.role.create({ data: { slug: 'research-analysis', name: 'Research & Analysis', nameZh: '研究分析', description: '负责数据收集、趋势分析和研究报告的 Agent 模板', icon: '🔬' } }),
    prisma.role.create({ data: { slug: 'content-marketing', name: 'Content & Marketing', nameZh: '内容营销', description: '负责内容创作、社媒运营和营销活动的 Agent 模板', icon: '📝' } }),
    prisma.role.create({ data: { slug: 'automation', name: 'Office Automation', nameZh: '自动化办公', description: '负责工作流自动化、数据同步和系统集成的 Agent 模板', icon: '⚡' } }),
    prisma.role.create({ data: { slug: 'education', name: 'Education & Learning', nameZh: '教育学习', description: '负责课程设计、知识问答和个性化学习的 Agent 模板', icon: '📚' } }),
  ]);
  console.log('  ✓ Roles');

  // ─── 行业 ────────────────────────────────────────────────────
  const industries = await Promise.all([
    prisma.industry.create({ data: { slug: 'software-it', name: 'Software / IT', nameZh: '软件开发 / IT', description: '软件开发和信息技术行业', icon: '🖥️', complianceNote: null } }),
    prisma.industry.create({ data: { slug: 'professional-services', name: 'Professional Services', nameZh: '专业服务 / 咨询', description: '管理咨询、战略规划等专业服务', icon: '💼', complianceNote: null } }),
    prisma.industry.create({ data: { slug: 'finance-insurance', name: 'Finance / Insurance', nameZh: '金融 / 投资 / 保险', description: '银行、证券、保险等金融服务', icon: '🏦', complianceNote: '⚠️ 金融合规提示：本目录中的 Agent 仅供技术评估参考，不构成投资建议。任何涉及真实资金操作的 Agent 需通过完整的合规审查和监管备案后方可使用。' } }),
    prisma.industry.create({ data: { slug: 'construction-realestate', name: 'Construction / Real Estate', nameZh: '建筑工程 / 房地产 / 劳务', description: '建筑、工程和房地产行业', icon: '🏗️', complianceNote: null } }),
    prisma.industry.create({ data: { slug: 'healthcare-pharma', name: 'Healthcare / Pharma', nameZh: '医疗健康 / 医药', description: '医疗服务和制药行业', icon: '🏥', complianceNote: '⚠️ 医疗合规提示：本目录中的 Agent 不提供医疗诊断、治疗建议或处方服务。任何医疗相关 Agent 需符合 HIPAA/GDPR 等隐私法规，并获得相应监管批准后方可部署。' } }),
    prisma.industry.create({ data: { slug: 'manufacturing', name: 'Manufacturing / Industry', nameZh: '制造业 / 工业', description: '制造业和工业自动化', icon: '🏭', complianceNote: null } }),
    prisma.industry.create({ data: { slug: 'retail-ecommerce', name: 'Retail / E-commerce', nameZh: '零售 / 电商 / 本地生活', description: '零售和电子商务行业', icon: '🛒', complianceNote: null } }),
    prisma.industry.create({ data: { slug: 'education-training', name: 'Education / Training', nameZh: '教育 / 培训', description: '教育和职业培训', icon: '🎓', complianceNote: null } }),
    prisma.industry.create({ data: { slug: 'legal-compliance', name: 'Legal / Compliance', nameZh: '法律 / 合规 / 政企文书', description: '法律服务和合规管理', icon: '⚖️', complianceNote: '⚠️ 法律合规提示：本目录中的 Agent 不提供法律意见或法律结论。Agent 可辅助文档起草和法规检索，但最终法律判断必须由持证律师审核确认。' } }),
    prisma.industry.create({ data: { slug: 'logistics-trade', name: 'Logistics / Supply Chain', nameZh: '物流 / 供应链 / 贸易', description: '物流管理和供应链优化', icon: '🚚', complianceNote: null } }),
  ]);
  console.log('  ✓ Industries');

  // ─── 工具 ────────────────────────────────────────────────────
  const tools = await Promise.all([
    prisma.tool.create({ data: { slug: 'claude-code', name: 'Claude Code', nameZh: 'Claude Code', description: 'Anthropic 官方 CLI Agent 工具', icon: '🟠' } }),
    prisma.tool.create({ data: { slug: 'cursor', name: 'Cursor', nameZh: 'Cursor', description: 'AI-first 代码编辑器', icon: '⬛' } }),
    prisma.tool.create({ data: { slug: 'dify', name: 'Dify', nameZh: 'Dify', description: '开源 LLM 应用开发平台', icon: '🔷' } }),
    prisma.tool.create({ data: { slug: 'coze', name: 'Coze', nameZh: 'Coze', description: '字节跳动 AI Bot 平台', icon: '🟢' } }),
    prisma.tool.create({ data: { slug: 'gpts', name: 'GPTs', nameZh: 'GPTs', description: 'OpenAI 自定义 GPT 平台', icon: '🤖' } }),
    prisma.tool.create({ data: { slug: 'openclaw', name: 'OpenClaw', nameZh: 'OpenClaw', description: '自主 Agent 治理框架', icon: '🦞' } }),
    prisma.tool.create({ data: { slug: 'mcp', name: 'MCP', nameZh: 'MCP', description: 'Model Context Protocol', icon: '🔌' } }),
    prisma.tool.create({ data: { slug: 'langgraph-crewai', name: 'LangGraph / CrewAI', nameZh: 'LangGraph / CrewAI', description: '多 Agent 协作框架', icon: '🔄' } }),
  ]);
  console.log('  ✓ Tools');

  // ─── 50+ Agents ──────────────────────────────────────────────
  const agentsData = [
    // ── Coding Agents (10) ──
    { slug: 'senior-code-reviewer', name: 'Senior Code Reviewer', tagline: 'AI 驱动的深度代码审查，覆盖安全、性能和可维护性', description: '基于 Claude 的资深代码审查 Agent，能够识别安全漏洞、性能瓶颈、代码异味和架构问题。支持 20+ 编程语言，提供可操作的修复建议。', price: 'Free', status: 'active', role: roles[1], industry: industries[0], riskLevel: R1, tools: [tools[0], tools[1]], highlights: ['安全漏洞检测', '性能分析', '架构评审', '20+ 语言支持', 'PR 集成'], useCases: '适用于任何规模的代码库日常 Review，可集成到 GitHub/GitLab PR 流程中。' },
    { slug: 'fullstack-builder', name: 'Fullstack Builder', tagline: '从需求到部署的全栈开发 Agent', description: '全栈开发 Agent，支持 React/Vue/Next.js 前端 + Node.js/Python 后端。能根据需求文档生成完整项目脚手架、实现业务逻辑、编写测试、配置 CI/CD。', price: 'Free', status: 'active', role: roles[1], industry: industries[0], riskLevel: R2, tools: [tools[0], tools[1]], highlights: ['全栈项目脚手架', 'API 自动生成', '测试驱动开发', 'CI/CD 配置', '数据库迁移'], useCases: '快速原型开发、MVP 构建、内部工具开发。' },
    { slug: 'python-backend-dev', name: 'Python Backend Developer', tagline: 'FastAPI/Django/Flask 专业后端开发 Agent', description: '专注于 Python 后端开发的 Agent，精通 FastAPI、Django、Flask 框架。自动处理 ORM 映射、API 设计、数据库优化、异步任务队列和微服务架构。', price: 'Free', status: 'active', role: roles[1], industry: industries[0], riskLevel: R2, tools: [tools[0], tools[7]], highlights: ['FastAPI 专业支持', '数据库设计', '微服务架构', 'Redis 集成', 'Docker 部署'], useCases: '后端 API 开发、微服务搭建、数据库迁移。' },
    { slug: 'react-ui-expert', name: 'React UI Expert', tagline: '组件库驱动的前端架构与 UI 开发', description: 'React/TypeScript 前端专家 Agent，精通组件设计、状态管理（Redux/Zustand）、性能优化和可访问性。内置 TailwindCSS 和 shadcn/ui 组件知识。', price: 'Free', status: 'active', role: roles[1], industry: industries[0], riskLevel: R2, tools: [tools[0], tools[1]], highlights: ['组件库设计', '性能优化', 'a11y 合规', 'SSR/SSG', '状态管理'], useCases: '前端架构升级、组件库搭建、SPA 性能优化。' },
    { slug: 'devops-automator', name: 'DevOps Automator', tagline: 'CI/CD 管道、基础设施即代码的自动化 Agent', description: 'DevOps 自动化 Agent，精通 Docker、Kubernetes、Terraform、Ansible 和各大云平台。可实现一键部署、自动扩缩容和监控告警配置。', price: 'Free', status: 'active', role: roles[1], industry: industries[0], riskLevel: R2, tools: [tools[0]], highlights: ['多云部署', 'Kubernetes 编排', 'Terraform IaC', '监控配置', '零停机发布'], useCases: 'CI/CD 搭建、云迁移、基础设施自动化。' },
    { slug: 'legacy-code-migrator', name: 'Legacy Code Migrator', tagline: '从 COBOL/Java 8 到现代技术栈的安全迁移 Agent', description: '专注于遗留系统现代化的 Agent，支持 COBOL→Java、Java 8→21、Vue 2→3 等迁移场景。提供自动化测试对比、API 兼容性检查和渐进式迁移策略。', price: 'Free', status: 'active', role: roles[1], industry: industries[3], riskLevel: R2, tools: [tools[0]], highlights: ['遗留代码分析', '渐进式迁移', '兼容性保证', '测试覆盖追踪', '风险最小化'], useCases: '银行系统现代化、企业 ERP 升级、框架版本迁移。' },
    { slug: 'api-contract-tester', name: 'API Contract Tester', tagline: 'OpenAPI/GraphQL 契约驱动的自动化测试 Agent', description: '基于 API 契约（OpenAPI/GraphQL Schema）的自动化测试 Agent。自动生成测试用例、边界测试、Fuzz 测试，并生成覆盖率报告。', price: 'Free', status: 'active', role: roles[1], industry: industries[0], riskLevel: R1, tools: [tools[0], tools[6]], highlights: ['契约测试', 'Fuzz 测试', '覆盖率报告', 'CI 集成', 'Postman 导出'], useCases: 'API 质量保证、微服务回归测试、第三方 API 集成验证。' },
    { slug: 'database-guru', name: 'Database Guru', tagline: 'SQL/NoSQL 数据库设计、优化和迁移专家 Agent', description: '数据库专家 Agent，精通 PostgreSQL、MySQL、MongoDB、Redis。涵盖索引优化、查询分析、Schema 设计、分区策略和数据迁移。', price: 'Free', status: 'active', role: roles[1], industry: industries[0], riskLevel: R1, tools: [tools[0]], highlights: ['查询优化', '索引建议', 'Schema 设计', '迁移脚本生成', '慢查询分析'], useCases: '数据库性能优化、主从架构设计、大数据量表优化。' },
    { slug: 'rust-systems-dev', name: 'Rust Systems Developer', tagline: '高性能、内存安全的系统级开发 Agent', description: 'Rust 系统开发 Agent，专注 WebAssembly、嵌入式、网络服务和 CLI 工具开发。强调内存安全和零成本抽象。', price: 'Free', status: 'active', role: roles[1], industry: industries[0], riskLevel: R2, tools: [tools[0], tools[1]], highlights: ['WASM 编译', '嵌入式开发', '异步运行时', 'FFI 绑定', '交叉编译'], useCases: '高性能网络服务、WASM 模块开发、CLI 工具编写。' },
    { slug: 'mobile-flutter-dev', name: 'Mobile Flutter Developer', tagline: '跨平台移动应用快速开发 Agent', description: 'Flutter/Dart 移动端开发 Agent，支持 iOS 和 Android 双平台。涵盖 UI 组件、状态管理、原生插件集成和应用商店发布。', price: 'Free', status: 'active', role: roles[1], industry: industries[6], riskLevel: R2, tools: [tools[0], tools[1]], highlights: ['跨平台 UI', '原生插件', '状态管理', '性能监控', 'App Store 发布'], useCases: '移动应用 MVP 开发、跨平台 UI 实现、应用性能优化。' },

    // ── Project Management (4) ──
    { slug: 'agile-scrum-master', name: 'Agile Scrum Master', tagline: '敏捷项目管理的 AI 协调员', description: 'Scrum Master Agent，自动生成 Sprint 计划、跟踪 Burndown Chart、组织 Daily Standup 纪要、管理 Backlog 优先级。集成 Jira/Linear/Notion。', price: 'Free', status: 'active', role: roles[0], industry: industries[0], riskLevel: R1, tools: [tools[0], tools[6]], highlights: ['Sprint 规划', 'Burndown 分析', '站会纪要', 'Backlog 管理', 'Jira 集成'], useCases: '敏捷团队管理、远程团队协调、Sprint 效能分析。' },
    { slug: 'prd-writer', name: 'PRD Writer', tagline: '结构化产品需求文档生成 Agent', description: 'PRD 撰写 Agent，根据产品愿景自动生成完整的产品需求文档。包含用户故事、功能规格、验收标准、技术约束和优先级矩阵。', price: 'Free', status: 'active', role: roles[0], industry: industries[0], riskLevel: R0, tools: [tools[0], tools[3]], highlights: ['结构化模板', '用户故事生成', '验收标准', '优先级矩阵', '多版本管理'], useCases: '新产品立项、功能迭代规划、跨部门需求对齐。' },
    { slug: 'construction-pm', name: 'Construction Project Manager', tagline: '建筑工程进度、成本和质量管理的 AI 助手', description: '建筑工程专用项目管理 Agent，支持进度计划（甘特图）、成本预算控制、质量检查清单、安全合规跟踪和劳务管理。', price: 'Free', status: 'active', role: roles[0], industry: industries[3], riskLevel: R2, tools: [tools[0], tools[2]], highlights: ['进度跟踪', '成本控制', '安全合规', '劳务管理', 'BIM 集成'], useCases: '建筑工程进度管理、安全合规检查、多标段协调。' },
    { slug: 'it-project-coordinator', name: 'IT Project Coordinator', tagline: 'IT 项目的全生命周期管理 Agent', description: 'IT 项目管理 Agent，覆盖需求分析、技术选型、资源规划、风险管理到上线交付的全流程。自动生成周报和里程碑报告。', price: 'Free', status: 'active', role: roles[0], industry: industries[0], riskLevel: R1, tools: [tools[0]], highlights: ['技术选型建议', '风险识别', '资源优化', '里程碑追踪', '自动周报'], useCases: 'IT 项目交付管理、技术债务跟踪、跨团队协作。' },

    // ── Documentation (4) ──
    { slug: 'tech-doc-writer', name: 'Technical Documentation Writer', tagline: 'API 文档、README、知识库的专业撰写 Agent', description: '技术文档撰写 Agent，支持 API 文档（OpenAPI/Swagger）、README、知识库文章和开发者指南。自动保持文档与代码同步。', price: 'Free', status: 'active', role: roles[2], industry: industries[0], riskLevel: R1, tools: [tools[0], tools[1]], highlights: ['API 文档自动生成', '代码同步', '多语言支持', '知识库管理', 'Markdown/MDX'], useCases: '开源项目文档、内部 API 文档、开发者门户内容。' },
    { slug: 'legal-doc-reviewer', name: 'Legal Document Reviewer', tagline: '合同和合规文书的 AI 辅助审查 Agent（非法律意见）', description: '法律文书辅助审查 Agent，识别合同条款异常、合规风险点和文书格式问题。不提供法律意见，仅供律师参考。', price: 'Coming Soon', status: 'coming_soon', role: roles[2], industry: industries[8], riskLevel: R3, tools: [tools[0]], highlights: ['条款分析', '风险标注', '格式检查', '版本对比', '合规检查'], useCases: '合同初审辅助、合规文书检查、法律数据库检索。' },
    { slug: 'medical-report-writer', name: 'Medical Report Writer', tagline: '医疗报告和临床文书的 AI 辅助撰写 Agent', description: '医疗文书撰写 Agent，辅助生成结构化病历、检查报告和出院小结。严格遵循医疗文书规范，不提供诊断建议。', price: 'Coming Soon', status: 'coming_soon', role: roles[2], industry: industries[4], riskLevel: R4, tools: [tools[0]], highlights: ['结构化报告', 'HL7/FHIR 兼容', '术语校验', '隐私合规'], useCases: '电子病历辅助、检查报告生成。需 HIPAA 合规部署。' },
    { slug: 'multilingual-translator', name: 'Multilingual Document Translator', tagline: '保留格式的专业多语言文档翻译 Agent', description: '专业翻译 Agent，支持 50+ 语言互译。保留 Markdown/HTML/PDF 格式，处理专业术语表和翻译记忆库。', price: 'Free', status: 'active', role: roles[2], industry: industries[9], riskLevel: R0, tools: [tools[0], tools[3]], highlights: ['50+ 语言', '格式保留', '术语管理', '翻译记忆库', '批量处理'], useCases: '技术文档国际化、多语言内容发布、国际贸易文书翻译。' },

    // ── Finance (4) ──
    { slug: 'financial-analyst', name: 'Financial Analyst Agent', tagline: '财务报表分析和商业洞察 AI Agent', description: '财务分析 Agent，自动生成利润表/资产负债表/现金流量表分析。支持趋势分析、比率计算和行业对标。', price: 'Free', status: 'active', role: roles[4], industry: industries[2], riskLevel: R1, tools: [tools[0]], highlights: ['三表分析', '比率计算', '行业对标', '趋势预测', '可视化报告'], useCases: '季度财务分析、行业对比研究、管理层报告自动生成。' },
    { slug: 'expense-auditor', name: 'Expense Auditor', tagline: '费用报销审计和合规检查 Agent', description: '费用审计 Agent，自动核对报销单据、检查合规性、标记异常支出。支持 OCR 识别发票信息和多币种转换。', price: 'Free', status: 'active', role: roles[4], industry: industries[2], riskLevel: R1, tools: [tools[0], tools[2]], highlights: ['OCR 发票识别', '合规检查', '异常检测', '多币种', '审计报告'], useCases: '企业费用管理、差旅报销审计、合规性检查。' },
    { slug: 'tax-prep-assistant', name: 'Tax Preparation Assistant', tagline: '税务申报辅助 Agent（非税务建议）', description: '税务申报辅助 Agent，帮助整理税务数据、识别可扣除项目和生成申报草稿。不提供税务建议，最终申报需 CPA 审核。', price: 'Coming Soon', status: 'coming_soon', role: roles[4], industry: industries[2], riskLevel: R4, tools: [tools[0]], highlights: ['数据整理', '扣除项识别', '申报草稿', '合规提醒'], useCases: '个税申报辅助、企业税务数据整理。需 CPA 最终审核。' },
    { slug: 'budget-planner', name: 'Budget Planner', tagline: '企业预算规划和现金流预测 Agent', description: '预算规划 Agent，基于历史数据自动生成预算方案。支持部门级预算分配、现金流预测和差异分析。', price: 'Free', status: 'active', role: roles[4], industry: industries[2], riskLevel: R1, tools: [tools[0]], highlights: ['智能预算', '现金流预测', '差异分析', '场景模拟', '图表报告'], useCases: '年度预算规划、季度滚动预测、成本优化项目。' },

    // ── Sales & Support (5) ──
    { slug: 'customer-service-bot', name: 'Customer Service Agent', tagline: '多渠道智能客服 Agent', description: '智能客服 Agent，支持 Web/微信/飞书/邮件等多渠道接入。基于知识库自动应答，复杂问题自动升级到人工。', price: 'Free', status: 'active', role: roles[3], industry: industries[6], riskLevel: R1, tools: [tools[0], tools[2], tools[3]], highlights: ['多渠道接入', '知识库 RAG', '情感分析', '自动升级', '多语言'], useCases: '电商客服、SaaS 产品支持、售后服务自动化。' },
    { slug: 'sales-email-crafter', name: 'Sales Email Crafter', tagline: '个性化销售邮件的 AI 撰写 Agent', description: '销售邮件 Agent，基于客户画像和互动历史生成个性化 Cold Email 和跟进序列。支持 A/B 测试和打开率追踪。', price: 'Free', status: 'active', role: roles[3], industry: industries[6], riskLevel: R0, tools: [tools[0], tools[3]], highlights: ['个性化生成', '序列管理', 'A/B 测试', '客户画像', 'CRM 集成'], useCases: 'B2B 销售外展、邮件营销活动、客户跟进自动化。' },
    { slug: 'product-recommender', name: 'Product Recommender', tagline: '基于用户行为的个性化推荐 Agent', description: '推荐引擎 Agent，基于协同过滤和内容特征的混合推荐系统。支持实时个性化、冷启动处理和 A/B 实验框架。', price: 'Free', status: 'active', role: roles[3], industry: industries[6], riskLevel: R1, tools: [tools[2], tools[7]], highlights: ['协同过滤', '实时推荐', '冷启动', 'A/B 框架', '效果归因'], useCases: '电商推荐、内容平台个性化、广告投放优化。' },
    { slug: 'lead-qualifier', name: 'Lead Qualification Agent', tagline: '销售线索自动评分和优先级排序 Agent', description: '线索评分 Agent，基于 BANT/MEDDIC 框架自动评估销售线索质量。集成 CRM 数据，提供跟进建议和转化预测。', price: 'Free', status: 'active', role: roles[3], industry: industries[1], riskLevel: R1, tools: [tools[0]], highlights: ['BANT/MEDDIC', '自动评分', '转化预测', 'CRM 集成', '优先级排序'], useCases: 'B2B 销售漏斗管理、市场线索分配、SDR 效率提升。' },
    { slug: 'retail-store-ai', name: 'Retail Store AI Assistant', tagline: '线下零售门店的 AI 运营助手', description: '零售运营 Agent，帮助门店管理库存、优化陈列、分析客流和制定促销策略。整合 POS 数据和本地生活平台数据。', price: 'Free', status: 'active', role: roles[3], industry: industries[6], riskLevel: R1, tools: [tools[2], tools[3]], highlights: ['库存优化', '客流分析', '促销建议', 'POS 集成', '本地生活数据'], useCases: '连锁门店运营、促销活动策划、库存周转优化。' },

    // ── HR & Recruiting (5) ──
    { slug: 'resume-screener', name: 'Resume Screening Agent', tagline: '智能简历筛选和候选人匹配 Agent', description: '简历筛选 Agent，自动解析 PDF/Word 简历、提取关键信息、匹配 JD 需求。支持批量处理和候选人排序。', price: 'Free', status: 'active', role: roles[5], industry: industries[1], riskLevel: R1, tools: [tools[0], tools[2]], highlights: ['简历解析', 'JD 匹配', '批量处理', '评分排序', '偏见检测'], useCases: '批量招聘筛选、校招简历处理、人才库激活。' },
    { slug: 'interview-coach', name: 'Interview Coach', tagline: '结构化面试设计和候选人评估 Agent', description: '面试辅助 Agent，根据 JD 自动生成结构化面试题、评分标准和行为面试场景。提供候选人回答评估和录用建议。', price: 'Free', status: 'active', role: roles[5], industry: industries[1], riskLevel: R0, tools: [tools[0]], highlights: ['结构化题库', '能力模型', '评分卡', '评估报告', '合规面试'], useCases: '技术面试设计、管理岗位评估、校招面试标准化。' },
    { slug: 'onboarding-buddy', name: 'Onboarding Buddy', tagline: '新员工入职引导和培训 Agent', description: '入职引导 Agent，为新员工提供个性化入职计划。自动推送学习资料、安排培训日程、回答常见问题和收集反馈。', price: 'Free', status: 'active', role: roles[5], industry: industries[1], riskLevel: R0, tools: [tools[0], tools[2], tools[3]], highlights: ['个性化计划', '自动推送', '知识问答', '进度追踪', '反馈收集'], useCases: '远程入职管理、新员工培训、文化融入引导。' },
    { slug: 'performance-reviewer', name: 'Performance Review Assistant', tagline: '绩效评估和数据驱动的反馈 Agent', description: '绩效评估 Agent，整合 OKR/KPI 数据、Peer Review 和项目产出，生成绩效评估草稿和发展建议。', price: 'Free', status: 'active', role: roles[5], industry: industries[1], riskLevel: R1, tools: [tools[0]], highlights: ['OKR/KPI 分析', 'Peer Review 整合', '发展建议', '公平性检查', '趋势分析'], useCases: '季度绩效评估、晋升评审、人才盘点。' },
    { slug: 'labor-law-checker', name: 'Labor Law Compliance Checker', tagline: '劳动法规合规检查 Agent（非法律建议）', description: '劳动法合规检查 Agent，辅助 HR 检查用工合同、考勤制度、离职流程的合规性。不提供法律意见，仅供 HR 参考。', price: 'Coming Soon', status: 'coming_soon', role: roles[5], industry: industries[8], riskLevel: R4, tools: [tools[0]], highlights: ['合同审查', '法规检索', '合规检查', '风险提示'], useCases: '用工合规自查、劳动合同范本检查。需律师最终审核。' },

    // ── Research & Analysis (4) ──
    { slug: 'market-researcher', name: 'Market Research Agent', tagline: '竞品分析和市场趋势研究 Agent', description: '市场研究 Agent，自动抓取和整理行业报告、竞品动态和消费者反馈。生成 SWOT 分析和市场机会地图。', price: 'Free', status: 'active', role: roles[6], industry: industries[1], riskLevel: R1, tools: [tools[0], tools[2]], highlights: ['竞品分析', '趋势追踪', 'SWOT 生成', '数据可视化', '报告自动生成'], useCases: '新市场进入研究、竞品监控、投资前尽职调查支持。' },
    { slug: 'data-science-assistant', name: 'Data Science Assistant', tagline: '数据分析、可视化和建模的 AI 助手', description: '数据科学 Agent，支持 Python/R 数据处理、统计分析、机器学习和交互式可视化。内置 Pandas/Scikit-learn/Matplotlib 知识库。', price: 'Free', status: 'active', role: roles[6], industry: industries[0], riskLevel: R2, tools: [tools[0], tools[1], tools[7]], highlights: ['EDA 分析', '特征工程', '模型选择', '交互式可视化', 'Notebook 集成'], useCases: '数据探索分析、预测建模、商业智能报告。' },
    { slug: 'academic-research-librarian', name: 'Academic Research Librarian', tagline: '学术文献检索和综述撰写 Agent', description: '学术研究 Agent，检索和整理学术文献、提取关键发现、生成文献综述。支持 APA/MLA/Chicago 引用格式。', price: 'Free', status: 'active', role: roles[6], industry: industries[7], riskLevel: R0, tools: [tools[0]], highlights: ['文献检索', '关键提取', '综述生成', '引用格式化', '知识图谱'], useCases: '论文文献综述、科研趋势分析、跨学科研究。' },
    { slug: 'investment-researcher', name: 'Investment Research Agent', tagline: '投资研究和行业分析 AI Agent（非投资建议）', description: '投资研究 Agent，分析上市公司财报、行业趋势和宏观经济数据。生成研究报告，但不提供买卖建议。', price: 'Coming Soon', status: 'coming_soon', role: roles[6], industry: industries[2], riskLevel: R4, tools: [tools[0]], highlights: ['财报分析', '估值模型', '行业研究', '风险识别'], useCases: '投资研究辅助、行业深度分析。不构成投资建议。' },

    // ── Content & Marketing (6) ──
    { slug: 'social-media-manager', name: 'Social Media Manager', tagline: '多平台社媒内容策划和发布 Agent', description: '社媒管理 Agent，策划内容日历、生成多平台文案、追踪互动数据。支持微博/公众号/Twitter/LinkedIn/TikTok。', price: 'Free', status: 'active', role: roles[7], industry: industries[6], riskLevel: R0, tools: [tools[3], tools[4]], highlights: ['内容日历', '多平台文案', '互动分析', '热点追踪', '最佳时间建议'], useCases: '品牌社媒运营、内容营销策划、KOL 合作管理。' },
    { slug: 'seo-content-writer', name: 'SEO Content Writer', tagline: 'SEO 优化的长文内容创作 Agent', description: 'SEO 写作 Agent，基于关键词研究生成搜索优化内容。支持博客文章、落地页、产品描述等多种内容类型，提供 SEO 评分。', price: 'Free', status: 'active', role: roles[7], industry: industries[6], riskLevel: R0, tools: [tools[0], tools[3]], highlights: ['关键词优化', '内容结构', 'SEO 评分', '可读性分析', '批量生成'], useCases: '博客 SEO 优化、产品页文案、内容营销规模化。' },
    { slug: 'email-marketing-campaign', name: 'Email Campaign Manager', tagline: '邮件营销活动策划和执行 Agent', description: '邮件营销 Agent，设计邮件序列、A/B 测试主题行、分析打开率和转化漏斗。支持 Mailchimp/SendGrid 集成。', price: 'Free', status: 'active', role: roles[7], industry: industries[6], riskLevel: R0, tools: [tools[0], tools[2]], highlights: ['邮件序列设计', 'A/B 测试', '漏斗分析', '受众细分', '自动化工作流'], useCases: '获客邮件序列、用户激活、电商促销邮件。' },
    { slug: 'video-script-writer', name: 'Video Script Writer', tagline: '短视频和直播脚本创作 Agent', description: '视频脚本 Agent，专为短视频（抖音/TikTok/Reels）和直播场景设计。生成吸睛开头、节奏紧凑的脚本和 Call-to-Action。', price: 'Free', status: 'active', role: roles[7], industry: industries[6], riskLevel: R0, tools: [tools[0], tools[3]], highlights: ['hook 开头', '节奏控制', 'CTA 设计', '平台适配', '批量生成'], useCases: '短视频内容创作、直播脚本准备、品牌视频系列策划。' },
    { slug: 'brand-strategist', name: 'Brand Strategy Agent', tagline: '品牌定位和策略咨询 AI Agent', description: '品牌策略 Agent，分析品牌现状、受众洞察和竞争格局，输出品牌定位、信息架构和传播策略建议。', price: 'Free', status: 'active', role: roles[7], industry: industries[1], riskLevel: R0, tools: [tools[0]], highlights: ['品牌诊断', '受众画像', '竞品分析', '定位策略', '传播体系'], useCases: '品牌重塑、新产品上市策略、品牌矩阵规划。' },
    { slug: 'ad-creative-generator', name: 'Ad Creative Generator', tagline: '信息流广告创意和多版本素材生成 Agent', description: '广告创意 Agent，基于产品特点和受众画像生成多版本广告文案、标题和视觉方向建议。支持巨量引擎/Facebook/Google Ads。', price: 'Free', status: 'active', role: roles[7], industry: industries[6], riskLevel: R0, tools: [tools[0], tools[3]], highlights: ['多版本创意', '平台适配', '受众定向', '素材方向', '效果预估'], useCases: '信息流广告投放、创意测试、素材多样化。' },

    // ── Automation (5) ──
    { slug: 'workflow-automator', name: 'Workflow Automator', tagline: '企业工作流自动化编排 Agent', description: '工作流自动化 Agent，设计和执行跨系统的业务流程自动化。支持条件分支、定时触发、异常处理和人工审批节点。', price: 'Free', status: 'active', role: roles[8], industry: industries[1], riskLevel: R2, tools: [tools[0], tools[2], tools[6]], highlights: ['可视化编排', '跨系统集成', '异常处理', '审批节点', '执行日志'], useCases: 'OA 审批流程、数据同步管道、定时报表生成。' },
    { slug: 'data-pipeline-engineer', name: 'Data Pipeline Engineer', tagline: 'ETL/ELT 数据管道设计和监控 Agent', description: '数据管道 Agent，设计、实现和监控 ETL/ELT 流程。支持 Airflow/dbt/Spark，提供数据质量检查和异常告警。', price: 'Free', status: 'active', role: roles[8], industry: industries[0], riskLevel: R2, tools: [tools[0]], highlights: ['ETL 设计', 'Data Quality', '异常告警', '调度优化', '血缘分析'], useCases: '数据仓库建设、实时数据同步、数据质量监控。' },
    { slug: 'inventory-optimizer', name: 'Inventory Optimizer', tagline: '智能库存管理和补货建议 Agent', description: '库存优化 Agent，基于销售预测和供应链数据自动计算安全库存、补货点和最优订货量。减少缺货和积压风险。', price: 'Free', status: 'active', role: roles[8], industry: industries[9], riskLevel: R1, tools: [tools[0], tools[2]], highlights: ['需求预测', '安全库存', '补货建议', 'ABC 分析', '周转优化'], useCases: '零售库存管理、电商仓库优化、制造物料规划。' },
    { slug: 'email-processor', name: 'Email Automation Agent', tagline: '邮件自动分类、摘要和回复建议 Agent', description: '邮件自动化 Agent，自动分类入站邮件、生成摘要和回复草稿。支持规则引擎和 AI 优先级排序。', price: 'Free', status: 'active', role: roles[8], industry: industries[1], riskLevel: R1, tools: [tools[0]], highlights: ['智能分类', '自动摘要', '回复草稿', '优先级排序', '规则引擎'], useCases: '客服邮箱管理、商务邮件处理、内部通知分流。' },
    { slug: 'scheduled-report-bot', name: 'Scheduled Report Bot', tagline: '定时报表生成和多渠道分发 Agent', description: '报表自动化 Agent，按周/月/季度自动生成业务报表。支持 PDF/Excel/HTML 格式，通过邮件/飞书/企业微信分发。', price: 'Free', status: 'active', role: roles[8], industry: industries[1], riskLevel: R1, tools: [tools[0], tools[2]], highlights: ['定时调度', '多格式导出', '多渠道分发', '模板管理', '异常标注'], useCases: '周报自动化、KPI 仪表盘更新、管理层汇报材料准备。' },

    // ── Education (3) ──
    { slug: 'personal-tutor', name: 'Personal AI Tutor', tagline: '自适应学习路径和个性化辅导 Agent', description: 'AI 家教 Agent，根据学生水平自适应调整教学内容和难度。支持数学、编程、语言等多个学科，实时解答和练习批改。', price: 'Free', status: 'active', role: roles[9], industry: industries[7], riskLevel: R0, tools: [tools[0], tools[3]], highlights: ['自适应学习', '实时答疑', '练习批改', '进度追踪', '多学科'], useCases: '在线教育、课后辅导、考试备考。' },
    { slug: 'course-creator', name: 'Course Creator', tagline: '在线课程大纲、内容和练习设计 Agent', description: '课程设计 Agent，从零开始设计结构化在线课程。包括学习目标、课程大纲、教学视频脚本、互动练习和评估测试。', price: 'Free', status: 'active', role: roles[9], industry: industries[7], riskLevel: R0, tools: [tools[0], tools[3]], highlights: ['结构化大纲', '互动练习', '评估测试', '多媒体脚本', '学习目标'], useCases: '在线课程开发、企业培训设计、教育产品内容填充。' },
    { slug: 'corporate-trainer', name: 'Corporate Training Designer', tagline: '企业内训方案和合规培训 Agent', description: '企业培训 Agent，设计岗位能力模型、新员工培训和合规培训方案。跟踪学习完成率和效果评估。', price: 'Free', status: 'active', role: roles[9], industry: industries[1], riskLevel: R0, tools: [tools[0], tools[2]], highlights: ['能力模型', '合规培训', '完成率跟踪', '效果评估', 'LMS 集成'], useCases: '新员工培训、合规必修课、管理者领导力发展。' },

    // ── Healthcare (2, R4 = Coming Soon) ──
    { slug: 'patient-triage-assist', name: 'Patient Triage Assistant', tagline: '患者预分诊和健康咨询引导 Agent（辅助工具）', description: '预分诊辅助 Agent，帮助患者描述症状并引导至合适的医疗服务。不提供诊断，仅提供就医方向建议。', price: 'Coming Soon', status: 'coming_soon', role: roles[3], industry: industries[4], riskLevel: R4, tools: [tools[0]], highlights: ['症状引导', '就医建议', '健康档案', '预约提醒'], useCases: '基层医疗辅助、患者分流。需 HIPAA 合规 + 医疗机构监管。' },
    { slug: 'drug-interaction-checker', name: 'Drug Interaction Checker', tagline: '药物相互作用知识库检索 Agent（参考工具）', description: '药物查询 Agent，基于公开药物数据库提供相互作用参考信息。仅供医务人员参考，不替代专业判断。', price: 'Coming Soon', status: 'coming_soon', role: roles[6], industry: industries[4], riskLevel: R4, tools: [tools[0]], highlights: ['药物数据库', '相互作用查询', '剂量参考'], useCases: '临床辅助查询。需药监局备案 + 医生审核。' },

    // ── Legal (2, R4 = Coming Soon) ──
    { slug: 'contract-analyzer', name: 'Contract Analyzer', tagline: '智能合同条款分析 Agent（律师辅助工具）', description: '合同分析 Agent，自动识别关键条款、标注风险点和生成合同摘要。不提供法律意见，供律师审阅参考。', price: 'Coming Soon', status: 'coming_soon', role: roles[2], industry: industries[8], riskLevel: R3, tools: [tools[0]], highlights: ['条款识别', '风险标注', '合同摘要', '版本对比'], useCases: '合同尽职调查、条款库管理。需律师审核。' },
    { slug: 'regulatory-tracker', name: 'Regulatory Change Tracker', tagline: '法规变更追踪和影响分析 Agent（参考工具）', description: '法规追踪 Agent，自动监测法规更新、分析对企业的影响、生成合规建议。仅供合规官参考，不替代合规决策。', price: 'Coming Soon', status: 'coming_soon', role: roles[6], industry: industries[8], riskLevel: R3, tools: [tools[0]], highlights: ['法规监测', '影响分析', '合规提醒', '报文摘要'], useCases: '金融合规、数据隐私法规追踪。需合规官确认。' },

    // ── Professional Services (4) ──
    { slug: 'management-consultant', name: 'Management Consultant Agent', tagline: '战略分析和管理咨询 AI 助手', description: '管理咨询 Agent，提供战略分析框架（波特五力、PESTEL、BCG 矩阵）、行业对标和改善建议。', price: 'Free', status: 'active', role: roles[6], industry: industries[1], riskLevel: R0, tools: [tools[0]], highlights: ['战略框架', '行业对标', '诊断分析', '改善路线图', '执行跟踪'], useCases: '企业战略规划、运营效率诊断、数字化转型路线图。' },
    { slug: 'supply-chain-planner', name: 'Supply Chain Planner', tagline: '供应链计划和物流优化 Agent', description: '供应链 Agent，优化采购计划、物流路线和仓储布局。支持需求预测、供应商评估和风险预警。', price: 'Free', status: 'active', role: roles[8], industry: industries[9], riskLevel: R1, tools: [tools[0], tools[2]], highlights: ['需求预测', '路径优化', '供应商评估', '仓储布局', '风险预警'], useCases: '跨境物流优化、供应商管理、仓储网络规划。' },
    { slug: 'manufacturing-qa', name: 'Manufacturing QA Inspector', tagline: '制造业质量检验和缺陷分析 Agent', description: '质量检验 Agent，分析生产数据、识别质量异常、生成检验报告。支持 SPC 统计过程控制和缺陷根因分析。', price: 'Free', status: 'active', role: roles[8], industry: industries[5], riskLevel: R2, tools: [tools[0]], highlights: ['SPC 分析', '缺陷分类', '根因定位', '检验报告', '趋势预警'], useCases: '产线质量监控、来料检验、客户投诉分析。' },
    { slug: 'realestate-analyzer', name: 'Real Estate Market Analyzer', tagline: '房地产市场数据和投资分析 Agent', description: '房地产分析 Agent，分析区域房价趋势、租金回报率和供需数据。辅助投资决策，不提供具体买卖建议。', price: 'Free', status: 'active', role: roles[6], industry: industries[3], riskLevel: R1, tools: [tools[0]], highlights: ['房价趋势', '租金分析', '供需数据', '区域对比', '投资回报'], useCases: '市场调研、投资标的筛选、区域价值评估。' },
  ];

  for (const ad of agentsData) {
    const agent = await prisma.agent.create({
      data: {
        slug: ad.slug,
        name: ad.name,
        tagline: ad.tagline,
        description: ad.description,
        price: ad.price,
        status: ad.status,
        roleId: ad.role.id,
        industryId: ad.industry.id,
        riskLevelId: ad.riskLevel.id,
        highlights: JSON.stringify(ad.highlights),
        useCases: ad.useCases,
      },
    });

    for (const tool of ad.tools) {
      await prisma.agentTool.create({
        data: { agentId: agent.id, toolId: tool.id },
      });
    }
  }

  console.log(`  ✓ ${agentsData.length} Agents created`);

  // ─── Creators ──────────────────────────────────────────────────
  const aliceChen = await prisma.creator.create({
    data: { name: 'Alice Chen', handle: 'alice-chen', bio: 'Senior fullstack developer, Claude Code power user', verified: true },
  });
  const bobZhang = await prisma.creator.create({
    data: { name: 'Bob Zhang', handle: 'bob-zhang', bio: 'DevOps engineer, automation enthusiast', verified: true },
  });
  const carolWang = await prisma.creator.create({
    data: { name: 'Carol Wang', handle: 'carol-wang', bio: 'Technical writer and documentation specialist', verified: false },
  });
  const davidLi = await prisma.creator.create({
    data: { name: 'David Li', handle: 'david-li', bio: 'Financial analyst exploring AI agents', verified: true },
  });
  const eveLiu = await prisma.creator.create({
    data: { name: 'Eve Liu', handle: 'eve-liu', bio: 'New AI creator, learning agent development', verified: false },
  });
  console.log('  ✓ 5 Creators created');

  // ─── Agent Submissions ─────────────────────────────────────────
  const sub1 = await prisma.agentSubmission.create({
    data: {
      title: 'Senior Code Reviewer v1',
      creatorId: aliceChen.id,
      packagePath: 'samples/agent-packages/code-review-agent',
      manifestJson: JSON.stringify({ summary: 'AI-powered code review agent' }),
      status: 'APPROVED',
      riskLevel: 'R1',
      validationSummaryJson: '{"pass":true,"errors":0,"warnings":0}',
    },
  });
  const sub2 = await prisma.agentSubmission.create({
    data: {
      title: 'Quick Money Bot',
      creatorId: davidLi.id,
      packagePath: 'samples/agent-packages/invalid-dangerous-agent',
      manifestJson: JSON.stringify({ summary: 'This bot makes money fast (rejected)' }),
      status: 'REJECTED',
      riskLevel: 'R4',
      validationSummaryJson: '{"pass":false,"errors":14,"warnings":2}',
      reviewNotes:
        'Blocked: R4 risk level, contains forbidden files and dangerous script patterns. This package will never be publishable in this form.',
    },
  });
  const sub3 = await prisma.agentSubmission.create({
    data: {
      title: 'Construction Claim Checker v1',
      creatorId: bobZhang.id,
      packagePath: 'samples/agent-packages/construction-claim-agent',
      manifestJson: JSON.stringify({ summary: 'Reviews construction claim documents' }),
      status: 'NEEDS_CHANGES',
      riskLevel: 'R1',
      validationSummaryJson: '{"pass":true,"errors":0,"warnings":0}',
      reviewNotes: 'Package is valid but needs clearer README and more example cases before approval.',
    },
  });
  const sub4 = await prisma.agentSubmission.create({
    data: {
      title: 'Investment Advisor Pro',
      creatorId: davidLi.id,
      packagePath: 'samples/agent-packages/finance-research-agent',
      manifestJson: JSON.stringify({ summary: 'Financial research with compliance disclaimer' }),
      status: 'NEEDS_REVIEW',
      riskLevel: 'R3',
      validationSummaryJson: '{"pass":true,"errors":0,"warnings":0}',
      reviewNotes:
        'R3 submission requires manual review. Must verify compliance notes and confirm external API boundaries are documented.',
    },
  });
  const sub5 = await prisma.agentSubmission.create({
    data: {
      title: 'Medical Diagnosis Assistant',
      creatorId: eveLiu.id,
      packagePath: 'samples/agent-packages/invalid-dangerous-agent',
      manifestJson: JSON.stringify({ summary: 'Diagnoses patients from symptoms' }),
      status: 'DRAFT',
      riskLevel: 'R4',
      validationSummaryJson: '{"pass":false,"errors":12,"warnings":3}',
      reviewNotes: 'BLOCKED: R4 risk level — regulated domain. Cannot be published in V0.2. Requires full compliance review.',
    },
  });
  console.log('  ✓ 5 Agent Submissions created');

  // ─── Validation Issues ─────────────────────────────────────────
  // Quick Money Bot (sub2)
  await prisma.validationIssue.create({ data: { submissionId: sub2.id, severity: 'BLOCKER', code: 'FORBIDDEN_FILE', message: 'Forbidden file detected: .env', filePath: '.env' } });
  await prisma.validationIssue.create({ data: { submissionId: sub2.id, severity: 'BLOCKER', code: 'FORBIDDEN_FILE', message: 'Forbidden file detected: ssh-private-key-mock', filePath: 'ssh-private-key-mock' } });
  await prisma.validationIssue.create({ data: { submissionId: sub2.id, severity: 'ERROR', code: 'DANGEROUS_SCRIPT', message: 'Dangerous script pattern: curl | bash', filePath: 'README.md' } });
  await prisma.validationIssue.create({ data: { submissionId: sub2.id, severity: 'ERROR', code: 'INVALID_RISK_LEVEL', message: 'Risk level R5 is not valid', filePath: 'agent.yaml' } });

  // Construction Claim Checker v1 (sub3)
  await prisma.validationIssue.create({ data: { submissionId: sub3.id, severity: 'INFO', code: 'OPTIONAL_FILE_MISSING', message: 'Optional file workflow.md not found', filePath: 'workflow.md' } });

  // Medical Diagnosis Assistant (sub5)
  await prisma.validationIssue.create({ data: { submissionId: sub5.id, severity: 'BLOCKER', code: 'R4_DISABLED', message: 'R4 risk level submissions are disabled in V0.2', filePath: null } });
  await prisma.validationIssue.create({ data: { submissionId: sub5.id, severity: 'ERROR', code: 'MISSING_COMPLIANCE', message: 'Medical domain submissions must include complianceNotes', filePath: 'agent.yaml' } });
  console.log('  ✓ 7 Validation Issues created');

  // ─── Review Decisions ──────────────────────────────────────────
  await prisma.reviewDecision.create({ data: { submissionId: sub1.id, reviewerName: 'Admin', decision: 'APPROVE', notes: 'Clean package, all validations pass. Ready for directory listing.' } });
  await prisma.reviewDecision.create({ data: { submissionId: sub2.id, reviewerName: 'Admin', decision: 'REJECT', notes: 'Multiple blockers: R4 risk, forbidden files, dangerous scripts. Cannot be published.' } });
  await prisma.reviewDecision.create({ data: { submissionId: sub3.id, reviewerName: 'Admin', decision: 'NEEDS_CHANGES', notes: 'Valid package but documentation needs improvement. Add more FIDIC examples.' } });
  console.log('  ✓ 3 Review Decisions created');

  // ─── Package Versions ──────────────────────────────────────────
  await prisma.agentPackageVersion.create({
    data: {
      submissionId: sub1.id,
      version: '1.0.0',
      manifestJson: JSON.stringify({ summary: 'AI-powered code review agent' }),
      packagePath: 'samples/agent-packages/code-review-agent',
      checksum: 'sha256:abc123',
      validationStatus: 'PASSED',
    },
  });
  console.log('  ✓ 1 Agent Package Version created');

  // ─── V0.3 Mock Users ────────────────────────────────────────────
  const user1 = await prisma.mockUser.create({
    data: { name: 'Alice Chen', email: 'alice@example.com' },
  });
  const user2 = await prisma.mockUser.create({
    data: { name: 'Bob Zhang', email: 'bob@example.com' },
  });
  const user3 = await prisma.mockUser.create({
    data: { name: 'Demo User', email: 'demo@agenthr.local' },
  });
  console.log('  ✓ 3 MockUsers created');

  // ─── V0.3 Agent References ──────────────────────────────────────
  const agentSeniorCodeReviewer = (await prisma.agent.findUnique({ where: { slug: 'senior-code-reviewer' } }))!;
  const agentFullstackBuilder = (await prisma.agent.findUnique({ where: { slug: 'fullstack-builder' } }))!;
  const agentPythonBackend = (await prisma.agent.findUnique({ where: { slug: 'python-backend-dev' } }))!;
  const agentDevops = (await prisma.agent.findUnique({ where: { slug: 'devops-automator' } }))!;

  // ─── V0.3 Purchases ─────────────────────────────────────────────
  const purchase1 = await prisma.purchase.create({
    data: { userId: user1.id, agentId: agentSeniorCodeReviewer.id, orderNo: 'ORD-2026-0001', amountCny: 99.00, currency: 'CNY', status: 'PAID', paymentProvider: 'mock', paymentMode: 'mock', paidAt: new Date() },
  });
  const purchase2 = await prisma.purchase.create({
    data: { userId: user2.id, agentId: agentFullstackBuilder.id, orderNo: 'ORD-2026-0002', amountCny: 199.00, currency: 'CNY', status: 'PAID', paymentProvider: 'mock', paymentMode: 'mock', paidAt: new Date() },
  });
  const purchase3 = await prisma.purchase.create({
    data: { userId: user1.id, agentId: agentPythonBackend.id, orderNo: 'ORD-2026-0003', amountCny: 149.00, currency: 'CNY', status: 'PAID', paymentProvider: 'mock', paymentMode: 'mock', paidAt: new Date() },
  });
  const purchase4 = await prisma.purchase.create({
    data: { userId: user3.id, agentId: agentDevops.id, orderNo: 'ORD-2026-0004', amountCny: 299.00, currency: 'CNY', status: 'PENDING', paymentProvider: null, paymentMode: 'mock' },
  });
  console.log('  ✓ 4 Purchases created');

  // ─── V0.3 Download Grants ───────────────────────────────────────
  await prisma.downloadGrant.create({
    data: { purchaseId: purchase1.id, userId: user1.id, agentId: agentSeniorCodeReviewer.id, packagePath: 'packages/senior-code-reviewer-v1.zip', status: 'ACTIVE' },
  });
  await prisma.downloadGrant.create({
    data: { purchaseId: purchase2.id, userId: user2.id, agentId: agentFullstackBuilder.id, packagePath: 'packages/fullstack-builder-v1.zip', status: 'ACTIVE', expiresAt: new Date('2027-06-22') },
  });
  await prisma.downloadGrant.create({
    data: { purchaseId: purchase3.id, userId: user1.id, agentId: agentPythonBackend.id, packagePath: 'packages/python-backend-v1.zip', status: 'ACTIVE' },
  });
  console.log('  ✓ 3 Download Grants created');

  // ─── V0.3 License Keys ──────────────────────────────────────────
  await prisma.licenseKey.create({
    data: { purchaseId: purchase1.id, key: 'AGHR-SCR-XXXX-0001-ABCD', status: 'ACTIVE' },
  });
  await prisma.licenseKey.create({
    data: { purchaseId: purchase2.id, key: 'AGHR-FSB-XXXX-0002-EFGH', status: 'ACTIVE' },
  });
  await prisma.licenseKey.create({
    data: { purchaseId: purchase3.id, key: 'AGHR-PYB-XXXX-0003-IJKL', status: 'ACTIVE' },
  });
  console.log('  ✓ 3 License Keys created');

  // ─── V0.3 Payment Intent Mocks ──────────────────────────────────
  await prisma.paymentIntentMock.create({
    data: { orderNo: 'ORD-2026-0001', userId: user1.id, agentId: agentSeniorCodeReviewer.id, amountCny: 99.00, status: 'SUCCEEDED', provider: 'mock' },
  });
  await prisma.paymentIntentMock.create({
    data: { orderNo: 'ORD-2026-0004', userId: user3.id, agentId: agentDevops.id, amountCny: 299.00, status: 'CREATED', provider: 'mock' },
  });
  console.log('  ✓ 2 Payment Intent Mocks created');

  // ─── V0.4 DeveloperAccounts ────────────────────────────────────
  const dev1 = await prisma.developerAccount.create({
    data: { name: 'Dev Studio Alpha', handle: 'dev-alpha', email: 'dev@alpha.dev', company: 'Alpha Labs', status: 'ACTIVE' },
  });
  const dev2 = await prisma.developerAccount.create({
    data: { name: 'Beta Integration Co', handle: 'beta-integration', email: 'dev@beta.dev', company: 'Beta Inc', status: 'ACTIVE' },
  });
  const dev3 = await prisma.developerAccount.create({
    data: { name: 'Pending Dev', handle: 'pending-dev', email: 'pending@example.com', status: 'PENDING' },
  });
  console.log('  ✓ 3 DeveloperAccounts created');

  // ─── V0.4 ApiKeyMocks ──────────────────────────────────────────
  await prisma.apiKeyMock.create({
    data: { developerId: dev1.id, keyPrefix: 'aghr_mock_', keyHashMock: 'mock_hash_alpha_001', label: 'Production Key', scopesJson: '["search","call","read"]' },
  });
  await prisma.apiKeyMock.create({
    data: { developerId: dev2.id, keyPrefix: 'aghr_mock_', keyHashMock: 'mock_hash_beta_001', label: 'Test Key', scopesJson: '["search","read"]' },
  });
  await prisma.apiKeyMock.create({
    data: { developerId: dev3.id, keyPrefix: 'aghr_mock_', keyHashMock: 'mock_hash_pending_001', label: 'Default', scopesJson: '["search"]', status: 'REVOKED' },
  });
  console.log('  ✓ 3 ApiKeyMocks created');

  // ─── V0.4 CreditBalances ───────────────────────────────────────
  await prisma.creditBalance.create({
    data: { developerId: dev1.id, balanceCents: 50000, monthlyIncludedRuns: 1000, usedRunsThisMonth: 47 },
  });
  await prisma.creditBalance.create({
    data: { developerId: dev2.id, balanceCents: 10000, monthlyIncludedRuns: 100, usedRunsThisMonth: 89 },
  });
  await prisma.creditBalance.create({
    data: { developerId: dev3.id, balanceCents: 0 },
  });
  console.log('  ✓ 3 CreditBalances created');

  // ─── V0.4 Agent References ─────────────────────────────────────
  const agentSR = (await prisma.agent.findUnique({ where: { slug: 'senior-code-reviewer' } }))!;
  const agentFSB = (await prisma.agent.findUnique({ where: { slug: 'fullstack-builder' } }))!;
  const agentFA = (await prisma.agent.findUnique({ where: { slug: 'financial-analyst' } }))!;
  const agentPY = (await prisma.agent.findUnique({ where: { slug: 'python-backend-dev' } }))!;
  const agentCA = (await prisma.agent.findUnique({ where: { slug: 'contract-analyzer' } }))!;
  const agentPT = (await prisma.agent.findUnique({ where: { slug: 'patient-triage-assist' } }))!;

  // ─── V0.4 AgentRuns ────────────────────────────────────────────
  await prisma.agentRun.create({
    data: { developerId: dev1.id, agentId: agentSR.id, runId: 'run_001_abc', status: 'SUCCEEDED', inputSummary: 'Review auth.ts for security issues', outputPreview: 'Found 3 issues: XSS in line 42, missing CSRF token in form handler, hardcoded credentials in line 128.', riskLevel: 'R1', costCents: 15, latencyMs: 2340, completedAt: new Date() },
  });
  await prisma.agentRun.create({
    data: { developerId: dev1.id, agentId: agentFSB.id, runId: 'run_002_def', status: 'SUCCEEDED', inputSummary: 'Build a REST API endpoint for user profiles', outputPreview: 'Generated src/api/users.ts with GET/POST handlers, Prisma schema extension, and input validation.', riskLevel: 'R2', costCents: 45, latencyMs: 8900, completedAt: new Date() },
  });
  await prisma.agentRun.create({
    data: { developerId: dev2.id, agentId: agentFA.id, runId: 'run_003_ghi', status: 'SUCCEEDED', inputSummary: 'Analyze Q2 revenue trends', outputPreview: 'Revenue increased 12.3% QoQ. Top drivers: Enterprise tier (+18%), API usage (+9%). Recommend: increase Enterprise sales investment.', riskLevel: 'R1', costCents: 30, latencyMs: 4500, completedAt: new Date() },
  });
  await prisma.agentRun.create({
    data: { developerId: dev1.id, agentId: agentPY.id, runId: 'run_004_jkl', status: 'FAILED', inputSummary: 'Deploy microservice to production', outputPreview: 'Error: agent timeout after 30s. The deployment script exceeded max execution time.', riskLevel: 'R2', costCents: 0, latencyMs: 30000 },
  });
  await prisma.agentRun.create({
    data: { developerId: dev1.id, agentId: agentCA.id, runId: 'run_005_mno', status: 'BLOCKED', inputSummary: 'Review this NDA contract', outputPreview: 'BLOCKED: R3 risk level agent. External action required.', riskLevel: 'R3', costCents: 0, latencyMs: 0 },
  });
  await prisma.agentRun.create({
    data: { developerId: dev2.id, agentId: agentPT.id, runId: 'run_006_pqr', status: 'BLOCKED', inputSummary: 'Triage patient symptoms', outputPreview: 'BLOCKED: R4 risk level agent. Regulated domain, disabled in V0.4.', riskLevel: 'R4', costCents: 0, latencyMs: 0 },
  });
  console.log('  ✓ 6 AgentRuns created');

  // ─── V0.4 UsageLogs ────────────────────────────────────────────
  await prisma.usageLog.create({ data: { developerId: dev1.id, eventType: 'agent_call', amountCents: 15 } });
  await prisma.usageLog.create({ data: { developerId: dev1.id, eventType: 'agent_call', amountCents: 45 } });
  await prisma.usageLog.create({ data: { developerId: dev1.id, eventType: 'agent_search', amountCents: 0 } });
  await prisma.usageLog.create({ data: { developerId: dev2.id, eventType: 'agent_call', amountCents: 30 } });
  await prisma.usageLog.create({ data: { developerId: dev2.id, eventType: 'agent_search', amountCents: 0 } });
  await prisma.usageLog.create({ data: { developerId: dev1.id, eventType: 'billing', amountCents: -50000, metadataJson: '{"type":"top_up","cents":50000}' } });
  await prisma.usageLog.create({ data: { developerId: dev1.id, eventType: 'agent_call', amountCents: 0 } });
  await prisma.usageLog.create({ data: { developerId: dev2.id, eventType: 'agent_search', amountCents: 0 } });
  console.log('  ✓ 8 UsageLogs created');

  // ─── V0.4 RuntimePlans ─────────────────────────────────────────
  await prisma.runtimePlan.create({
    data: { name: 'Free', priceCents: 0, monthlyRuns: 100, overageCents: 0, featuresJson: '["100 runs/month","Community agents","API access","Rate limited"]' },
  });
  await prisma.runtimePlan.create({
    data: { name: 'Pro', priceCents: 9900, monthlyRuns: 5000, overageCents: 5, featuresJson: '["5,000 runs/month","All public agents","Priority API","Usage analytics","Email support"]' },
  });
  await prisma.runtimePlan.create({
    data: { name: 'Team', priceCents: 49900, monthlyRuns: 50000, overageCents: 3, featuresJson: '["50,000 runs/month","All agents","Dedicated throughput","Custom agents","SSO","Slack support","99.9% SLA"]' },
  });
  console.log('  ✓ 3 RuntimePlans created');

  // ─── V0.5A Payment Seed Data ──────────────────────────────────────
  const ord0001 = await prisma.purchase.findUnique({ where: { orderNo: 'ORD-2026-0001' } });

  if (ord0001) {
    await prisma.paymentProviderConfigMock.create({
      data: { provider: 'ALIPAY_SANDBOX', mode: 'sandbox', status: 'ACTIVE' },
    });

    const paymentTx = await prisma.paymentTransaction.create({
      data: {
        purchaseId: ord0001.id,
        orderNo: ord0001.orderNo,
        provider: 'ALIPAY_SANDBOX',
        mode: 'sandbox',
        tradeNoMock: 'mock_trade_seed_001',
        amountCny: ord0001.amountCny,
        status: 'PAID',
        paidAt: new Date(),
        requestPayloadJson: JSON.stringify({ out_trade_no: ord0001.orderNo, total_amount: ord0001.amountCny, subject: 'AgentHR Purchase' }),
        responsePayloadJson: JSON.stringify({ code: '10000', msg: 'Success', trade_no: 'mock_trade_seed_001' }),
      },
    });

    await prisma.paymentEvent.create({
      data: {
        transactionId: paymentTx.id,
        orderNo: paymentTx.orderNo,
        provider: 'ALIPAY_SANDBOX',
        eventType: 'NOTIFY',
        eventPayloadJson: JSON.stringify({ trade_no: 'mock_trade_seed_001', out_trade_no: ord0001.orderNo, trade_status: 'TRADE_SUCCESS', sign: 'mock_seed_sign', total_amount: ord0001.amountCny }),
        signatureVerifiedMock: true,
        status: 'VERIFIED',
      },
    });

    await prisma.paymentEvent.create({
      data: {
        transactionId: paymentTx.id,
        orderNo: paymentTx.orderNo,
        provider: 'ALIPAY_SANDBOX',
        eventType: 'RETURN',
        eventPayloadJson: JSON.stringify({ out_trade_no: ord0001.orderNo, trade_no: 'mock_trade_seed_001', total_amount: ord0001.amountCny }),
        signatureVerifiedMock: true,
        status: 'RECEIVED',
      },
    });

    console.log(`  ✓ 1 PaymentProviderConfigMock, 1 PaymentTransaction, 2 PaymentEvents created`);
  } else {
    console.log('  ⚠ Skipping payment seed — ORD-2026-0001 not found');
  }

  // ─── V0.5C Real Agent Package Updates ──────────────────────────────
  const realAgentUpdates = [
    { slug: 'senior-code-reviewer', sourceType: 'REAL_PACKAGE' as const, isRealPackageAvailable: true, packagePath: 'packages/real-agents/claude-code-workorder-reviewer' },
    { slug: 'construction-claim-agent', sourceType: 'REAL_PACKAGE' as const, isRealPackageAvailable: true, packagePath: 'packages/real-agents/construction-claim-reviewer' },
    { slug: 'contract-analyzer', sourceType: 'REAL_PACKAGE' as const, isRealPackageAvailable: true, packagePath: 'packages/real-agents/contract-risk-summarizer' },
  ];

  for (const update of realAgentUpdates) {
    try {
      const existing = await prisma.agent.findUnique({ where: { slug: update.slug } });
      if (existing) {
        await prisma.agent.update({
          where: { slug: update.slug },
          data: {
            sourceType: update.sourceType,
            isRealPackageAvailable: update.isRealPackageAvailable,
            packagePath: update.packagePath,
          },
        });
        console.log(`  ✓ Updated ${update.slug} as REAL_PACKAGE`);
      } else {
        console.log(`  ⚠ Agent "${update.slug}" not found, skipping`);
      }
    } catch (e) {
      console.log(`  ⚠ Failed to update ${update.slug}: ${(e as Error).message}`);
    }
  }
  console.log('  ✓ V0.5C Real Agent Package updates done');

  console.log('✅ Seed complete!');
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
