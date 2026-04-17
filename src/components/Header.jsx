import { Link } from 'react-router-dom';

const Header = () => {
  return (
    <header>
      <div className="header-wrap">
        <div className="container">
          <div className="header-top">
            <div className="left-content">
              <div className="logo-wrap">
                <Link to="/">
                  <img src="/img/acrn_logo.png" alt="ACRN Logo" />
                </Link>
              </div>
              <div className="welcome-comm-wrap">
                <h2>Welcome to ACRN Community</h2>
                <span>Community Engagement </span>
              </div>
            </div>
            <div className="globalSearch-wrap">
              <input type="text" placeholder="Global Search" />
              <button><img src="/img/search-Icon.png" alt="" /></button>
            </div>
            <div className="right-content">
              <div className="date-wrap">
                <span className="month">Jun </span>
                <span className="date">24</span>,
                <span className="year">2022</span>
              </div>
              <div className="notification-wrap">
                <span className="count">12</span>
              </div>
              <div className="selfProfile-wrap">
                <div className="profile-pic"><span className="fname">S</span><span className="lname">B</span></div>
                <div className="profile">
                  <h3>Smith Brown</h3>
                  <span>Admin</span>
                </div>
              </div>
            </div>
          </div>
          <div className="header-bottom">
            <ul className="header-nav">
              <li><Link className="active" to="/">Home</Link></li>
              <li><a href="void:(0);">Accounts</a></li>
              <li><a href="void:(0);">Community Engagements</a></li>
              <li><a href="void:(0);">Referrals</a></li>
              <li><a href="void:(0);">Screenings</a></li>
              <li><a href="void:(0);">Cases</a></li>
              <li><a href="void:(0);">Reports</a></li>
              <li><a href="void:(0);">Dashboard</a></li>
            </ul>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
