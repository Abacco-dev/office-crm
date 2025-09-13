import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Dashboard from "./pages/Dashboard";
import ExpensePage from "./pages/ExpensePage";
import VendorPage from "./pages/VendorPage";
import Header from "./components/Header";
import Sidebar from "./components/Sidebar";

function App() {
  return (
    <Router>
      <div className="flex h-screen bg-gray-100">
        <Sidebar />
        <div className="flex flex-col flex-1">
          <Header />
          <main className="flex-1 p-6 overflow-y-auto">
            <Routes>
              <Route path="/" element={<Dashboard />} />
              <Route path="/expenses" element={<ExpensePage />} />
              <Route path="/vendors" element={<VendorPage />} />
            </Routes>
          </main>
        </div>
      </div>
    </Router>
  );
}

export default App;
