import { Link } from 'react-router-dom';
import { createPortal } from 'react-dom';

import { useAuth } from '../../context/AuthContext';
import { useOverlay } from '../../context/OverlayContext';
import useLockBodyScroll from '../../hooks/useLockBodyScroll';
import { formatUserName } from '../../utils/formatUserName';

import './UserMenu.css';

function UserMenu() {
    const { user, logout } = useAuth();
    const { activeOverlay, closeOverlay, toggleOverlay } = useOverlay();

    const isOpen = activeOverlay === 'user';

    useLockBodyScroll(isOpen);

    return (
        <div className='user-container'>
            {/* Icono del Header */}
            <button
                className={`icon-btn user-btn ${user ? 'logged' : ''}`}
                onClick={() => toggleOverlay('user')}
                aria-label='Abrir menu de usuario'
            >
                <svg
                    xmlns='http://www.w3.org/2000/svg'
                    fill='none'
                    viewBox='0 0 24 24'
                    strokeWidth='1.5'
                    stroke='currentColor'
                >
                    <path
                        strokeLinecap='round'
                        strokeLinejoin='round'
                        d='M15.75 6a3.75 3.75 0 1 1-7.5 0 3.75 3.75 0 0 1 7.5 0ZM4.501 20.118a7.5 7.5 0 0 1 14.998 0A17.933 17.933 0 0 1 12 21.75c-2.676 0-5.216-.584-7.499-1.632Z'
                    />
                </svg>
            </button>

            {/* Portal Modal */}
            {isOpen && createPortal(
                <div className='user-dropdown'>
                    <button
                        className='close-dropdown-btn'
                        onClick={closeOverlay}
                        aria-label='Cerrar menu'
                    >
                        <svg xmlns='http://www.w3.org/2000/svg' fill='none' viewBox='0 0 24 24' strokeWidth='2' stroke='currentColor'>
                            <path strokeLinecap='round' strokeLinejoin='round' d='M6 18 18 6M6 6l12 12' />
                        </svg>
                    </button>

                    <div className='modal-content'>
                        <div className='dropdown-brand'>OZZY</div>

                        {user ? (
                            <div className='dropdown-user'>
                                <div className='user-info'>
                                    <p className='user-name'>Hola, {formatUserName(user.name)}</p>
                                    <p className='user-email'>{user.email}</p>
                                </div>

                                <div className='dropdown-links'>
                                    <Link to='/account' className='dropdown-link' onClick={closeOverlay}>
                                        Mi cuenta
                                    </Link>
                                    <Link to='/orders' className='dropdown-link' onClick={closeOverlay}>
                                        Mis pedidos
                                    </Link>
                                </div>

                                <button
                                    className='btn btn-primary'
                                    onClick={() => {
                                        logout();
                                        closeOverlay();
                                    }}
                                >
                                    Cerrar sesion
                                </button>
                            </div>
                        ) : (
                            <div className='dropdown-guest'>
                                <h4 className='dropdown-title'>Bienvenido</h4>
                                <p className='dropdown-subtitle'>Accede a tu cuenta para continuar.</p>
                                
                                <Link
                                    to='/login'
                                    state={{ from: '/' }}
                                    className='btn btn-primary'
                                    onClick={closeOverlay}
                                >
                                    Iniciar sesion
                                </Link>

                                <div className='dropdown-divider'></div>
                                
                                <div className='dropdown-auth-links'>
                                    <Link to='/register' className='dropdown-register-link' onClick={closeOverlay}>
                                        ¿No tenés cuenta? <strong>Registrate</strong>
                                    </Link>
                                </div>
                            </div>
                        )}
                    </div>
                </div>,
                document.body
            )}
        </div>
    );
}

export default UserMenu;