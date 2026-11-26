
import { Link, useNavigate } from 'react-router-dom';

function Login() {
  const navigate = useNavigate();

  function handleSubmit(event) {
    event.preventDefault();

    const formData = new FormData(event.target);

    const email = formData.get('email').trim().toLowerCase();
    const password = formData.get('password');

    const users = JSON.parse(
      localStorage.getItem('skillbridgeUsers') || '[]'
    );

    const user = users.find(
      account =>
        account.email === email &&
        account.password === password
    );

    if (!user) {
      alert('Invalid email or password!');
      return;
    }

    localStorage.setItem(
  'skillbridgeCurrentUser',
  JSON.stringify({
    name: user.name,
    email: user.email
  })
);

    alert('Login successful!');
    navigate('/dashboard');
  }

  return (
    <div className="auth-container">
      <div className="auth-card">
        <h1>Welcome Back!</h1>

        <p>Login to continue your SkillBridge journey.</p>

        <form onSubmit={handleSubmit}>
          <label>Email Address</label>
          <input
            name="email"
            type="email"
            placeholder="Enter your email"
            required
          />

          <label>Password</label>
          <input
            name="password"
            type="password"
            placeholder="Enter your password"
            required
          />

          <button type="submit">Log In</button>
        </form>

        <p>
          Don't have an account?
          <Link to="/register"> Create Account</Link>
        </p>
      </div>
    </div>
  );
}

export default Login;
