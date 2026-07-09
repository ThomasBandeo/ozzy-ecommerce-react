import './Footer.css';
import { Link } from "react-router-dom";

function Footer() {

  const productLinks = [
    { name: "Drops", to: "/#drops" },
    { name: "Outerwear", to: "/outerwear" },
    { name: "Footwear", to: "/footwear" },
    { name: "Accessories", to: "/accessories" },
  ];

  return (
    <footer className="footer">
      <h2 className="footer-logo">OZZY</h2>

      <div className="container-footer">
        <div className="servicios">
          <h3>Productos</h3>
          
          <ul>
            {productLinks.map(link => (
              <li key={link.to}>
                <Link to={link.to}>
                  {link.name}
                </Link>
              </li>
            ))}
          </ul>

        </div>

        <div className="servicios">
          <h3>Servicios en línea</h3>
          <ul>
            <li>
              <span>Consejos y servicios</span>
            </li>
            <li>
              <span>Preguntas frecuentes</span>
            </li>
          </ul>
        </div>

        <div className="servicios">
          <h3>Asistencia</h3>
          <ul>
            <li>
              <span>Envíos</span>
            </li>
            <li>
              <span>Cambios</span>
            </li>
            <li>
              <span>Pagos</span>
            </li>
          </ul>
        </div>

        <div className="servicios">
          <h3>Información de la empresa</h3>
          <ul>
            <li>
              <span>Acerca de OZZY</span>
            </li>
            <li>
              <span>Trabaja en nuestro equipo</span>
            </li>
            <li>
              <span>Prensa</span>
            </li>
            <li>
              <span>Información corporativa</span>
            </li>
          </ul>
        </div>

        <div className="servicios">
          <h3>Síguenos</h3>
          <ul>
            <li>
              <span>Instagram</span>
            </li>
            <li>
              <span>Facebook</span>
            </li>
            <li>
              <span>X</span>
            </li>
          </ul>
        </div>
      </div>
    </footer>
  );
}

export default Footer;