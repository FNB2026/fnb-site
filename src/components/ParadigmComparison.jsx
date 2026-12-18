import React from "react";
import { Check } from "lucide-react";

export function ParadigmComparison({ copy, mobile = false }) {
  if (!copy) return null;

  if (mobile) {
    return (
      <div className="m-cmp-wrap">
        <div className="m-cmp-stack">
          {copy.rows.map((row) => (
            <article key={row.num} className="m-cmp-card">
              <div className="m-cmp-top">
                <div className="m-cmp-head">
                  <strong>{row.dim}</strong>
                  <span>{row.num}</span>
                </div>
                <div className="m-cmp-legacy">
                  <span className="m-cmp-label">{copy.mobileLabels.chat}</span>
                  <span>{row.chat}</span>
                </div>
                <div className="m-cmp-legacy">
                  <span className="m-cmp-label">{copy.mobileLabels.cloud}</span>
                  <span>{row.cloud}</span>
                </div>
              </div>
              <div className="m-cmp-fnb">
                <div className="m-cmp-fnb-tag">
                  <Check size={12} strokeWidth={2.6} aria-hidden="true" />
                  <span>{copy.mobileLabels.fnb}</span>
                </div>
                <p>{row.fnb}</p>
              </div>
            </article>
          ))}
        </div>
        {copy.footnote ? <p className="m-cmp-footnote">{copy.footnote}</p> : null}
      </div>
    );
  }

  return (
    <div className="cmp-wrap">
      <div className="cmp-card">
        <div className="cmp-scroll">
          <table className="cmp-table">
            <colgroup>
              <col className="cmp-col-dim" />
              <col className="cmp-col-chat" />
              <col className="cmp-col-cloud" />
              <col className="cmp-col-fnb" />
            </colgroup>
            <thead>
              <tr>
                <th>{copy.columns.dim}</th>
                <th>
                  {copy.columns.chat}
                  <span className="cmp-th-sub">{copy.columns.chatSub}</span>
                </th>
                <th>
                  {copy.columns.cloud}
                  <span className="cmp-th-sub">{copy.columns.cloudSub}</span>
                </th>
                <th className="is-fnb">
                  {copy.columns.fnb}
                  <span className="cmp-th-sub">{copy.columns.fnbSub}</span>
                </th>
              </tr>
            </thead>
            <tbody>
              {copy.rows.map((row) => (
                <tr key={row.num}>
                  <td className="cmp-dim">
                    <span className="cmp-num">{row.num}</span>
                    <strong>{row.dim}</strong>
                  </td>
                  <td>{row.chat}</td>
                  <td>{row.cloud}</td>
                  <td className="is-fnb">
                    <div className="cmp-fnb-cell">
                      <span className="cmp-check" aria-hidden="true">
                        <Check size={11} strokeWidth={2.8} />
                      </span>
                      <span>{row.fnb}</span>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
      {copy.footnote ? <p className="cmp-footnote">{copy.footnote}</p> : null}
    </div>
  );
}
