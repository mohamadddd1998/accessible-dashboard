import React from "react";

// Compound Components
const Table = ({ children }: { children: React.ReactNode }) => (
  <div className="overflow-x-auto rounded-2xl border border-white/10 bg-slate-900/50 backdrop-blur-xl shadow-2xl">
    <table className="w-full text-left text-sm">{children}</table>
  </div>
);

const Header = ({ children }: { children: React.ReactNode }) => (
  <thead className="bg-slate-950/30 text-slate-400 uppercase tracking-wider text-xs">
    {children}
  </thead>
);

const HeaderCell = ({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) => (
  <th scope="col" className={`px-6 py-4 font-semibold ${className}`}>
    {children}
  </th>
);

const Body = ({ children }: { children: React.ReactNode }) => (
  <tbody className="divide-y divide-white/5">{children}</tbody>
);

const Row = ({ children }: { children: React.ReactNode }) => (
  <tr className="group transition hover:bg-white/5">{children}</tr>
);

const Cell = ({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) => <td className={`px-6 py-4 ${className}`}>{children}</td>;

// Assign sub-components
Table.Header = Header;
Table.HeaderCell = HeaderCell;
Table.Body = Body;
Table.Row = Row;
Table.Cell = Cell;

export default Table;
