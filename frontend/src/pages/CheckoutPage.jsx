import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { useStore } from '../context/StoreContext';
import { MaterialIcon } from '../components/common/MaterialIcon';

const PAYMENT_METHODS = [
  {
    id: 'upi',
    title: 'UPI',
    subtitle: 'GPay, PhonePe, Paytm',
    icon: 'qr_code_2',
    detail:
      'Instant UPI verification. You will be prompted to approve the request on your UPI app.',
  },
  {
    id: 'card',
    title: 'Credit / Debit Card',
    subtitle: 'Visa, Mastercard, Amex',
    icon: 'credit_card',
    detail:
      'All major Credit & Debit cards accepted with 3D Secure authentication.',
  },
  {
    id: 'gateway',
    title: 'Online Payment Gateway',
    subtitle: 'Netbanking & Wallets',
    icon: 'account_balance',
    detail:
      'Redirecting to our encrypted online payment gateway for Netbanking & Wallets.',
  },
  {
    id: 'cod',
    title: 'Cash on Delivery',
    subtitle: 'Pay upon arrival',
    icon: 'local_shipping',
    detail:
      'Pay in cash or UPI upon delivery. Available for orders under $1,500.',
  },
];

export function CheckoutPage() {
  const { cartItems, cartCount, updateCartQty, removeFromCart } = useStore();

  const [selectedPayment, setSelectedPayment] = useState('upi');
  const [couponInput, setCouponInput] = useState('');
  const [discountRate, setDiscountRate] = useState(0);
  const [couponFeedback, setCouponFeedback] = useState(null);
  const [orderConfirmed, setOrderConfirmed] = useState(false);

  const [formState, setFormState] = useState({
    customerName: '',
    mobileNumber: '',
    emailAddress: '',
    deliveryAddress: '',
    city: '',
    state: '',
    pinCode: '',
  });

  const subtotal = useMemo(
    () =>
      cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0),
    [cartItems]
  );

  const discount = subtotal * discountRate;
  const delivery = subtotal > 0 && subtotal < 250 ? 25 : 0;
  const finalTotal = Math.max(0, subtotal - discount + delivery);

  const activePaymentDetail =
    PAYMENT_METHODS.find((m) => m.id === selectedPayment)?.detail || '';

  const handleApplyCoupon = () => {
    const code = couponInput.trim().toUpperCase();
    if (code === 'AUREUS10' || code === 'VIP20') {
      const rate = code === 'VIP20' ? 0.2 : 0.1;
      setDiscountRate(rate);
      setCouponFeedback({
        isError: false,
        text: `${code} applied: ${rate * 100}% off your order.`,
      });
    } else if (code === '') {
      setDiscountRate(0);
      setCouponFeedback({
        isError: true,
        text: 'Please enter a valid promo code.',
      });
    } else {
      setDiscountRate(0);
      setCouponFeedback({
        isError: true,
        text: 'Invalid code. Try AUREUS10 for 10% off.',
      });
    }
  };

  const handleOrderSubmit = (e) => {
    e.preventDefault();
    setOrderConfirmed(true);
  };

  return (
    <div className="flex flex-col w-full">
      <section className="w-full px-margin-mobile md:px-margin py-space-xl">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-space-md mb-space-xl">
          <div className="flex flex-col gap-space-xs">
            <span className="font-label-sm text-label-sm uppercase text-secondary tracking-widest">
              AUREUS STUDIOS • BAG &amp; CHECKOUT
            </span>
            <h1 className="font-headline-lg-mobile md:font-headline-lg text-headline-lg-mobile md:text-headline-lg uppercase text-on-surface">
              Checkout
            </h1>
          </div>

          <div className="flex items-center gap-space-md">
            <span className="font-label-sm text-label-sm uppercase text-on-surface-variant">
              01. Bag
            </span>
            <span className="font-label-sm text-label-sm text-on-surface-variant">
              /
            </span>
            <span
              className={`font-label-sm text-label-sm uppercase ${
                orderConfirmed
                  ? 'text-on-surface-variant'
                  : 'text-on-surface font-semibold'
              }`}
            >
              02. Shipping &amp; Payment
            </span>
            <span className="font-label-sm text-label-sm text-on-surface-variant">
              /
            </span>
            <span
              className={`font-label-sm text-label-sm uppercase ${
                orderConfirmed
                  ? 'text-secondary font-semibold'
                  : 'text-on-surface-variant'
              }`}
            >
              03. Confirmation
            </span>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-space-xl items-start">
          {/* Left Column: Shipping & Payment Form */}
          <div className="lg:col-span-7 flex flex-col gap-space-xl">
            <form
              onSubmit={handleOrderSubmit}
              className="flex flex-col gap-space-xl"
            >
              {/* 01 Shipping & Delivery */}
              <div className="bg-surface-container-low p-space-lg flex flex-col gap-space-lg">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-space-sm">
                    <span className="font-label-sm text-label-sm uppercase text-secondary">
                      01
                    </span>
                    <h2 className="font-headline-sm text-headline-sm uppercase text-on-surface">
                      Shipping &amp; Delivery
                    </h2>
                  </div>
                  <span className="font-label-sm text-label-sm uppercase text-on-surface-variant">
                    All fields required
                  </span>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-space-md">
                  <div className="flex flex-col gap-space-xs md:col-span-2">
                    <label
                      htmlFor="customer-name"
                      className="font-label-sm text-label-sm uppercase text-on-surface-variant"
                    >
                      Customer Name
                    </label>
                    <input
                      id="customer-name"
                      type="text"
                      required
                      value={formState.customerName}
                      onChange={(e) =>
                        setFormState((s) => ({
                          ...s,
                          customerName: e.target.value,
                        }))
                      }
                      placeholder="ALEXANDER VANCE"
                      className="w-full bg-surface-container-lowest px-space-md py-space-sm font-body-md text-body-md text-on-surface placeholder-on-surface-variant/50 focus:outline-none"
                    />
                  </div>

                  <div className="flex flex-col gap-space-xs">
                    <label
                      htmlFor="mobile-number"
                      className="font-label-sm text-label-sm uppercase text-on-surface-variant"
                    >
                      Mobile Number
                    </label>
                    <input
                      id="mobile-number"
                      type="tel"
                      required
                      value={formState.mobileNumber}
                      onChange={(e) =>
                        setFormState((s) => ({
                          ...s,
                          mobileNumber: e.target.value,
                        }))
                      }
                      placeholder="+91 98765 43210"
                      className="w-full bg-surface-container-lowest px-space-md py-space-sm font-body-md text-body-md text-on-surface placeholder-on-surface-variant/50 focus:outline-none"
                    />
                  </div>

                  <div className="flex flex-col gap-space-xs">
                    <label
                      htmlFor="email-address"
                      className="font-label-sm text-label-sm uppercase text-on-surface-variant"
                    >
                      Email Address
                    </label>
                    <input
                      id="email-address"
                      type="email"
                      required
                      value={formState.emailAddress}
                      onChange={(e) =>
                        setFormState((s) => ({
                          ...s,
                          emailAddress: e.target.value,
                        }))
                      }
                      placeholder="ALEXANDER@AUREUS.COM"
                      className="w-full bg-surface-container-lowest px-space-md py-space-sm font-body-md text-body-md text-on-surface placeholder-on-surface-variant/50 focus:outline-none"
                    />
                  </div>

                  <div className="flex flex-col gap-space-xs md:col-span-2">
                    <label
                      htmlFor="delivery-address"
                      className="font-label-sm text-label-sm uppercase text-on-surface-variant"
                    >
                      Complete Delivery Address
                    </label>
                    <textarea
                      id="delivery-address"
                      rows={2}
                      required
                      value={formState.deliveryAddress}
                      onChange={(e) =>
                        setFormState((s) => ({
                          ...s,
                          deliveryAddress: e.target.value,
                        }))
                      }
                      placeholder="APARTMENT 4B, THE MONOLITH RESIDENCES, 14TH ROAD"
                      className="w-full bg-surface-container-lowest px-space-md py-space-sm font-body-md text-body-md text-on-surface placeholder-on-surface-variant/50 focus:outline-none resize-none"
                    />
                  </div>

                  <div className="flex flex-col gap-space-xs">
                    <label
                      htmlFor="city"
                      className="font-label-sm text-label-sm uppercase text-on-surface-variant"
                    >
                      City
                    </label>
                    <input
                      id="city"
                      type="text"
                      required
                      value={formState.city}
                      onChange={(e) =>
                        setFormState((s) => ({ ...s, city: e.target.value }))
                      }
                      placeholder="MUMBAI"
                      className="w-full bg-surface-container-lowest px-space-md py-space-sm font-body-md text-body-md text-on-surface placeholder-on-surface-variant/50 focus:outline-none"
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-space-md">
                    <div className="flex flex-col gap-space-xs">
                      <label
                        htmlFor="state"
                        className="font-label-sm text-label-sm uppercase text-on-surface-variant"
                      >
                        State
                      </label>
                      <input
                        id="state"
                        type="text"
                        required
                        value={formState.state}
                        onChange={(e) =>
                          setFormState((s) => ({ ...s, state: e.target.value }))
                        }
                        placeholder="MAHARASHTRA"
                        className="w-full bg-surface-container-lowest px-space-md py-space-sm font-body-md text-body-md text-on-surface placeholder-on-surface-variant/50 focus:outline-none"
                      />
                    </div>
                    <div className="flex flex-col gap-space-xs">
                      <label
                        htmlFor="pin-code"
                        className="font-label-sm text-label-sm uppercase text-on-surface-variant"
                      >
                        PIN Code
                      </label>
                      <input
                        id="pin-code"
                        type="text"
                        required
                        value={formState.pinCode}
                        onChange={(e) =>
                          setFormState((s) => ({
                            ...s,
                            pinCode: e.target.value,
                          }))
                        }
                        placeholder="400050"
                        className="w-full bg-surface-container-lowest px-space-md py-space-sm font-body-md text-body-md text-on-surface placeholder-on-surface-variant/50 focus:outline-none"
                      />
                    </div>
                  </div>
                </div>
              </div>

              {/* 02 Payment Options */}
              <div className="bg-surface-container-low p-space-lg flex flex-col gap-space-lg">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-space-sm">
                    <span className="font-label-sm text-label-sm uppercase text-secondary">
                      02
                    </span>
                    <h2 className="font-headline-sm text-headline-sm uppercase text-on-surface">
                      Payment Options
                    </h2>
                  </div>
                  <div className="flex items-center gap-space-xs text-secondary">
                    <MaterialIcon
                      name="verified_user"
                      filled
                      className="text-[16px]"
                    />
                    <span className="font-label-sm text-label-sm uppercase">
                      Encrypted
                    </span>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-space-md">
                  {PAYMENT_METHODS.map((method) => {
                    const active = selectedPayment === method.id;
                    return (
                      <button
                        key={method.id}
                        type="button"
                        onClick={() => setSelectedPayment(method.id)}
                        className={`flex items-start justify-between p-space-md text-left transition-colors ${
                          active
                            ? 'bg-primary text-on-primary'
                            : 'bg-surface-container-lowest text-on-surface hover:bg-surface-container'
                        }`}
                      >
                        <div className="flex flex-col gap-space-xs">
                          <span className="font-label-lg text-label-lg uppercase">
                            {method.title}
                          </span>
                          <span
                            className={`font-body-sm text-body-sm ${
                              active ? 'opacity-80' : 'text-on-surface-variant'
                            }`}
                          >
                            {method.subtitle}
                          </span>
                        </div>
                        <MaterialIcon name={method.icon} className="text-[20px]" />
                      </button>
                    );
                  })}
                </div>

                <div className="bg-surface-container-lowest p-space-md flex items-center justify-between gap-space-md">
                  <div className="flex items-center gap-space-sm">
                    <MaterialIcon
                      name="bolt"
                      className="text-secondary text-[20px]"
                    />
                    <span className="font-body-sm text-body-sm text-on-surface">
                      {activePaymentDetail}
                    </span>
                  </div>
                  <span className="font-label-sm text-label-sm uppercase text-secondary shrink-0">
                    Selected
                  </span>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-space-md pt-space-sm">
                <div className="flex items-center gap-space-sm bg-surface-container-low px-space-md py-space-sm">
                  <MaterialIcon
                    name="lock"
                    filled
                    className="text-on-surface text-[18px]"
                  />
                  <div className="flex flex-col">
                    <span className="font-label-sm text-label-sm uppercase text-on-surface">
                      256-Bit SSL Security
                    </span>
                    <span className="font-body-sm text-body-sm text-on-surface-variant">
                      Your payment data is encrypted
                    </span>
                  </div>
                </div>

                <button
                  type="submit"
                  className={`px-space-xl py-space-md font-label-lg text-label-lg uppercase transition-colors flex items-center justify-center gap-space-sm ${
                    orderConfirmed
                      ? 'bg-secondary text-on-secondary'
                      : 'bg-primary text-on-primary hover:bg-primary-container'
                  }`}
                >
                  <span>
                    {orderConfirmed ? 'Order Confirmed' : 'Complete Order'}
                  </span>
                  <MaterialIcon
                    name={orderConfirmed ? 'check' : 'arrow_forward'}
                    className="text-[18px]"
                  />
                </button>
              </div>
            </form>
          </div>

          {/* Right Column: Sticky Order Summary */}
          <aside className="lg:col-span-5 lg:sticky lg:top-24 bg-surface-container-low p-space-lg flex flex-col gap-space-lg">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-space-sm">
                <span className="font-label-sm text-label-sm uppercase text-secondary">
                  03
                </span>
                <h2 className="font-headline-sm text-headline-sm uppercase text-on-surface">
                  Order Summary
                </h2>
              </div>
              <span className="bg-secondary-container text-on-secondary-container px-space-sm py-space-xs font-label-sm text-label-sm uppercase">
                {cartCount} {cartCount === 1 ? 'Item' : 'Items'}
              </span>
            </div>

            {cartItems.length > 0 ? (
              <div className="flex flex-col gap-space-md">
                {cartItems.map((item) => (
                  <div
                    key={`${item.id}-${item.meta}`}
                    className="cart-item bg-surface-container-lowest p-space-md flex gap-space-md items-start"
                  >
                    <img
                      src={item.image}
                      alt={item.name}
                      className="w-20 h-24 object-cover bg-surface-container shrink-0"
                    />
                    <div className="flex-1 min-w-0 flex flex-col justify-between gap-space-sm">
                      <div className="flex items-start justify-between gap-space-sm">
                        <div className="min-w-0">
                          <h3 className="font-title-lg text-title-lg uppercase text-on-surface truncate">
                            {item.name}
                          </h3>
                          <p className="font-label-sm text-label-sm uppercase text-on-surface-variant">
                            {item.meta}
                          </p>
                        </div>
                        <button
                          type="button"
                          aria-label="Remove item"
                          onClick={() => removeFromCart(item.id, item.meta)}
                          className="text-on-surface-variant hover:text-error transition-colors shrink-0"
                        >
                          <MaterialIcon name="close" className="text-[18px]" />
                        </button>
                      </div>

                      <div className="flex items-center justify-between">
                        <div className="flex items-center bg-surface-container-low">
                          <button
                            type="button"
                            onClick={() =>
                              updateCartQty(item.id, item.meta, -1)
                            }
                            className="w-7 h-7 flex items-center justify-center text-on-surface hover:bg-surface-container transition-colors font-label-lg text-label-lg"
                          >
                            −
                          </button>
                          <span className="w-8 text-center font-label-sm text-label-sm text-on-surface">
                            {item.quantity}
                          </span>
                          <button
                            type="button"
                            onClick={() => updateCartQty(item.id, item.meta, 1)}
                            className="w-7 h-7 flex items-center justify-center text-on-surface hover:bg-surface-container transition-colors font-label-lg text-label-lg"
                          >
                            +
                          </button>
                        </div>
                        <span className="font-body-md text-body-md font-semibold text-on-surface">
                          ${(item.price * item.quantity).toFixed(2)}
                        </span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="bg-surface-container-lowest p-space-lg text-center flex flex-col gap-space-sm">
                <p className="font-body-md text-body-md text-on-surface-variant">
                  Your shopping bag is currently empty.
                </p>
                <Link
                  to="/catalog"
                  className="inline-block mx-auto px-space-md py-space-sm bg-primary text-on-primary font-label-lg text-label-lg uppercase"
                >
                  Browse Catalog
                </Link>
              </div>
            )}

            {/* Promo Coupon Code */}
            <div className="flex flex-col gap-space-xs">
              <label
                htmlFor="coupon-input"
                className="font-label-sm text-label-sm uppercase text-on-surface-variant"
              >
                Promo Coupon Code
              </label>
              <div className="flex w-full bg-surface-container-lowest">
                <input
                  id="coupon-input"
                  type="text"
                  value={couponInput}
                  onChange={(e) => setCouponInput(e.target.value)}
                  placeholder="TRY AUREUS10"
                  className="flex-1 px-space-md py-space-sm bg-transparent font-label-sm text-label-sm uppercase text-on-surface placeholder-on-surface-variant/60 focus:outline-none"
                />
                <button
                  type="button"
                  onClick={handleApplyCoupon}
                  className="px-space-md py-space-sm bg-primary text-on-primary font-label-lg text-label-lg uppercase hover:bg-primary-container transition-colors"
                >
                  Apply
                </button>
              </div>
              {couponFeedback && (
                <span
                  className={`font-body-sm text-body-sm ${
                    couponFeedback.isError ? 'text-error' : 'text-secondary'
                  }`}
                >
                  {couponFeedback.text}
                </span>
              )}
            </div>

            {/* Summary Totals */}
            <div className="bg-surface-container-lowest p-space-md flex flex-col gap-space-sm">
              <div className="flex items-center justify-between">
                <span className="font-body-md text-body-md text-on-surface-variant">
                  Subtotal
                </span>
                <span className="font-body-md text-body-md text-on-surface">
                  ${subtotal.toFixed(2)}
                </span>
              </div>
              <div className="flex items-center justify-between">
                <span className="font-body-md text-body-md text-on-surface-variant">
                  Coupon Discount
                </span>
                <span className="font-body-md text-body-md text-secondary">
                  -${discount.toFixed(2)}
                </span>
              </div>
              <div className="flex items-center justify-between">
                <span className="font-body-md text-body-md text-on-surface-variant">
                  Delivery Charges
                </span>
                <span className="font-body-md text-body-md text-on-surface">
                  {delivery === 0 ? 'Complimentary' : `$${delivery.toFixed(2)}`}
                </span>
              </div>
              <div className="pt-space-sm mt-space-xs bg-surface-container-low -mx-space-md -mb-space-md px-space-md py-space-md flex items-center justify-between">
                <span className="font-title-lg text-title-lg uppercase text-on-surface">
                  Final Payable
                </span>
                <span className="font-headline-sm text-headline-sm text-on-surface">
                  ${finalTotal.toFixed(2)}
                </span>
              </div>
            </div>
          </aside>
        </div>
      </section>
    </div>
  );
}
