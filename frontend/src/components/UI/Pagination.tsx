import { type JSX } from "react";

type PaginationProps = {
  page: number;
  totalPages: number;
  onChange: (page: number) => void;
};

export default function Pagination({
  page,
  totalPages,
  onChange,
}: PaginationProps): JSX.Element | null {
  let start = page - 1;
  if (start < 1) start = 1;
  let end = page + 1;
  if (end > totalPages) end = totalPages;

  if (totalPages <= 1) return null;

  return (
    <div className="pagination">
      {page > 1 && <button onClick={() => onChange(page - 1)}>‹</button>}
      {start > 1 && <button onClick={() => onChange(1)}>1</button>}
      {start < page && <button onClick={() => onChange(start)}>{start}</button>}
      <button className="active" onClick={() => onChange(page)} disabled>
        {page}
      </button>
      {end > page && <button onClick={() => onChange(end)}>{end}</button>}
      {end < totalPages && (
        <button onClick={() => onChange(totalPages)}>{totalPages}</button>
      )}
      {page < totalPages && (
        <button onClick={() => onChange(page + 1)}>›</button>
      )}
    </div>
  );
}
