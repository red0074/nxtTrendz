// Write your code here
import CartContext from '../../context/CartContext'
import './index.css'

const CartSummary = () => (
  <CartContext.Consumer>
    {({cartList}) => {
      const total = cartList.reduce(
        (acc, item) => acc + item.price * item.quantity,
        0,
      )
      const count = cartList.length

      return (
        <div className="cart-summary">
          <h1 className="order-total">
            Order Total: <span className="total-price">Rs {total}/-</span>
          </h1>
          <p className="items-count">{count} items in cart</p>
          <button type="button" className="checkout-button">
            Checkout
          </button>
        </div>
      )
    }}
  </CartContext.Consumer>
)

export default CartSummary
