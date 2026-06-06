import './Header.css'
import logo1 from '../../assets/logo1.png';

function Header() {
  return (
   <header className="header">

    <img className="logo" src={logo1} alt="logo"/>

</header>
  )
}

export default Header