import { useState } from "react";
import { WishImporter } from "./components/WishImporter";
import { WishDashboard } from "./components/WishDashboard";

function App() {
  const [view, setView] = useState<"import" | "dashboard">("dashboard");

  return (
    <div className="p-6 max-w-4xl mx-auto">
      <nav className="flex gap-4 mb-6">
        <button
          onClick={() => setView("dashboard")}
          className={`font-medium ${view === "dashboard" ? "text-blue-600" : "text-gray-600"}`}
        >
          Dashboard
        </button>
        <button
          onClick={() => setView("import")}
          className={`font-medium ${view === "import" ? "text-blue-600" : "text-gray-600"}`}
        >
          Import Wishes
        </button>
      </nav>

      {view === "import" && <WishImporter />}
      {view === "dashboard" && <WishDashboard />}
    </div>
  );
}

export default App;
