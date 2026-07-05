import { useState } from "react";
import toast from "react-hot-toast";

export default function Booking() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    checkIn: "",
    checkOut: "",
    guests: 1,
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!form.name || !form.email) {
      toast.error("Please fill all fields");
      return;
    }

    toast.success("Booking Confirmed 🎉");
    setForm({
      name: "",
      email: "",
      checkIn: "",
      checkOut: "",
      guests: 1,
    });
  };

  return (
    <div className="max-w-3xl mx-auto p-6">

      <h1 className="text-4xl font-bold mb-6">
        Book Your Stay
      </h1>

      <form onSubmit={handleSubmit} className="space-y-4">

        <input
          name="name"
          placeholder="Full Name"
          value={form.name}
          onChange={handleChange}
          className="w-full border p-3 rounded"
        />

        <input
          name="email"
          placeholder="Email"
          value={form.email}
          onChange={handleChange}
          className="w-full border p-3 rounded"
        />

        <div className="grid grid-cols-2 gap-4">

          <input
            type="date"
            name="checkIn"
            value={form.checkIn}
            onChange={handleChange}
            className="border p-3 rounded"
          />

          <input
            type="date"
            name="checkOut"
            value={form.checkOut}
            onChange={handleChange}
            className="border p-3 rounded"
          />

        </div>

        <input
          type="number"
          name="guests"
          min="1"
          value={form.guests}
          onChange={handleChange}
          className="w-full border p-3 rounded"
        />

        <button
          type="submit"
          className="w-full bg-blue-600 text-white p-3 rounded hover:bg-blue-700"
        >
          Confirm Booking
        </button>

      </form>

    </div>
  );
}