import './Header.css';

function Header() {
  return (
    <>
      <header className="header">
        <div>
          <a href="#" className="logo-box">
            <i className="fa-brands fa-airbnb logo"></i>
            <span className="logo-text">airbnb</span>
          </a>

          <ul className="middle-nav">
            <li>
              <a href="#">
                <i class="fa-solid fa-house"></i>
                <p>Homes</p>
              </a>
            </li>

            <li>
              <a href="#">
                <i class="fa-solid fa-person-hiking"></i>
                <p>Experiences</p>
              </a>
            </li>

            <li className="active">
              <a href="#">
                <i class="fa-solid fa-bell-concierge"></i>
                <p>Services</p>
              </a>
            </li>
          </ul>

          <nav className="main-nav">
            <ul className="main-nav-list">
              <li className="become-host">
                <a className="main-nav-link" href="#">
                  Become a host
                </a>
              </li>

              <li className="header-icon">
                <a className="main-nav-link" href="#">
                  <i class="fa-solid fa-globe"></i>
                </a>
              </li>

              <li className="header-icon">
                <a className="main-nav-link" href="#">
                  <i class="fa-solid fa-bars"></i>
                </a>
              </li>
            </ul>
          </nav>
        </div>

        <div>
          <li className="search">
            <div>
              <span className="search-subheading">Where</span>
              <input type="text" placeholder="Search destinations" className="search-input" />
            </div>

            <div>
              <span className="search-subheading">When</span>
              <p>Add Dates</p>
            </div>

            <div>
              <div>
                <span className="search-subheading">Type of service</span>
                <p>Add service</p>
              </div>
              <i className="fa-solid fa-magnifying-glass search-icon"></i>
            </div>
          </li>
        </div>
      </header>
    </>
  );
}

export default Header;
