import './Hero.css';
import earth from '../../assets/earth.png';
function Hero() {
  return (
    <section className="hero-sec">
      <div className="hero">

        {/* Left Text */}
        <div className="hero-text">
          <h1>Explore Our Solar System Through Data</h1>

          <p>
            Understand the planets not just by name but by measurable data.
            From size and mass to gravity and density, this page breaks down
            the Solar System in a clear, data-driven way.
          </p>

          <br />
          <br />

          {/* Buttons */}
          <div className="button">
            <div>
              <button
                className="btn1"
                onClick={() => (window.location.href = "#table")}
              >
                Explore the Data
              </button>
            </div>

            <div>
              <button
                className="btn2"
                onClick={() => (window.location.href = "#contact")}
              >
                Contact Us
              </button>
            </div>
          </div>
        </div>

        {/* Hero Image */}
        <div className="hero-img">
          <img className="img" src= {earth} alt="hero" />
        </div>

      </div>
    </section>
  );
}

export default Hero;