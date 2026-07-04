import React, { useState } from 'react'

const wallets = [
  { id: 'freecharge', label: 'Freecharge', color: '#f47216', initial: 'F' },
  { id: 'payzap', label: 'PayZap', color: '#1a3e8c', initial: 'P' },
]

const banks = [
  { id: 'hdfc', label: 'HDFC Bank', color: '#004c8f', initial: 'H' },
  { id: 'sbi', label: 'SBI', color: '#22a5e2', initial: 'S' },
  { id: 'icici', label: 'ICICI Bank', color: '#b02b2c', initial: 'I' },
]

const paymentMethods = [
  {
    id: 'upi',
    label: 'UPI',
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
        <path d="M12 2 L4 12 L12 22" stroke="#FF6B35" strokeWidth="2" fill="none" />
        <path d="M16 2 L8 12 L16 22" stroke="#2E7D32" strokeWidth="2" fill="none" />
      </svg>
    ),
  },
  {
    id: 'wallet',
    label: 'Wallet',
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="black" strokeWidth="1.5">
        <rect x="3" y="6" width="18" height="13" rx="2" />
        <path d="M3 10h18" />
        <circle cx="16" cy="14" r="1.2" fill="black" />
      </svg>
    ),
  },
  {
    id: 'card',
    label: 'Debit / Credit Card',
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="black" strokeWidth="1.5">
        <rect x="2" y="5" width="20" height="14" rx="2" />
        <path d="M2 10h20" />
      </svg>
    ),
  },
  {
    id: 'netbanking',
    label: 'Net Banking',
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="black" strokeWidth="1.5">
        <path d="M3 10 L12 4 L21 10" />
        <path d="M5 10v9M9 10v9M15 10v9M19 10v9" />
        <path d="M3 19h18" />
      </svg>
    ),
  },
]

function LowerCard() {
  const [openId, setOpenId] = useState(null)
  const [selectedWallet, setSelectedWallet] = useState('')
  const [selectedBank, setSelectedBank] = useState('')
  const [saveCard, setSaveCard] = useState(true)

  const toggle = (id) => {
    setOpenId((prev) => (prev === id ? null : id))
  }

  const renderContent = (id) => {
    if (id === 'wallet') {
      return (
        <div className="methodContent">
          <div className="brandRow">
            {wallets.map((w) => (
              <div
                className={`brandItem ${selectedWallet === w.id ? 'selected' : ''}`}
                key={w.id}
                onClick={() => setSelectedWallet(w.id)}
              >
                <div className="brandCircle" style={{ backgroundColor: w.color }}>
                  {w.initial}
                </div>
                <span className="brandLabel">{w.label}</span>
              </div>
            ))}
          </div>
          <select
            className="selectBox"
            value={selectedWallet}
            onChange={(e) => setSelectedWallet(e.target.value)}
          >
            <option value="">Select Wallet</option>
            {wallets.map((w) => (
              <option value={w.id} key={w.id}>
                {w.label}
              </option>
            ))}
          </select>
        </div>
      )
    }

    if (id === 'card') {
      return (
        <div className="methodContent">
          <label className="fieldLabel">Enter card number</label>
          <input className="cardInput" type="text" placeholder="Card Number" />

          <div className="cardRow">
            <div className="cardCol">
              <label className="fieldLabel">Expiry date</label>
              <div className="expiryRow">
                <input className="cardInput" type="text" placeholder="MM" maxLength={2} />
                <input className="cardInput" type="text" placeholder="YYYY" maxLength={4} />
              </div>
            </div>
            <div className="cvvCol">
              <label className="fieldLabel">CVV</label>
              <input className="cardInput" type="password" placeholder="CVV" maxLength={3} />
            </div>
          </div>

          <label className="fieldLabel">Enter card holder's name</label>
          <input className="cardInput" type="text" placeholder="Name on Card" />

          <div className="saveCardRow">
            <input
              type="checkbox"
              checked={saveCard}
              onChange={() => setSaveCard((prev) => !prev)}
              id="saveCard"
            />
            <label htmlFor="saveCard">
              Save card as per new RBI guidelines. <a href="#">Learn More</a>
            </label>
          </div>
        </div>
      )
    }

    if (id === 'netbanking') {
      return (
        <div className="methodContent">
          <div className="brandRow">
            {banks.map((b) => (
              <div
                className={`brandItem ${selectedBank === b.id ? 'selected' : ''}`}
                key={b.id}
                onClick={() => setSelectedBank(b.id)}
              >
                <div className="brandCircle" style={{ backgroundColor: b.color }}>
                  {b.initial}
                </div>
                <span className="brandLabel">{b.label}</span>
              </div>
            ))}
          </div>
          <select
            className="selectBox"
            value={selectedBank}
            onChange={(e) => setSelectedBank(e.target.value)}
          >
            <option value="">Select Bank</option>
            {banks.map((b) => (
              <option value={b.id} key={b.id}>
                {b.label}
              </option>
            ))}
          </select>
        </div>
      )
    }

    if (id === 'upi') {
      return (
        <div className="methodContent">
          <label className="fieldLabel">Enter UPI ID</label>
          <input className="cardInput" type="text" placeholder="yourname@upi" />
        </div>
      )
    }

    return null
  }

  return (
    <div>
      <h5>Select Payment Method</h5>
      <div className="paymentMethods">
        {paymentMethods.map((method) => (
          <div
            className={`paymentMethod ${openId === method.id ? 'active' : ''}`}
            key={method.id}
          >
            <div className="methodHeader" onClick={() => toggle(method.id)}>
              <div className="methodLeft">
                <span className="methodIcon">{method.icon}</span>
                <span className="methodLabel">{method.label}</span>
              </div>
              <span className={`chevron ${openId === method.id ? 'open' : ''}`}>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#666" strokeWidth="2">
                  <path d="M6 9l6 6 6-6" />
                </svg>
              </span>
            </div>
            {openId === method.id && renderContent(method.id)}
          </div>
        ))}
      </div>
      <div className="poweredBy">
        Powered by <span className="swift">S</span><b>WIFT</b> <span className="pay">PAY</span>
      </div>
    </div>
  )
}

export default LowerCard