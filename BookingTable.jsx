export default function BookingTable({ bookings, onEdit, onDelete }) {
  const calculateHoursUntil = (date, time) => {
    const bookingDateTime = new Date(`${date}T${time}`);
    const now = new Date();
    const diffMs = bookingDateTime - now;
    const diffHours = diffMs / (1000 * 60 * 60);
    return diffHours.toFixed(1);
  };

  return (
    <div className="table-wrapper">
      <table>
        <thead>
          <tr>
            <th>ID</th>
            <th>Customer</th>
            <th>Contact</th>
            <th>Table</th>
            <th>Guests</th>
            <th>Date</th>
            <th>Time</th>
            <th>Status</th>
            <th>Advance</th>
            <th>Hours Until</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {bookings.length === 0 ? (
            <tr>
              <td colSpan="11" style={{ textAlign: "center" }}>No bookings found</td>
            </tr>
          ) : (
            bookings.map((b) => (
              <tr key={b.booking_id}>
                <td>{b.booking_id}</td>
                <td>{b.customer_name}</td>
                <td>{b.contact_number}</td>
                <td>{b.table_number}</td>
                <td>{b.number_of_guests}</td>
                <td>{b.booking_date}</td>
                <td>{b.booking_time}</td>
                <td>{b.status}</td>
                <td>₹{b.advance_payment}</td>
                <td>{calculateHoursUntil(b.booking_date, b.booking_time)} hrs</td>
                <td>
                  <button className="edit-btn" onClick={() => onEdit(b)}>Edit</button>
                  <button className="delete-btn" onClick={() => onDelete(b)}>Delete</button>
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
}