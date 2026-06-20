import React, { useContext } from 'react';
import { CanteenContext } from '../context/CanteenContext';

const Admin = () => {
  const { orders, updateOrderStatus, menuItems, toggleStock } = useContext(CanteenContext);

  // Active prep queue
  const activeOrders = orders.filter((o) => o.status !== 'Completed');

  // Sorted by scheduled pickup slot (earliest first approximation)
  const sortedOrders = [...activeOrders].sort((a, b) => a.pickupTime.localeCompare(b.pickupTime));

  // Revenue analytics (completed orders)
  const completedOrders = orders.filter((o) => o.status === 'Completed');
  const totalRevenue = completedOrders.reduce((sum, order) => sum + order.total, 0);

  // Stock counters
  const outOfStockItems = menuItems.filter(item => !item.inStock);

  return (
    <div className="max-w-6xl mx-auto space-y-8">
      
      {/* Header */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h1 className="text-3xl font-black text-slate-800 dark:text-white tracking-tight leading-none margin-y-0">
            Canteen Kitchen Dashboard
          </h1>
          <p className="text-xs text-slate-400 mt-1">
            Track student pre-order preparation queues and adjust real-time pantry inventory.
          </p>
        </div>
        
        {/* Status Badge */}
        <span className="bg-emerald-500/10 border border-emerald-500/20 text-emerald-500 px-3.5 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider flex items-center gap-1.5 animate-pulse">
          <span className="w-2 h-2 rounded-full bg-emerald-500" />
          Kitchen Portal Online
        </span>
      </div>

      {/* Analytics Cards Row */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
        
        {/* Active Orders */}
        <div className="bg-white dark:bg-slate-950 rounded-2xl border border-slate-100 dark:border-slate-800 p-5 flex items-center gap-4 shadow-sm">
          <div className="w-12 h-12 bg-orange-50 dark:bg-orange-950/20 text-orange-500 rounded-xl flex items-center justify-center text-xl font-bold">
            🍳
          </div>
          <div>
            <div className="text-[10px] text-slate-400 uppercase font-black tracking-wider">Active Queue</div>
            <div className="text-2xl font-black text-slate-800 dark:text-slate-100 mt-0.5">{activeOrders.length} Orders</div>
          </div>
        </div>

        {/* Total Revenue */}
        <div className="bg-white dark:bg-slate-950 rounded-2xl border border-slate-100 dark:border-slate-800 p-5 flex items-center gap-4 shadow-sm">
          <div className="w-12 h-12 bg-emerald-50 dark:bg-emerald-950/20 text-emerald-500 rounded-xl flex items-center justify-center text-xl font-bold">
            💰
          </div>
          <div>
            <div className="text-[10px] text-slate-400 uppercase font-black tracking-wider">Mock Net Sales</div>
            <div className="text-2xl font-black text-slate-800 dark:text-slate-100 mt-0.5">₹{totalRevenue}</div>
          </div>
        </div>

        {/* Stock Alerts */}
        <div className="bg-white dark:bg-slate-950 rounded-2xl border border-slate-100 dark:border-slate-800 p-5 flex items-center gap-4 shadow-sm">
          <div className="w-12 h-12 bg-red-50 dark:bg-red-950/20 text-red-500 rounded-xl flex items-center justify-center text-xl font-bold">
            ⚠️
          </div>
          <div>
            <div className="text-[10px] text-slate-400 uppercase font-black tracking-wider">Out of Stock</div>
            <div className="text-2xl font-black text-slate-800 dark:text-slate-100 mt-0.5">{outOfStockItems.length} Dishes</div>
          </div>
        </div>

      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Left Side: Kitchen Order Dispatcher (7 Columns) */}
        <div className="lg:col-span-7 space-y-4">
          <div className="bg-white dark:bg-slate-950 rounded-2xl border border-slate-100 dark:border-slate-800 shadow-sm p-6 space-y-6">
            
            <h3 className="font-extrabold text-slate-850 dark:text-white border-b border-slate-50 dark:border-slate-900/50 pb-3 flex items-center justify-between">
              <span>👨‍🍳 Prep & Cook Dispatch Queue</span>
              <span className="text-[10px] bg-orange-100 dark:bg-orange-950 text-orange-600 dark:text-orange-400 font-bold px-2 py-0.5 rounded">
                Sorted by Pickup slot
              </span>
            </h3>

            {sortedOrders.length === 0 ? (
              <div className="text-center py-12 space-y-3">
                <div className="text-4xl text-slate-300">🍽️</div>
                <div className="font-bold text-slate-400 text-sm">All Orders Completed!</div>
                <p className="text-xs text-slate-400 max-w-xs mx-auto">No incoming student pre-orders currently in the kitchen pipeline.</p>
              </div>
            ) : (
              <div className="space-y-4">
                {sortedOrders.map((order) => (
                  <div 
                    key={order.id} 
                    className="p-4 rounded-xl border border-slate-100 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-900/50 space-y-3"
                  >
                    
                    {/* Top Order header */}
                    <div className="flex justify-between items-start gap-4">
                      <div>
                        <div className="flex items-center gap-2">
                          <span className="font-extrabold text-sm text-slate-850 dark:text-slate-200">
                            {order.id}
                          </span>
                          <span className="text-[10px] px-2 py-0.5 rounded font-black uppercase tracking-wider bg-orange-500/10 text-orange-500">
                            {order.pickupTime}
                          </span>
                        </div>
                        <span className="text-[10px] text-slate-400 font-bold">
                          Student: {order.userName} ({order.userRollNo})
                        </span>
                      </div>

                      {/* Right side current status */}
                      <span className={`text-[10px] uppercase font-black tracking-widest px-2 py-0.5 rounded ${
                        order.status === 'Placed' 
                          ? 'bg-blue-500/10 text-blue-500' 
                          : 'bg-amber-500/10 text-amber-500'
                      }`}>
                        {order.status}
                      </span>
                    </div>

                    {/* Order Items list */}
                    <div className="border-t border-dashed border-slate-200 dark:border-slate-850 pt-2 space-y-1">
                      {order.items.map((item, idx) => (
                        <div key={idx} className="flex justify-between text-xs font-semibold text-slate-600 dark:text-slate-400">
                          <span>🍔 {item.name} <span className="text-slate-400">x{item.quantity}</span></span>
                          <span>{item.isVeg ? '🟢 Veg' : '🔴 Non-Veg'}</span>
                        </div>
                      ))}
                    </div>

                    {/* Workflow status adjust triggers */}
                    <div className="flex gap-2 pt-2 border-t border-slate-100 dark:border-slate-850/50 justify-end">
                      {order.status === 'Placed' && (
                        <button
                          onClick={() => updateOrderStatus(order.id, 'Preparing')}
                          className="bg-amber-500 hover:bg-amber-600 text-white font-bold text-[10px] uppercase px-3 py-1.5 rounded-lg shadow-sm active:scale-95 transition"
                        >
                          🍳 Start Cooking
                        </button>
                      )}
                      {order.status === 'Preparing' && (
                        <button
                          onClick={() => updateOrderStatus(order.id, 'Ready')}
                          className="bg-emerald-500 hover:bg-emerald-600 text-white font-bold text-[10px] uppercase px-3 py-1.5 rounded-lg shadow-sm active:scale-95 transition"
                        >
                          🔔 Mark as Ready
                        </button>
                      )}
                      {order.status === 'Ready' && (
                        <button
                          onClick={() => updateOrderStatus(order.id, 'Completed')}
                          className="bg-slate-900 hover:bg-slate-850 dark:bg-slate-800 dark:hover:bg-slate-700 text-white font-bold text-[10px] uppercase px-3 py-1.5 rounded-lg shadow-sm active:scale-95 transition"
                        >
                          🎁 Hand Over Meal
                        </button>
                      )}
                    </div>

                  </div>
                ))}
              </div>
            )}

          </div>
        </div>

        {/* Right Side: Stock Inventory Toggles (5 Columns) */}
        <div className="lg:col-span-5 space-y-4">
          <div className="bg-white dark:bg-slate-950 rounded-2xl border border-slate-100 dark:border-slate-800 shadow-sm p-6 space-y-4">
            
            <h3 className="font-extrabold text-slate-850 dark:text-white border-b border-slate-50 dark:border-slate-900/50 pb-3 flex items-center justify-between">
              <span>📋 Live Pantry Stock Manager</span>
              <span className="text-[9px] text-slate-400 font-bold uppercase tracking-wider">
                Click to Toggle
              </span>
            </h3>

            <div className="divide-y divide-slate-100 dark:divide-slate-900/50 max-h-[480px] overflow-y-auto pr-1">
              {menuItems.map((item) => (
                <div key={item.id} className="flex justify-between items-center py-3 first:pt-0 last:pb-0">
                  <div className="flex items-center gap-2 max-w-[170px]">
                    <span className={`w-2 h-2 rounded-full flex-shrink-0 ${item.isVeg ? 'bg-emerald-500' : 'bg-red-500'}`} />
                    <div className="truncate">
                      <div className="text-xs font-bold text-slate-800 dark:text-slate-200 truncate">
                        {item.name}
                      </div>
                      <span className="text-[9px] text-slate-400 font-black">
                        ₹{item.price} | {item.category}
                      </span>
                    </div>
                  </div>

                  {/* Stock Availability Toggle Switch */}
                  <div className="flex items-center gap-2">
                    <span className={`text-[9px] font-black uppercase ${
                      item.inStock ? 'text-emerald-500' : 'text-red-500'
                    }`}>
                      {item.inStock ? 'In Stock' : 'Sold Out'}
                    </span>
                    <button
                      onClick={() => toggleStock(item.id)}
                      className={`relative inline-flex h-5 w-9 items-center rounded-full transition-colors ${
                        item.inStock ? 'bg-emerald-500' : 'bg-red-500'
                      }`}
                    >
                      <span
                        className={`inline-block h-3.5 w-3.5 transform rounded-full bg-white transition-transform ${
                          item.inStock ? 'translate-x-4.5' : 'translate-x-1'
                        }`}
                      />
                    </button>
                  </div>

                </div>
              ))}
            </div>

          </div>
        </div>

      </div>

    </div>
  );
};

export default Admin;
