import {Component} from 'react'
import Popup from 'reactjs-popup'
import 'reactjs-popup/dist/index.css'
import './index.css'

class PaymentPopup extends Component {
  state = {
    selectedPaymentMethod: '',
    orderPlaced: false,
  }

  onChangePaymentMethod = event => {
    this.setState({selectedPaymentMethod: event.target.value})
  }

  onConfirmOrder = () => {
    this.setState({orderPlaced: true})
  }

  resetOrderState = () => {
    this.setState({
      selectedPaymentMethod: '',
      orderPlaced: false,
    })
  }

  render() {
    const {cartItems, totalPrice} = this.props
    const {selectedPaymentMethod, orderPlaced} = this.state
    const totalItems = cartItems.length
    const isConfirmDisabled = selectedPaymentMethod !== 'Cash on Delivery'

    return (
      <Popup
        modal
        trigger={
          <button type="button" className="checkout-button">
            Checkout
          </button>
        }
        onClose={this.resetOrderState}
        className="popup-content"
      >
        {close => (
          <div className="payment-popup-container">
            {!orderPlaced ? (
              <>
                <button
                  type="button"
                  className="close-button"
                  onClick={close}
                  aria-label="Close"
                >
                  ✕
                </button>
                <h2 className="popup-heading">Select Payment Method</h2>

                <div className="payment-methods-container">
                  <label className="payment-option disabled-option">
                    <input
                      type="radio"
                      name="payment"
                      value="Card"
                      disabled
                      onChange={this.onChangePaymentMethod}
                    />
                    <span>Card</span>
                  </label>

                  <label className="payment-option disabled-option">
                    <input
                      type="radio"
                      name="payment"
                      value="Net Banking"
                      disabled
                      onChange={this.onChangePaymentMethod}
                    />
                    <span>Net Banking</span>
                  </label>

                  <label className="payment-option disabled-option">
                    <input
                      type="radio"
                      name="payment"
                      value="UPI"
                      disabled
                      onChange={this.onChangePaymentMethod}
                    />
                    <span>UPI</span>
                  </label>

                  <label className="payment-option disabled-option">
                    <input
                      type="radio"
                      name="payment"
                      value="Wallet"
                      disabled
                      onChange={this.onChangePaymentMethod}
                    />
                    <span>Wallet</span>
                  </label>

                  <label className="payment-option">
                    <input
                      type="radio"
                      name="payment"
                      value="Cash on Delivery"
                      checked={selectedPaymentMethod === 'Cash on Delivery'}
                      onChange={this.onChangePaymentMethod}
                    />
                    <span>Cash on Delivery</span>
                  </label>
                </div>

                <div className="order-summary">
                  <h3 className="summary-heading">Order Summary</h3>
                  <div className="summary-item">
                    <p className="summary-label">Number of Items:</p>
                    <p className="summary-value">{totalItems}</p>
                  </div>
                  <div className="summary-item">
                    <p className="summary-label">Total Price:</p>
                    <p className="summary-value">Rs {totalPrice}/-</p>
                  </div>
                </div>

                <button
                  type="button"
                  className={`confirm-button ${
                    isConfirmDisabled ? 'disabled' : ''
                  }`}
                  onClick={this.onConfirmOrder}
                  disabled={isConfirmDisabled}
                >
                  Confirm Order
                </button>
              </>
            ) : (
              <div className="success-container">
                <div className="success-icon">✓</div>
                <h2 className="success-message">
                  Your order has been placed successfully
                </h2>
                <button
                  type="button"
                  className="close-success-button"
                  onClick={() => {
                    this.resetOrderState()
                    close()
                  }}
                >
                  Close
                </button>
              </div>
            )}
          </div>
        )}
      </Popup>
    )
  }
}

export default PaymentPopup
