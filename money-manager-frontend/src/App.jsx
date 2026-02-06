import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import Home from './pages/Home';
import Accounts from './pages/Accounts';
import SummaryPage from './pages/SummaryPage';
import './App.css';

function App() {
  return (
    <Router>
      <div className="flex h-screen bg-gray-100">
        {/* Sidebar */}
        <nav className="w-64 bg-gray-900 text-white shadow-lg">
          <div className="p-6">
            <h1 className="text-2xl font-bold">💰 Money Manager</h1>
          </div>

          <ul className="space-y-2 px-4">
            <li>
              <Link
                to="/"
                className="block px-4 py-3 rounded-lg hover:bg-gray-800 transition"
              >
                📊 Dashboard
              </Link>
            </li>
            <li>
              <Link
                to="/accounts"
                className="block px-4 py-3 rounded-lg hover:bg-gray-800 transition"
              >
                💳 Accounts
              </Link>
            </li>
            <li>
              <Link
                to="/summary"
                className="block px-4 py-3 rounded-lg hover:bg-gray-800 transition"
              >
                📈 Summary
              </Link>
            </li>
          </ul>

          <div className="absolute bottom-0 left-0 w-64 p-4 border-t border-gray-700">
            <p className="text-sm text-gray-400">
              © 2024 Money Manager. All rights reserved.
            </p>
          </div>
        </nav>

        {/* Main Content */}
        <div className="flex-1 overflow-auto">
          <div className="p-8">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/accounts" element={<Accounts />} />
              <Route path="/summary" element={<SummaryPage />} />
            </Routes>
          </div>
        </div>
      </div>
    </Router>
  );
}

export default App;
