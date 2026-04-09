import React, { useEffect, useState } from "react";
import BookingList from "./components/BookingList";
import BookingModal from "./components/BookingModal";
import API from "./services/api";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import "./App.css";

function App() {
  const [bookings, setBookings] = useState([]);
  const [isOpen, setIsOpen] = useState(false);
  const [editData, setEditData] = useState(null);

  const fetchBookings = async () => {
    try {
      const res = await API.get("/");
      setBookings(res.data);
    } catch (err) {
      toast.error("Error fetching bookings");
    }
  };

  useEffect(() => {
    fetchBookings();
  }, []);

  const handleDelete = async (id) => {
    try {
      await API.delete(`/${id}`);
      toast.success("Deleted successfully");
      fetchBookings();
    } catch {
      toast.error("Delete failed");
    }
  };

  return (
    <div className="container">
      <h1>Restaurant Table Booking</h1>

      <button onClick={() => { setEditData(null); setIsOpen(true); }}>
        Add Booking
      </button>

      <BookingList
        bookings={bookings}
        onEdit={(data) => { setEditData(data); setIsOpen(true); }}
        onDelete={handleDelete}
      />

      <BookingModal
        isOpen={isOpen}
        onClose={() => setIsOpen(false)}
        fetchBookings={fetchBookings}
        editData={editData}
      />

      <ToastContainer />
    </div>
  );
}

export default App;