import { useState } from 'react';
import './CheckoutForm.css';
import { HiOutlineArrowRight } from 'react-icons/hi2';

const CheckoutForm = ({ nombreInicial, email, onSubmit, datosIniciales }) => {
    const [datos, setDatos] = useState(
        datosIniciales ?? {
            nombre: nombreInicial,
            telefono: '',
            direccion: '',
            ciudad: '',
            codigoPostal: '',
        },
    );

    const handleChange = (e) => {
        setDatos({ ...datos, [e.target.name]: e.target.value });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        onSubmit(datos);
    };
    return (
        <form className='checkout-form' onSubmit={handleSubmit}>
            <h1 className='cart-titulo'>
                Datos de <span>envío</span>
            </h1>

            <div className='checkout-campos'>
                <label className='checkout-campo' htmlFor='checkout-nombre'>
                    Nombre y apellido *
                    <input
                        id='checkout-nombre'
                        name='nombre'
                        value={datos.nombre}
                        onChange={handleChange}
                        autoComplete='name'
                        required
                    />
                </label>
                <label className='checkout-campo' htmlFor='checkout-telefono'>
                    Teléfono *
                    <input
                        id='checkout-telefono'
                        name='telefono'
                        value={datos.telefono}
                        onChange={handleChange}
                        autoComplete='tel'
                        required
                    />
                </label>
                <label
                    className='checkout-campo checkout-campo-ancho'
                    htmlFor='checkout-direccion'>
                    Dirección *
                    <input
                        id='checkout-direccion'
                        name='direccion'
                        value={datos.direccion}
                        onChange={handleChange}
                        autoComplete='street-address'
                        required
                    />
                </label>
                <label className='checkout-campo' htmlFor='checkout-ciudad'>
                    Ciudad *
                    <input
                        id='checkout-ciudad'
                        name='ciudad'
                        value={datos.ciudad}
                        onChange={handleChange}
                        autoComplete='address-level2'
                        required
                    />
                </label>
                <label
                    className='checkout-campo'
                    htmlFor='checkout-codigo-postal'>
                    Código postal *
                    <input
                        id='checkout-codigo-postal'
                        name='codigoPostal'
                        value={datos.codigoPostal}
                        onChange={handleChange}
                        autoComplete='postal-code'
                        required
                    />
                </label>
            </div>

            <p className='checkout-nota'>
                * Obligatorios. La orden se guarda con tu email: {email}
            </p>

            <button type='submit' className='btn-circulo'>
                Continuar al pago
                <span className='btn-circulo-icono' aria-hidden='true'>
                    <HiOutlineArrowRight strokeWidth={2} />
                </span>
            </button>
        </form>
    );
};

export default CheckoutForm;
