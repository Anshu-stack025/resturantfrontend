import React from "react";
import Modal from "react-modal";
import BookingForm from "./BookingForm";

Modal.setAppElement("#root");

function BookingModal({ isOpen, onClose, fetchBookings, editData }) {
  return (
    <Modal isOpen={isOpen} onRequestClose={onClose}>
      <h2>{editData ? "Edit Booking" : "Add Booking"}</h2>

      <BookingForm
        fetchBookings={fetchBookings}
        closeModal={onClose}
        editData={editData}
      />

      <button onClick={onClose}>Close</button>
    </Modal>
  );
}

export default BookingModal;