import React from "react";

export default function Timeline({ entries }) {
  return (
    <ol className="milestones">
      {entries.map(([date, title, subtitle]) => (
        <li key={date}>
          <small>{date}</small>
          <div>{title}</div>
          <small>{subtitle}</small>
        </li>
      ))}
    </ol>
  );
}
