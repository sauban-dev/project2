
import './navbar.css'
import logo from './assets/LOGO.png'

function Navbar() {

  return (
    <>
      
        
<div className="nav">
  <div className="left">
    <img src={logo} alt="Logo" />
  </div>
    <ul>
      <li><a href="#">Home</a></li>
      <li><a href="#">Destinations</a></li>
      <li><a href="#">Travel Guide</a></li>
      <li><a href="#">About</a></li>
      <li><a href="#">Contact</a></li>
    </ul>
  <div className="right">
    <a href="#" className="button">Plan Your Trip</a>
  </div>
</div>

    </>
  );
}

export default Navbar;