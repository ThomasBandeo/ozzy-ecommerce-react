import './Hero.css';

function Hero() {
  return (
    <section className="hero">
      <div className="hero-content">
        <h1>Nueva colección</h1>
        <h2>OZZY</h2>
        <p>
          street & sport {new Date().getFullYear()}
        </p>
        <a href="#drops" className="btn hero-btn">
          Ver productos
        </a>
      </div>
    </section>
  );
}

export default Hero;