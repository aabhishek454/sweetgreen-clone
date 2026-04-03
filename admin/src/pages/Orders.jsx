import { useEffect, useState } from 'react';
import axios from 'axios';
import { Clock, CheckCircle2, Truck, Check } from 'lucide-react';

export default function Orders() {
  const [orders, setOrders] = useState([]);

  useEffect(() => {
    // For demo purposes, we mock fetching since we don't have admin JWT configured in the seeder.
    // In production, we'd do axios.get('/api/orders', { headers: { Authorization: 'Bearer ...' } })
    const mockOrders = [
      { _id: 'ORD-1234', user: { name: 'Alice Smith' }, totalPrice: 24.50, status: 'Preparing', createdAt: new Date().toISOString() },
      { _id: 'ORD-1235', user: { name: 'Bob Jones' }, totalPrice: 15.20, status: 'Ready', createdAt: new Date(Date.now() - 3600000).toISOString() },
      { _id: 'ORD-1236', user: { name: 'Charlie Brown' }, totalPrice: 32.00, status: 'Out for Delivery', createdAt: new Date(Date.now() - 7200000).toISOString() },
    ];
    setOrders(mockOrders);
  }, []);

  const updateStatus = (id, newStatus) => {
    setOrders(orders.map(o => o._id === id ? { ...o, status: newStatus } : o));
    // axios.put(`/api/orders/${id}/status`, { status: newStatus });
  };

  const getStatusColor = (status) => {
    switch(status) {
      case 'Preparing': return 'bg-yellow-100 text-yellow-800';
      case 'Ready': return 'bg-blue-100 text-blue-800';
      case 'Out for Delivery': return 'bg-purple-100 text-purple-800';
      case 'Delivered': return 'bg-green-100 text-green-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <div>
      <h1 className="text-2xl font-bold text-gray-900 mb-6">Order Management</h1>
      
      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-gray-50 border-b border-gray-200">
              <th className="px-6 py-4 font-medium text-gray-500 text-sm">Order ID</th>
              <th className="px-6 py-4 font-medium text-gray-500 text-sm">Customer</th>
              <th className="px-6 py-4 font-medium text-gray-500 text-sm">Amount</th>
              <th className="px-6 py-4 font-medium text-gray-500 text-sm">Status</th>
              <th className="px-6 py-4 font-medium text-gray-500 text-sm">Time</th>
              <th className="px-6 py-4 font-medium text-gray-500 text-sm text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200">
            {orders.map(order => (
              <tr key={order._id} className="hover:bg-gray-50 transition-colors">
                <td className="px-6 py-4 text-sm font-medium text-gray-900">{order._id}</td>
                <td className="px-6 py-4 text-sm text-gray-600">{order.user.name}</td>
                <td className="px-6 py-4 text-sm text-gray-600">${order.totalPrice.toFixed(2)}</td>
                <td className="px-6 py-4 text-sm">
                  <span className={`px-3 py-1 rounded-full text-xs font-semibold ${getStatusColor(order.status)}`}>
                    {order.status}
                  </span>
                </td>
                <td className="px-6 py-4 text-sm text-gray-500">
                  {new Date(order.createdAt).toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})}
                </td>
                <td className="px-6 py-4 text-sm text-right space-x-2">
                  <select 
                    value={order.status}
                    onChange={(e) => updateStatus(order._id, e.target.value)}
                    className="border-gray-300 rounded-md shadow-sm focus:ring-sg-green focus:border-sg-green sm:text-sm py-1.5 pl-3 pr-8"
                  >
                    <option value="Preparing">Preparing</option>
                    <option value="Ready">Ready</option>
                    <option value="Out for Delivery">Out for Delivery</option>
                    <option value="Delivered">Delivered</option>
                  </select>
                </td>
              </tr>
            ))}
            {orders.length === 0 && (
              <tr>
                <td colSpan="6" className="px-6 py-8 text-center text-gray-500">No active orders.</td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
