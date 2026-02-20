import { AuthProvider } from "./AuthContext.jsx";
import { EventsProvider } from "./EventsContext.jsx";

// This component is used to wrap the entire app with all the necessary providers
export default function AppProviders({ children }) {
  return (
    <AuthProvider>
      <EventsProvider>{children}</EventsProvider>
    </AuthProvider>
  );
}