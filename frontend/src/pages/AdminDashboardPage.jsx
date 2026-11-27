import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ADMIN_INITIAL_INVENTORY,
  ADMIN_KPI_CARDS,
  ADMIN_MONTHLY_REVENUE,
  ADMIN_RECENT_ORDERS,
} from '../data/products';
import { MaterialIcon } from '../components/common/MaterialIcon';

export function AdminDashboardPage() {
  const [inventory, setInventory] = useState(ADMIN_INITIAL_INVENTORY);
  const [modalOpen, setModalOpen] = useState(false);
  const [newProduct, setNewProduct] = useState({
    name: '',
    color: 'Obsidian Black',
    sku: '',
    category: 'Outerwear',
    price: '$450.00',
    stockCount: '18',
  });

  const handleDeleteSku = (sku) => {
    setInventory((prev) => prev.filter((item) => item.sku !== sku));
  };

  const handleAddProduct = (e) => {
    e.preventDefault();
    if (!newProduct.name.trim() || !newProduct.sku.trim()) return;
    const count = parseInt(newProduct.stockCount, 10) || 10;
    setInventory((prev) => [
      {
        id: newProduct.sku,
        name: newProduct.name.trim(),
        color: newProduct.color.trim() || 'Obsidian Black',
        sku: newProduct.sku.trim().toUpperCase(),
        category: newProduct.category,
        price: newProduct.price.startsWith('$')
          ? newProduct.price
          : `$${newProduct.price}`,
        discountLabel: 'New Release',
        discountHighlight: true,
        stockLabel: count <= 5 ? `${count} Low Stock` : `${count} In Stock`,
        lowStock: count <= 5,
        image: ADMIN_INITIAL_INVENTORY[0].image,
      },
      ...prev,
    ]);
    setNewProduct({
      name: '',
      color: 'Obsidian Black',
      sku: '',
      category: 'Outerwear',
      price: '$450.00',
      stockCount: '18',
    });
    setModalOpen(false);
  };

  return (
    <div className="flex flex-col w-full">
      <div className="px-margin-mobile md:px-margin py-space-lg flex flex-col gap-space-xl">
        {/* 01 / Executive Summary */}
        <div className="flex flex-col gap-space-md">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-space-sm">
            <div>
              <span className="font-label-sm text-label-sm uppercase text-secondary tracking-widest block mb-1">
                01 / EXECUTIVE SUMMARY
              </span>
              <h2 className="font-headline-md text-headline-md uppercase text-on-surface">
                Performance Overview
              </h2>
            </div>
            <div className="flex items-center gap-space-sm">
              <span className="font-label-sm text-label-sm uppercase text-on-surface-variant">
                Q4 2024 • LIVE SYNC
              </span>
              <span className="w-2 h-2 bg-secondary inline-block" />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-gutter">
            {ADMIN_KPI_CARDS.map((card) => {
              const isError = card.variant === 'error';
              const isNeutral = card.variant === 'neutral';
              return (
                <div
                  key={card.label}
                  className={`bg-surface-container-lowest p-6 shadow-sm flex flex-col justify-between gap-space-md group transition-colors duration-300 ${
                    isError
                      ? 'hover:bg-error hover:text-on-error'
                      : 'hover:bg-primary hover:text-on-primary'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span
                      className={`font-label-sm text-label-sm uppercase text-on-surface-variant ${
                        isError
                          ? 'group-hover:text-on-error/80'
                          : 'group-hover:text-on-primary/70'
                      }`}
                    >
                      {card.label}
                    </span>
                    <MaterialIcon
                      name={card.icon}
                      className={`text-[20px] ${
                        isError
                          ? 'text-error group-hover:text-on-error'
                          : isNeutral
                            ? 'text-on-surface group-hover:text-on-primary'
                            : card.label === 'Total Sales'
                              ? 'text-secondary group-hover:text-secondary-fixed'
                              : 'text-on-surface group-hover:text-on-primary'
                      }`}
                    />
                  </div>
                  <div>
                    <div
                      className={`font-headline-lg-mobile md:font-headline-lg text-headline-lg-mobile md:text-headline-lg tracking-tight ${
                        isError ? 'text-error group-hover:text-on-error' : ''
                      }`}
                    >
                      {card.value}
                    </div>
                    <div className="flex items-center gap-1 mt-2">
                      {card.trendIcon && (
                        <MaterialIcon
                          name={card.trendIcon}
                          className="text-[14px] text-secondary group-hover:text-secondary-fixed"
                        />
                      )}
                      <span
                        className={`font-label-sm text-label-sm uppercase ${
                          isError
                            ? 'text-error group-hover:text-on-error/90'
                            : isNeutral
                              ? 'text-on-surface-variant group-hover:text-on-primary/70'
                              : 'text-secondary group-hover:text-secondary-fixed'
                        }`}
                      >
                        {card.delta}
                      </span>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* 02 / Analytics & 03 / Fulfillment */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter items-stretch">
          <div className="lg:col-span-8 bg-surface-container-lowest p-8 shadow-sm flex flex-col justify-between">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-space-sm mb-8">
              <div>
                <span className="font-label-sm text-label-sm uppercase text-secondary tracking-widest block mb-1">
                  02 / ANALYTICS
                </span>
                <h3 className="font-headline-sm text-headline-sm uppercase text-on-surface">
                  Monthly Revenue &amp; Sales
                </h3>
              </div>
              <div className="flex items-center gap-space-md">
                <div className="flex items-center gap-2">
                  <span className="w-3 h-3 bg-primary inline-block" />
                  <span className="font-label-sm text-label-sm uppercase text-on-surface-variant">
                    Revenue ($)
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="w-3 h-3 bg-secondary-fixed-dim inline-block" />
                  <span className="font-label-sm text-label-sm uppercase text-on-surface-variant">
                    Target
                  </span>
                </div>
              </div>
            </div>

            <div className="relative w-full h-64 flex items-end justify-between gap-4 pt-6 pb-2">
              {ADMIN_MONTHLY_REVENUE.map((bar) => (
                <div
                  key={bar.month}
                  className="flex-1 flex flex-col items-center gap-2 h-full justify-end group"
                >
                  <div className="w-full max-w-[40px] bg-surface-container relative h-full flex items-end">
                    <div
                      className={`w-full transition-all duration-500 ${
                        bar.highlight
                          ? 'bg-secondary'
                          : 'bg-primary group-hover:bg-secondary'
                      }`}
                      style={{ height: bar.height }}
                    />
                  </div>
                  <span
                    className={`font-label-sm text-label-sm uppercase ${
                      bar.highlight
                        ? 'text-on-surface font-semibold'
                        : 'text-on-surface-variant'
                    }`}
                  >
                    {bar.month}
                  </span>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-4 bg-surface-container-low p-8 flex flex-col justify-between">
            <div>
              <span className="font-label-sm text-label-sm uppercase text-secondary tracking-widest block mb-1">
                03 / FULFILLMENT
              </span>
              <h3 className="font-headline-sm text-headline-sm uppercase text-on-surface mb-6">
                Order Status Breakdown
              </h3>
            </div>

            <div className="flex items-center justify-center my-4">
              <svg className="w-40 h-40" viewBox="0 0 120 120">
                <circle
                  className="text-surface-container-highest"
                  cx="60"
                  cy="60"
                  fill="none"
                  r="48"
                  stroke="currentColor"
                  strokeWidth="12"
                />
                <circle
                  className="text-primary"
                  cx="60"
                  cy="60"
                  fill="none"
                  r="48"
                  stroke="currentColor"
                  strokeDasharray="180 301.59"
                  strokeDashoffset="0"
                  strokeWidth="12"
                  transform="rotate(-90 60 60)"
                />
                <circle
                  className="text-secondary"
                  cx="60"
                  cy="60"
                  fill="none"
                  r="48"
                  stroke="currentColor"
                  strokeDasharray="80 301.59"
                  strokeDashoffset="-180"
                  strokeWidth="12"
                  transform="rotate(-90 60 60)"
                />
                <text
                  className="fill-on-surface font-headline-sm text-[18px] font-bold"
                  textAnchor="middle"
                  x="60"
                  y="57"
                >
                  184
                </text>
                <text
                  className="fill-on-surface-variant font-label-sm text-[8px] uppercase tracking-widest"
                  textAnchor="middle"
                  x="60"
                  y="72"
                >
                  TOTAL
                </text>
              </svg>
            </div>

            <div className="flex flex-col gap-space-sm mt-4">
              <div className="flex items-center justify-between py-2 bg-surface-container-lowest px-4">
                <div className="flex items-center gap-2">
                  <span className="w-2.5 h-2.5 bg-primary inline-block" />
                  <span className="font-label-lg text-label-lg uppercase text-on-surface">
                    Delivered
                  </span>
                </div>
                <span className="font-body-md text-body-md font-semibold text-on-surface">
                  60% (110)
                </span>
              </div>
              <div className="flex items-center justify-between py-2 bg-surface-container-lowest px-4">
                <div className="flex items-center gap-2">
                  <span className="w-2.5 h-2.5 bg-secondary inline-block" />
                  <span className="font-label-lg text-label-lg uppercase text-on-surface">
                    Shipped
                  </span>
                </div>
                <span className="font-body-md text-body-md font-semibold text-on-surface">
                  26% (48)
                </span>
              </div>
              <div className="flex items-center justify-between py-2 bg-surface-container-lowest px-4">
                <div className="flex items-center gap-2">
                  <span className="w-2.5 h-2.5 bg-surface-container-highest inline-block" />
                  <span className="font-label-lg text-label-lg uppercase text-on-surface">
                    Processing
                  </span>
                </div>
                <span className="font-body-md text-body-md font-semibold text-on-surface">
                  14% (26)
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* 04 / Catalog Control & 05 / Dispatch Log */}
        <div className="flex flex-col gap-space-lg">
          <div className="bg-surface-container-lowest p-6 md:p-8 shadow-sm">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-space-md mb-6">
              <div>
                <span className="font-label-sm text-label-sm uppercase text-secondary tracking-widest block mb-1">
                  04 / CATALOG CONTROL
                </span>
                <h3 className="font-headline-sm text-headline-sm uppercase text-on-surface">
                  Product &amp; Inventory Management
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setModalOpen(true)}
                className="bg-primary text-on-primary px-6 py-3 font-label-lg text-label-lg uppercase tracking-widest hover:bg-primary-container transition-colors flex items-center gap-2 self-start sm:self-auto"
              >
                <MaterialIcon name="add" className="text-[18px]" />
                Add New Product
              </button>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-surface-container-low">
                    <th className="py-3 px-4 font-label-sm text-label-sm uppercase text-on-surface-variant">
                      Product
                    </th>
                    <th className="py-3 px-4 font-label-sm text-label-sm uppercase text-on-surface-variant">
                      SKU
                    </th>
                    <th className="py-3 px-4 font-label-sm text-label-sm uppercase text-on-surface-variant">
                      Category
                    </th>
                    <th className="py-3 px-4 font-label-sm text-label-sm uppercase text-on-surface-variant">
                      Price &amp; Discount
                    </th>
                    <th className="py-3 px-4 font-label-sm text-label-sm uppercase text-on-surface-variant">
                      Stock Count
                    </th>
                    <th className="py-3 px-4 font-label-sm text-label-sm uppercase text-on-surface-variant text-right">
                      Actions
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {inventory.map((item, idx) => (
                    <tr
                      key={item.sku}
                      className={`${
                        idx % 2 === 1 ? 'bg-surface-container-low/30' : ''
                      } hover:bg-surface-container-low/60 transition-colors`}
                    >
                      <td className="py-4 px-4">
                        <div className="flex items-center gap-space-md">
                          <img
                            src={item.image}
                            alt={item.name}
                            className="w-12 h-14 object-cover bg-surface-container"
                          />
                          <div>
                            <div className="font-title-lg text-title-lg uppercase text-on-surface">
                              {item.name}
                            </div>
                            <div className="font-body-sm text-body-sm text-on-surface-variant">
                              {item.color}
                            </div>
                          </div>
                        </div>
                      </td>
                      <td className="py-4 px-4 font-body-sm text-body-sm text-on-surface-variant">
                        {item.sku}
                      </td>
                      <td className="py-4 px-4 font-label-sm text-label-sm uppercase text-on-surface">
                        {item.category}
                      </td>
                      <td className="py-4 px-4">
                        <div className="font-body-md text-body-md font-semibold text-on-surface">
                          {item.price}
                        </div>
                        <div
                          className={`font-label-sm text-label-sm uppercase ${
                            item.discountHighlight
                              ? 'text-secondary'
                              : 'text-on-surface-variant'
                          }`}
                        >
                          {item.discountLabel}
                        </div>
                      </td>
                      <td className="py-4 px-4">
                        <span
                          className={`px-3 py-1 font-label-sm text-label-sm uppercase ${
                            item.lowStock
                              ? 'bg-error-container text-on-error-container'
                              : 'bg-surface-container text-on-surface'
                          }`}
                        >
                          {item.stockLabel}
                        </span>
                      </td>
                      <td className="py-4 px-4 text-right">
                        <div className="flex items-center justify-end gap-2">
                          <Link
                            to="/product"
                            aria-label="Edit"
                            className="p-2 text-on-surface-variant hover:text-primary transition-colors"
                          >
                            <MaterialIcon name="edit" className="text-[18px]" />
                          </Link>
                          <button
                            type="button"
                            aria-label="Delete"
                            onClick={() => handleDeleteSku(item.sku)}
                            className="p-2 text-on-surface-variant hover:text-error transition-colors"
                          >
                            <MaterialIcon
                              name="delete"
                              className="text-[18px]"
                            />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <div className="bg-surface-container-lowest p-6 md:p-8 shadow-sm">
            <div className="flex items-center justify-between mb-6">
              <div>
                <span className="font-label-sm text-label-sm uppercase text-secondary tracking-widest block mb-1">
                  05 / DISPATCH LOG
                </span>
                <h3 className="font-headline-sm text-headline-sm uppercase text-on-surface">
                  Recent Customer Orders
                </h3>
              </div>
              <Link
                to="/checkout"
                className="font-label-lg text-label-lg uppercase text-on-surface hover:text-secondary transition-colors"
              >
                View All Orders →
              </Link>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-surface-container-low">
                    <th className="py-3 px-4 font-label-sm text-label-sm uppercase text-on-surface-variant">
                      Order ID
                    </th>
                    <th className="py-3 px-4 font-label-sm text-label-sm uppercase text-on-surface-variant">
                      Customer
                    </th>
                    <th className="py-3 px-4 font-label-sm text-label-sm uppercase text-on-surface-variant">
                      Items
                    </th>
                    <th className="py-3 px-4 font-label-sm text-label-sm uppercase text-on-surface-variant">
                      Total
                    </th>
                    <th className="py-3 px-4 font-label-sm text-label-sm uppercase text-on-surface-variant text-right">
                      Status
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {ADMIN_RECENT_ORDERS.map((order, idx) => (
                    <tr
                      key={order.id}
                      className={`${
                        idx % 2 === 1 ? 'bg-surface-container-low/30' : ''
                      } hover:bg-surface-container-low/60 transition-colors`}
                    >
                      <td className="py-4 px-4 font-label-lg text-label-lg text-on-surface">
                        {order.id}
                      </td>
                      <td className="py-4 px-4 font-body-md text-body-md text-on-surface">
                        {order.customer}
                      </td>
                      <td className="py-4 px-4 font-body-sm text-body-sm text-on-surface-variant">
                        {order.items}
                      </td>
                      <td className="py-4 px-4 font-body-md text-body-md font-semibold text-on-surface">
                        {order.total}
                      </td>
                      <td className="py-4 px-4 text-right">
                        <span
                          className={`px-3 py-1 font-label-sm text-label-sm uppercase ${order.badgeClass}`}
                        >
                          {order.status}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>

      {/* Add New Product Modal */}
      {modalOpen && (
        <div
          className="fixed inset-0 z-50 bg-primary/40 backdrop-blur-sm flex items-center justify-center p-space-md"
          onClick={(e) => {
            if (e.target === e.currentTarget) setModalOpen(false);
          }}
        >
          <div className="bg-surface-container-lowest w-full max-w-md p-space-lg shadow-xl flex flex-col gap-space-md">
            <div className="flex items-center justify-between">
              <span className="font-label-lg text-label-lg uppercase text-secondary">
                Add New SKU
              </span>
              <button
                type="button"
                aria-label="Close modal"
                onClick={() => setModalOpen(false)}
                className="p-1 text-on-surface hover:text-secondary"
              >
                <MaterialIcon name="close" className="text-[20px]" />
              </button>
            </div>
            <form onSubmit={handleAddProduct} className="flex flex-col gap-space-sm">
              <input
                type="text"
                required
                placeholder="GARMENT NAME"
                value={newProduct.name}
                onChange={(e) =>
                  setNewProduct((p) => ({ ...p, name: e.target.value }))
                }
                className="bg-surface-container-low px-space-md py-space-sm font-body-md text-body-md text-on-surface focus:outline-none"
              />
              <div className="grid grid-cols-2 gap-space-sm">
                <input
                  type="text"
                  required
                  placeholder="SKU (E.G. AUR-JK-021)"
                  value={newProduct.sku}
                  onChange={(e) =>
                    setNewProduct((p) => ({ ...p, sku: e.target.value }))
                  }
                  className="bg-surface-container-low px-space-md py-space-sm font-body-md text-body-md text-on-surface focus:outline-none"
                />
                <input
                  type="text"
                  placeholder="COLORWAY"
                  value={newProduct.color}
                  onChange={(e) =>
                    setNewProduct((p) => ({ ...p, color: e.target.value }))
                  }
                  className="bg-surface-container-low px-space-md py-space-sm font-body-md text-body-md text-on-surface focus:outline-none"
                />
              </div>
              <div className="grid grid-cols-3 gap-space-sm">
                <select
                  value={newProduct.category}
                  onChange={(e) =>
                    setNewProduct((p) => ({ ...p, category: e.target.value }))
                  }
                  className="bg-surface-container-low px-space-sm py-space-sm font-label-sm text-label-sm uppercase text-on-surface focus:outline-none"
                >
                  <option value="Outerwear">Outerwear</option>
                  <option value="Knitwear">Knitwear</option>
                  <option value="Tailoring">Tailoring</option>
                  <option value="Accessories">Accessories</option>
                </select>
                <input
                  type="text"
                  placeholder="$450.00"
                  value={newProduct.price}
                  onChange={(e) =>
                    setNewProduct((p) => ({ ...p, price: e.target.value }))
                  }
                  className="bg-surface-container-low px-space-md py-space-sm font-body-md text-body-md text-on-surface focus:outline-none"
                />
                <input
                  type="number"
                  min="1"
                  placeholder="STOCK"
                  value={newProduct.stockCount}
                  onChange={(e) =>
                    setNewProduct((p) => ({ ...p, stockCount: e.target.value }))
                  }
                  className="bg-surface-container-low px-space-md py-space-sm font-body-md text-body-md text-on-surface focus:outline-none"
                />
              </div>
              <button
                type="submit"
                className="mt-space-sm w-full py-space-sm bg-primary text-on-primary font-label-lg text-label-lg uppercase hover:bg-primary-container transition-colors"
              >
                Publish to Catalog
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
