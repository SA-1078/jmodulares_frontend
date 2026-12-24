import { TablePagination } from '@mui/material';

interface Props {
  total: number;
  /** Desde 1. */
  page: number;
  pageSize: number;
  onPageChange: (page: number) => void;
}

export function AdminPagination({ total, page, pageSize, onPageChange }: Props) {
  return (
    <TablePagination
      component="div"
      count={total}
      page={page - 1}
      rowsPerPage={pageSize}
      rowsPerPageOptions={[pageSize]}
      onPageChange={(_e, next) => onPageChange(next + 1)}
      labelDisplayedRows={({ from, to, count }) => `${from}–${to} de ${count}`}
      getItemAriaLabel={(type) =>
        type === 'next' ? 'Página siguiente' : 'Página anterior'
      }
    />
  );
}
