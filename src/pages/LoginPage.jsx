import { useNavigate } from 'react-router-dom';

const LoginPage = () => {
  const navigate = useNavigate();

  const handleLogin = (e) => {
    e.preventDefault();
    // In a real app, we would validate credentials here.
    // For now, we just navigate to the dashboard.
    navigate('/dashboard');
  };

  return (
    <section className="login-page">
      <div className="container">
        <div className="login-wrap">
          <div className="logo-wrap">
            <img src="/img/acrn_logo.png" alt="ACRN Logo" />
          </div>
          <div className="welcome-wrap">
            <h1>Welcome back</h1>
            <p>Welcome back! Please enter your details.</p>
          </div>
          <div className="login-form">
            <form onSubmit={handleLogin}>
              <div className="input-wrap">
                <label htmlFor="userId">User Id</label>
                <input type="email" id="userId" placeholder="Enter user ID" />
              </div>
              <div className="input-wrap">
                <label htmlFor="password">Password</label>
                <input type="password" id="password" placeholder="Enter your password" />
              </div>
              <button type="submit" className="login">Login</button>
              <button type="button" className="google-signin">
                <img src="/img/google-icon.png" alt="" />
                Sign in with Google
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default LoginPage;
