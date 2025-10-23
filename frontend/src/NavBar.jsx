import { Link } from "react-router-dom";

function Navbar() {
  return (
    <header className="navbar">
      <h2>💬 ECHO CHAT</h2>
      <nav>
        <Link to="/">Home</Link>
        <Link to="/contacts">Contacts</Link>
        <Link to="/chats">Chats</Link>
        <Link to="/join">Join Chat</Link>
        <Link to="/login">Login</Link>
        <Link to="/signup">Signup</Link>
      </nav>
    </header>
  );
}

export default Navbar;
