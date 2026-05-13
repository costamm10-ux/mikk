import type { Booking } from '../types';

const config: Record<Booking['status'], { label: string; classes: string }> = {
  pending:     { label: 'Aguardando',    classes: 'bg-yellow-100 text-yellow-700' },
  confirmed:   { label: 'Confirmado',    classes: 'bg-blue-100 text-blue-700' },
  in_progress: { label: 'Em andamento',  classes: 'bg-orange-100 text-orange-700' },
  completed:   { label: 'Concluído',     classes: 'bg-green-100 text-green-700' },
  cancelled:   { label: 'Cancelado',     classes: 'bg-red-100 text-red-700' },
};

export default function StatusBadge({ status }: { status: Booking['status'] }) {
  const { label, classes } = config[status];
  return (
    <span className={`inline-flex items-center px-2.5 py-1 rounded-full text-xs font-semibold ${classes}`}>
      {label}
    </span>
  );
}
