import { Network } from "lucide-react";
import { Panel } from "./Common";

export type TopIpAddress = { ip: string; count: number };

/** Optional overview data supplied by the backend; never substitute host hashes. */
export default function TopIpAddresses({
  rows,
}: {
  rows?: TopIpAddress[] | null;
}) {
  const ranked = rows
    ?.slice()
    .sort((a, b) => b.count - a.count || a.ip.localeCompare(b.ip))
    .slice(0, 5);
  const largest = Math.max(1, ranked?.[0]?.count || 0);
  return (
    <Panel title="Top IP addresses" subtitle="Most requests first">
      {ranked?.length ? (
        <>
          <div className="top-ip-columns">
            <span>IP address</span>
            <span>Requests</span>
          </div>
          <ol
            className="top-ip-list"
            aria-label="IP addresses ranked by request count"
          >
            {ranked.map((row, index) => (
              <li key={row.ip}>
                <span className="top-ip-rank" aria-hidden="true">
                  {index + 1}
                </span>
                <div className="top-ip-entry">
                  <div className="top-ip-values">
                    <code>{row.ip}</code>
                    <strong>{row.count.toLocaleString()}</strong>
                  </div>
                  <div className="top-ip-track" aria-hidden="true">
                    <span
                      style={{ width: `${(row.count / largest) * 100}%` }}
                    />
                  </div>
                </div>
              </li>
            ))}
          </ol>
        </>
      ) : (
        <div className="top-ip-empty" role="status">
          <span className="top-ip-empty-icon">
            <Network size={25} aria-hidden="true" />
          </span>
          <strong>
            {ranked
              ? "No IP addresses to display"
              : "IP ranking is not available yet"}
          </strong>
          <p>
            {ranked
              ? "No addresses match the selected traffic filters."
              : "The most active addresses will appear here when ranking data is available."}
          </p>
        </div>
      )}
      <p className="panel-footnote">Top 5 addresses by HTTP request count.</p>
    </Panel>
  );
}
