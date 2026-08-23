import { createContext, useContext } from "react";
import "./App.css";

// =====================================
// 1. Create User Context
// =====================================

const UserContext = createContext();

// =====================================
// 2. User Provider
// =====================================

function UserProvider({ children }) {
  const user = {
    username: "Mukesh Kumar",
    role: "Python Full Stack Developer",
    email: "mukesh@gmail.com",
  };

  return (
    <UserContext.Provider value={user}>
      {children}
    </UserContext.Provider>
  );
}

// =====================================
// 3. Profile Component
// =====================================

function Profile() {
  const user = useContext(UserContext);

  return (
    <div className="card">
      <h2>Profile Component</h2>

      <p>
        <strong>Username:</strong> {user.username}
      </p>

      <p>
        <strong>Role:</strong> {user.role}
      </p>

      <p>
        <strong>Email:</strong> {user.email}
      </p>
    </div>
  );
}

// =====================================
// 4. User Info Component
// =====================================

function UserInfo() {
  const user = useContext(UserContext);

  return (
    <div className="card">
      <h2>User Information</h2>

      <h3>{user.username}</h3>

      <p>{user.role}</p>

      <p>{user.email}</p>
    </div>
  );
}

// =====================================
// 5. Dashboard Component
// =====================================

function Dashboard() {
  const user = useContext(UserContext);

  return (
    <div className="card dashboard-card">
      <h2>Dashboard</h2>

      <p>
        Welcome, <strong>{user.username}</strong>!
      </p>

      <p>
        You are logged in as:
      </p>

      <h3>{user.role}</h3>
    </div>
  );
}

// =====================================
// 6. Main App
// =====================================

function App() {
  return (
    <UserProvider>

      <div className="app">

        <header>
          <h1>User Login Context</h1>

          <p>
            Sharing User Data Across Components
          </p>
        </header>

        <main>

          <section>
            <h2>Logged-in User</h2>

            <div className="user-summary">
              <p>
                👤 <strong>Mukesh Kumar</strong>
              </p>

              <p>
                Role: Python Full Stack Developer
              </p>

              <p>
                Email: mukesh@gmail.com
              </p>
            </div>
          </section>

          <section>
            <Profile />
          </section>

          <section>
            <UserInfo />
          </section>

          <section>
            <Dashboard />
          </section>

        </main>

      </div>

    </UserProvider>
  );
}

export default App;