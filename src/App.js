import { useState } from "react";
import Login from "./pages/login";

function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  if (!isLoggedIn) {
    return <Login onLogin={() => setIsLoggedIn(true)} />;
  }

  return (
    <div className="App">
      <h1>Dashboard</h1>
      <p>Welcome Admin ✅</p>
    </div>
  );
}

export default App;
