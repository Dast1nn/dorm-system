import type { ReactNode } from 'react';
import { Paper, Skeleton, Table, TableBody, TableCell, TableContainer, TableHead, TableRow, Typography } from '@mui/material';

export interface TableColumn<T> {
  id: string;
  label: string;
  align?: 'left' | 'right' | 'center';
  render: (row: T) => ReactNode;
}

interface SimpleTableProps<T> {
  columns: TableColumn<T>[];
  rows: T[];
  getRowKey: (row: T) => string;
  loading?: boolean;
  emptyMessage?: string;
}

export const SimpleTable = <T,>({
  columns,
  rows,
  getRowKey,
  loading = false,
  emptyMessage = 'No records found.',
}: SimpleTableProps<T>) => (
  <TableContainer component={Paper} sx={{ borderRadius: 4, overflow: 'hidden' }}>
    <Table>
      <TableHead>
        <TableRow>
          {columns.map((column) => (
            <TableCell key={column.id} align={column.align ?? 'left'} sx={{ fontWeight: 800 }}>
              {column.label}
            </TableCell>
          ))}
        </TableRow>
      </TableHead>
      <TableBody>
        {loading
          ? Array.from({ length: 5 }).map((_, index) => (
              <TableRow key={`skeleton-${index}`}>
                <TableCell colSpan={columns.length}>
                  <Skeleton height={42} />
                </TableCell>
              </TableRow>
            ))
          : null}

        {!loading && rows.length === 0 ? (
          <TableRow>
            <TableCell colSpan={columns.length}>
              <Typography color="text.secondary" py={4} textAlign="center">
                {emptyMessage}
              </Typography>
            </TableCell>
          </TableRow>
        ) : null}

        {!loading
          ? rows.map((row) => (
              <TableRow hover key={getRowKey(row)}>
                {columns.map((column) => (
                  <TableCell align={column.align ?? 'left'} key={column.id}>
                    {column.render(row)}
                  </TableCell>
                ))}
              </TableRow>
            ))
          : null}
      </TableBody>
    </Table>
  </TableContainer>
);
