import React, { useState } from 'react';
import './FakeRazorpay.css';

const FakeRazorpay = ({ options, onSuccess, onClose }) => {
  const [cardNumber, setCardNumber] = useState('');
  const [expiryDate, setExpiryDate] = useState('');
  const [cvv, setCvv] = useState('');
  const [name, setName] = useState(options.prefill?.name || '');
  const [loading, setLoading] = useState(false);
  const [paymentMethod, setPaymentMethod] = useState('card');
  
  const handleCardNumberChange = (e) => {
    const value = e.target.value.replace(/\D/g, '');
    const formattedValue = value.replace(/(\d{4})(?=\d)/g, '$1 ').trim();
    setCardNumber(formattedValue.substring(0, 19)); // 16 digits + 3 spaces
  };
  
  const handleExpiryChange = (e) => {
    const value = e.target.value.replace(/\D/g, '');
    if (value.length <= 2) {
      setExpiryDate(value);
    } else {
      setExpiryDate(`${value.slice(0, 2)}/${value.slice(2, 4)}`);
    }
  };
  
  const handleCvvChange = (e) => {
    const value = e.target.value.replace(/\D/g, '');
    setCvv(value.substring(0, 3));
  };
  
  const handleSubmit = (e) => {
    e.preventDefault();
    setLoading(true);
    
    // Simulate payment processing
    setTimeout(() => {
      setLoading(false);
      // Generate fake payment ID
      const fakePaymentId = 'fake_pay_' + Math.random().toString(36).substring(2, 15);
      
      // Call success handler with fake response similar to Razorpay
      onSuccess({
        razorpay_payment_id: fakePaymentId,
        razorpay_order_id: options.order_id,
        razorpay_signature: 'fake_sig_' + Math.random().toString(36).substring(2, 15)
      });
    }, 1500);
  };
  
  return (
    <div className="fake-razorpay-overlay">
      <div className="fake-razorpay-modal">
        <div className="fake-razorpay-header">
          <h2>Secure Checkout</h2>
          <button className="close-button" onClick={onClose}>×</button>
        </div>
        
        <div className="fake-razorpay-body">
          <div className="payment-details">
            <div className="merchant-info">
              <img src="https://res.cloudinary.com/dlvlrhjtp/image/upload/v1700000000/bookmyevent-logo_r2wgeh.png" 
                   alt="BookMyEvent" 
                   className="merchant-logo" 
                   onError={(e) => {e.target.src = 'https://via.placeholder.com/40?text=BME'}} />
              <div>
                <h3>{options.name}</h3>
                <p>{options.description}</p>
              </div>
            </div>
            <h4 className="payment-amount">Amount: ₹{(options.amount / 100).toFixed(2)}</h4>
          </div>
          
          <div className="payment-methods">
            <button 
              className={`method-button ${paymentMethod === 'card' ? 'active' : ''}`}
              onClick={() => setPaymentMethod('card')}
            >
              <span className="method-icon">💳</span>
              Card
            </button>
            <button 
              className={`method-button ${paymentMethod === 'upi' ? 'active' : ''}`}
              onClick={() => setPaymentMethod('upi')}
            >
              <span className="method-icon">📱</span>
              UPI
            </button>
            <button 
              className={`method-button ${paymentMethod === 'netbanking' ? 'active' : ''}`}
              onClick={() => setPaymentMethod('netbanking')}
            >
              <span className="method-icon">🏦</span>
              Net Banking
            </button>
          </div>
          
          {paymentMethod === 'card' && (
            <form onSubmit={handleSubmit} className="payment-form">
              <div className="card-icons">
                <span className="card-icon visa">Visa</span>
                <span className="card-icon mastercard">MC</span>
                <span className="card-icon amex">Amex</span>
                <span className="card-icon rupay">RuPay</span>
              </div>
              
              <div className="form-group">
                <label>Card Number</label>
                <input 
                  type="text" 
                  placeholder="1234 5678 9012 3456" 
                  value={cardNumber}
                  onChange={handleCardNumberChange}
                  required
                  className="card-number-input"
                />
              </div>
              
              <div className="form-row">
                <div className="form-group">
                  <label>Expiry (MM/YY)</label>
                  <input 
                    type="text" 
                    placeholder="MM/YY" 
                    value={expiryDate}
                    onChange={handleExpiryChange}
                    required
                  />
                </div>
                
                <div className="form-group">
                  <label>CVV</label>
                  <input 
                    type="text" 
                    placeholder="123" 
                    value={cvv}
                    onChange={handleCvvChange}
                    required
                    maxLength="3"
                  />
                </div>
              </div>
              
              <div className="form-group">
                <label>Name on Card</label>
                <input 
                  type="text" 
                  placeholder="John Doe" 
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  required
                />
              </div>
              
              <button 
                type="submit" 
                className="pay-button"
                disabled={loading}
              >
                {loading ? 
                  <span className="loading-animation">Processing...</span> : 
                  `Pay ₹${(options.amount / 100).toFixed(2)}`
                }
              </button>
            </form>
          )}
          
          {paymentMethod === 'upi' && (
            <div className="upi-payment">
              <div className="upi-qr">
                <div className="qr-code">
                  {/* Fake QR code styling */}
                  <div className="qr-image"></div>
                </div>
                <p>Scan with any UPI app</p>
              </div>
              
              <div className="upi-divider">OR</div>
              
              <form onSubmit={handleSubmit} className="upi-form">
                <div className="form-group">
                  <label>UPI ID</label>
                  <input 
                    type="text" 
                    placeholder="yourname@upi" 
                    required
                  />
                </div>
                <button 
                  type="submit" 
                  className="pay-button"
                  disabled={loading}
                >
                  {loading ? 
                    <span className="loading-animation">Processing...</span> : 
                    `Pay ₹${(options.amount / 100).toFixed(2)}`
                  }
                </button>
              </form>
            </div>
          )}
          
          {paymentMethod === 'netbanking' && (
            <div className="netbanking-payment">
              <div className="bank-options">
                <button className="bank-option" onClick={handleSubmit}>
                  <div className="bank-icon sbi">SBI</div>
                  <span>SBI</span>
                </button>
                <button className="bank-option" onClick={handleSubmit}>
                  <div className="bank-icon hdfc">HDFC</div>
                  <span>HDFC</span>
                </button>
                <button className="bank-option" onClick={handleSubmit}>
                  <div className="bank-icon icici">ICICI</div>
                  <span>ICICI</span>
                </button>
                <button className="bank-option" onClick={handleSubmit}>
                  <div className="bank-icon axis">AXIS</div>
                  <span>Axis</span>
                </button>
              </div>
              <div className="other-banks">
                <select className="bank-select">
                  <option value="">Other Banks</option>
                  <option value="kotak">Kotak Mahindra Bank</option>
                  <option value="pnb">Punjab National Bank</option>
                  <option value="bob">Bank of Baroda</option>
                  <option value="idfc">IDFC First Bank</option>
                </select>
                <button 
                  className="pay-button"
                  onClick={handleSubmit}
                  disabled={loading}
                >
                  {loading ? 
                    <span className="loading-animation">Processing...</span> : 
                    `Pay ₹${(options.amount / 100).toFixed(2)}`
                  }
                </button>
              </div>
            </div>
          )}
        </div>
        
        <div className="fake-razorpay-footer">
          <div className="security-badges">
            <span className="security-badge">🔒 Secure</span>
            <span className="security-badge">🛡️ PCI DSS Compliant</span>
          </div>
          <p>This is a demonstration payment page - No actual payments will be processed</p>
        </div>
      </div>
    </div>
  );
};

export default FakeRazorpay; 