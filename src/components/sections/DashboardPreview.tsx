import Art from '@/components/ui/Art'
import type { Project } from '@/types/portfolio'

interface DashboardPreviewProps {
  project: Project
}

export default function DashboardPreview({ project }: DashboardPreviewProps) {
  return (
    <figure className={`flex flex-col gap-5 ${project.backing} px-3 pt-5 pb-[17px] min-[420px]:px-[clamp(18px,2.82vw,36px)] min-[420px]:pt-[31px]`}>
      <div className="overflow-hidden rounded-[6px] border border-rule bg-paper shadow-[0_4px_10px_#211f1c1a]">
        <div className="flex items-center gap-[11px] border-b border-rule px-3 py-2">
          <Art name="window" />
          <p className="rounded-[3px] bg-rule px-[9px] py-0.5 font-plex text-[9px] leading-[14px]">{project.address}</p>
        </div>
        <div className="grid min-h-[213px] grid-cols-[minmax(72px,23.65%)_minmax(0,1fr)]">
          <div className="flex flex-col gap-[13px] bg-rule px-[5px] pt-[14px] pb-3 min-[420px]:px-[9px]">
            <p className="font-inter-bold text-[10px] leading-[14px] font-bold tracking-[-0.15px]">{project.name}</p>
            <div className="grid gap-[3px] text-[10px] leading-[13px]">
              <p className="px-1.5 py-[5px] font-inter-medium font-medium">{project.tab}</p>
              <p className="rounded-[3px] bg-paper px-1 py-[5px] font-inter-semi font-semibold [overflow-wrap:anywhere] min-[420px]:px-1.5">{project.screen}</p>
            </div>
          </div>
          <div className="flex min-w-0 flex-col gap-2 px-2 pt-[13px] pb-3 min-[420px]:px-[15px]">
            <p className="font-plex text-[8px] leading-3 tracking-[0.65px] text-accent">{project.category}</p>
            <p className="font-inter-bold text-[clamp(16px,5vw,22px)] leading-[27px] font-bold tracking-[-0.6px] [overflow-wrap:anywhere]">{project.screen}</p>
            <div className="overflow-hidden rounded-sm border border-rule">
              <table aria-label={`${project.screen} dashboard preview`} className="w-full table-fixed border-collapse text-left text-[9px] leading-3">
                <colgroup>
                  <col className="w-[35.6%]" />
                  <col className="w-[34.4%]" />
                  <col className="w-[30%]" />
                </colgroup>
                <thead className="bg-rule font-inter-semi font-semibold">
                  <tr>
                    {project.columns.map((column) => (
                      <th key={column} scope="col" className="px-1 py-[5px] font-semibold last:text-right [overflow-wrap:anywhere] min-[420px]:px-[9px]">
                        {column}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody className="text-muted">
                  {[0, 1, 2, 3].map((row) => (
                    <tr key={row} className="border-t border-rule">
                      {project.columns.map((column) => (
                        <td key={column} className="px-1 py-[5px] last:text-right min-[420px]:px-[9px]">
                          —
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
      <figcaption className="font-plex text-[10px] leading-[14px] tracking-[0.85px]">ILLUSTRATIVE DASHBOARD PREVIEW</figcaption>
    </figure>
  )
}
