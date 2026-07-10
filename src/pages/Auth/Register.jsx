import { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { auth, googleProvider, signInWithPopup } from '../../services/firebase'; 
import './Auth.css';

function Register() {
  const location = useLocation();
  const navigate = useNavigate();
  const { login } = useAuth();
  const [email, setEmail] = useState('');
  const [name, setName] = useState('');
  const [isLoadingGoogle, setIsLoadingGoogle] = useState(false);

  const from = location.state?.from || '/';

  function handleSubmit(event) {
    event.preventDefault();
    login(email);
    navigate(from, { replace: true });
  }

  const handleGoogleRegister = async () => {
    try {
      setIsLoadingGoogle(true); 
      const result = await signInWithPopup(auth, googleProvider);
      const user = result.user;
      
      console.log("Usuario logueado con éxito:", user);
      
      login(user.email); 
      
      navigate(from, { replace: true });

    } catch (error) {
      console.error("Error al iniciar sesión con Google:", error.message);
    } finally {
      setIsLoadingGoogle(false); 
    }
  };

  return (
    <main className='auth-page'>
      <section className='auth-form-side'>
        <div className='auth-form-wrapper'>
          <div className='auth-brand-logo'>
            <Link to='/'>OZZY</Link>
          </div>

          <h1>Crear cuenta</h1>
          <p className='auth-subtitle'>
            Registrate para comprar como miembro y recibir beneficios exclusivos.
          </p>

          {/* BOTÓN DE GOOGLE */}
          <button 
            type='button' 
            className={`btn-google ${isLoadingGoogle ? 'loading' : ''}`}
            onClick={handleGoogleRegister}
            disabled={isLoadingGoogle}
          >
            <svg className='google-icon' viewBox='0 0 24 24' width='20' height='20'>
              <path fill='#4285F4' d='M23.745 12.27c0-.7-.06-1.4-.19-2.07H12v3.92h6.61c-.28 1.5-.1.14 1.48 2.45v2.04h2.4c1.4-1.3 2.22-3.2 2.22-5.54z'/>
              <path fill='#34A853' d='M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.87-3c-1.08.72-2.45 1.16-4.06 1.16-3.13 0-5.78-2.11-6.73-4.96H1.29v3.13C3.26 22.25 7.4 24 12 24z'/>
              <path fill='#FBBC05' d='M5.27 14.29a7.18 7.18 0 0 1 0-4.58V6.58H1.29a11.94 11.94 0 0 0 0 10.84l3.98-3.13z'/>
              <path fill='#EA4335' d='M12 4.75c1.77 0 3.35.61 4.6 1.8l3.44-3.44C17.93 1.19 15.22 0 12 0 7.4 0 3.26 1.75 1.29 4.75l3.98 3.13c.95-2.85 3.6-4.96 6.73-4.96z'/>
            </svg>
            {isLoadingGoogle ? 'Conectando...' : 'Registrarse con Google'}
          </button>

          <div className='auth-separator'>
            <span>o usar correo electrónico</span>
          </div>

          {/* FORMULARIO */}
          <form className='auth-form' onSubmit={handleSubmit}>
            <div className='form-group-modern'>
              <input
                type='text'
                placeholder='Nombre completo'
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
              />
            </div>

            <div className='form-group-modern'>
              <input
                type='email'
                placeholder='Email'
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>

            <div className='form-group-modern'>
              <input
                type='password'
                placeholder='Contraseña'
                required
              />
            </div>

            <button type='submit' className='btn-submit-auth'>
              Crear cuenta
            </button>
          </form>

          <div className='auth-links'>
            <Link to='/login' state={{ from }}>
              ¿Ya tenés cuenta? <strong>Iniciá sesión</strong>
            </Link>
          </div>
        </div>
      </section>

      {/* TU LADO DERECHO INTACTO */}
      <section className='auth-image-side'>
        <img src='/assets/images/hero/login2.png' alt='Colección OZZY' />
      </section>
    </main>
  );
}

export default Register;