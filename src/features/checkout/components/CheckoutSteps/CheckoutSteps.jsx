import './CheckoutSteps.css';

const steps = ['Carrito', 'Envío', 'Pago', 'Listo'];
const CheckoutSteps = ({ currentStep }) => {
    return (
        <ol className='checkout-steps' aria-label='Pasos de la compra'>
            {steps.map((step, index) => (
                <li
                    key={step}
                    className={
                        index + 1 === currentStep ? 'step active' : 'step'
                    }
                    aria-current={
                        index + 1 === currentStep ? 'step' : undefined
                    }>
                    {index + 1} {step}
                </li>
            ))}
        </ol>
    );
};

export default CheckoutSteps;
