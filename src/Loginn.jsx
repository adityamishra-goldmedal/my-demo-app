import React, { useState, useEffect, useCallback } from 'react';
import axios from 'axios';
import { Container, Row, Col, Form, Button, Image, Spinner, Alert } from 'react-bootstrap';
// Import Parallax.js or a React equivalent like react-parallax
// Import your custom CSS files
import './Home.css'; 

// --- Data Model (Equivalent to C#'s UserInputs model)
// Note: ClientDetails.GetClientDetails() and CommonHelper methods must be re-implemented in JavaScript.
// For simplicity, we'll assume a utility function `getClientIP` exists.

// Placeholder for external IP utility (C#'s ClientDetails.GetClientDetails() equivalent)
const getClientIP = async () => {
  // In a real app, you might use a service like 'ipify' or pass this from your own backend
  try {
    const response = await axios.get('https://api64.ipify.org?format=json');
    return response.data.ip;
  } catch (error) {
    console.error("Failed to fetch IP:", error);
    return '127.0.0.1'; // Fallback
  }
};

// --- QR Code Model (Used in useEffect/Page_Load equivalent)
const QRCodeModel = (qrCode, productType) => ({ qrCode, productType });

// --- Main Login Component
function Loginn() {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [branch, setBranch] = useState('');
  const [errorMessage, setErrorMessage] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [isBranchVisible, setIsBranchVisible] = useState(false); // Controls visibility of the branch dropdown

  // Equivalent to ASP.NET Page_Load logic (QR Code Generation)
  useEffect(() => {
    // This is where you would put the C# Page_Load non-PostBack logic.
    // NOTE: This logic should ideally be executed on the backend, not the client.
    const runInitialDataLoad = async () => {
      console.log("Running initial data load (QR Code generation equivalent)...");
      // Simulate fetching QR codes data (dt = gqr.return_dt(...))
      // If needed, the data processing (test() method) and CSV generation (ToPrintCSVReport)
      // would happen here, though CSV generation belongs firmly on the server/API.
    };
    runInitialDataLoad();
  }, []); // Run only once on mount

  // Equivalent to C#'s CheckValidation()
  const validateInputs = () => {
    // if (!username.trim()) {
    //   setErrorMessage("Please Input User Name");
    //   return false;
    // }
    // // Replace with a proper email regex check if needed
    // if (!username.includes('@')) { 
    //   setErrorMessage("Please Input Valid Email");
    //   return false;
    // }
    // if (!password.trim()) {
    //   setErrorMessage("Please Input Valid Password");
    //   return false;
    // }
    setErrorMessage('');
    return true;
  };

  // Equivalent to C#'s CmdLogin_Click and ValidateAsync()
  const handleLogin = useCallback(async (e) => {
    e.preventDefault(); // Prevent default form submission
    setErrorMessage('');

    if (!validateInputs()) {
      return;
    }

    setIsLoading(true); // Start DevExpress Loading Panel equivalent (lp.Show())

    try {
      // 1. Get IP Address (C#'s ClientDetails.GetClientDetails())
      const ipAddress = await getClientIP();

      // 2. Prepare Payload (C#'s userLogin object creation)
      // Note: Trimming/Sanitization is done in validateInputs and on the server for safety
      const userPayload = {
        usernm: username.trim(),
        pwd: password.trim(),
        ip: ipAddress,
        // Include branch if visible/required
        ...(isBranchVisible && { branchname: branch })
      };

      // 3. Call Web API (C#'s ValidateAsync() method)
      const baseUrl = process.env.REACT_APP_API_URL; // Get API base URL from environment variables
      const response = await axios.post(`${baseUrl}/ValidateOtherUser`, userPayload);

      // 4. Handle API Response (C#'s PrintResult() logic)
      if (response.status === 200 && response.data.Success) {
        // --- Successful Login ---
        // Implement token/session handling (e.g., store JWT in localStorage or secure cookie)
        // Simulate C#'s _userManagement.UserExtraDetails(...) call

        // Simulate C#'s redirect logic
        // For 'designation' logic, you would need to check a value stored in response.data or a cookie.
        // Assuming 'designation' is included in the response data for this example:
        // if (response.data.designation === "6") {
        //   window.location.href = '/Exhibition.aspx';
        // } else {
        //   window.location.href = '/main.aspx';
        // }
        alert("Login Successful! Redirecting..."); // Placeholder for actual redirect
        
      } else {
        // --- Failed Login ---
        // Server returned 200 but body indicated failure
        setErrorMessage(response.data.Message || "Invalid username or password.");

        // Simulate clearing cookies/session on failure (usually managed by the token/cookie system)
      }

    } catch (error) {
      // Handle network errors, 4xx/5xx status codes, or GoldException equivalent
      const errorMsg = error.response?.data?.Message || "An error occurred during login. Please try again.";
      setErrorMessage(errorMsg);
      console.error("Login Error:", error);

    } finally {
      setIsLoading(false); // Hide DevExpress Loading Panel equivalent (lp.Hide())
    }
  }, [username, password, branch, isBranchVisible]);

  // The rendering logic remains similar to the structure of the original ASPX page.
  // Note: The Parallax.js library logic must be implemented via a separate component or hook.
  return (
    <div className="main-container">
      <section id="hero" className="fullscreen pt0 pb0">
        {/* Parallax structure goes here (Replace Parallax.js with a React equivalent) */}
        <div id="scene" className="scene">{/* ... layers and background ... */}</div>
        <a id="action" className="inner-link" title="GO TO LOGIN" href="#intro"></a>
      </section>

      <section id="intro">
        <Container>
          <Row className="justify-content-center">
            <Col md={10} lg={8}>
              <Row>
                <Col md={6} className="text-center image-zoom wp3 animated bounceInDown cls375">
                  <Image src="images/loginpageimage.jpg" fluid />
                </Col>
                <Col md={6} className="text-center image-zoom wp3 animated bounceInDown login-form-panel">
                  <div style={{ paddingBottom: '40px' }}>
                    <Image src="images/goldmedallogo_loginpage.png" width="300" height="63" alt="Goldmedal Logo" />
                  </div>

                  <Form onSubmit={handleLogin}>
                    <Form.Group className="mb-3">
                      <Form.Control
                        type="email"
                        placeholder="User Name"
                        className="input txtFocus"
                        value={username}
                        onChange={(e) => setUsername(e.target.value)}
                        disabled={isLoading}
                        required
                      />
                    </Form.Group>

                    <Form.Group className="mb-3">
                      <Form.Control
                        type="password"
                        placeholder="Password"
                        className="input txtFocus"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        disabled={isLoading}
                        required
                      />
                    </Form.Group>

                    {isBranchVisible && ( // C#'s tr150 runat="server" visible="false" equivalent
                      <Form.Group className="mb-3">
                        <Form.Control 
                          as="select"
                          className="input"
                          value={branch}
                          onChange={(e) => setBranch(e.target.value)}
                          disabled={isLoading}
                        >
                          <option value="">Select Branch Name</option>
                          {/* Options populated from API/state */}
                        </Form.Control>
                      </Form.Group>
                    )}

                    {/* Display Error Message (C#'s lbmsg equivalent) */}
                    {errorMessage && (
                      <Alert variant="danger" className="mt-3">
                        {errorMessage}
                      </Alert>
                    )}
                    
                    {/* Login Button and Loading Indicator */}
                    <div style={{ paddingBottom: '20px', paddingTop: '40px' }}>
                      <Button type="submit" className="button_example" disabled={isLoading}>
                        {isLoading ? (
                          <>
                            <Spinner as="span" animation="border" size="sm" role="status" aria-hidden="true" />
                            {' '}Please wait...
                          </>
                        ) : (
                          'Login'
                        )}
                      </Button>
                    </div>

                  </Form>
                </Col>
              </Row>
            </Col>
          </Row>
        </Container>
      </section>
    </div>
  );
}

export default Loginn;