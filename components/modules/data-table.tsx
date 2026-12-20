import { Card } from '@/components/ui/card';
import { TableRow } from '@/lib/types';

export function DataTable({ title, rows }: { title: string; rows: TableRow[] }) {
  const headers = Object.keys(rows[0] ?? {});
  return (
    <Card className="overflow-hidden p-0">
      <div className="border-b border-black/10 p-5">
        <h3 className="text-lg font-semibold text-stone-900">{title}</h3>
      </div>
      <div className="overflow-x-auto">
        <table className="min-w-full text-left text-sm text-stone-600">
          <thead className="bg-black/5 text-stone-500">
            <tr>{headers.map((header) => <th key={header} className="px-5 py-3 font-medium capitalize">{header}</th>)}</tr>
          </thead>
          <tbody>
            {rows.map((row, index) => (
              <tr key={index} className="border-t border-black/5 hover:bg-white/[0.03]">
                {headers.map((header) => <td key={header} className="px-5 py-3">{row[header]}</td>)}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </Card>
  );
}
