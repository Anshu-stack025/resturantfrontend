import React, { useState, useEffect } from "react";
import API from "../services/api";
import { toast } from "react-toastify";

function BookingForm({ fetchBookings, closeModal, editData }) {

  const [form, setForm] = useState({
    customer_name: "",
    contact_number: "",
    email: "",
    table_number: "",
    number_of_guests: "",
    booking_date: "",
    booking_time: "",
    special_request: "",
    advance_payment: 0,
  });

  useEffect(() => {
    if (editData) {
      setForm({
        ...editData,
        booking_date: editData.booking_date?.split("T")[0] || "",
      });
    }
  }, [editData]);

  const handleChange = (e) => {
    const { name, value } = e.target;

    // convert numbers properly
    if (name === "table_number" || name === "number_of_guests" || name === "advance_payment") {
      setForm({ ...form, [name]: Number(value) });
    } else {
      setForm({ ...form, [name]: value });
    }
  };

  const validate = () => {
    if (!form.customer_name) return "Name required";
    if (!form.contact_number) return "Phone required";
    if (form.table_number <= 0) return "Invalid table number";
    if (form.number_of_guests <= 0) return "Invalid guest number";
    return null;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const error = validate();
    if (error) return toast.error(error);

    try {
      if (editData) {
        await API.put(`/${editData.booking_id}`, form);
        toast.success("Booking Updated");
      } else {
        await API.post("/", form);
        toast.success("Booking Created");
      }

      fetchBookings();
      closeModal();

    } catch (err) {
      console.log(err);
      toast.error("Error saving data");
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <input name="customer_name" placeholder="Name" value={form.customer_name} onChange={handleChange} />
      <input name="contact_number" placeholder="Phone" value={form.contact_number} onChange={handleChange} />
      <input name="email" placeholder="Email" value={form.email} onChange={handleChange} />
      <input name="table_number" type="number" placeholder="Table" value={form.table_number} onChange={handleChange} />
      <input name="number_of_guests" type="number" placeholder="Guests" value={form.number_of_guests} onChange={handleChange} />
      <input name="booking_date" type="date" value={form.booking_date} onChange={handleChange} />
      <input name="booking_time" type="time" value={form.booking_time} onChange={handleChange} />
      <input name="special_request" placeholder="Special Request" value={form.special_request} onChange={handleChange} />
      <input name="advance_payment" type="number" value={form.advance_payment} onChange={handleChange} />

      <button type="submit">Submit</button>
    </form>
  );
}

export default BookingForm;


