import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../pages/commonpages/AuthContext";
import { utilityFunctions } from "../utils/module";
import "../assets/css/publicnavbar.css";

export default function PublicNavbar() {
  const navigate = useNavigate();

  const { isAuthenticated, setIsAuthenticated } = useAuth();

  async function logout() {
    utilityFunctions.removeCookie("userAuthToken");
    navigate("/");
    setIsAuthenticated(false);
  }

  return (
    <>
      <div className="header-area">
        <div className="container-fluid">
          <div className="row align-items-center">
            <div className="col-lg-8">
              <div className="single-header-left-content">
                <ul>
                  <li>
                    <i className="flaticon-phone-call"></i>
                    {/* Click to call */}
                    <a href="tel:8329919671">8329919671</a>
                  </li>
                  <li>
                    <i className="flaticon-email"></i>
                    {/* Click to open mail */}
                    <a href="mailto:milindlanje125@gmail.com">
                      milindlanje125@gmail.com
                    </a>
                  </li>
                  <li>
                    <i className="flaticon-pin"></i>
                    {/* Location */}
                    ALANDI , PUNE
                  </li>
                </ul>
              </div>
            </div>
            <div className="col-lg-4">
              <div className="single-header-right-list">
                <ul>
                  <li>
                    <a href="https://www.facebook.com/" target="_blank" rel="noreferrer">
                      <i className="flaticon-facebook"></i>
                    </a>
                  </li>
                  <li>
                    <a
                      href="https://twitter.com/"
                      target="_blank"
                      rel="noreferrer"
                      className="border-twitter"
                    >
                      <i className="flaticon-twitter"></i>
                    </a>
                  </li>
                  <li>
                    <a href="https://www.youtube.com/" target="_blank" rel="noreferrer">
                      <i className="flaticon-youtube"></i>
                    </a>
                  </li>
                  <li>
                    <a
                      href="https://www.instagram.com/"
                      target="_blank"
                      rel="noreferrer"
                      className="border-twitter"
                    >
                      <i className="flaticon-instagram"></i>
                    </a>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
        <div className="header-shape-1">
          <img src="/assets/images/topbar-shape-1.png" alt="images" />
        </div>
        <div className="header-shape-2">
          <img src="/assets/images/topbar-shape-2.png" alt="images" />
        </div>
      </div>

      <div className="navbar-area">
        <div className="container">
          <div className="mobile-nav">
            <div className="logo">
              <Link to="/">
                <img
                  src="/HomeAssist7.png"
                  className="logo-light"
                  alt="images"
                />
                <img
                  src="/HomeAssist7.png"
                  className="logo-dark"
                  alt="images"
                />
              </Link>
            </div>
          </div>
        </div>

        <div className="main-nav">
          <div className="container-fluid">
            <nav className="navbar navbar-expand-md navbar-light">
              <Link to="/">
                <img
                  src="/HomeAssist7.png"
                  className="logo-light"
                  alt="images"
                />
                <img
                  src="/HomeAssist7.png"
                  className="logo-dark"
                  alt="images"
                />
              </Link>

              <div
                className="collapse navbar-collapse mean-menu"
                id="navbarSupportedContent"
              >
                <ul className="navbar-nav ms-auto">
                  <li className="nav-item ">
                    <Link className="nav-link bg-border-top" to="/">
                      Home
                    </Link>
                  </li>

                  <li className="nav-item ">
                    <Link className="nav-link bg-border-top" to="/aboutus">
                      About Us
                    </Link>
                  </li>

                  {!isAuthenticated && (
                    <li className="nav-item nav-item-five">
                      <a href="#" className="nav-link dropdown-toggle">
                        Service Provider
                        <i className="bx bx-chevron-down"></i>
                      </a>

                      <ul className="dropdown-menu">
                        <li className="nav-item">
                          <Link
                            className="nav-link bg-border-top"
                            to="/serviceprovider"
                          >
                            Create Account
                          </Link>
                        </li>
                        <li className="nav-item">
                          <Link
                            className="nav-link bg-border-2"
                            to="/serviceprovider/login"
                          >
                            Sign In
                          </Link>
                        </li>
                      </ul>
                    </li>
                  )}

                  <li className="nav-item ">
                    <Link className="nav-link bg-border-top" to="/contactus">
                      Contact Us
                    </Link>
                  </li>

                  {isAuthenticated && (
                    <li className="nav-item ">
                      <Link
                        className="nav-link bg-border-top"
                        to="/user/myorder"
                      >
                        My Order
                      </Link>
                    </li>
                  )}

                  {isAuthenticated && (
                    <>
                      <li className="nav-item nav-item-five">
                        <a href="#" className="nav-link dropdown-toggle">
                          Settings
                          <i className="bx bx-chevron-down"></i>
                        </a>

                        <ul className="dropdown-menu">
                          <li className="nav-item">
                            <Link
                              className="nav-link bg-border-top"
                              to="/user/profile"
                            >
                              UserProfile
                            </Link>
                          </li>
                          <li className="nav-item">
                            <Link
                              className="nav-link bg-border-2"
                              to="/user/changepass"
                            >
                              Change Password
                            </Link>
                          </li>
                        </ul>
                      </li>
                    </>
                  )}
                </ul>

                {isAuthenticated ? (
                  <div className="others-option-vg d-flex align-items-center">
                    <div className="option-item">
                      <p className="navbar-btn" onClick={logout}>
                        <i className="bx bx-arrow-back me-3 "></i>Log-Out
                      </p>
                    </div>
                  </div>
                ) : (
                  <>
                    <div className="others-option-vg d-flex align-items-center me-3">
                      <Link
                        className="nav-link bg-border-top navbar-btn"
                        to="/user/registeruser"
                      >
                        Register
                      </Link>
                    </div>
                    <div className="option-item">
                      <Link
                        className="nav-link bg-border-2 navbar-btn"
                        to="/user-login"
                      >
                        Sign In
                      </Link>
                    </div>
                  </>
                )}
              </div>
            </nav>
          </div>
        </div>

        <div className="others-option-for-responsive">
          <div className="container">
            <div className="dot-menu">
              <div className="inner">
                <div className="circle circle-one"></div>
                <div className="circle circle-two"></div>
                <div className="circle circle-three"></div>
              </div>
            </div>

            <div className="container">
              <div className="option-inner">
                <div className="others-option justify-content-center d-flex align-items-center">
                  <div className="option-item">
                    <button
                      type="button"
                      className="search-btn"
                      data-bs-toggle="modal"
                      data-bs-target="#exampleModal"
                      data-bs-whatever="@mdo"
                    >
                      <i className="flaticon-search"></i>
                    </button>
                  </div>

                  <div className="option-item">
                    <a href="contact.html" className="default-btn">
                      Get Free Estimate
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
