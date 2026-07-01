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
  'glossary': {
    title: '术语表 / Glossary',
    lastUpdated: '2026-06-29',
    content: `
      <section>
        <h2>核心术语 / Core Terms</h2>
        <p>本术语表定义 AgentHR 平台中的关键概念，帮助开发者、审核员和用户统一理解。</p>
      </section>
      <section>
        <h2>Agent</h2>
        <p><strong>AI Agent / 智能体</strong> — 遵循标准化封装规范的 AI 数字员工模板。每个 Agent 包含系统提示词、工作流定义、风险卡和兼容工具声明。</p>
      </section>
      <section>
        <h2>Agent Package</h2>
        <p><strong>Agent 包</strong> — Agent 的标准化分发格式。包含 agent.yaml、README.md、system_prompt.md、risk_card.md 等文件。详见 <a href="/docs/package-spec">Agent Package 规范</a>。</p>
      </section>
      <section>
        <h2>Runtime Run</h2>
        <p><strong>运行时调用</strong> — 通过 API 调用 Agent 并获取结果的操作。在 pre-cloud 阶段为 mock 模拟，不执行真实 LLM。每次调用生成一个 runId 并记录用量。</p>
      </section>
      <section>
        <h2>Entitlement / 授权</h2>
        <p><strong>下载授权</strong> — 用户购买 Agent 后获得的下载凭证。包含 grantId、过期时间和下载次数限制。用于控制 Agent 包的分发。</p>
      </section>
      <section>
        <h2>Review / 评价</h2>
        <p><strong>用户评价</strong> — 购买或使用 Agent 后提交的评分和评论。评分维度包括准确性、可用性、文档质量和安全性。所有评价需平台验证后展示。</p>
      </section>
      <section>
        <h2>Risk Level / 风险等级</h2>
        <p><strong>风险等级</strong> — Agent 的权限分级体系（R0-R4）。从纯提示词（R0）到受监管高风险（R4）。详见 <a href="/docs/risk-levels">风险等级体系</a>。</p>
      </section>
      <section>
        <h2>Pre-Cloud Demo</h2>
        <p><strong>Pre-Cloud 演示阶段</strong> — 当前系统的运行阶段。所有支付为 mock、API 调用为 mock、不连接真实外部服务。适用于技术评估和集成测试。</p>
      </section>
      <section>
        <h2>API Key</h2>
        <p><strong>API 密钥</strong> — 用于认证 API 请求的 Bearer token。当前 demo 阶段使用固定 demo key：<code>aghr_mock_demo_key</code>。</p>
      </section>
      <section>
        <h2>Submission / 提交</h2>
        <p><strong>Agent 提交</strong> — 开发者向 AgentHR 提交 Agent 包进行审核的过程。包含自动校验（结构、元数据）和人工审核两个阶段。</p>
      </section>
    `,
  },
  'agent-yaml-ref': {
    title: 'agent.yaml 参考 / agent.yaml Reference',
    lastUpdated: '2026-06-29',
    content: `
      <section>
        <h2>概述</h2>
        <p><code>agent.yaml</code> 是 Agent 包的核心清单文件，使用 YAML 格式声明 Agent 的元数据、权限边界和交付信息。所有字段均为机器可读，用于自动校验和目录展示。</p>
      </section>
      <section>
        <h2>必填字段</h2>
        <table>
          <thead><tr><th>字段</th><th>类型</th><th>说明</th></tr></thead>
          <tbody>
            <tr><td><code>name</code></td><td>string</td><td>Agent 唯一标识，格式 <code>@agenthr/agent-name</code></td></tr>
            <tr><td><code>version</code></td><td>string</td><td>语义化版本号（semver）</td></tr>
            <tr><td><code>description</code></td><td>string</td><td>简短功能描述，不超过 200 字</td></tr>
            <tr><td><code>riskLevel</code></td><td>string</td><td>风险等级 R0-R4</td></tr>
            <tr><td><code>permissions</code></td><td>string[]</td><td>所需权限列表，如 <code>["read:files", "write:workspace"]</code></td></tr>
            <tr><td><code>entrypoint</code></td><td>string</td><td>入口文件路径，如 <code>system_prompt.md</code></td></tr>
          </tbody>
        </table>
      </section>
      <section>
        <h2>可选字段</h2>
        <table>
          <thead><tr><th>字段</th><th>类型</th><th>说明</th></tr></thead>
          <tbody>
            <tr><td><code>tools</code></td><td>string[]</td><td>兼容工具列表</td></tr>
            <tr><td><code>deliveryMethods</code></td><td>string[]</td><td>交付方式</td></tr>
            <tr><td><code>complianceNotes</code></td><td>string</td><td>合规备注</td></tr>
            <tr><td><code>tags</code></td><td>string[]</td><td>标签</td></tr>
            <tr><td><code>language</code></td><td>string</td><td>主要语言</td></tr>
          </tbody>
        </table>
      </section>
      <section>
        <h2>安全红线 / Security Redlines</h2>
        <div class="card-outer border-red-500/20" style="padding:1rem;margin:1rem 0;">
          <ul>
            <li><strong>禁止嵌入 secrets</strong> — agent.yaml 中不得包含 API key、密码、token 或任何凭证</li>
            <li><strong>禁止声明自动执行</strong> — permissions 不得包含 <code>execute:auto</code> 或类似绕过审核的权限</li>
            <li><strong>禁止动态脚本路径</strong> — entrypoint 必须指向包内明确存在的静态文件</li>
            <li><strong>禁止网络回调</strong> — permissions 不得包含 <code>network:callback</code> 等可能用于数据外传的权限</li>
          </ul>
        </div>
        <p>违反以上红线的 agent.yaml 将被自动校验拒绝，不进入人工审核流程。</p>
      </section>
      <section>
        <h2>示例 / Example</h2>
        <pre style="background:rgba(255,255,255,0.04);border:1px solid rgba(255,255,255,0.08);border-radius:8px;padding:1rem;overflow-x:auto;font-size:0.875rem;font-family:monospace;color:#cbd5e1;">name: "@agenthr/contract-reviewer"
version: "1.0.0"
description: "Review legal contracts and flag asymmetric clauses"
riskLevel: "R1"
permissions:
  - "read:files"
entrypoint: "system_prompt.md"
tools:
  - "claude-code"
deliveryMethods:
  - "api"
  - "package"</pre>
      </section>
    `,
  },
  'skill-spec': {
    title: 'Skill 规范 / Skill Specification',
    lastUpdated: '2026-06-29',
    content: `
      <section>
        <h2>概述</h2>
        <p>Skill 是 Agent 的能力单元，定义 Agent 可以执行的具体任务、触发条件和输出格式。每个 Agent 包可包含一个或多个 Skill 定义。</p>
      </section>
      <section>
        <h2>Skill 包结构 / Package Structure</h2>
        <ul>
          <li><strong>system_prompt.md</strong> — 核心行为定义，描述 Agent 的角色、能力和约束</li>
          <li><strong>workflow.md</strong> — 标准工作流，定义多步骤任务的执行顺序</li>
          <li><strong>examples/</strong> — 输入/输出示例，帮助理解 Agent 的行为模式</li>
          <li><strong>evals/</strong> — 评估用例，用于验证 Agent 的输出质量</li>
          <li><strong>knowledge/</strong> — 领域知识文件，Agent 可引用的参考资料</li>
        </ul>
      </section>
      <section>
        <h2>元数据 / Metadata</h2>
        <p>Skill 元数据在 agent.yaml 中声明，包括：</p>
        <ul>
          <li><strong>能力边界</strong> — 哪些任务在范围内、哪些明确排除</li>
          <li><strong>触发条件</strong> — 用户输入中触发此 Skill 的关键词或模式</li>
          <li><strong>输出格式</strong> — 期望的输出结构（JSON、Markdown、纯文本等）</li>
          <li><strong>依赖工具</strong> — 执行此 Skill 需要的外部工具或平台</li>
        </ul>
      </section>
      <section>
        <h2>校验规则 / Validation Rules</h2>
        <ul>
          <li>system_prompt.md 必须存在且非空</li>
          <li>system_prompt.md 不得包含可执行脚本或系统命令</li>
          <li>workflow.md 如存在，步骤必须用序号或复选框标注</li>
          <li>examples/ 中的文件必须是纯文本或 Markdown 格式</li>
          <li>knowledge/ 不得包含二进制文件或可执行文件</li>
        </ul>
      </section>
      <section>
        <h2>接收/拒绝标准 / Accepted vs Rejected</h2>
        <table>
          <thead><tr><th>标准</th><th>Accepted</th><th>Rejected</th></tr></thead>
          <tbody>
            <tr><td>system_prompt.md</td><td>清晰、完整、无歧义</td><td>为空、含恶意指令、含系统命令</td></tr>
            <tr><td>workflow.md</td><td>步骤可验证、有明确输出</td><td>步骤循环引用、无终止条件</td></tr>
            <tr><td>examples/</td><td>格式正确、输入输出对应</td><td>示例与实际能力不符</td></tr>
            <tr><td>knowledge/</td><td>格式合规、内容不敏感</td><td>含个人隐私数据或商业机密</td></tr>
          </tbody>
        </table>
      </section>
      <section>
        <h2>Mock 边界 / Mock Boundary</h2>
        <p>在 pre-cloud 阶段，Skill 的校验为<strong>纯静态分析</strong>：</p>
        <ul>
          <li>不执行 system_prompt.md 中的任何指令</li>
          <li>不运行 examples/ 中的示例代码</li>
          <li>不加载 knowledge/ 中的知识文件到 LLM 上下文</li>
          <li>不调用任何外部 API 验证 Skill 声明</li>
        </ul>
        <p>所有 Skill 校验仅检查文件结构、格式合规性和基础安全规则。</p>
      </section>
    `,
  },
  'review-criteria': {
    title: '审核标准 / Review Criteria',
    lastUpdated: '2026-06-29',
    content: `
      <section>
        <h2>概述</h2>
        <p>AgentHR 的人工审核流程确保每个上架 Agent 符合质量、安全和合规标准。审核员根据风险等级和内容类型应用不同的审核标准。</p>
      </section>
      <section>
        <h2>按风险等级的审核标准</h2>
        <table>
          <thead><tr><th>等级</th><th>审核深度</th><th>审核重点</th><th>预计时间</th></tr></thead>
          <tbody>
            <tr><td><strong>R0</strong></td><td>基础</td><td>内容合规、无恶意提示词</td><td>0.5-1 工作日</td></tr>
            <tr><td><strong>R1</strong></td><td>标准</td><td>+ 文件读取权限合理性</td><td>1-2 工作日</td></tr>
            <tr><td><strong>R2</strong></td><td>增强</td><td>+ 工作区写入安全性、代码执行边界</td><td>2-3 工作日</td></tr>
            <tr><td><strong>R3</strong></td><td>严格</td><td>+ 外部 API 调用必要性、审计日志</td><td>暂不开放</td></tr>
            <tr><td><strong>R4</strong></td><td>合规</td><td>+ 专业领域合规、法律责任</td><td>暂不开放</td></tr>
          </tbody>
        </table>
      </section>
      <section>
        <h2>审核维度</h2>
        <ul>
          <li><strong>内容质量</strong> — 描述准确、提示词清晰、工作流可理解</li>
          <li><strong>安全性</strong> — 无恶意指令、无数据外传风险、权限声明合理</li>
          <li><strong>合规性</strong> — 不涉及禁止领域、不包含敏感内容</li>
          <li><strong>完整性</strong> — 必填文件齐全、元数据字段完整</li>
          <li><strong>可复现性</strong> — 示例输入输出匹配、工作流步骤可验证</li>
        </ul>
      </section>
      <section>
        <h2>审核结论</h2>
        <table>
          <thead><tr><th>结论</th><th>含义</th><th>后续</th></tr></thead>
          <tbody>
            <tr><td><strong>APPROVE</strong></td><td>通过审核</td><td>Agent 上架目录，可供浏览和调用</td></tr>
            <tr><td><strong>REJECT</strong></td><td>驳回</td><td>附驳回原因，开发者可修改后重新提交</td></tr>
            <tr><td><strong>NEEDS_CHANGES</strong></td><td>需要修改</td><td>附具体修改建议，修改后进入复审</td></tr>
          </tbody>
        </table>
      </section>
      <section>
        <h2>上架标准 / Marketplace Listing Criteria</h2>
        <ul>
          <li>审核状态为 APPROVED</li>
          <li>风险等级为 R0-R2（R3/R4 暂不上架）</li>
          <li>所有必填字段完整且合规</li>
          <li>至少包含一个有效示例</li>
          <li>不包含任何安全红线内容</li>
        </ul>
        <p>上架后 Agent 将出现在目录搜索结果中，并可通过 API 调用。</p>
      </section>
    `,
  },
  'mcp-integration': {
    title: 'MCP 集成 / MCP Integration',
    lastUpdated: '2026-06-29',
    content: `
      <section>
        <h2>概述</h2>
        <p>MCP（Model Context Protocol）是一种开放协议，允许 AI 应用通过标准化接口访问外部工具和数据源。AgentHR 计划在正式版中支持 MCP 集成，让 Agent 能通过 MCP 协议与外部系统交互。</p>
      </section>
      <section>
        <h2>当前状态 / Current Status</h2>
        <div class="card-outer border-amber-500/20" style="padding:1rem;margin:1rem 0;">
          <h3 style="color:#fbbf24;">⚠ Pre-Cloud — 不接真实 MCP</h3>
          <ul>
            <li>当前版本<strong>未接入真实 MCP 服务器</strong></li>
            <li>所有 MCP 相关功能为文档规划和接口预留</li>
            <li>Agent 包中的 tools 字段仅用于目录展示</li>
            <li>不执行任何 MCP 工具调用或数据传输</li>
          </ul>
        </div>
      </section>
      <section>
        <h2>规划方案 / Planned Approach</h2>
        <ul>
          <li><strong>MCP Server 发现</strong> — Agent 声明其支持的 MCP tools，平台提供发现和匹配</li>
          <li><strong>权限管理</strong> — MCP 工具调用需经用户显式授权，R3/R4 需额外审核</li>
          <li><strong>沙箱执行</strong> — MCP 调用在隔离环境中执行，限制网络和文件系统访问</li>
          <li><strong>审计日志</strong> — 所有 MCP 调用记录完整审计追踪</li>
        </ul>
      </section>
      <section>
        <h2>安全要求 / Safety Requirements</h2>
        <p>在启用 MCP 集成前必须完成：</p>
        <ol>
          <li>完整的沙箱执行环境（容器隔离）</li>
          <li>操作级审计日志系统</li>
          <li>用户逐次授权 UI 组件</li>
          <li>MCP 工具白名单和限流机制</li>
          <li>第三方工具安全审查流程</li>
        </ol>
      </section>
    `,
  },
  'cli-tools': {
    title: 'CLI 工具 / CLI Tools',
    lastUpdated: '2026-06-29',
    content: `
      <section>
        <h2>概述</h2>
        <p>AgentHR 计划提供 CLI 工具链，帮助开发者在本地环境中创建、校验和发布 Agent 包。CLI 工具将简化 Agent 开发流程，提供与平台一致的结构检查和格式校验。</p>
      </section>
      <section>
        <h2>当前状态 / Current Status</h2>
        <div class="card-outer border-amber-500/20" style="padding:1rem;margin:1rem 0;">
          <h3 style="color:#fbbf24;">⚠ Pre-Cloud — 不执行未知脚本</h3>
          <ul>
            <li>当前版本<strong>不提供 CLI 工具</strong></li>
            <li>不执行 Agent 包中的任何脚本（shell、Python、Node.js 等）</li>
            <li>Agent 包校验为纯静态分析</li>
            <li>install.md 中的安装命令仅供参考，平台不执行</li>
          </ul>
        </div>
      </section>
      <section>
        <h2>安全边界 / Safety Boundaries</h2>
        <ul>
          <li><strong>仅静态校验</strong> — 平台只检查文件存在性、格式合规性和元数据完整性</li>
          <li><strong>不执行包内代码</strong> — 不运行任何 install 脚本、setup 命令或构建步骤</li>
          <li><strong>不加载动态库</strong> — 不加载 .so、.dylib、.dll 等文件</li>
          <li><strong>不进行网络请求</strong> — 校验过程全程离线</li>
        </ul>
      </section>
      <section>
        <h2>规划功能 / Planned Features</h2>
        <ul>
          <li><code>agenthr init</code> — 初始化 Agent 包模板</li>
          <li><code>agenthr validate</code> — 本地校验包结构（与平台规则一致）</li>
          <li><code>agenthr package</code> — 打包为可上传的 zip 文件</li>
          <li><code>agenthr publish</code> — 提交至 AgentHR 审核队列</li>
        </ul>
        <p>CLI 工具链将在正式版中发布。当前阶段开发者可手动按规范准备包文件，通过 Web 界面上传。</p>
      </section>
    `,
  },
  'webhooks': {
    title: 'Webhooks / 事件通知',
    lastUpdated: '2026-06-29',
    content: `
      <section>
        <h2>概述</h2>
        <p>Webhooks 允许 AgentHR 在特定事件发生时向外部系统推送通知。常见事件包括 Agent 审核完成、支付状态变更和运行结果就绪。</p>
      </section>
      <section>
        <h2>当前状态 / Current Status</h2>
        <div class="card-outer border-amber-500/20" style="padding:1rem;margin:1rem 0;">
          <h3 style="color:#fbbf24;">⚠ Pre-Cloud — 不发送真实 Webhook</h3>
          <ul>
            <li>当前版本<strong>不发送任何真实 Webhook 请求</strong></li>
            <li>所有事件为本地 mock 模拟</li>
            <li>不向外部 URL 发起 HTTP 回调</li>
            <li>Webhook 配置界面为规划预留</li>
          </ul>
        </div>
      </section>
      <section>
        <h2>计划事件 / Planned Events</h2>
        <table>
          <thead><tr><th>事件</th><th>触发时机</th><th>Payload</th></tr></thead>
          <tbody>
            <tr><td><code>submission.reviewed</code></td><td>Agent 审核完成</td><td>submissionId, status, reviewNotes</td></tr>
            <tr><td><code>payment.completed</code></td><td>支付成功</td><td>orderNo, agentSlug, amount</td></tr>
            <tr><td><code>run.completed</code></td><td>Agent 运行完成</td><td>runId, status, outputPreview</td></tr>
            <tr><td><code>download.expired</code></td><td>下载授权过期</td><td>grantId, agentSlug</td></tr>
          </tbody>
        </table>
      </section>
      <section>
        <h2>安全要求 / Security Requirements</h2>
        <ul>
          <li>Webhook URL 必须为 HTTPS</li>
          <li>HMAC-SHA256 签名验证</li>
          <li>IP 白名单限制</li>
          <li>重试策略（最多 3 次，指数退避）</li>
          <li>用户可随时禁用或更换 Webhook URL</li>
        </ul>
      </section>
    `,
  },
  'security-overview': {
    title: '安全概览 / Security Overview',
    lastUpdated: '2026-06-29',
    content: `
      <section>
        <h2>概述</h2>
        <p>AgentHR 将安全作为平台的核心设计原则。本页面概述当前阶段的安全策略、数据保护措施和开发者的安全责任。</p>
      </section>
      <section>
        <h2>Secrets 处理 / Secrets Handling</h2>
        <ul>
          <li><strong>禁止嵌入 secrets</strong> — agent.yaml、system_prompt.md 或任何包文件中不得包含 API key、密码、token</li>
          <li><strong>不上传 .env</strong> — Agent 包中不得包含 .env、.secrets 或 credentials 文件</li>
          <li><strong>自动检测</strong> — 包上传校验会自动扫描常见 secret 格式并拒绝</li>
          <li><strong>API Key 管理</strong> — 用户的 API Key 经过 SHA-256 哈希后存储，不可逆</li>
        </ul>
      </section>
      <section>
        <h2>数据存储 / Data Storage</h2>
        <ul>
          <li><strong>本地 demo</strong> — pre-cloud 阶段使用本地 SQLite 数据库，数据不上传云端</li>
          <li><strong>storage/ 隔离</strong> — 上传的包文件存储在本地 storage/ 目录，gitignored</li>
          <li><strong>dev.db gitignored</strong> — 开发数据库文件不纳入版本控制</li>
          <li><strong>无真实用户数据</strong> — mock 种子数据，不包含真实个人信息</li>
        </ul>
      </section>
      <section>
        <h2>Admin Guard / 管理保护</h2>
        <ul>
          <li>管理后台需要 <code>AGENTHR_DEMO_ADMIN_ENABLED=true</code></li>
          <li>审核操作写入本地数据库，不可逆</li>
          <li>管理后台页面标注"内部管理后台 — 仅演示"</li>
        </ul>
      </section>
      <section>
        <h2>Package Validation Boundary / 包校验边界</h2>
        <ul>
          <li>仅静态分析 — 不执行任何代码</li>
          <li>仅检查文件结构、格式和元数据</li>
          <li>不进行网络请求</li>
          <li>不加载动态库或二进制文件</li>
        </ul>
      </section>
      <section>
        <h2>开发者的安全责任 / Developer Responsibilities</h2>
        <ul>
          <li>不提交真实凭证到 Agent 包</li>
          <li>确保 system_prompt.md 不包含恶意指令</li>
          <li>明确声明 Agent 的权限和风险等级</li>
          <li>及时更新依赖和安全补丁</li>
        </ul>
      </section>
    `,
  },
  'data-privacy': {
    title: '数据隐私 / Data Privacy',
    lastUpdated: '2026-06-29',
    content: `
      <section>
        <h2>概述</h2>
        <p>AgentHR 在设计上遵循数据最小化原则。pre-cloud 阶段不收集、不处理、不传输真实用户数据。本页面说明当前和未来的数据隐私策略。</p>
      </section>
      <section>
        <h2>当前阶段 / Current Status</h2>
        <div class="card-outer border-amber-500/20" style="padding:1rem;margin:1rem 0;">
          <h3 style="color:#fbbf24;">⚠ Pre-Cloud — 无真实数据处理</h3>
          <ul>
            <li><strong>不上传真实敏感资料</strong> — Agent 包中的示例数据应为 mock 数据</li>
            <li><strong>本地 demo 存储</strong> — 所有数据存储在本地 SQLite 数据库中</li>
            <li><strong>无第三方处理</strong> — 不向任何第三方服务传输数据</li>
            <li><strong>无用户追踪</strong> — 不使用分析、跟踪或广告 SDK</li>
          </ul>
        </div>
      </section>
      <section>
        <h2>数据分类 / Data Classification</h2>
        <table>
          <thead><tr><th>数据类型</th><th>存储位置</th><th>保留期限</th></tr></thead>
          <tbody>
            <tr><td>Agent 包文件</td><td>本地 storage/</td><td>手动删除</td></tr>
            <tr><td>审核记录</td><td>本地 SQLite</td><td>永久保留</td></tr>
            <tr><td>API 调用记录</td><td>本地 SQLite</td><td>手动清理</td></tr>
            <tr><td>用户会话</td><td>本地 SQLite</td><td>7 天过期</td></tr>
          </tbody>
        </table>
      </section>
      <section>
        <h2>数据删除与审查 / Deletion & Review</h2>
        <ul>
          <li>开发者可联系平台管理员申请数据删除</li>
          <li>Agent 包下架后，包文件保留 30 天供审查</li>
          <li>审核日志和 API 调用记录保留用于合规审计</li>
        </ul>
      </section>
      <section>
        <h2>未来计划 / Future Plans</h2>
        <p>正式版将引入：</p>
        <ul>
          <li>数据加密存储（at-rest + in-transit）</li>
          <li>用户数据导出和删除自助服务</li>
          <li>数据处理协议（DPA）</li>
          <li>GDPR/CCPA 合规框架</li>
        </ul>
      </section>
    `,
  },
  'report-vulnerability': {
    title: '漏洞报告 / Report Vulnerability',
    lastUpdated: '2026-06-29',
    content: `
      <section>
        <h2>责任披露 / Responsible Disclosure</h2>
        <p>如果你在 AgentHR 平台中发现了安全漏洞，请通过以下方式私下报告。我们承诺在确认后 48 小时内回复，并努力在 30 天内修复经验证的漏洞。</p>
      </section>
      <section>
        <h2>报告前须知 / Before Reporting</h2>
        <div class="card-outer border-amber-500/20" style="padding:1rem;margin:1rem 0;">
          <h3 style="color:#fbbf24;">⚠ 重要提醒</h3>
          <ul>
            <li><strong>不要提交 secrets</strong> — 报告中不要包含 API key、密码或凭证</li>
            <li><strong>不要公开披露</strong> — 在修复完成前不要公开漏洞细节</li>
            <li><strong>不要利用漏洞</strong> — 不要越权访问、修改或删除数据</li>
            <li><strong>不要发起 DoS 攻击</strong> — 不要进行可能影响服务可用性的测试</li>
          </ul>
        </div>
      </section>
      <section>
        <h2>严重程度 / Severity Categories</h2>
        <table>
          <thead><tr><th>严重程度</th><th>定义</th><th>示例</th></tr></thead>
          <tbody>
            <tr><td><strong>Critical</strong></td><td>可导致未授权数据访问或远程代码执行</td><td>SQL 注入、RCE、认证绕过</td></tr>
            <tr><td><strong>High</strong></td><td>可导致敏感信息泄露或权限提升</td><td>越权访问、session 劫持</td></tr>
            <tr><td><strong>Medium</strong></td><td>可影响特定功能的安全性或数据完整性</td><td>CSRF、不安全配置</td></tr>
            <tr><td><strong>Low</strong></td><td>信息泄露或安全最佳实践偏离</td><td>版本信息泄露、缺少安全头</td></tr>
          </tbody>
        </table>
      </section>
      <section>
        <h2>联系方式 / Contact</h2>
        <p>当前阶段为 pre-cloud demo。如发现安全漏洞，请通过以下方式联系：</p>
        <ul>
          <li>通过 GitHub Issues（私有报告）提交</li>
          <li>或联系开发团队的安全联络人</li>
        </ul>
        <p>正式版将提供专用的安全报告渠道和安全漏洞奖励计划（Bug Bounty）。</p>
      </section>
      <section>
        <h2>范围 / Scope</h2>
        <p>以下属于漏洞报告范围：</p>
        <ul>
          <li>AgentHR Web 应用安全漏洞</li>
          <li>API 认证和授权漏洞</li>
          <li>Agent 包校验绕过漏洞</li>
          <li>数据泄露风险</li>
        </ul>
        <p>以下暂不在范围内：</p>
        <ul>
          <li>第三方依赖的已知漏洞（已公开 CVE）</li>
          <li>社会工程攻击</li>
          <li>物理安全</li>
        </ul>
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
