import React from 'react';
import Navbar from './components/Navbar';
import Sidebar from './components/Sidebar';
import CardGrid from './components/CardGrid';
import 'bootstrap/dist/css/bootstrap.min.css';

const App: React.FC = () => {
  return (
    <div className="row bg-light min-vh-100">
      <Navbar />
      <div className="container-fluid mt-3">
        <div className="row">
          <div className="col-12 col-md-3 mb-4 mb-md-0">
            <Sidebar />
          </div>
          <div className="col-12 col-md-9">
            <div className="py-4 px-3 bg-white rounded shadow-sm">
              <h1 className="mb-4">Embroidery Products</h1>
              <CardGrid />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default App;
