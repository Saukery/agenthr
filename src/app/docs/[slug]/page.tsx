import Link from 'next/link';
import { notFound } from 'next/navigation';

interface Doc {
  title: string;
  lastUpdated: string;
  content: string;
}

const DOCS: Record<string, Doc> = {
  'what-is-agenthr': {
    title: '什么是 AgentHR',
    lastUpdated: '2026-06-27',
    content: `
      <section>
        <h2>概述</h2>
        <p><strong>AgentHR</strong> 是一个 AI 数字员工人才库（AI Agent Directory & Marketplace），让企业和开发者可以浏览、搜索、评估和集成 AI Agent 模板。</p>
        <p>它不是传统的 SaaS 工具，而是一个<strong> AI Agent 目录平台</strong>——你可以在这里找到适合你业务场景的 AI Agent，了解其能力边界、风险等级，并通过标准化 API 进行调用。</p>
      </section>

      <section>
        <h2>核心理念</h2>
        <ul>
          <li><strong>标准化封装</strong> — 每个 Agent 遵循统一的 <a href="/docs/package-spec">Agent Package 规范</a>，确保可校验、可复现、可组合</li>
          <li><strong>风险分级</strong> — 五级 <a href="/docs/risk-levels">风险等级体系</a>（R0-R4），让你清楚知道每个 Agent 的权限边界</li>
          <li><strong>只读优先</strong> — 默认最小权限原则，高风险操作需要显式授权</li>
          <li><strong>开放生态</strong> — 任何人都可以按规范提交 Agent 包，通过审核后上架目录</li>
        </ul>
      </section>

      <section>
        <h2>Pre-Cloud 边界说明</h2>
        <p>当前系统处于 <strong>pre-cloud 阶段</strong>（V0.4.1），以下为明确的能力边界：</p>
        <div class="card-outer border-amber-500/20" style="padding:1rem;margin:1rem 0;">
          <h3 style="color:#fbbf24;margin-bottom:0.5rem;">⚠️ 当前版本不提供</h3>
          <ul>
            <li><strong>真实支付</strong> — 所有 checkout 和支付流程均为 mock 模拟，不接入支付宝/微信支付等真实支付渠道</li>
            <li><strong>真实 LLM 调用</strong> — Agent run 端点返回 mock 数据，不执行真实 LLM 推理</li>
            <li><strong>真实邮件/消息发送</strong> — 不发送任何真实通知、邮件或飞书消息</li>
            <li><strong>API Key 托管</strong> — 不存储或管理任何第三方服务 API 密钥</li>
            <li><strong>生产数据库</strong> — 使用本地 SQLite 数据库，数据为 mock 种子数据</li>
            <li><strong>真实 Agent 执行环境</strong> — 不提供沙箱或容器化的 Agent 运行时</li>
          </ul>
        </div>
        <p>以上功能将在正式 cloud 版本中逐步引入。当前版本适用于技术评估、集成测试和原型验证。</p>
      </section>

      <section>
        <h2>技术架构概览</h2>
        <ul>
          <li><strong>前端</strong> — Next.js 14 App Router + React 18 + TailwindCSS</li>
          <li><strong>数据库</strong> — SQLite（本地）/ PostgreSQL（生产），通过 Prisma ORM 管理</li>
          <li><strong>API</strong> — RESTful API v1，Bearer token 认证，标准 JSON envelope 格式</li>
          <li><strong>部署</strong> — Vercel（推荐），支持 Neon PostgreSQL</li>
        </ul>
        <p>完整的技术细节见 <a href="/docs/mvp-boundary">MVP 边界说明</a>。</p>
      </section>
    `,
  },
  'quickstart': {
    title: '快速开始',
    lastUpdated: '2026-06-27',
    content: `
      <section>
        <h2>5 分钟上手指南</h2>
        <p>本指南将带你快速了解 AgentHR 的核心功能和使用流程。</p>
      </section>

      <section>
        <h2>1. 浏览 Agent 目录</h2>
        <p>访问 <a href="/agents">Agent 目录</a>，你可以通过以下维度筛选 Agent：</p>
        <ul>
          <li><strong>角色</strong> — 按岗位分类（如 Coding、Research & Analysis、Documentation 等）</li>
          <li><strong>行业</strong> — 按行业分类（如 Finance、Healthcare、Manufacturing 等）</li>
          <li><strong>工具</strong> — 按使用的工具平台（如 Cursor、Coze、MCP 等）</li>
          <li><strong>风险等级</strong> — 按 R0-R4 风险等级筛选</li>
        </ul>
        <p>点击任意 Agent 卡片进入详情页，查看其完整能力描述、风险等级和工具链。</p>
      </section>

      <section>
        <h2>2. 搜索 Agent</h2>
        <p>在目录页面使用搜索框输入关键词，支持按名称、描述和标签进行模糊搜索。</p>
        <p>你也可以直接调用搜索 API：</p>
        <pre style="background:rgba(255,255,255,0.04);border:1px solid rgba(255,255,255,0.08);border-radius:8px;padding:1rem;overflow-x:auto;font-size:0.875rem;font-family:monospace;color:#cbd5e1;">GET /api/v1/agents/search?q=data&role=data-analyst&page=1&limit=20</pre>
        <p>详见 <a href="/developers/docs">API 文档</a>。</p>
      </section>

      <section>
        <h2>3. 上传 Agent 包</h2>
        <p>准备好你的 Agent 包后，访问 <a href="/submit/upload">提交页面</a> 上传：</p>
        <ol>
          <li>按照 <a href="/docs/package-spec">Agent Package 规范</a> 准备包文件</li>
          <li>确保包含必填文件：<code>agent.yaml</code>、<code>README.md</code>、<code>system_prompt.md</code>、<code>risk_card.md</code></li>
          <li>上传 zip 包（最大 5 MB）</li>
          <li>系统自动校验包结构和元数据</li>
        </ol>
        <p>详细的提交指南见 <a href="/submit/guide">上传指南</a>。</p>
      </section>

      <section>
        <h2>4. 审核流程</h2>
        <p>Agent 提交后进入审核流程：</p>
        <ol>
          <li><strong>自动校验</strong> — 系统检查包结构、必填字段、风险等级标注</li>
          <li><strong>人工审核</strong> — 审核员检查内容质量、安全性和合规性</li>
          <li><strong>上架/驳回</strong> — 通过后上架目录，驳回时附带修改建议</li>
        </ol>
        <p>审核标准见 <a href="/docs/risk-levels">风险等级体系</a> 中的审核要求。</p>
      </section>

      <section>
        <h2>5. Mock Checkout</h2>
        <p>在 pre-cloud 阶段，checkout 流程为模拟演示：</p>
        <ol>
          <li>在 Agent 详情页点击"获取 Agent"或"购买"按钮</li>
          <li>进入 mock checkout 页面，确认订单信息</li>
          <li>选择支付方式（mock 支付宝沙箱）</li>
          <li>完成模拟支付，获得下载授权</li>
        </ol>
        <p><strong>注意：</strong>当前版本不涉及真实资金交易。所有支付为 mock 模拟。</p>
      </section>

      <section>
        <h2>6. 获取 API Key</h2>
        <p>调用 AgentHR API 需要 API Key：</p>
        <ol>
          <li>访问 <a href="/developers/api-keys">API 密钥页面</a></li>
          <li>复制 Demo Runtime Key：<code style="background:rgba(34,197,94,0.1);color:#4ade80;padding:2px 6px;border-radius:4px;">aghr_mock_demo_key</code></li>
          <li>在请求头中携带：<code>Authorization: Bearer aghr_mock_demo_key</code></li>
        </ol>
        <p>Demo key 始终可用，无需数据库 seed。完整 API 文档见 <a href="/developers/docs">开发者文档</a>。</p>
      </section>

      <section>
        <h2>7. 查看用量</h2>
        <p>访问 <a href="/developers/usage">用量页面</a> 查看 API 调用统计：</p>
        <ul>
          <li>总调用次数、成功/失败次数</li>
          <li>最近调用记录（时间、Agent、状态、费用）</li>
          <li>余额和月度配额</li>
        </ul>
        <p>用量数据在 pre-cloud 阶段为 mock 演示数据。</p>
      </section>

      <section>
        <h2>下一步</h2>
        <ul>
          <li>阅读 <a href="/docs/what-is-agenthr">什么是 AgentHR</a> 了解完整的产品定位</li>
          <li>查看 <a href="/docs/risk-levels">风险等级体系</a> 了解 Agent 安全分级</li>
          <li>参考 <a href="/docs/package-spec">Agent Package 规范</a> 准备你自己的 Agent</li>
        </ul>
      </section>
    `,
  },
  'risk-level-system': {
    title: '风险等级体系 — 审核与阻断',
    lastUpdated: '2026-06-27',
    content: `
      <section>
        <h2>概述</h2>
        <p>AgentHR 采用五级风险等级体系（R0-R4）对所有 AI Agent 进行权限分级和行为约束。本页面重点说明<strong>审核阻断机制</strong>和<strong>包校验安全策略</strong>。</p>
        <p>风险等级的完整定义和对照表见 <a href="/docs/risk-levels">风险等级体系（详情）</a>。</p>
      </section>

      <section>
        <h2>R1-R4 快速参考</h2>
        <table>
          <thead>
            <tr><th>等级</th><th>名称</th><th>权限边界</th><th>典型场景</th></tr>
          </thead>
          <tbody>
            <tr><td><strong>R0</strong></td><td>Prompt Only</td><td>纯文本对话，无工具调用</td><td>文案助手、翻译助手</td></tr>
            <tr><td><strong>R1</strong></td><td>Read-only</td><td>只读文件/API/数据库，无写操作</td><td>文档摘要、数据查询</td></tr>
            <tr><td><strong>R2</strong></td><td>Workspace Write</td><td>隔离工作区内读写和执行代码</td><td>代码生成、报告自动化</td></tr>
            <tr><td><strong>R3</strong></td><td>External Action</td><td>调用外部 API、发送消息，需显式授权</td><td>消息推送、工单处理</td></tr>
            <tr><td><strong>R4</strong></td><td>Regulated</td><td>金融/医疗/法律等受监管领域</td><td>自动交易、辅助诊断</td></tr>
          </tbody>
        </table>
      </section>

      <section>
        <h2>R3/R4 审核阻断</h2>
        <p>在 pre-cloud 阶段（V0.4.1），<strong>R3 和 R4 风险等级的 Agent 不可被调用</strong>。这是有意设计的阻断策略，确保在缺乏完整沙箱环境、审计追踪和合规审查的情况下，高风险操作不会被执行。</p>

        <h3>阻断范围</h3>
        <ul>
          <li><strong>Agent Run API</strong> — POST /api/v1/agents/:slug/runs 对 R3/R4 Agent 返回 <code>403 AGENT_BLOCKED</code></li>
          <li><strong>Agent 详情页</strong> — R3/R4 Agent 显示 <code>callable: false</code> 和阻断原因</li>
          <li><strong>下载授权</strong> — R3/R4 Agent 不可下载</li>
          <li><strong>支付流程</strong> — R3/R4 Agent 不可进入 checkout</li>
        </ul>

        <h3>阻断原因</h3>
        <div class="card-outer border-red-500/20" style="padding:1rem;margin:1rem 0;">
          <ul>
            <li>缺乏完整的<strong>沙箱执行环境</strong>（容器隔离、网络策略、资源限制）</li>
            <li>缺乏<strong>实时审计追踪</strong>（操作日志、变更记录、回滚能力）</li>
            <li>缺乏<strong>合规审查流程</strong>（人工审核、专业监督、责任归属）</li>
            <li>缺乏<strong>用户显式授权机制</strong>（逐次确认、操作预览、撤销能力）</li>
          </ul>
        </div>
        <p>R3/R4 Agent 仍可在目录中浏览和参考，但在上述阻断解除前不可实际调用。</p>
      </section>

      <section>
        <h2>Package Validation — 不执行脚本</h2>
        <p>Agent 包上传后的校验流程严格遵循以下安全策略：</p>

        <h3>✅ 校验内容（静态分析）</h3>
        <ul>
          <li><strong>结构校验</strong> — 检查必填文件是否存在（agent.yaml、README.md、system_prompt.md、risk_card.md）</li>
          <li><strong>元数据校验</strong> — 验证 agent.yaml 中的必填字段、类型和格式</li>
          <li><strong>风险等级校验</strong> — 确认 riskLevel 值在 R0-R4 范围内</li>
          <li><strong>文件大小校验</strong> — 包总大小不超过 5 MB</li>
          <li><strong>文件类型校验</strong> — 仅允许白名单中的文件类型</li>
        </ul>

        <h3>❌ 不执行的操作（安全红线）</h3>
        <div class="card-outer border-red-500/20" style="padding:1rem;margin:1rem 0;">
          <ul>
            <li><strong>不执行包内任何脚本</strong> — 不运行 shell 脚本、Python 脚本、Node.js 脚本或其他可执行代码</li>
            <li><strong>不加载动态库</strong> — 不加载 .so、.dylib、.dll 等动态链接库</li>
            <li><strong>不执行 system_prompt.md 中的指令</strong> — 仅作为文本内容存储和展示</li>
            <li><strong>不解析非标准文件格式</strong> — 仅解析 agent.yaml (YAML)、README.md (Markdown) 等明确声明的格式</li>
            <li><strong>不进行网络请求</strong> — 校验过程不发起任何外部 HTTP/网络调用</li>
          </ul>
        </div>
        <p>这些限制确保 Agent 包上传<strong>不会引入远程代码执行（RCE）风险</strong>。package validation 是纯粹的静态元数据分析，不涉及任何代码执行。</p>
      </section>

      <section>
        <h2>风险等级与 API 行为</h2>
        <table>
          <thead>
            <tr><th>风险等级</th><th>可被搜索</th><th>详情可见</th><th>可被调用</th><th>可下载</th><th>可支付</th></tr>
          </thead>
          <tbody>
            <tr><td>R0</td><td>✅</td><td>✅</td><td>✅</td><td>✅</td><td>✅</td></tr>
            <tr><td>R1</td><td>✅</td><td>✅</td><td>✅</td><td>✅</td><td>✅</td></tr>
            <tr><td>R2</td><td>✅</td><td>✅</td><td>✅</td><td>✅</td><td>✅</td></tr>
            <tr><td>R3</td><td>✅</td><td>✅</td><td>⛔ 403</td><td>⛔</td><td>⛔</td></tr>
            <tr><td>R4</td><td>✅</td><td>✅</td><td>⛔ 403</td><td>⛔</td><td>⛔</td></tr>
          </tbody>
        </table>
      </section>

      <section>
        <h2>未来路线</h2>
        <p>当以下基础设施就绪后，R3/R4 Agent 的调用能力将逐步开放：</p>
        <ol>
          <li>容器化沙箱环境（Docker/gVisor 隔离）</li>
          <li>操作级审计日志系统</li>
          <li>用户逐次授权 UI 组件</li>
          <li>合规审查工作流</li>
          <li>实时监控和异常告警</li>
        </ol>
        <p>请关注 <a href="/docs/mvp-boundary">MVP 边界说明</a> 了解版本演进计划。</p>
      </section>
    `,
  },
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
