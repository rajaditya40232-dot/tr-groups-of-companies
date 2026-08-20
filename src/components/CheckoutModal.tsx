import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { 
  X, 
  MapPin, 
  CreditCard, 
  QrCode, 
  Truck, 
  ShieldCheck, 
  CheckCircle2, 
  ArrowRight, 
  Sparkles, 
  Building, 
  User, 
  Phone, 
  Mail, 
  Lock,
  Clock,
  Info
} from 'lucide-react';
import { OrderAddress, Order } from '../types';
import { OFFICIAL_INFO } from '../data/mockData';

export const CheckoutModal: React.FC = () => {
  const { 
    isCheckoutOpen, 
    setIsCheckoutOpen, 
    cart, 
    cartSubtotal, 
    cartTotal, 
    couponDiscount, 
    appliedCoupon,
    placeOrder,
    showToast
  } = useApp() as any;

  const [step, setStep] = useState<1 | 2>(1); // Step 1: Address & Delivery, Step 2: Payment & Confirmation

  // Address state
  const [address, setAddress] = useState<OrderAddress>({
    fullName: OFFICIAL_INFO.founderName,
    phone: OFFICIAL_INFO.founderPhone,
    email: OFFICIAL_INFO.founderEmail,
    flatPlot: 'Tower 4, Flat 1202',
    street: 'Sector 62 Institutional Belt',
    landmark: 'Near Metro Station',
    sectorArea: 'Sector 62',
    city: 'Noida',
    pincode: '201301',
    addressType: 'Work'
  });

  // Payment state
  const [paymentMethod, setPaymentMethod] = useState<Order['paymentMethod']>('UPI');
  const [cardNumber, setCardNumber] = useState('4532 •••• •••• 8812');
  const [cardExpiry, setCardExpiry] = useState('12/28');
  const [cardCvv, setCardCvv] = useState('789');
  const [isProcessing, setIsProcessing] = useState(false);

  if (!isCheckoutOpen) return null;

  const handleNextStep = (e: React.FormEvent) => {
    e.preventDefault();
    if (!address.fullName || !address.phone || !address.street) {
      if (showToast) showToast('Please fill all required address fields', 'error');
      return;
    }
    setStep(2);
  };

  const handleCompleteOrder = async () => {
    setIsProcessing(true);
    setTimeout(() => {
      placeOrder(address, paymentMethod);
      setIsProcessing(false);
    }, 800);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#0a0a0a]/85 backdrop-blur-md animate-fadeIn">
      <div className="relative w-full max-w-2xl bg-[#111111] border border-white/10 rounded-3xl overflow-hidden shadow-2xl max-h-[90vh] flex flex-col justify-between">
        {/* Header */}
        <div className="p-6 border-b border-white/10 flex items-center justify-between bg-[#0a0a0a]">
          <div>
            <span className="text-[10px] font-mono font-bold uppercase tracking-[0.2em] text-[#d4af37]">
              Eatohub Secure Checkout
            </span>
            <h3 className="text-xl font-heading font-black text-white mt-0.5">
              {step === 1 ? 'Step 1: Delivery Address & Details' : 'Step 2: Payment & Order Confirmation'}
            </h3>
          </div>

          <button
            onClick={() => setIsCheckoutOpen(false)}
            className="w-9 h-9 rounded-full bg-[#161616] text-[#888888] hover:text-white flex items-center justify-center border border-white/5 cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-6 overflow-y-auto space-y-6 flex-1">
          {/* STEP 1: ADDRESS & CONTACT */}
          {step === 1 && (
            <form onSubmit={handleNextStep} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="text-xs font-semibold text-[#cccccc] block mb-1">Full Name *</label>
                  <div className="relative">
                    <input
                      type="text"
                      required
                      value={address.fullName}
                      onChange={(e) => setAddress({ ...address, fullName: e.target.value })}
                      className="w-full bg-[#0a0a0a] text-xs text-white px-3 py-2.5 pl-8 rounded-xl border border-white/10 focus:outline-none focus:border-[#d4af37]"
                    />
                    <User className="w-3.5 h-3.5 text-[#666666] absolute left-2.5 top-3" />
                  </div>
                </div>

                <div>
                  <label className="text-xs font-semibold text-[#cccccc] block mb-1">Contact Phone *</label>
                  <div className="relative">
                    <input
                      type="tel"
                      required
                      value={address.phone}
                      onChange={(e) => setAddress({ ...address, phone: e.target.value })}
                      className="w-full bg-[#0a0a0a] text-xs text-white px-3 py-2.5 pl-8 rounded-xl border border-white/10 focus:outline-none focus:border-[#d4af37]"
                    />
                    <Phone className="w-3.5 h-3.5 text-[#666666] absolute left-2.5 top-3" />
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="text-xs font-semibold text-[#cccccc] block mb-1">Email Address</label>
                  <div className="relative">
                    <input
                      type="email"
                      value={address.email}
                      onChange={(e) => setAddress({ ...address, email: e.target.value })}
                      className="w-full bg-[#0a0a0a] text-xs text-white px-3 py-2.5 pl-8 rounded-xl border border-white/10 focus:outline-none focus:border-[#d4af37]"
                    />
                    <Mail className="w-3.5 h-3.5 text-[#666666] absolute left-2.5 top-3" />
                  </div>
                </div>

                <div>
                  <label className="text-xs font-semibold text-[#cccccc] block mb-1">Flat / House / Plot *</label>
                  <input
                    type="text"
                    required
                    value={address.flatPlot}
                    onChange={(e) => setAddress({ ...address, flatPlot: e.target.value })}
                    className="w-full bg-[#0a0a0a] text-xs text-white px-3 py-2.5 rounded-xl border border-white/10 focus:outline-none focus:border-[#d4af37]"
                  />
                </div>
              </div>

              <div>
                <label className="text-xs font-semibold text-[#cccccc] block mb-1">Street Address / Road *</label>
                <div className="relative">
                  <input
                    type="text"
                    required
                    value={address.street}
                    onChange={(e) => setAddress({ ...address, street: e.target.value })}
                    className="w-full bg-[#0a0a0a] text-xs text-white px-3 py-2.5 pl-8 rounded-xl border border-white/10 focus:outline-none focus:border-[#d4af37]"
                  />
                  <MapPin className="w-3.5 h-3.5 text-[#666666] absolute left-2.5 top-3" />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div>
                  <label className="text-xs font-semibold text-[#cccccc] block mb-1">Sector / Locality *</label>
                  <input
                    type="text"
                    required
                    value={address.sectorArea}
                    onChange={(e) => setAddress({ ...address, sectorArea: e.target.value })}
                    className="w-full bg-[#0a0a0a] text-xs text-white px-3 py-2.5 rounded-xl border border-white/10 focus:outline-none focus:border-[#d4af37]"
                  />
                </div>
                <div>
                  <label className="text-xs font-semibold text-[#cccccc] block mb-1">City</label>
                  <input
                    type="text"
                    value={address.city}
                    onChange={(e) => setAddress({ ...address, city: e.target.value })}
                    className="w-full bg-[#0a0a0a] text-xs text-white px-3 py-2.5 rounded-xl border border-white/10 focus:outline-none"
                  />
                </div>
                <div>
                  <label className="text-xs font-semibold text-[#cccccc] block mb-1">Pincode</label>
                  <input
                    type="text"
                    value={address.pincode}
                    onChange={(e) => setAddress({ ...address, pincode: e.target.value })}
                    className="w-full bg-[#0a0a0a] text-xs text-white px-3 py-2.5 rounded-xl border border-white/10 focus:outline-none"
                  />
                </div>
              </div>

              {/* Delivery Node Announcement */}
              <div className="p-3.5 rounded-xl bg-[#0a0a0a] border border-[#d4af37]/30 flex items-center gap-3 text-xs text-[#d4af37]">
                <Truck className="w-5 h-5 shrink-0 text-[#d4af37]" />
                <div>
                  <span className="font-bold block text-white">Dispatched via TR-WH-01 (Sector 62 Micro-Fulfillment Node)</span>
                  <span className="text-[11px] text-[#888888]">Insulated thermal packing for delivery in 25-35 minutes.</span>
                </div>
              </div>

              <div className="pt-4 flex justify-end">
                <button
                  type="submit"
                  id="btn-checkout-proceed-payment"
                  className="px-6 py-3 rounded-xl bg-[#d4af37] hover:bg-[#e2c25d] text-[#0a0a0a] font-bold text-xs flex items-center gap-2 shadow-lg cursor-pointer transition-all"
                >
                  <span>Proceed to Payment (₹{cartTotal})</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </form>
          )}

          {/* STEP 2: PAYMENT & CONFIRMATION */}
          {step === 2 && (
            <div className="space-y-6">
              {/* Demo Mode Notice */}
              <div className="p-3 rounded-xl bg-[#161616] border border-[#d4af37]/30 flex items-center gap-2 text-xs text-[#d4af37]">
                <Info className="w-4 h-4 text-[#d4af37] shrink-0" />
                <span><strong>Demo Payment Sandbox Active:</strong> No real funds charged. All transactions simulate immediate successful processing.</span>
              </div>

              {/* Payment Method Selector Tabs */}
              <div className="grid grid-cols-2 sm:grid-cols-5 gap-2">
                {[
                  { id: 'UPI', label: 'UPI / QR', icon: QrCode },
                  { id: 'Card', label: 'Card', icon: CreditCard },
                  { id: 'NetBanking', label: 'NetBanking', icon: Building },
                  { id: 'Wallet', label: 'Wallet', icon: ShieldCheck },
                  { id: 'Cash on Delivery', label: 'Cash on Del.', icon: Truck }
                ].map((item) => {
                  const Icon = item.icon;
                  const isSelected = paymentMethod === item.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => setPaymentMethod(item.id as Order['paymentMethod'])}
                      className={`p-3 rounded-xl border text-center transition-all flex flex-col items-center gap-1.5 cursor-pointer ${
                        isSelected
                          ? 'bg-[#1e1e1e] border-[#d4af37] text-white shadow-md'
                          : 'bg-[#0a0a0a] border-white/10 text-[#888888] hover:text-white'
                      }`}
                    >
                      <Icon className="w-5 h-5 text-[#d4af37]" />
                      <span className="text-[11px] font-bold">{item.label}</span>
                    </button>
                  );
                })}
              </div>

              {/* Method Specific UI */}
              <div className="p-4 rounded-2xl bg-[#0a0a0a] border border-white/10 space-y-4">
                {paymentMethod === 'UPI' && (
                  <div className="space-y-4 text-center">
                    <div className="w-36 h-36 mx-auto rounded-2xl bg-white p-2 flex flex-col items-center justify-center shadow-lg border border-white/20">
                      <QrCode className="w-28 h-28 text-[#0a0a0a]" />
                    </div>
                    <div>
                      <p className="text-xs font-bold text-white">Scan with GooglePay, PhonePe, Paytm, or BHIM</p>
                      <p className="text-[11px] text-[#888888] mt-0.5">UPI ID: adityaraj@okhdfcbank</p>
                    </div>
                  </div>
                )}

                {paymentMethod === 'Card' && (
                  <div className="space-y-3">
                    <div>
                      <label className="text-xs text-[#888888] block mb-1">Card Number</label>
                      <input
                        type="text"
                        value={cardNumber}
                        onChange={(e) => setCardNumber(e.target.value)}
                        className="w-full bg-[#161616] text-xs text-white p-2.5 rounded-xl border border-white/10"
                      />
                    </div>
                    <div className="grid grid-cols-2 gap-3">
                      <div>
                        <label className="text-xs text-[#888888] block mb-1">Expiry</label>
                        <input
                          type="text"
                          value={cardExpiry}
                          onChange={(e) => setCardExpiry(e.target.value)}
                          className="w-full bg-[#161616] text-xs text-white p-2.5 rounded-xl border border-white/10"
                        />
                      </div>
                      <div>
                        <label className="text-xs text-[#888888] block mb-1">CVV</label>
                        <input
                          type="password"
                          value={cardCvv}
                          onChange={(e) => setCardCvv(e.target.value)}
                          className="w-full bg-[#161616] text-xs text-white p-2.5 rounded-xl border border-white/10"
                        />
                      </div>
                    </div>
                  </div>
                )}

                {paymentMethod === 'NetBanking' && (
                  <div className="space-y-2">
                    <p className="text-xs text-[#888888]">Select Bank:</p>
                    <div className="grid grid-cols-2 gap-2 text-xs">
                      {['HDFC Bank', 'ICICI Bank', 'State Bank of India', 'Axis Bank'].map((b) => (
                        <div key={b} className="p-2.5 rounded-xl bg-[#161616] border border-white/10 text-white font-medium flex items-center justify-between">
                          <span>{b}</span>
                          <CheckCircle2 className="w-3.5 h-3.5 text-[#d4af37]" />
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {paymentMethod === 'Cash on Delivery' && (
                  <div className="text-center py-2 space-y-1">
                    <Truck className="w-8 h-8 text-[#d4af37] mx-auto" />
                    <h5 className="text-sm font-bold text-white">Cash on Delivery Selected</h5>
                    <p className="text-xs text-[#888888]">Pay via cash or UPI to the delivery partner upon arrival.</p>
                  </div>
                )}

                {paymentMethod === 'Wallet' && (
                  <div className="text-center py-2 space-y-1">
                    <ShieldCheck className="w-8 h-8 text-[#d4af37] mx-auto" />
                    <h5 className="text-sm font-bold text-white">Eatohub FastPay Wallet</h5>
                    <p className="text-xs text-[#888888]">Linked Balance: ₹2,450.00 (Instant 1-Click Checkout)</p>
                  </div>
                )}
              </div>

              {/* Order Summary Recap */}
              <div className="p-4 rounded-xl bg-[#0a0a0a] border border-white/10 text-xs space-y-1.5 text-[#888888]">
                <div className="flex justify-between">
                  <span>Items ({cart.reduce((s: number, i: any) => s + i.quantity, 0)})</span>
                  <span className="text-white">₹{cartSubtotal}</span>
                </div>
                {couponDiscount > 0 && (
                  <div className="flex justify-between text-[#d4af37]">
                    <span>Discount ({appliedCoupon})</span>
                    <span>-₹{couponDiscount}</span>
                  </div>
                )}
                <div className="flex justify-between">
                  <span>Delivery Charges</span>
                  <span className="text-[#d4af37] font-bold">FREE</span>
                </div>
                <div className="flex justify-between pt-1 border-t border-white/10 text-white font-heading font-black text-sm">
                  <span>Grand Total</span>
                  <span className="text-[#d4af37] text-base">₹{cartTotal}</span>
                </div>
              </div>

              {/* Navigation Controls */}
              <div className="flex items-center justify-between pt-2">
                <button
                  type="button"
                  onClick={() => setStep(1)}
                  className="px-4 py-2.5 rounded-xl bg-[#161616] text-[#cccccc] text-xs font-semibold hover:bg-[#222222] border border-white/5 transition-colors cursor-pointer"
                >
                  ← Edit Address
                </button>

                <button
                  type="button"
                  onClick={handleCompleteOrder}
                  disabled={isProcessing}
                  id="btn-complete-order-final"
                  className="px-6 py-3 rounded-xl bg-[#d4af37] hover:bg-[#e2c25d] disabled:opacity-50 text-[#0a0a0a] font-black text-xs uppercase tracking-wider flex items-center gap-2 shadow-xl cursor-pointer transition-all"
                >
                  {isProcessing ? (
                    <span>Processing Order...</span>
                  ) : (
                    <>
                      <ShieldCheck className="w-4 h-4" />
                      <span>Place Order • ₹{cartTotal}</span>
                    </>
                  )}
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
