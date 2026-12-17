import './CartSummary.css';

const CartSummary = ({ totalItem, totalPrice }) => {
    return (
        <aside className='cart-summary'>
            <h2>Resumen</h2>
            <p className='summary-row'>
                <span>Unidades</span>
                <span>{totalItem}</span>
            </p>
            <p className='summary-total'>
                <span>Total</span>
                <span>${totalPrice.toLocaleString('es-AR')}</span>
            </p>
            <button type='button' className='summary-checkout'>
                Finalizar compra
            </button>
        </aside>
    );
};

export default CartSummary;
