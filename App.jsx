import { useEffect, useState } from "react";
import API from "./api";
import BookingTable from "./components/BookingTable";
import BookingFormModal from "./components/BookingFormModal";
import ConfirmModal from "./components/ConfirmModal";
import Toast from "./components/Toast";

export default function App() {
  const [bookings, setBookings] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [editBooking, setEditBooking] = useState(null);
  const [deleteBooking, setDeleteBooking] = useState(null);
  const [toast, setToast] = useState(null);

  const fetchBookings = async () => {
    try {
      const res = await API.get("/bookings");
      setBookings(res.data);
    } catch {
      showToast("Error fetching bookings", "error");
    }
  };

  useEffect(() => {
    fetchBookings();
  }, []);

  const showToast = (message, type = "success") => {
    setToast({ message, type });
    setTimeout(() => setToast(null), 3000);
  };

  const handleSave = async (formData) => {
    try {
      if (editBooking) {
        await API.put(`/bookings/${editBooking.booking_id}`, formData);
        showToast("Booking updated successfully");
      } else {
        await API.post("/bookings", formData);
        showToast("Booking created successfully");
      }
      setShowForm(false);
      setEditBooking(null);
      fetchBookings();
    } catch (err) {
      showToast(err.response?.data?.error || "Something went wrong", "error");
    }
  };

  const handleDelete = async () => {
    try {
      await API.delete(`/bookings/${deleteBooking.booking_id}`);
      showToast("Booking deleted successfully");
      setDeleteBooking(null);
      fetchBookings();
    } catch {
      showToast("Error deleting booking", "error");
    }
  };

  return (
    <div className="container">
      <div className="header">
        <h1>Restaurant Table Booking System</h1>
        <button onClick={() => {
          setEditBooking(null);
          setShowForm(true);
        }}>
          + Add Booking
        </button>
      </div>

      <BookingTable
        bookings={bookings}
        onEdit={(booking) => {
          setEditBooking(booking);
          setShowForm(true);
        }}
        onDelete={(booking) => setDeleteBooking(booking)}
      />

      {showForm && (
        <BookingFormModal
          booking={editBooking}
          onClose={() => {
            setShowForm(false);
            setEditBooking(null);
          }}
          onSave={handleSave}
        />
      )}

      {deleteBooking && (
        <ConfirmModal
          message={`Delete booking for ${deleteBooking.customer_name}?`}
          onConfirm={handleDelete}
          onClose={() => setDeleteBooking(null)}
        />
      )}

      {toast && <Toast message={toast.message} type={toast.type} />}
    </div>
  );
}