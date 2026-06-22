import Link from 'next/link';
import { notFound } from 'next/navigation';

interface Doc {
  title: string;
  lastUpdated: string;
  content: string;
}

const DOCS: Record<string, Doc> = {
  'package-spec': {
    title: 'Agent Package 规范 V0.2',
    lastUpdated: '2026-06-22',
    content: `
      <section>
        <h2>概述</h2>
        <p>Agent Package V0.2 定义了 AI Agent 的标准化打包格式。基于 <code>agent.yaml</code> 清单驱动的声明式规范，确保 Agent 在目录中具有统一的结构、可校验的元数据和安全边界。详见 <code>docs/AGENT_PACKAGE_V0_2.md</code>。</p>
      </section>

      <section>
        <h2>包结构</h2>
        <ul>
          <li><strong>agent.yaml</strong> (必填) — 机器可读清单</li>
          <li><strong>README.md</strong> (必填) — 人类可读说明</li>
          <li><strong>system_prompt.md</strong> (必填) — 核心行为定义</li>
          <li><strong>risk_card.md</strong> (必填) — 风险评估卡</li>
          <li><strong>workflow.md</strong> — 标准工作流</li>
          <li><strong>install.md</strong> — 安装说明</li>
          <li><strong>license.md</strong> — 许可证</li>
          <li><strong>examples/</strong> — 输入/输出样例</li>
          <li><strong>evals/</strong> — 评估用例</li>
          <li><strong>knowledge/</strong> — 领域知识</li>
        </ul>
      </section>

      <section>
        <h2>agent.yaml 必填字段</h2>
        <table>
          <thead>
            <tr><th>字段</th><th>类型</th><th>必填</th><th>说明</th></tr>
          </thead>
          <tbody>
            <tr><td>name</td><td>string</td><td>是</td><td>Agent 唯一标识符，格式：<code>@agenthr/agent-name</code></td></tr>
            <tr><td>version</td><td>string</td><td>是</td><td>语义化版本号，遵循 semver 规范</td></tr>
            <tr><td>description</td><td>string</td><td>是</td><td>简短描述，一句话说明 Agent 用途</td></tr>
            <tr><td>author</td><td>string</td><td>是</td><td>作者或组织名称</td></tr>
            <tr><td>role</td><td>string</td><td>是</td><td>岗位分类 slug，对应目录中的角色</td></tr>
            <tr><td>industry</td><td>string</td><td>是</td><td>行业分类 slug，对应目录中的行业</td></tr>
            <tr><td>riskLevel</td><td>string</td><td>是</td><td>风险等级 R0-R4，决定权限和行为约束</td></tr>
            <tr><td>tools</td><td>string[]</td><td>否</td><td>依赖的工具平台列表</td></tr>
          </tbody>
        </table>
      </section>

      <section>
        <h2>SKILL.md 规范</h2>
        <p>SKILL.md 是 Agent 的核心行为定义文件，采用 Markdown 格式，包含以下章节：</p>
        <ul>
          <li><strong>角色定义</strong> — Agent 的身份和角色说明</li>
          <li><strong>核心能力</strong> — 列举 Agent 具备的核心能力，每条能力包含触发条件和执行逻辑</li>
          <li><strong>约束条件</strong> — Agent 的行为限制和边界说明</li>
          <li><strong>工具调用</strong> — 可调用的工具及其参数说明（针对 R1-R4 Agent）</li>
          <li><strong>输出格式</strong> — Agent 响应的结构和格式要求</li>
        </ul>
      </section>

      <section>
        <h2>版本管理</h2>
        <p>Agent 包使用语义化版本控制（semver）：</p>
        <ul>
          <li><strong>MAJOR</strong> — 不兼容的 API/行为变更</li>
          <li><strong>MINOR</strong> — 向后兼容的功能新增</li>
          <li><strong>PATCH</strong> — 向后兼容的缺陷修复</li>
        </ul>
        <p>AgentHR 目录将自动识别并展示最新版本，历史版本保留在发布记录中。</p>
      </section>

      <section>
        <h2>发布流程</h2>
        <p>Agent 包的发布流程包括以下步骤：</p>
        <ol>
          <li>按照规范创建 Agent 包目录结构</li>
          <li>填写 package.json 元数据</li>
          <li>编写 SKILL.md 行为定义</li>
          <li>编写 README.md 文档</li>
          <li>添加示例和测试</li>
          <li>提交至 AgentHR 目录仓库</li>
          <li>系统自动验证包结构</li>
          <li>审核通过后上架目录</li>
        </ol>
      </section>
    `,
  },
  'risk-levels': {
    title: '风险等级体系',
    lastUpdated: '2026-06-22',
    content: `
      <section>
        <h2>概述</h2>
        <p>AgentHR 采用五级风险等级体系（R0-R4）对 AI Agent 进行权限和行为约束分类。每个 Agent 模板必须明确标注其风险等级，用户在浏览和选用时可以根据风险等级做出合理决策。</p>
        <p>风险等级的评估基于 Agent 的<strong>能力边界</strong>和<strong>潜在影响范围</strong>，而非其所在行业或用途。</p>
      </section>

      <section>
        <h2>R0 — Prompt Only（仅提示词）</h2>
        <div class="risk-card r0">
          <span class="risk-badge">R0</span>
          <span class="risk-desc">最低风险</span>
        </div>
        <p><strong>定义：</strong>Agent 仅通过提示词工程实现，不具备任何工具调用能力，无外部访问，无副作用。</p>
        <p><strong>特征：</strong></p>
        <ul>
          <li>纯文本对话，不调用任何 API 或工具</li>
          <li>不读取或写入文件系统</li>
          <li>不访问网络或外部服务</li>
          <li>输出基于模型已有知识</li>
        </ul>
        <p><strong>示例：</strong>文案助手、翻译助手、头脑风暴伙伴</p>
        <p><strong>MVP 状态：</strong>可用</p>
      </section>

      <section>
        <h2>R1 — Read-only（只读访问）</h2>
        <div class="risk-card r1">
          <span class="risk-badge">R1</span>
          <span class="risk-desc">低风险</span>
        </div>
        <p><strong>定义：</strong>Agent 可以读取文件、API、数据库等外部数据，但不能写入或修改任何内容。</p>
        <p><strong>特征：</strong></p>
        <ul>
          <li>可读取本地文件系统中的文件</li>
          <li>可调用只读 API 获取数据</li>
          <li>可查询数据库（SELECT 权限）</li>
          <li>不产生任何写操作</li>
        </ul>
        <p><strong>示例：</strong>文档摘要助手、数据查询顾问</p>
        <p><strong>MVP 状态：</strong>可用</p>
      </section>

      <section>
        <h2>R2 — Workspace Write（工作区写入）</h2>
        <div class="risk-card r2">
          <span class="risk-badge">R2</span>
          <span class="risk-desc">中等风险</span>
        </div>
        <p><strong>定义：</strong>Agent 可以在隔离工作区内创建和修改文件、运行代码。操作范围仅限于工作区内部。</p>
        <p><strong>特征：</strong></p>
        <ul>
          <li>可在隔离目录中创建、编辑、删除文件</li>
          <li>可运行代码（需限制执行环境）</li>
          <li>不可访问工作区之外的系统资源</li>
          <li>所有操作可审计和回滚</li>
        </ul>
        <p><strong>示例：</strong>代码生成助手、报告自动化工具</p>
        <p><strong>MVP 状态：</strong>可用</p>
      </section>

      <section>
        <h2>R3 — External Action（外部操作）</h2>
        <div class="risk-card r3">
          <span class="risk-badge">R3</span>
          <span class="risk-desc">高风险</span>
        </div>
        <p><strong>定义：</strong>Agent 可以调用外部 API、发送消息、操作第三方系统。需要显式授权和审计追踪。</p>
        <p><strong>特征：</strong></p>
        <ul>
          <li>可调用外部 REST/GraphQL API</li>
          <li>可发送邮件、即时消息、通知</li>
          <li>可操作第三方服务平台</li>
          <li>需要用户显式授权每次操作</li>
          <li>所有操作记录审计日志</li>
        </ul>
        <p><strong>示例：</strong>消息推送助手、工单自动处理系统</p>
        <p><strong>MVP 状态：</strong>Coming Soon（仅参考展示）</p>
      </section>

      <section>
        <h2>R4 — Regulated / High Risk（受监管/高风险）</h2>
        <div class="risk-card r4">
          <span class="risk-badge">R4</span>
          <span class="risk-desc">最高风险</span>
        </div>
        <p><strong>定义：</strong>Agent 涉及金融交易、医疗诊断、法律结论、自动驾驶等受严格监管的领域。</p>
        <p><strong>特征：</strong></p>
        <ul>
          <li>涉及资金交易或价值转移</li>
          <li>提供医疗诊断或治疗建议</li>
          <li>出具法律意见或合同结论</li>
          <li>控制物理设备或交通工具</li>
          <li>需要合规审查专业人员监督</li>
        </ul>
        <p><strong>示例：</strong>自动化交易系统、辅助诊断系统</p>
        <p><strong>MVP 状态：</strong>Coming Soon（仅参考展示）</p>
      </section>

      <section>
        <h2>风险等级对照表</h2>
        <table>
          <thead>
            <tr><th>等级</th><th>名称</th><th>文件访问</th><th>代码执行</th><th>外部 API</th><th>金融/医疗</th><th>审核要求</th></tr>
          </thead>
          <tbody>
            <tr><td>R0</td><td>Prompt Only</td><td>无</td><td>无</td><td>无</td><td>无</td><td>无</td></tr>
            <tr><td>R1</td><td>Read-only</td><td>只读</td><td>无</td><td>只读</td><td>无</td><td>无</td></tr>
            <tr><td>R2</td><td>Workspace Write</td><td>工作区写入</td><td>是</td><td>只读</td><td>无</td><td>基本审核</td></tr>
            <tr><td>R3</td><td>External Action</td><td>工作区写入</td><td>是</td><td>读写</td><td>无</td><td>授权+审计</td></tr>
            <tr><td>R4</td><td>Regulated</td><td>工作区写入</td><td>是</td><td>受控</td><td>可涉及</td><td>合规+专业监督</td></tr>
          </tbody>
        </table>
      </section>
    `,
  },
  'mvp-boundary': {
    title: 'MVP 边界说明',
    lastUpdated: '2026-06-22',
    content: `
      <section>
        <h2>版本标识</h2>
        <p>当前系统版本为 <strong>V0.1 Directory MVP</strong>，定位为 AI Agent 目录浏览和筛选的最小可行产品。本文件说明当前版本的能力范围和明确不涵盖的功能。</p>
      </section>

      <section>
        <h2>已纳入范围（In Scope）</h2>
        <p>V0.1 版本提供以下功能：</p>
        <ul>
          <li><strong>可浏览的 Agent 目录</strong> — 按角色、行业、工具、风险等级浏览 Agent 模板</li>
          <li><strong>按角色筛选</strong> — 按岗位分类过滤 Agent</li>
          <li><strong>按行业筛选</strong> — 按行业分类过滤 Agent</li>
          <li><strong>按工具筛选</strong> — 按使用的工具平台过滤 Agent</li>
          <li><strong>按风险等级筛选</strong> — 按 R0-R4 风险等级过滤 Agent</li>
          <li><strong>Agent 详情页面</strong> — 查看单个 Agent 的完整信息</li>
          <li><strong>文档页面</strong> — 封装规范、风险等级、MVP 边界说明</li>
          <li><strong>Mock 管理后台</strong> — 只读的 Admin 页面，展示所有 Agent 的表格视图</li>
        </ul>
      </section>

      <section>
        <h2>明确不涵盖（Out of Scope）</h2>
        <p>以下功能 <strong>不在 V0.1 MVP</strong> 范围内：</p>
        <ul>
          <li><strong>真实支付</strong> — 不接入任何支付系统，所有 Agent 标注为 Free 或 Coming Soon</li>
          <li><strong>用户上传</strong> — 不支持用户上传自定义 Agent</li>
          <li><strong>真实 Agent 执行</strong> — 不提供 Agent 运行时环境，仅展示模板信息</li>
          <li><strong>API Key 托管</strong> — 不存储或管理任何第三方 API 密钥</li>
          <li><strong>金融自动交易</strong> — 不接入真实金融市场</li>
          <li><strong>医疗诊断</strong> — 不提供真实医疗建议或诊断</li>
          <li><strong>法律结论</strong> — 不出具真实法律意见或合同</li>
          <li><strong>真实邮件/短信/飞书发送</strong> — 不接入真实消息推送</li>
          <li><strong>真实 Agent CRUD</strong> — 不支持创建、编辑、删除 Agent（Admin 页为只读）</li>
        </ul>
      </section>

      <section>
        <h2>数据说明</h2>
        <ul>
          <li>所有 Agent 数据为 <strong>mock 种子数据</strong>，仅供技术评估和原型展示</li>
          <li>R3/R4 风险等级 Agent 标注为 Coming Soon，仅作为参考展示</li>
          <li>金融、医疗、法律行业页面包含合规提示横幅</li>
          <li>不收集用户个人信息或使用数据</li>
        </ul>
      </section>

      <section>
        <h2>后续版本规划（参考）</h2>
        <p>以下功能可能在后续版本中逐步引入：</p>
        <ul>
          <li>V0.2 — Agent 搜索、标签系统、用户反馈</li>
          <li>V0.3 — Agent 评分、收藏功能、使用统计</li>
          <li>V0.4 — 用户注册、自定义收藏夹</li>
          <li>V0.5 — Agent 提交/审核流程、版本管理</li>
          <li>V1.0 — 社区版发布，开放 Agent 贡献</li>
        </ul>
        <p>以上规划仅供参考，具体内容和时间视项目进展而定。</p>
      </section>
    `,
  },
};

export function generateStaticParams() {
  return Object.keys(DOCS).map((slug) => ({ slug }));
}

export default function DocPage({ params }: { params: { slug: string } }) {
  const doc = DOCS[params.slug];

  if (!doc) {
    notFound();
  }

  return (
    <div className="max-w-3xl mx-auto">
      <Link
        href="/"
        className="inline-flex items-center text-sm text-slate-300 hover:text-slate-300 mb-8 transition-colors"
      >
        <svg className="w-4 h-4 mr-1" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" d="M10.5 19.5L3 12m0 0l7.5-7.5M3 12h18" />
        </svg>
        返回首页
      </Link>

      <article className="reveal-section card p-8 md:p-10">
        <header className="mb-8 pb-6 border-b border-slate-700/40">
          <h1 className="text-3xl font-bold bg-gradient-to-r from-brand-400 to-brand-300 bg-clip-text text-transparent mb-2">
            {doc.title}
          </h1>
          <p className="text-sm text-slate-300">最后更新：{doc.lastUpdated}</p>
        </header>

        <div
          className="doc-content"
          dangerouslySetInnerHTML={{ __html: doc.content }}
        />
      </article>

      <div className="mt-8 pt-6 border-t border-slate-700/40">
        <Link
          href="/"
          className="inline-flex items-center text-sm text-brand-400 hover:text-brand-300 font-medium transition-colors"
        >
          <svg className="w-4 h-4 mr-1" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" d="M10.5 19.5L3 12m0 0l7.5-7.5M3 12h18" />
          </svg>
          返回首页
        </Link>
      </div>
    </div>
  );
}
