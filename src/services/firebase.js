// Importamos las funciones necesarias del SDK de Firebase
import { initializeApp } from "firebase/app";
// Importamos el módulo de autenticación y el proveedor de Google
import { getAuth, GoogleAuthProvider, signInWithPopup, signOut } from "firebase/auth";

// Tus credenciales de Firebase
const firebaseConfig = {
  apiKey: "AIzaSyDs3ko1A2IYQJCayWzJeEVvjA2VCuFX1as",
  authDomain: "ozzy-ecommerce-react.firebaseapp.com",
  projectId: "ozzy-ecommerce-react",
  storageBucket: "ozzy-ecommerce-react.firebasestorage.app",
  messagingSenderId: "591366120997",
  appId: "1:591366120997:web:ca0802db4f5a181297c1cc"
};

// Inicializamos Firebase en la app
const app = initializeApp(firebaseConfig);

// Inicializamos el servicio de Autenticación
const auth = getAuth(app);

// Creamos la instancia del proveedor de Google
const googleProvider = new GoogleAuthProvider();

// Configuramos para que siempre pida seleccionar la cuenta de Google al loguearse
googleProvider.setCustomParameters({ prompt: 'select_account' });

// Exportamos lo que vamos a necesitar en las pantallas de Login o Header
export { auth, googleProvider, signInWithPopup, signOut };