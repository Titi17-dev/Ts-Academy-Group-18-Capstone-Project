import './Footer.css'

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-about">
        <h3>About</h3>
        <p>A Solar System website built by Group 18 at TS Academy.</p>
        <ul className="team-list">
          <li><a href="https://github.com/Eminaro11" target="_blank" rel="noreferrer">Emmanuel</a> - Team Lead</li>
          <li><a href="https://github.com/Titi17-dev" target="_blank" rel="noreferrer">Titilayo</a> - Assistant Team Lead</li>
          <li><a href="https://github.com/Mena-T" target="_blank" rel="noreferrer">Uwakmfonabasi</a></li>
          <li><a href="https://github.com/Saint-Vin" target="_blank" rel="noreferrer">Nyege</a></li>
          <li><a href="https://github.com/ariahuchioma" target="_blank" rel="noreferrer">Chioma</a></li>
          <li><a href="https://github.com/Questor7" target="_blank" rel="noreferrer">Chukwutem</a></li>
          <li><a href="https://github.com/Diana02-de" target="_blank" rel="noreferrer">Diana</a></li>
          <li><a href="https://github.com/Officialemmyoche" target="_blank" rel="noreferrer">Adeh</a></li>
          <li><a href="https://github.com/nwachukwuozioma65-cell" target="_blank" rel="noreferrer">Ozioma</a></li>
          <li><a href="https://github.com/wisdomodion04-stack" target="_blank" rel="noreferrer">Wisdom</a></li>
          <li><a href="https://github.com/demek-dev" target="_blank" rel="noreferrer">Dennis</a></li>
          <li><a href="https://github.com/Techspirit1" target="_blank" rel="noreferrer">Promisekings</a></li>
        </ul>
      </div>

      <hr className="footer-divider" />

      <div className="footer-bottom">
        <div className="footer-bottom-left">
          <p>©2026 Designed by <a href="https://amakandukwu.com/" target="_blank" rel="noreferrer">Amaka</a> and <a href="https://www.linkedin.com/in/ifeomaokocha" target="_blank" rel="noreferrer">Ifeoma A.</a></p>
          <p>Built by <a href="https://github.com/Titi17-dev/Ts-Academy-Group-18-Capstone-Project" target="_blank" rel="noreferrer">Ts Academy Group 18 Capstone Project</a></p>
          <p>All rights reserved</p>
        </div>
        <div className="footer-bottom-right">
          <a href="https://tsacademyonline.com/" target="_blank" rel="noreferrer">TSAcademy</a>
        </div>
      </div>
    </footer>
  )
}

export default Footer