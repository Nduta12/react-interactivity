function Home() {
  return (
    <div className="page home">
      <div className="home-card">
        <h1>Welcome to the Student Portal</h1>
        <p>Sign in to continue.</p>

        <form className="home-form">
          <label>
            Email
            <input type="email" placeholder="you@example.com" />
          </label>

          <label>
            Password
            <input type="password" placeholder="Enter password" />
          </label>

          <button type="submit">Continue</button>
        </form>
      </div>
    </div>
  );
}

export default Home;
