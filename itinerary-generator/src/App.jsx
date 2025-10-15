import React, { useState } from 'react';
import ItineraryForm from './components/ItineraryForm';
import PDFGenerator from './components/PDFGenerator';
import './styles/App.css';

function App() {
  const [formData, setFormData] = useState(null);

  return (
    <div className="app-container">
      <h1 className="heading">Itinerary Generator</h1>
      {!formData ? (
        <ItineraryForm onSubmit={setFormData} />
      ) : (
        <PDFGenerator formData={formData} goBack={() => setFormData(null)} />
      )}
    </div>
  );
}

export default App;
