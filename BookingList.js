import React, { useEffect, useState } from "react";
import API from "../services/api";

function BookingList({ onEdit }) {
  const [bookings, setBookings] = useState([]);

  // 🔥 FETCH BOOKINGS FROM BACKEND
  const fetchBookings = async () => {
    try {
      const res = await API.get("/");
      setBookings(res.data);
    } catch (err) {
      console.log("Error fetching bookings:", err);
    }
  };

  // 🔥 DELETE BOOKING
  const handleDelete = async (id) => {
    try {
      await API.delete(`/${id}`);
      fetchBookings(); // refresh list
    } catch (err) {
      console.log("Error deleting booking:", err);
    }
  };

  // 🔥 CALCULATE HOURS LEFT
  const calculateHours = (date, time) => {
    const bookingDateTime = new Date(`${date}T${time}`);
    const now = new Date();
    const diff = (bookingDateTime - now) / (1000 * 60 * 60);
    return diff.toFixed(2);
  };

  // 🔥 LOAD DATA ON PAGE LOAD
  useEffect(() => {
    fetchBookings();
  }, []);

  return (
    <table border="1">
      <thead>
        <tr>
          <th>Name</th>
          <th>Table</th>
          <th>Guests</th>
          <th>Date</th>
          <th>Time</th>
          <th>Hours Left</th>
          <th>Actions</th>
        </tr>
      </thead>

      <tbody>
        {bookings.map((b) => (
          <tr key={b.booking_id}>
            <td>{b.customer_name}</td>
            <td>{b.table_number}</td>
            <td>{b.number_of_guests}</td>

            {/* Fix date format */}
            <td>{b.booking_date?.split("T")[0]}</td>

            <td>{b.booking_time}</td>

            <td>{calculateHours(b.booking_date, b.booking_time)}</td>

            <td>
              <button onClick={() => onEdit(b)}>Edit</button>
              <button onClick={() => handleDelete(b.booking_id)}>Delete</button>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

export default BookingList;