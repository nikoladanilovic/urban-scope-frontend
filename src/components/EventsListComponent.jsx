import { useNavigate } from "react-router-dom";

function EventsListComponent() {
  const navigate = useNavigate();

  const logout = () => {
    localStorage.removeItem("token");
    navigate("/login");
  };

  return (
    <div>
      <h2>Events Page (Protected)</h2>
      <button onClick={logout}>Logout</button>
    </div>
  );
}

export default EventsListComponent;