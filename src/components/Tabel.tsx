import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableFooter,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import type { Column } from "@/types/types";

type TablesProps<T> = {
  data: T[],
  columns: Column<T>[]
}

export function DataTable<T extends object>({data, columns}: TablesProps<T>) {
  return (
    <Table>
      {/*<TableCaption>A list of your recent invoices.</TableCaption>*/}
      <TableHeader className="bg-blue-100">
        <TableRow>
            {columns.map((col, index) => (
                <TableHead key={index + 1} className="w-[100px] p-4 capitalize">{col.header}</TableHead>
            ))}
        </TableRow>
      </TableHeader>
      <TableBody className="bg-white">
        {data.map((row, rowIdx) => (
            <TableRow key={rowIdx} className="hover:bg-gray-50 transition-colors">
                {columns.map((col, colIdx) => (
                    <TableCell key={colIdx} className="p-4">
                        {col.render ? col.render(row) : String(row[col.key])}
                    </TableCell>
                ))}
            </TableRow>
        ))}
      </TableBody>
    </Table>
  )
}
