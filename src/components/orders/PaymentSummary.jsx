import { formatINR } from '../../utils/formatCurrency';

export const PaymentSummary = ({ order }) => {
  const subtotal = Number(order.sub_total);
  const due = Number(order.outstanding_balance);
  const payment_type = order.payment_type;
  console.log(order);

  if (!Number.isFinite(subtotal) || !Number.isFinite(due)) return null;

  const paid = Math.max(Math.round((subtotal - due) * 100) / 100, 0);

  let status = { label: 'Unpaid', cls: 'bg-red-100 text-red-700' };
  if (due <= 0 && order.sub_total > 0)
    status = { label: 'Fully Paid', cls: 'bg-green-100 text-green-700' };
  else if (order.is_partial_paid || paid > 0)
    status = { label: 'Partially Paid', cls: 'bg-amber-100 text-amber-800' };

  return (
    <div className="rounded-lg border border-gray-200 bg-white p-3 space-y-1.5">
      <div className="flex items-center justify-between pb-1.5 border-b border-gray-100">
        <span className="text-xs font-medium text-gray-500 uppercase tracking-wide">
          Payment Status
        </span>
        <span className={`px-2 py-0.5 rounded-full text-xs font-semibold ${status.cls}`}>
          {status.label}
        </span>
      </div>

      <div className="flex justify-between text-sm">
        <span className="text-gray-500">Subtotal</span>
        <span className="font-medium text-gray-800">
          {formatINR(subtotal > 0 ? subtotal : order.price)}
        </span>
      </div>
      <div className="flex justify-between text-sm">
        <span className="text-gray-500">Paid</span>
        <span className="font-medium text-green-700">{formatINR(paid)}</span>
      </div>
      <div className="flex justify-between text-sm pt-1.5 border-t border-gray-100">
        <span className="font-semibold text-gray-700">Due Amount</span>
        <span className="font-semibold text-red-600">{formatINR(due > 0 ? due : order.price)}</span>
      </div>
    </div>
  );
};
