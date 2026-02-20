import { createContext, useState } from "react";

const EventsContext = createContext();

function EventsProvider({ children }) {
  const [events, setEvents] = useState(4);

  const valuesToShare = {
    events,
    incrementEvents: () => setEvents(events + 1)
  };

  return (
    <EventsContext.Provider value={valuesToShare}>
      {children}
    </EventsContext.Provider>
  );
}

export { EventsProvider };
export default EventsContext;