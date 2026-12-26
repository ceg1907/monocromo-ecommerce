import { useState } from 'react';
import { HiOutlineArrowRight } from 'react-icons/hi2';
import './PaymentStep.css';

const paymentOptions = [
    {
        id: 'transferencia',
        label: 'Transferencia bancaria',
        description:
            'Te enviamos los datos de la cuenta por email después de la compra.',
    },
    {
        id: 'efectivo',
        label: 'Efectivo al recibir',
        description: 'Pagás cuando te llega el pedido.',
    },
];

const PaymentStep = ({ onBack, onConfirm, loading }) => {
    const [paymentMethod, setPaymentMethod] = useState('');

    const handleSubmit = (e) => {
        e.preventDefault();
        onConfirm(paymentMethod);
    };
    return (
        <form className='checkout-form' onSubmit={handleSubmit}>
            <h1 className='cart-titulo'>
                Método de <span>pago</span>
            </h1>

            {paymentOptions.map((option) => (
                <label className='payment-option' key={option.id}>
                    <input
                        type='radio'
                        name='payment'
                        value={option.id}
                        checked={paymentMethod === option.id}
                        onChange={() => setPaymentMethod(option.id)}
                        required
                    />
                    <span className='payment-texto'>
                        <strong>{option.label}</strong>
                        <span>{option.description}</span>
                    </span>
                </label>
            ))}

            <div className='payment-botones'>
                <button
                    className='btn-secundario'
                    type='button'
                    onClick={onBack}>
                    Volver
                </button>
                <button
                    className='btn-circulo'
                    type='submit'
                    disabled={loading}>
                    {loading ? (
                        <>
                            <span className='spinner' aria-hidden='true'></span>
                            Generando orden…
                        </>
                    ) : (
                        <>
                            Confirmar compra
                            <span
                                className='btn-circulo-icono'
                                aria-hidden='true'>
                                <HiOutlineArrowRight strokeWidth={2} />
                            </span>
                        </>
                    )}
                </button>
            </div>
        </form>
    );
};

export default PaymentStep;
