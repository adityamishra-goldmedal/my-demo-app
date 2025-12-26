import React, { useEffect } from "react";
import "../assets/css/Login/loginpage.css"; // <-- Move your CSS files here
 

const Login = () => {
  useEffect(() => {
    // Optional: load parallax or waypoint logic if needed
  }, []);

  return (
    <div className="login-wrapper">

      {/* NAVBAR */}
      <div className="nav-container">
        <nav className="absolute transparent">
          <div className="nav-bar" style={{ borderBottom: "none" }}>
            <div className="module left">
              <a href="https://erp.goldmedalindia.in/"></a>
            </div>
          </div>
        </nav>
      </div>

      <div className="main-container">

        {/* HERO / PARALLAX SECTION */}
        <section id="hero" className="fullscreen pt0 pb0" style={{ height: "900px" }}>

          <ul id="scene" className="scene" 
            data-friction-x="0.1"
            data-friction-y="0.1"
            data-scalar-x="25"
            data-scalar-y="15"
          >
            <li className="layer" data-depth="0.00"></li>

            <li className="layer" data-depth="0.10">
              <div className="background"></div>
            </li>

            <li className="layer" data-depth="0.15">
              <div className="triangles"></div>
            </li>

            <li className="layer" data-depth="0.20">
              <div className="depth-10">
                <img src="/GoldmedalWebsite/small-01.png" alt="flake" />
              </div>
            </li>

            <li className="layer" data-depth="0.30">
              <div className="depth-11">
                <img src="/GoldmedalWebsite/small-02.png" alt="flake" />
              </div>
            </li>

            <li className="layer" data-depth="0.20">
              <div className="depth-12">
                <img src="/GoldmedalWebsite/small-03.png" alt="flake" />
              </div>
            </li>

            <li className="layer" data-depth="0.25">
              <div className="depth-13">
                <img src="/GoldmedalWebsite/small-04.png" alt="flake" />
              </div>
            </li>

            {/* FLAKES */}
            <li className="layer" data-depth="0.40">
              <div className="depth-1 flake1">
                <img src="/GoldmedalWebsite/flakes-1.png" alt="flake" />
              </div>
            </li>

            <li className="layer" data-depth="0.50">
              <div className="depth-2 flake1">
                <img src="/GoldmedalWebsite/flakes-2.png" alt="flake" />
              </div>
            </li>

            <li className="layer" data-depth="0.60">
              <div className="depth-3 flake1">
                <img src="/GoldmedalWebsite/flakes-3.png" alt="flake" />
              </div>
              <div className="depth-3 flake3">
                <img src="/GoldmedalWebsite/flakes33.png" alt="flake" />
              </div>
            </li>

            <li className="layer" data-depth="0.90">
              <div className="depth-5">
                <img src="/GoldmedalWebsite/flakes.png" alt="flake" />
              </div>
            </li>

            {/* HERO MAIN IMAGE */}
            <li className="layer" data-depth="0.10">
              <div className="hero-content fslick">
                <img src="/GoldmedalWebsite/amazing-01.png" alt="hero" />
              </div>
            </li>

            {/* BLUR IMAGES */}
            <li className="layer" data-depth="0.30">
              <div className="depth-6">
                <img src="/GoldmedalWebsite/blurr.png" alt="flake" />
              </div>
            </li>
            <li className="layer" data-depth="0.30">
              <div className="depth-7">
                <img src="/GoldmedalWebsite/blurr-1.png" alt="flake" />
              </div>
            </li>
            <li className="layer" data-depth="0.30">
              <div className="depth-8">
                <img src="/GoldmedalWebsite/blurr-2.png" alt="flake" />
              </div>
            </li>
            <li className="layer" data-depth="0.30">
              <div className="depth-9">
                <img src="/GoldmedalWebsite/blurr-3.png" alt="flake" />
              </div>
            </li>
          </ul>

          <a id="action" className="inner-link" title="GO TO LOGIN" href="#intro"></a>
        </section>

        {/* LOGIN SECTION */}
        <section id="intro">
          <div className="container">
            <div className="row">

              <div className="col-md-12">
                <div className="row">

                  {/* IMAGE SIDE */}
                  <div className="col-md-6 col-sm-12 text-center image-zoom">
                    <img src="/images/loginpageimage.jpg" alt="login" />
                  </div>

                  {/* FORM SIDE */}
                  <div className="col-md-6 col-sm-12 text-center" style={{ padding: "55px 30px", border: "1px solid #c2c2c2" }}>

                    <div style={{ paddingBottom: "40px" }}>
                      <img src="/images/goldmedallogo_loginpage.png" width="300" height="63" alt="logo" />
                    </div>

                    <input type="text" className="input" placeholder="User Name" />
                    <input type="password" className="input" placeholder="Password" />

                    <select className="input" style={{ display: "none" }}>
                      <option value="">Select Branch</option>
                    </select>

                    <div style={{ paddingBottom: "20px", paddingTop: "40px" }}>
                      <button className="button_example">Login</button>
                    </div>

                    <label style={{ color: "red" }}></label>
                  </div>

                </div>
              </div>

            </div>
          </div>
        </section>

      </div>

    </div>
  );
};

export default Login;
