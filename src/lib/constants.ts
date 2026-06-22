// ─── 风险等级常量 ──────────────────────────────────────────────
export const RISK_LEVELS = {
  R0: { code: 'R0', name: 'Prompt Only', nameZh: '仅提示词', description: '只通过提示词工程实现。无工具调用、无外部访问、无副作用。', color: '#22c55e', availableForMVP: true },
  R1: { code: 'R1', name: 'Read-only', nameZh: '只读访问', description: '可读取文件/API/数据库，但不能写入或修改。', color: '#3b82f6', availableForMVP: true },
  R2: { code: 'R2', name: 'Workspace Write', nameZh: '工作区写入', description: '可在隔离工作区内创建/修改文件，运行代码。', color: '#f59e0b', availableForMVP: true },
  R3: { code: 'R3', name: 'External Action', nameZh: '外部操作', description: '可调用外部 API、发送消息、操作第三方系统。', color: '#ef4444', availableForMVP: false },
  R4: { code: 'R4', name: 'Regulated / High Risk', nameZh: '受监管/高风险', description: '涉及金融交易、医疗诊断、法律结论等受监管领域。', color: '#7c3aed', availableForMVP: false },
} as const;
