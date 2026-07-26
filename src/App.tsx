import { useState } from "react";

export default function App() {
  // This state tracks which page is currently active. Defaults to 'home'.
  const [currentView, setCurrentView] = useState("home");

  return <div className="app-container">npm run dev</div>;
}
