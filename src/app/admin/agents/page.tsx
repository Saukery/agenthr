import Link from 'next/link';
import { prisma } from '@/lib/prisma';

interface AdminAgentsPageProps {
  searchParams: { q?: string };
}

export default async function AdminAgentsPage({ searchParams }: AdminAgentsPageProps) {
  const query = searchParams.q?.trim() || '';

  const agents = await prisma.agent.findMany({
    include: {
      role: true,
      industry: true,
      riskLevel: true,
      tools: {
        include: {
          tool: true,
        },
      },
    },
    ...(query
      ? {
          where: {
            OR: [
              { name: { contains: query } },
              { slug: { contains: query } },
              { tagline: { contains: query } },
              { role: { nameZh: { contains: query } } },
              { industry: { nameZh: { contains: query } } },
              { riskLevel: { code: { contains: query } } },
            ],
          },
        }
      : {}),
    orderBy: { createdAt: 'desc' },
  });

  const totalCount = agents.length;

  const statusBadge = (status: string) => {
    const styles: Record<string, string> = {
      active: 'bg-emerald-950/50 text-emerald-400 ring-emerald-500/30',
      coming_soon: 'bg-amber-950/50 text-amber-400 ring-amber-500/30',
      disabled: 'bg-gray-950/50 text-gray-400 ring-gray-600/30',
    };
    const labels: Record<string, string> = {
      active: 'Active',
      coming_soon: 'Coming Soon',
      disabled: 'Disabled',
    };
    return (
      <span
        className={`inline-flex items-center rounded-md px-2 py-0.5 text-xs font-medium ring-1 ring-inset ${
          styles[status] || styles.active
        }`}
      >
        {labels[status] || status}
      </span>
    );
  };

  return (
    <div className="space-y-8 reveal-section">
      {/* Read-only banner */}
      <div className="rounded-lg border border-amber-800/40 bg-amber-950/30 px-4 py-3 text-sm text-amber-300 flex items-center gap-2">
        <svg className="w-5 h-5 flex-shrink-0" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M12 9v3.75m-9.303 3.376c-.866 1.5.217 3.374 1.948 3.374h14.71c1.73 0 2.813-1.874 1.948-3.374L13.949 3.378c-.866-1.5-3.032-1.5-3.898 0L2.697 16.126ZM12 15.75h.007v.008H12v-.008Z"
          />
        </svg>
        <span>
          <strong>只读模式：</strong>当前为 Admin 预览页面，所有数据为 mock 种子数据，仅供技术评估参考。
          Agent 的创建、编辑、删除操作在 V0.1 中不可用。
        </span>
      </div>

      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="section-title text-2xl font-bold text-white">Agent 管理</h1>
          <p className="section-subtitle text-sm text-slate-300 mt-1">
            共 <strong>{totalCount}</strong> 个 Agent
            {query && (
              <span>
                ，筛选条件：&ldquo;<strong className="text-brand-400">{query}</strong>&rdquo;
              </span>
            )}
          </p>
        </div>
        <Link
          href="/agents"
          className="text-sm text-brand-400 hover:text-brand-300 font-medium transition-colors"
        >
          &larr; 返回目录浏览
        </Link>
      </div>

      {/* Search */}
      <form className="flex gap-2">
        <input
          type="text"
          name="q"
          defaultValue={query}
          placeholder="搜索名称、角色、行业、风险等级…"
          className="block w-full max-w-md rounded-lg border border-slate-700/60 bg-surface-900 px-3 py-2 text-sm text-white shadow-sm placeholder:text-slate-500 focus:border-brand-500 focus:outline-none focus:ring-1 focus:ring-brand-500"
        />
        <button
          type="submit"
          className="rounded-lg bg-brand-600 px-4 py-2 text-sm font-medium text-white hover:bg-brand-700 transition-colors"
        >
          搜索
        </button>
        {query && (
          <Link
            href="/admin/agents"
            className="rounded-lg border border-slate-700/60 bg-surface-900 px-4 py-2 text-sm font-medium text-slate-300 hover:bg-surface-700/50 transition-colors"
          >
            清除
          </Link>
        )}
      </form>

      {/* Table */}
      {totalCount === 0 ? (
        <div className="rounded-lg border border-slate-700/60 bg-surface-800/80 p-12 text-center">
          <p className="text-slate-300 text-sm">没有找到匹配的 Agent</p>
          {query && (
            <Link
              href="/admin/agents"
              className="mt-2 inline-block text-sm text-brand-400 hover:text-brand-300"
            >
              清除筛选条件
            </Link>
          )}
        </div>
      ) : (
        <div className="overflow-x-auto rounded-lg border border-slate-700/60">
          <table className="min-w-full divide-y divide-slate-700/60 bg-surface-900 text-sm">
            <thead className="bg-surface-800">
              <tr>
                <th className="px-4 py-3 text-left text-xs font-medium text-slate-400 uppercase tracking-wider">名称</th>
                <th className="px-4 py-3 text-left text-xs font-medium text-slate-400 uppercase tracking-wider">角色</th>
                <th className="px-4 py-3 text-left text-xs font-medium text-slate-400 uppercase tracking-wider">行业</th>
                <th className="px-4 py-3 text-left text-xs font-medium text-slate-400 uppercase tracking-wider">风险等级</th>
                <th className="px-4 py-3 text-left text-xs font-medium text-slate-400 uppercase tracking-wider">状态</th>
                <th className="px-4 py-3 text-center text-xs font-medium text-slate-400 uppercase tracking-wider">工具数</th>
                <th className="px-4 py-3 text-left text-xs font-medium text-slate-400 uppercase tracking-wider">创建日期</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-700/40">
              {agents.map((agent) => (
                <tr key={agent.id} className="hover:bg-surface-700/50 transition-colors">
                  <td className="px-4 py-3">
                    <div className="font-medium text-white">{agent.name}</div>
                    <div className="text-xs text-slate-300 truncate max-w-[180px]">{agent.tagline}</div>
                  </td>
                  <td className="px-4 py-3 text-slate-300">{agent.role.nameZh}</td>
                  <td className="px-4 py-3 text-slate-300">{agent.industry.nameZh}</td>
                  <td className="px-4 py-3">
                    <span
                      className="inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium"
                      style={{
                        backgroundColor: `${agent.riskLevel.color}18`,
                        color: agent.riskLevel.color,
                      }}
                    >
                      {agent.riskLevel.code}
                    </span>
                  </td>
                  <td className="px-4 py-3">{statusBadge(agent.status)}</td>
                  <td className="px-4 py-3 text-center text-slate-300">{agent.tools.length}</td>
                  <td className="px-4 py-3 text-slate-400 text-xs whitespace-nowrap">
                    {new Date(agent.createdAt).toLocaleDateString('zh-CN', {
                      year: 'numeric',
                      month: '2-digit',
                      day: '2-digit',
                    })}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* Footer note */}
      <p className="text-xs text-slate-400 text-center">
        Admin 页面仅限技术评估使用 · 不包含实际管理功能 · 数据来源：mock 种子数据
      </p>
    </div>
  );
}
