import { createContext, useState } from "react";
import { login } from "../api/client.jsx";

const EventsContext = createContext();

function EventsProvider({ children }) {
  const [events, setEvents] = useState(4);
  const [user, setUser] = useState(null);
  const [loggedIn, setLoggedIn] = useState(false);

  const loggedInUser = async (newUser) => {
    setUser(await login(newUser.email, newUser.password));
    setLoggedIn(true);
    return newUser.email; // or any user info you want to store
  }

  const valuesToShare = {
    events,
    user,
    loggedInUser,
    incrementEvents: () => setEvents(events + 1),
  };

  return (
    <EventsContext.Provider value={valuesToShare}>
      {children}
    </EventsContext.Provider>
  );
}

export { EventsProvider };
export default EventsContext;