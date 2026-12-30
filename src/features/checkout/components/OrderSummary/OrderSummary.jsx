const OrderSummary = ({ subtotal, shipping, total, items, totalItems }) => {
    return (
        <aside className='cart-summary'>
            <h2>Tu pedido</h2>
            {items.map((item) => {
                const subtotalItem = item.price * item.quantity;
                return (
                    <p className='summary-row' key={item.id}>
                        <span>
                            {item.name} x {item.quantity}
                        </span>
                        <span>${subtotalItem.toLocaleString('es-AR')}</span>
                    </p>
                );
            })}

            <p className='summary-row'>
                <span>Subtotal</span>
                <span>${subtotal.toLocaleString('es-AR')}</span>
            </p>
            <p className='summary-row'>
                <span>Envío</span>
                <span>
                    {shipping === 0
                        ? 'Gratis'
                        : `$${shipping.toLocaleString('es-AR')}`}
                </span>
            </p>
            <p className='summary-total'>
                <span>Total · {totalItems} u.</span>
                <span>${total.toLocaleString('es-AR')}</span>
            </p>
        </aside>
    );
};

export default OrderSummary;
