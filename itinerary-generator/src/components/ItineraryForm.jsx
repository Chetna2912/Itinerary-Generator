import React, { useState } from 'react';
import '../styles/Form.css';

const initialState = {
  name: '',
  departureCity: '',
  destination: '',
  departureDate: '',
  arrivalDate: '',
  travelers: 1,
  activities: [{ day: '', morning: '', afternoon: '', evening: '' }]
};

export default function ItineraryForm({ onSubmit }) {
  const [form, setForm] = useState(initialState);
  const [errors, setErrors] = useState({});

  function handleChange(e) {
    const { name, value } = e.target;
    setForm({ ...form, [name]: value });
  }

  function handleActivityChange(idx, e) {
    const { name, value } = e.target;
    const updated = form.activities.map((act, i) =>
      i === idx ? { ...act, [name]: value } : act
    );
    setForm({ ...form, activities: updated });
  }

  function addActivityDay() {
    setForm({
      ...form,
      activities: [...form.activities, { day: '', morning: '', afternoon: '', evening: '' }]
    });
  }

  function validate() {
    let errs = {};
    if (!form.name) errs.name = "Required";
    if (!form.departureCity) errs.departureCity = "Required";
    if (!form.destination) errs.destination = "Required";
    if (!form.departureDate) errs.departureDate = "Required";
    if (!form.arrivalDate) errs.arrivalDate = "Required";
    return errs;
  }

  function handleSubmit(e) {
    e.preventDefault();
    const vErrors = validate();
    if (Object.keys(vErrors).length === 0) {
      onSubmit(form);
    } else {
      setErrors(vErrors);
    }
  }

  return (
    <form className="itinerary-form" onSubmit={handleSubmit}>
      <div className="form-row">
        <label>Name:</label>
        <input name="name" value={form.name} onChange={handleChange} />
        {errors.name && <span className="error">{errors.name}</span>}
      </div>
      <div className="form-row">
        <label>Departure City:</label>
        <input name="departureCity" value={form.departureCity} onChange={handleChange} />
        {errors.departureCity && <span className="error">{errors.departureCity}</span>}
      </div>
      <div className="form-row">
        <label>Destination:</label>
        <input name="destination" value={form.destination} onChange={handleChange} />
        {errors.destination && <span className="error">{errors.destination}</span>}
      </div>
      <div className="form-row">
        <label>Departure Date:</label>
        <input type="date" name="departureDate" value={form.departureDate} onChange={handleChange} />
        {errors.departureDate && <span className="error">{errors.departureDate}</span>}
      </div>
      <div className="form-row">
        <label>Arrival Date:</label>
        <input type="date" name="arrivalDate" value={form.arrivalDate} onChange={handleChange} />
        {errors.arrivalDate && <span className="error">{errors.arrivalDate}</span>}
      </div>
      <div className="form-row">
        <label>No. of Travelers:</label>
        <input type="number" name="travelers" min="1" value={form.travelers} onChange={handleChange} />
      </div>
      {form.activities.map((activity, idx) => (
        <div className="activity-section" key={idx}>
          <h3>Day {idx + 1}</h3>
          <label>Day Name:</label>
          <input name="day" value={activity.day} onChange={e => handleActivityChange(idx, e)} />
          <label>Morning:</label>
          <input name="morning" value={activity.morning} onChange={e => handleActivityChange(idx, e)} />
          <label>Afternoon:</label>
          <input name="afternoon" value={activity.afternoon} onChange={e => handleActivityChange(idx, e)} />
          <label>Evening:</label>
          <input name="evening" value={activity.evening} onChange={e => handleActivityChange(idx, e)} />
        </div>
      ))}
      <button type="button" onClick={addActivityDay}>Add Activity Day</button>
      <button type="submit" className="submit-btn">Get Itinerary</button>
    </form>
  );
}
