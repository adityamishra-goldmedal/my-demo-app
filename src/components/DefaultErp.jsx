import { useState,useEffect } from "react";
import { VerifyUser } from "../Services/LoginServices";
import { useNavigate } from "react-router-dom";


function DefaultErp() {

    const [username, setName] = useState("");
    const [password, setPassword] = useState("");
    const [ip, setIp] = useState("127.0.0.1");
    const [application, setApplication] = useState("");

    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();

        const udata = {
            usernm: username,
            pwd: password,
            ip: ip,
            application: application
        };

        try {
            const result = await VerifyUser(udata);
            console.log("Login Successfull:", result);

            // Cookies.set("tokenJWT",result.data.uniquekey,{expires:1});

            localStorage.setItem("username", result.data.usernm);
            localStorage.setItem("Email", result.data.userLogNm);
            localStorage.setItem("role", result.data.userCat);
            localStorage.setItem("token", result.data.uniqueKey);

            setName("");
            setPassword("");
            setIp("");
            setApplication("");

            navigate("/Dashboard");
        }
        catch (error) {
            console.error("Login failed", error.response?.udata || error.message);

        };


        

    }


    useEffect(() => {
    const handleScroll = () => {
      const elements = document.querySelectorAll(".wp3");
      const windowHeight = window.innerHeight;

      elements.forEach((el) => {
        const top = el.getBoundingClientRect().top;

        // trigger animation when element is 75% visible
        if (top < windowHeight * 0.75) {
          el.classList.add("animated", "bounceInDown");
        }
      });
    };

    // listen to scroll
    window.addEventListener("scroll", handleScroll);

    // run once on page load
    handleScroll();

    // cleanup
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);
    return (
        <>
            <link rel="stylesheet" href="/defaultErp.css" />

            <div>
                {/* NAVBAR */}
                <div className="nav-container">
                    <nav className="absolute transparent">
                        <div className="nav-bar" style={{ borderBottom: "none" }}>
                            <div className="module left">
                                <a href="https://erp.goldmedalindia.in/">
                                    <img
                                        className="logo logo-light"
                                        alt="Goldmedal"
                                        src="GoldmedalWebsite/air-logo.png"
                                    />
                                    <img
                                        className="logo logo-dark"
                                        alt="Goldmedal"
                                        src="GoldmedalWebsite/air-logo-01.png"
                                    />
                                </a>
                            </div>
                        </div>
                    </nav>
                </div>

                <div className="main-container">

                    {/* HERO SECTION */}
                    <section
                        id="hero"
                        className="fullscreen pt0 pb0"
                        style={{ height: "900px" }}
                    >
                        <ul
                            id="scene"
                            className="scene"
                            data-friction-x="0.1"
                            data-friction-y="0.1"
                            data-scalar-x="25"
                            data-scalar-y="15"
                        >
                            {/* Empty Base Layer */}
                            <li className="layer" data-depth="0.00"></li>

                            {/* Background */}
                            <li className="layer" data-depth="0.10">
                                <div
                                    className="background"
                                    data-0="transform: translate3d(0px, 0px, 0px);"
                                    data-top-bottom="transform: translate3d(0px, 300%, 0px);"
                                />
                            </li>

                            {/* Triangles */}
                            <li className="layer" data-depth="0.15">
                                <div className="triangles"></div>
                            </li>

                            {/* Small flakes */}
                            <li className="layer" data-depth="0.20">
                                <div className="depth-10">
                                    <img src="GoldmedalWebsite/small-01.png" alt="flake" />
                                </div>
                            </li>

                            <li className="layer" data-depth="0.30">
                                <div className="depth-11">
                                    <img src="GoldmedalWebsite/small-02.png" alt="flake" />
                                </div>
                            </li>

                            <li className="layer" data-depth="0.20">
                                <div className="depth-12">
                                    <img src="GoldmedalWebsite/small-03.png" alt="flake" />
                                </div>
                            </li>

                            <li className="layer" data-depth="0.25">
                                <div className="depth-13">
                                    <img src="GoldmedalWebsite/small-04.png" alt="flake" />
                                </div>
                            </li>

                            {/* Flakes */}
                            <li className="layer" data-depth="0.40">
                                <div className="depth-1 flake1">
                                    <img src="GoldmedalWebsite/flakes-1.png" alt="flake" />
                                </div>
                            </li>

                            <li className="layer" data-depth="0.50">
                                <div className="depth-2 flake1">
                                    <img src="GoldmedalWebsite/flakes-2.png" alt="flake" />
                                </div>
                            </li>

                            <li className="layer" data-depth="0.60">
                                <div className="depth-3 flake1">
                                    <img src="GoldmedalWebsite/flakes-3.png" alt="flake" />
                                </div>
                                <div className="depth-3 flake3">
                                    <img src="GoldmedalWebsite/flakes33.png" alt="flake" />
                                </div>
                            </li>

                            <li className="layer" data-depth="0.90">
                                <div className="depth-5">
                                    <img src="GoldmedalWebsite/flakes.png" alt="flake" />
                                </div>
                            </li>

                            {/* Hero Image */}
                            <li className="layer" data-depth="0.10">
                                <div
                                    className="hero-content fslick"
                                    data-0="opacity:1;"
                                    data-top-bottom="opacity:0;"
                                >
                                    <img src="GoldmedalWebsite/amazing-01.png" alt="hero" />
                                </div>
                            </li>

                            {/* Blur Layers */}
                            <li className="layer" data-depth="0.30">
                                <div className="depth-6">
                                    <img src="GoldmedalWebsite/blurr.png" alt="blur" />
                                </div>
                            </li>

                            <li className="layer" data-depth="0.30">
                                <div className="depth-7">
                                    <img src="GoldmedalWebsite/blurr-1.png" alt="blur" />
                                </div>
                            </li>

                            <li className="layer" data-depth="0.30">
                                <div className="depth-8">
                                    <img src="GoldmedalWebsite/blurr-2.png" alt="blur" />
                                </div>
                            </li>

                            <li className="layer" data-depth="0.30">
                                <div className="depth-9">
                                    <img src="GoldmedalWebsite/blurr-3.png" alt="blur" />
                                </div>
                            </li>
                        </ul>

                        <a
                            id="action"
                            className="inner-link"
                            title="GO TO LOGIN"
                            href="#intro"
                        ></a>
                    </section>

                    {/* LOGIN SECTION */}
                    <section id="intro">
                        <div className="container">
                            <div className="row">
                                <div className="col-md-12">
                                    <div className="row">

                                        <form onSubmit={handleSubmit}>

                                            {/* LEFT IMAGE */}
                                            <div className="cls375 col-md-6 col-sm-12 text-center image-zoom wp3 animated bounceInDown">
                                                <img
                                                    src="images/loginpageimage.jpg"
                                                    alt="Login"
                                                    className="img-fluid"
                                                />
                                            </div>

                                            {/* LOGIN FORM */}
                                            <div
                                                className="col-md-6 col-sm-12 text-center image-zoom wp3 animated bounceInDown"
                                                style={{ padding: "55px 30px", border: "1px solid #c2c2c2" }}
                                            >
                                                <div style={{ paddingBottom: "40px" }}>
                                                    <img
                                                        src="images/goldmedallogo_loginpage.png"
                                                        width="300"
                                                        height="63"
                                                        alt="Goldmedal Logo"
                                                    />
                                                </div>

                                                <div style={{ marginBottom: "20px" }}>
                                                    <select
                                                        name="ddlCategory"
                                                        id="ddlCategory"
                                                        tabIndex={1}
                                                        className="input txtFocus"
                                                        defaultValue="1"
                                                    >
                                                        <option value="0">Select Category</option>
                                                        <option value="1">Internal User</option>
                                                        <option value="2">Sales Executive</option>
                                                    </select>
                                                </div>

                                                <input
                                                    type="text"
                                                    id="txtusername"
                                                    className="input"
                                                    placeholder="User Name"
                                                    value={username}
                                                    onChange={(e) => setName(e.target.value)}
                                                />

                                                <input
                                                    type="password"
                                                    id="txtPassword"
                                                    className="input"
                                                    placeholder="Password"
                                                    value={password} 
                                                    onChange={(e) => setPassword(e.target.value)}
                                                />

                                                <select
                                                    id="cbobranch"
                                                    className="input"
                                                    style={{ display: "none" }}
                                                >
                                                    <option value="">Select Branch</option>
                                                </select>

                                                <div style={{ paddingBottom: "20px", paddingTop: "40px" }}>
                                                    <button id="CmdLogin" className="button_example" type="submit">
                                                        Login
                                                    </button>
                                                </div>

                                                <label id="lbmsg" style={{ color: "red" }}></label>
                                            </div>

                                        </form>

                                    </div>
                                </div>
                            </div>
                        </div>
                    </section>

                </div>
            </div>



        </>
    )
}

export default DefaultErp;