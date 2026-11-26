
import { Link, useNavigate } from 'react-router-dom';

function Register() {
  const navigate = useNavigate();

  function handleSubmit(event) {
    event.preventDefault();

    const formData = new FormData(event.target);

    const name = formData.get('name').trim();
    const email = formData.get('email').trim().toLowerCase();
    const password = formData.get('password');
    const confirmPassword = formData.get('confirmPassword');

    if (password !== confirmPassword) {
      alert('Passwords do not match!');
      return;
    }

    const users = JSON.parse(
      localStorage.getItem('skillbridgeUsers') || '[]'
    );

    const existingUser = users.find(
      user => user.email === email
    );

    if (existingUser) {
      alert('This email is already registered!');
      return;
    }

    const newUser = {
      name,
      email,
      password,
      teach: [],
      learn: [],
      requests: []
    };

    users.push(newUser);

    localStorage.setItem(
      'skillbridgeUsers',
      JSON.stringify(users)
    );

    localStorage.setItem(
      'skillbridgeCurrentUser',
      JSON.stringify(newUser)
    );

    alert('Account created successfully!');
    navigate('/dashboard');
  }

  return (
    <div className="auth-container">
      <div className="auth-card">
        <h1>Create Your Account</h1>

        <p>Join SkillBridge and start learning together.</p>

        <form onSubmit={handleSubmit}>
          <label>Full Name</label>
          <input
            name="name"
            type="text"
            placeholder="Enter your full name"
            required
          />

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
            placeholder="Create a password"
            required
          />

          <label>Confirm Password</label>
          <input
            name="confirmPassword"
            type="password"
            placeholder="Confirm your password"
            required
          />

          <button type="submit">Create Account</button>
        </form>

        <p>
          Already have an account?
          <Link to="/login"> Login</Link>
        </p>
      </div>
    </div>
  );
}

export default Register;
