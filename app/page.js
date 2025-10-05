import Navbar from "./components/Navbar";
import Dashboard from "./components/Dashboard";
import Sidebar from "./components/Sidebar";

export default function Home() {
  return (
    <div className="flex h-screen">
      {/* Sidebar takes fixed width */}
      <Sidebar />
      {/* Main content area expands */}
      <div className="flex-1">
        <Navbar />
        <div className="p-4">
          <Dashboard />
        </div>
      </div>
    </div>
  );
}
