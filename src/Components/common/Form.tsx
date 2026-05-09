import { useState } from 'react';
import './Form.css';

export default function Form() {
  const [form, setForm] = useState({
    firstName: 'Barbara',
    lastName: 'Hepworth',
    email: 'bhepworth@sculpture.com',
  });

  return (
    <div className="form-group">
      <div className="form-field">
        <label className="form-label">First name:</label>
        <input
          className="form-input"
          value={form.firstName}
          onChange={e => {
            setForm({
              ...form,
              firstName: e.target.value
            });
          }}
        />
      </div>
      <div className="form-field">
        <label className="form-label">Last name:</label>
        <input
          className="form-input"
          value={form.lastName}
          onChange={e => {
            setForm({
              ...form,
              lastName: e.target.value
            });
          }}
        />
      </div>
      <div className="form-field">
        <label className="form-label">Email:</label>
        <input
          className="form-input"
          value={form.email}
          onChange={e => {
            setForm({
              ...form,
              email: e.target.value
            });
          }}
        />
      </div>
      <div className="form-preview">
        <p className="preview-text">
          {form.firstName} {form.lastName}
        </p>
        <small>{form.email}</small>
      </div>
    </div>
  );
}
