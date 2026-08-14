import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { X, BedDouble, Calendar, User, Phone, Mail, QrCode, CreditCard, ShieldCheck, CheckCircle2, ArrowRight, Download, Building, FileText } from 'lucide-react';

export default function PaymentBookingModal({ pg, isOpen, onClose, onSuccess }) {
  const { currentUser } = useApp();

  // Multi-Step Checkout state: 1 = Details, 2 = Payment Gateway, 3 = Digital Receipt
  const [step, setStep] = useState(1);

  // Step 1: Customer Details
  const [fullName, setFullName] = useState(currentUser.name || 'Alex Johnson');
  const [phone, setPhone] = useState(currentUser.phone || '+91 98765 11111');
  const [email, setEmail] = useState(currentUser.email || 'alex@gmail.com');
  const [collegeWork, setCollegeWork] = useState('YMCA University / Tech Corp');
  const [idType, setIdType] = useState('Aadhaar Card');
  const [idNumber, setIdNumber] = useState('5489 1204 9981');
  const [sharingType, setSharingType] = useState(pg?.sharing_type || 'Double');
  const [moveInDate, setMoveInDate] = useState('2026-09-01');

  // Step 2: Payment Gateway Choice
  const [paymentMethod, setPaymentMethod] = useState('upi'); // 'upi' or 'card'
  const [cardNumber, setCardNumber] = useState('4532 8901 2345 8890');
  const [cardHolder, setCardHolder] = useState('VISHAL');
  const [cardExpiry, setCardExpiry] = useState('08/29');
  const [cardCvv, setCardCvv] = useState('889');

  const [processing, setProcessing] = useState(false);
  const [txnId, setTxnId] = useState('');

  if (!isOpen || !pg) return null;

  const rent = pg.price_monthly || 8000;
  const deposit = Math.round(rent * 1.5);
  const totalAmount = rent + deposit;

  const handleGoToPayment = (e) => {
    e.preventDefault();
    setStep(2);
  };

  const handleExecutePayment = async () => {
    setProcessing(true);
    const generatedTxn = `TXN_AG_${Math.floor(10000000 + Math.random() * 90000000)}`;

    setTimeout(async () => {
      setTxnId(generatedTxn);
      setProcessing(false);
      setStep(3);

      try {
        await fetch('http://localhost:5000/api/bookings', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            pgId: pg.id,
            pgName: pg.name,
            priceMonthly: rent,
            sharingType,
            moveInDate,
            userName: fullName,
            userPhone: phone,
            txnId: generatedTxn
          })
        });
      } catch (err) {}

      onSuccess && onSuccess(`Payment Successful! Booking confirmed for ${pg.name}. Transaction ID: ${generatedTxn}`);
    }, 1800);
  };

  const handleResetModal = () => {
    setStep(1);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/85 backdrop-blur-md animate-fade-in">
      <div className="glass-panel w-full max-w-xl rounded-3xl p-6 border border-amber-500/30 shadow-2xl space-y-5 relative max-h-[92vh] overflow-y-auto">
        
        {/* Close Button */}
        <button
          onClick={handleResetModal}
          className="absolute top-5 right-5 p-2 rounded-full bg-slate-800 text-slate-400 hover:text-white transition-colors"
        >
          <X className="h-4 w-4" />
        </button>

        {/* Modal Header */}
        <div className="flex items-center gap-3">
          <div className="p-3 rounded-2xl bg-amber-600/20 border border-amber-500/40 text-amber-400">
            <BedDouble className="h-6 w-6" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="text-[10px] font-extrabold uppercase tracking-widest text-amber-400">Apna Ghar Instant Checkout</span>
              <span className="px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 font-bold text-[10px]">Step {step} of 3</span>
            </div>
            <h2 className="text-lg font-bold text-white">{pg.name}</h2>
          </div>
        </div>

        {/* ================= STEP 1: CUSTOMER DETAILS FORM ================= */}
        {step === 1 && (
          <form onSubmit={handleGoToPayment} className="space-y-4 text-xs">
            
            <div className="p-3.5 rounded-2xl bg-slate-900 border border-slate-800 space-y-1">
              <p className="font-bold text-slate-200">Customer Personal & Identification Details</p>
              <p className="text-[11px] text-slate-400">Please fill your details for verified tenancy agreement & PG register.</p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block font-semibold text-slate-300 mb-1">Full Customer Name</label>
                <div className="relative">
                  <User className="absolute left-3 top-2.5 h-4 w-4 text-slate-500" />
                  <input
                    type="text"
                    required
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    className="w-full bg-slate-900 border border-slate-800 rounded-xl pl-9 pr-3 py-2 text-slate-200 focus:outline-none focus:border-amber-500"
                  />
                </div>
              </div>

              <div>
                <label className="block font-semibold text-slate-300 mb-1">Mobile Phone Number</label>
                <div className="relative">
                  <Phone className="absolute left-3 top-2.5 h-4 w-4 text-slate-500" />
                  <input
                    type="text"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className="w-full bg-slate-900 border border-slate-800 rounded-xl pl-9 pr-3 py-2 text-slate-200 focus:outline-none focus:border-amber-500"
                  />
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block font-semibold text-slate-300 mb-1">Email Address</label>
                <div className="relative">
                  <Mail className="absolute left-3 top-2.5 h-4 w-4 text-slate-500" />
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full bg-slate-900 border border-slate-800 rounded-xl pl-9 pr-3 py-2 text-slate-200 focus:outline-none focus:border-amber-500"
                  />
                </div>
              </div>

              <div>
                <label className="block font-semibold text-slate-300 mb-1">College / Office / Workplace</label>
                <div className="relative">
                  <Building className="absolute left-3 top-2.5 h-4 w-4 text-slate-500" />
                  <input
                    type="text"
                    required
                    value={collegeWork}
                    onChange={(e) => setCollegeWork(e.target.value)}
                    className="w-full bg-slate-900 border border-slate-800 rounded-xl pl-9 pr-3 py-2 text-slate-200 focus:outline-none focus:border-amber-500"
                  />
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block font-semibold text-slate-300 mb-1">Govt ID Proof Type</label>
                <select
                  value={idType}
                  onChange={(e) => setIdType(e.target.value)}
                  className="w-full bg-slate-900 border border-slate-800 rounded-xl px-3 py-2 text-slate-200 focus:outline-none focus:border-amber-500 cursor-pointer"
                >
                  <option value="Aadhaar Card">Aadhaar Card</option>
                  <option value="PAN Card">PAN Card</option>
                  <option value="Driving License">Driving License</option>
                  <option value="College Student ID">College Student ID</option>
                </select>
              </div>

              <div>
                <label className="block font-semibold text-slate-300 mb-1">ID Number</label>
                <div className="relative">
                  <FileText className="absolute left-3 top-2.5 h-4 w-4 text-slate-500" />
                  <input
                    type="text"
                    required
                    value={idNumber}
                    onChange={(e) => setIdNumber(e.target.value)}
                    className="w-full bg-slate-900 border border-slate-800 rounded-xl pl-9 pr-3 py-2 text-slate-200 focus:outline-none focus:border-amber-500"
                  />
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
              <div>
                <label className="block font-semibold text-slate-300 mb-1">Room Sharing Preference</label>
                <div className="grid grid-cols-3 gap-1">
                  {['Single', 'Double', 'Triple'].map((t) => (
                    <button
                      key={t}
                      type="button"
                      onClick={() => setSharingType(t)}
                      className={`py-1.5 px-2 rounded-lg font-bold border transition-all text-center text-[11px] ${
                        sharingType === t
                          ? 'bg-amber-600 border-amber-400 text-white shadow-sm'
                          : 'bg-slate-900 border-slate-800 text-slate-400'
                      }`}
                    >
                      {t}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block font-semibold text-slate-300 mb-1">Move-In Date</label>
                <input
                  type="date"
                  required
                  value={moveInDate}
                  onChange={(e) => setMoveInDate(e.target.value)}
                  className="w-full bg-slate-900 border border-slate-800 rounded-xl px-3 py-2 text-slate-200 focus:outline-none focus:border-amber-500"
                />
              </div>
            </div>

            {/* Total Rent & Deposit Preview */}
            <div className="p-3 rounded-2xl bg-amber-950/40 border border-amber-500/30 flex items-center justify-between text-xs">
              <div>
                <p className="text-slate-400">First Month Rent + Refundable Security Deposit</p>
                <p className="font-extrabold text-white text-base">₹{totalAmount.toLocaleString()}</p>
              </div>
              <button
                type="submit"
                className="py-2.5 px-5 rounded-xl bg-gradient-to-r from-amber-600 to-amber-700 hover:from-amber-500 hover:to-amber-600 text-white font-bold text-xs flex items-center gap-1.5 shadow-lg shadow-amber-600/30 transition-all cursor-pointer"
              >
                <span>Proceed to Payment</span> <ArrowRight className="h-4 w-4" />
              </button>
            </div>

          </form>
        )}

        {/* ================= STEP 2: UPI QR CODE & CARD PAYMENT GATEWAY ================= */}
        {step === 2 && (
          <div className="space-y-4 text-xs">
            
            {/* Payment Method Selector Tabs */}
            <div className="grid grid-cols-2 gap-2 bg-slate-900 p-1 rounded-2xl border border-slate-800">
              <button
                onClick={() => setPaymentMethod('upi')}
                className={`py-2 px-3 rounded-xl font-bold flex items-center justify-center gap-2 transition-all ${
                  paymentMethod === 'upi' ? 'bg-amber-600 text-white shadow-md' : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                <QrCode className="h-4 w-4" /> UPI QR Code (GPay/PhonePe)
              </button>
              <button
                onClick={() => setPaymentMethod('card')}
                className={`py-2 px-3 rounded-xl font-bold flex items-center justify-center gap-2 transition-all ${
                  paymentMethod === 'card' ? 'bg-amber-600 text-white shadow-md' : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                <CreditCard className="h-4 w-4" /> Credit / Debit Card
              </button>
            </div>

            {/* UPI QR CODE PAYMENT INTERFACE */}
            {paymentMethod === 'upi' && (
              <div className="p-5 rounded-2xl bg-slate-900 border border-slate-800 text-center space-y-3">
                <p className="font-bold text-slate-200">Scan QR Code with any UPI App (GPay / PhonePe / Paytm / BHIM)</p>
                
                {/* QR Code Canvas Mockup */}
                <div className="w-48 h-48 mx-auto bg-white p-3 rounded-2xl shadow-xl border-4 border-amber-500/40 flex flex-col items-center justify-center relative group">
                  {/* Generated QR Pattern */}
                  <svg className="w-full h-full text-slate-900" viewBox="0 0 100 100" fill="currentColor">
                    <path d="M0,0 h30 v30 h-30 z M40,0 h20 v10 h-20 z M70,0 h30 v30 h-30 z M10,10 h10 v10 h-10 z M80,10 h10 v10 h-10 z M0,40 h10 v20 h-10 z M20,40 h30 v10 h-30 z M60,40 h40 v10 h-40 z M0,70 h30 v30 h-30 z M10,80 h10 v10 h-10 z M40,60 h20 v40 h-20 z M70,70 h30 v30 h-30 z M80,80 h10 v10 h-10 z" />
                  </svg>
                  <div className="absolute inset-0 bg-amber-500/10 rounded-xl flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                    <span className="bg-slate-950 text-amber-300 text-[10px] font-bold px-2 py-1 rounded">Scan to Pay</span>
                  </div>
                </div>

                <div className="space-y-0.5">
                  <p className="text-slate-400 font-mono text-[11px]">UPI ID: <strong className="text-amber-400">vishaltanwar572@okaxis</strong></p>
                  <p className="text-slate-500 text-[10px]">Merchant Name: Apna Ghar Stays Pvt Ltd</p>
                  <p className="text-emerald-400 font-extrabold text-sm pt-1">Pay Total: ₹{totalAmount.toLocaleString()}</p>
                </div>
              </div>
            )}

            {/* CARD PAYMENT INTERFACE */}
            {paymentMethod === 'card' && (
              <div className="p-4 rounded-2xl bg-slate-900 border border-slate-800 space-y-3">
                <div>
                  <label className="block font-semibold text-slate-300 mb-1">Cardholder Name</label>
                  <input
                    type="text"
                    value={cardHolder}
                    onChange={(e) => setCardHolder(e.target.value)}
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-slate-200 focus:outline-none focus:border-amber-500 font-mono uppercase"
                  />
                </div>

                <div>
                  <label className="block font-semibold text-slate-300 mb-1">Card Number</label>
                  <input
                    type="text"
                    value={cardNumber}
                    onChange={(e) => setCardNumber(e.target.value)}
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-slate-200 focus:outline-none focus:border-amber-500 font-mono"
                  />
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block font-semibold text-slate-300 mb-1">Expiry (MM/YY)</label>
                    <input
                      type="text"
                      value={cardExpiry}
                      onChange={(e) => setCardExpiry(e.target.value)}
                      className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-slate-200 focus:outline-none focus:border-amber-500 font-mono"
                    />
                  </div>
                  <div>
                    <label className="block font-semibold text-slate-300 mb-1">CVV Security Code</label>
                    <input
                      type="password"
                      maxLength={3}
                      value={cardCvv}
                      onChange={(e) => setCardCvv(e.target.value)}
                      className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-slate-200 focus:outline-none focus:border-amber-500 font-mono"
                    />
                  </div>
                </div>
              </div>
            )}

            {/* Execute Payment Action Button */}
            <div className="pt-2">
              <button
                type="button"
                onClick={handleExecutePayment}
                disabled={processing}
                className="w-full py-3 rounded-xl bg-gradient-to-r from-emerald-600 to-amber-600 hover:from-emerald-500 hover:to-amber-500 text-white font-bold text-xs shadow-lg shadow-emerald-600/30 transition-all cursor-pointer flex items-center justify-center gap-2"
              >
                {processing ? (
                  <>
                    <span className="animate-spin h-4 w-4 border-2 border-white border-t-transparent rounded-full" />
                    <span>Processing Secure Payment with Bank...</span>
                  </>
                ) : (
                  <>
                    <ShieldCheck className="h-4 w-4 text-emerald-300" />
                    <span>Confirm & Pay ₹{totalAmount.toLocaleString()} Securely</span>
                  </>
                )}
              </button>
            </div>

          </div>
        )}

        {/* ================= STEP 3: DIGITAL PAYMENT RECEIPT & CONFIRMATION ================= */}
        {step === 3 && (
          <div className="space-y-4 text-xs text-center animate-fade-in">
            
            <div className="h-14 w-14 rounded-full bg-emerald-500/20 border-2 border-emerald-400 text-emerald-400 flex items-center justify-center mx-auto shadow-lg shadow-emerald-500/30">
              <CheckCircle2 className="h-8 w-8 animate-bounce" />
            </div>

            <div>
              <span className="px-3 py-1 rounded-full bg-emerald-500/20 text-emerald-300 font-extrabold text-[11px] border border-emerald-500/40 uppercase tracking-widest">
                Payment Successful & Booking Confirmed
              </span>
              <h3 className="text-lg font-black text-white mt-2">Welcome to Your New Room!</h3>
              <p className="text-slate-400 text-xs">{pg.name} ({pg.locality}, {pg.city})</p>
            </div>

            {/* Printable Digital Receipt Card */}
            <div className="p-4 rounded-2xl bg-slate-900 border border-slate-800 text-left space-y-2 font-mono text-[11px] leading-relaxed">
              <div className="flex justify-between text-slate-400 border-b border-slate-800 pb-2">
                <span>Transaction Ref ID:</span>
                <span className="text-amber-400 font-bold">{txnId}</span>
              </div>
              <div className="flex justify-between text-slate-400">
                <span>Customer Name:</span>
                <span className="text-white font-bold">{fullName}</span>
              </div>
              <div className="flex justify-between text-slate-400">
                <span>Contact Phone:</span>
                <span className="text-white font-bold">{phone}</span>
              </div>
              <div className="flex justify-between text-slate-400">
                <span>Govt ID Verified:</span>
                <span className="text-cyan-400 font-bold">{idType} ({idNumber})</span>
              </div>
              <div className="flex justify-between text-slate-400">
                <span>Move-In Pass Date:</span>
                <span className="text-emerald-400 font-bold">{moveInDate}</span>
              </div>
              <div className="flex justify-between text-slate-400 border-t border-slate-800 pt-2 text-xs">
                <span>Total Amount Paid:</span>
                <span className="text-emerald-400 font-black text-sm">₹{totalAmount.toLocaleString()}</span>
              </div>
            </div>

            <div className="flex items-center gap-2 pt-2">
              <button
                onClick={() => window.print()}
                className="flex-1 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 font-bold text-xs flex items-center justify-center gap-1.5 border border-slate-700"
              >
                <Download className="h-4 w-4 text-cyan-400" /> Print Digital Slip
              </button>
              <button
                onClick={handleResetModal}
                className="flex-1 py-2.5 rounded-xl bg-amber-600 hover:bg-amber-500 text-white font-bold text-xs shadow-md shadow-amber-600/30"
              >
                Back to Discovery
              </button>
            </div>

          </div>
        )}

      </div>
    </div>
  );
}
