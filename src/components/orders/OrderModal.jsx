import React from 'react';
import ProductImage from '../image/ProductImage';
import { PaymentSummary } from './PaymentSummary';

const OrderModal = ({ setShowModal, orders = [], handleCancel, handleConfirm, busyId }) => {
  const formatDateTime = (dateString) => {
    if (!dateString) return '—';
    const date = new Date(dateString);
    if (isNaN(date)) return dateString;

    return date.toLocaleString('en-IN', {
      day: '2-digit',
      month: 'short',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
      hour12: true,
    });
  };
  return (
    <div className="fixed inset-0 z-50 flex sm:items-center justify-center bg-black/50 backdrop-blur-sm">
      {/* Modal Container - bottom sheet on mobile, centered on desktop */}
      <div className="w-full sm:max-w-lg max-h-screen sm:max-h-[85vh] bg-white xs:rounded-t-2xl sm:rounded-2xl shadow-xl flex flex-col overflow-hidden">
        {/* Header */}
        <div className="flex items-center justify-between px-4 py-3 border-b border-gray-200 bg-white sticky top-0 z-10">
          <h1 className="text-lg font-semibold text-gray-800">Order Details</h1>
          <button
            onClick={() => setShowModal(false)}
            className="p-2 rounded-full text-gray-500 hover:text-gray-800 hover:bg-gray-100 active:bg-gray-200 transition"
            aria-label="Close"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M6 18L18 6M6 6l12 12"
              />
            </svg>
          </button>
        </div>

        {/* Scrollable Body */}
        <div className="flex-1 overflow-y-auto p-4 space-y-4">
          {orders.length === 0 ? (
            <p className="text-center text-gray-500 py-8">No orders found</p>
          ) : (
            orders.map((order) => (
              <div
                key={order._id}
                className="bg-gray-50 rounded-xl p-4 border border-gray-100 space-y-2"
              >
                {/* Order Id */}
                <div className="flex justify-between items-center pb-2 border-b border-gray-200">
                  <span className="text-xs font-medium text-gray-500 uppercase tracking-wide">
                    Order ID
                  </span>
                  <span className="text-sm font-semibold text-gray-800">{order.order_id}</span>
                </div>

                <div className="flex justify-between items-center pb-2 border-b border-gray-200">
                  <p className="text-xs font-medium text-gray-500 uppercase tracking-wide">
                    Customer Name
                  </p>
                  <div className="flex flex-col items-end">
                    <p className="text-sm font-semibold text-gray-800">
                      {order.customer_name || ''}
                    </p>
                    <p className="text-xs text-gray-500">{order.customer_email}</p>
                  </div>
                </div>

                <div className="overflow-hidden flex  justify-center items-center">
                  <ProductImage styleNumber={order.styleNumber} />
                </div>

                {/* Info Rows */}
                <div className="flex justify-between gap-3 text-sm">
                  <span className="text-gray-500 shrink-0">Product</span>
                  <span className="text-gray-800 font-medium ">{order.product_name}</span>
                </div>

                <div className="flex justify-between gap-3 text-sm">
                  <span className="text-gray-500 shrink-0">Style / Qty</span>
                  <span className="text-gray-800 font-medium text-right">
                    {order.styleNumber} · Qty {order.quantity}
                  </span>
                </div>

                <div className="flex justify-between gap-3 text-sm">
                  <span className="text-gray-500 shrink-0">Pay Type</span>
                  <span className="text-gray-800 font-medium text-right">{order.payment_type}</span>
                </div>

                <div className="flex justify-between gap-3 text-sm">
                  <span className="text-gray-500 shrink-0">Price</span>
                  <span className="text-gray-800 font-semibold text-right">{order.price}</span>
                </div>
                <PaymentSummary order={order} />

                <div className="flex justify-between gap-3 text-sm">
                  <span className="text-gray-500 shrink-0">Order Date</span>
                  <span className="text-gray-800 font-medium text-right">
                    {formatDateTime(order.order_date)}
                  </span>
                </div>

                <div className="flex justify-between gap-3 text-sm">
                  <span className="text-gray-500 shrink-0">Pending Reason</span>
                  {console.log(order)}
                  <span className="text-gray-800 font-medium text-right">
                    {order.pending_reason.join(' | ')}
                  </span>
                </div>

                <div className="flex justify-between gap-3 text-sm">
                  <span className="text-gray-500 shrink-0">Contact</span>
                  <a
                    href={`tel:${order.contact_number}`}
                    className="text-blue-600 font-medium text-right hover:underline"
                  >
                    {order.contact_number}
                  </a>
                </div>

                <div className="flex flex-row-reverse gap-2">
                  <button
                    onClick={() => handleConfirm(order)}
                    disabled={busyId === order._id}
                    className="py-2 px-4 rounded-2xl text-xs bg-emerald-500 text-white
             hover:bg-emerald-600 disabled:opacity-50 disabled:cursor-not-allowed
             transition"
                  >
                    Confirm
                  </button>
                  <button
                    onClick={() => handleCancel(order)}
                    disabled={busyId === order._id}
                    className="py-2 px-4 rounded-2xl text-xs bg-red-500 text-white
             hover:bg-red-600 disabled:opacity-50 disabled:cursor-not-allowed
             transition"
                  >
                    Cancel
                  </button>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
};

export default OrderModal;
