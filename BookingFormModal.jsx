import { useState } from "react";

export default function BookingFormModal({ booking, onClose, onSave }) {
  const [form, setForm] = useState({
    customer_name: booking?.customer_name || "",
    contact_number: booking?.contact_number || "",
    email: booking?.email || "",
    table_number: booking?.table_number || "",
    number_of_guests: booking?.number_of_guests || "",
    booking_date: booking?.booking_date || "",
    booking_time: booking?.booking_time || "",
    special_request: booking?.special_request || "",
    status: booking?.status || "Booked",
    advance_payment: booking?.advance_payment || 0
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSave({
      ...form,
      table_number: Number(form.table_number),
      number_of_guests: Number(form.number_of_guests),
      advance_payment: Number(form.advance_payment)
    });
  };

  return (
    <div className="modal-backdrop">
      <div className="modal">
        <h2>{booking ? "Edit Booking" : "Add New Booking"}</h2>
        <form onSubmit={handleSubmit} className="form-grid">
          <input name="customer_name" placeholder="Customer Name" value={form.customer_name} onChange={handleChange} required />
          <input name="contact_number" placeholder="Contact Number" value={form.contact_number} onChange={handleChange} required />
          <input name="email" placeholder="Email (Optional)" value={form.email} onChange={handleChange} />
          <input name="table_number" type="number" placeholder="Table Number" value={form.table_number} onChange={handleChange} required />
          <input name="number_of_guests" type="number" placeholder="Number of Guests" value={form.number_of_guests} onChange={handleChange} required />
          <input name="booking_date" type="date" value={form.booking_date} onChange={handleChange} required />
          <input name="booking_time" type="time" value={form.booking_time} onChange={handleChange} required />
          <textarea name="special_request" placeholder="Special Request" value={form.special_request} onChange={handleChange} />
          <select name="status" value={form.status} onChange={handleChange}>
            <option value="Booked">Booked</option>
            <option value="Seated">Seated</option>
            <option value="Completed">Completed</option>
            <option value="Cancelled">Cancelled</option>
          </select>
          <input name="advance_payment" type="number" step="0.01" placeholder="Advance Payment" value={form.advance_payment} onChange={handleChange} required />

          <div className="modal-actions">
            <button type="submit">{booking ? "Update" : "Save"}</button>
            <button type="button" className="cancel-btn" onClick={onClose}>Cancel</button>
          </div>
        </form>
      </div>
    </div>
  );
}