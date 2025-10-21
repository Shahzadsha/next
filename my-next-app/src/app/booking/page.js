"use client";

export default function Booking() {
  const handleSubmit = (e) => {
    e.preventDefault();
    alert("🎉 Booking Confirmed!");
  };

  return (
    <div className="bg-white/70 backdrop-blur-lg rounded-2xl shadow-lg p-8 mx-auto mt-12 max-w-md text-center border border-sky-100">
      <h2 className="text-2xl font-semibold text-sky-700 mb-6">
        Book Your WaterMetro Ride
      </h2>
      <form onSubmit={handleSubmit} className="space-y-4">
        <input
          type="text"
          placeholder="Full Name"
          required
          className="w-full border border-sky-200 rounded-lg px-4 py-2 focus:ring-2 focus:ring-sky-400 outline-none"
        />
        <input
          type="text"
          placeholder="Phone Number"
          required
          className="w-full border border-sky-200 rounded-lg px-4 py-2 focus:ring-2 focus:ring-sky-400 outline-none"
        />
        <input
          type="email"
          placeholder="Email Address"
          required
          className="w-full border border-sky-200 rounded-lg px-4 py-2 focus:ring-2 focus:ring-sky-400 outline-none"
        />
        <input
          type="text"
          placeholder="Number of Passengers"
          required
          className="w-full border border-sky-200 rounded-lg px-4 py-2 focus:ring-2 focus:ring-sky-400 outline-none"
        />

        <div className="flex flex-col md:flex-row gap-4">
          <input
            type="date"
            required
            className="w-full border border-sky-200 rounded-lg px-4 py-2 focus:ring-2 focus:ring-sky-400 outline-none"
          />
          <input
            type="time"
            required
            className="w-full border border-sky-200 rounded-lg px-4 py-2 focus:ring-2 focus:ring-sky-400 outline-none"
          />
        </div>

        <select
          required
          className="w-full border border-sky-200 rounded-lg px-4 py-2 focus:ring-2 focus:ring-sky-400 outline-none"
        >
          <option value="">Select Route</option>
          <option value="Vytilla - Kakkanad">Vytilla - Kakkanad ₹40</option>
          <option value="High Court - Vypin">High Court - Vypin ₹20</option>
          <option value="Fort Kochi - Bolgatty">Fort Kochi - Bolgatty ₹30</option>
        </select>

        <button
          type="submit"
          className="w-full bg-green-500 hover:bg-green-600 text-white py-2 rounded-lg shadow-md transition-all"
        >
          Confirm Booking
        </button>
      </form>
    </div>
  );
}
