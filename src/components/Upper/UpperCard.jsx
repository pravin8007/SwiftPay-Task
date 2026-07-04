import React from 'react'

function UpperCard() {
    return (
        <div>
            <h2>Hi Prasad Naik,</h2>
            <p className="phone">9999999999</p>
            <hr />
            <div className='Details'>
                <h4 className="orderLabel">Order Order12312 orderNumber</h4>
                <div className="viewOrder">
                    View order
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#8f8297" strokeWidth="2">
                        <path d="M6 9l6 6 6-6" />
                    </svg>
                </div>
            </div>
            <div className='Details'>
                <h4>Order Value</h4>
                <p className="amountBold">₹5,00,000.00</p>
            </div>
            <div className='Details'>
                <h6>Discount</h6>
                <p className="amountLight">₹2,000.00</p>
            </div>
            <div className='savings'>
                <span className="savingsIcon">%</span>
                <h5>Total saving of 0.4% on this order</h5>
            </div>
            <hr />
            <div className='Details'>
                <h4>Payable Amount</h4>
                <p className="amountBold">₹4,98,000.00</p>
            </div>

        </div>
    )
}

export default UpperCard