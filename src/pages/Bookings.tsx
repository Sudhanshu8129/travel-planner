import "./booking.css";
import { useEffect, useState } from "react";
import jsPDF from "jspdf";

export default function Bookings() {
  const [bookings, setBookings] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const savedBookings = localStorage.getItem("bookings");

    if (savedBookings) {
      setBookings(JSON.parse(savedBookings));
    } else {
      // Dummy bookings for first-time UI
      const dummy = [
        {
          bookingId: "BK20260301",
          hotelName: "The Grand Palace",
          guestName: "Sudhanshu Pandey",
          checkIn: "07 March 2026",
          checkOut: "10 March 2026",
          nights: 3,
          guests: 2,
          totalPrice: 12499,
          status: "Confirmed",
        },
        {
          bookingId: "BK20260215",
          hotelName: "Ocean View Resort",
          guestName: "Sudhanshu Pandey",
          checkIn: "15 Feb 2026",
          checkOut: "18 Feb 2026",
          nights: 3,
          guests: 1,
          totalPrice: 8999,
          status: "Confirmed",
        },
      ];

      localStorage.setItem("bookings", JSON.stringify(dummy));
      setBookings(dummy);
    }

    setTimeout(() => setLoading(false), 400); // animation delay
  }, []);

  // 🧾 PDF Invoice
  const downloadInvoice = (booking: any) => {
    const pdf = new jsPDF();

    pdf.text("Hotel Booking Invoice", 20, 20);
    pdf.text(`Booking ID: ${booking.bookingId}`, 20, 35);
    pdf.text(`Hotel: ${booking.hotelName}`, 20, 45);
    pdf.text(`Guest: ${booking.guestName}`, 20, 55);
    pdf.text(`Check In: ${booking.checkIn}`, 20, 65);
    pdf.text(`Check Out: ${booking.checkOut}`, 20, 75);
    pdf.text(`Guests: ${booking.guests}`, 20, 85);
    pdf.text(`Nights: ${booking.nights}`, 20, 95);
    pdf.text(`Total Paid: ₹${booking.totalPrice}`, 20, 110);

    pdf.save(`Invoice_${booking.bookingId}.pdf`);
  };

  // ❌ Cancel booking
  const cancelBooking = (id: string) => {
    const updated = bookings.map((b) =>
      b.bookingId === id ? { ...b, status: "Cancelled" } : b
    );

    setBookings(updated);
    localStorage.setItem("bookings", JSON.stringify(updated));
  };

  if (loading) {
    return <div className="text-center mt-20 text-lg">Loading bookings...</div>;
  }

  if (bookings.length === 0) {
    return <h2 className="text-center mt-10">No bookings found.</h2>;
  }

return (
  <div className="bookings-page">
    <h1 className="bookings-title">📚 My Bookings</h1>

    <div className="bookings-container">
      {bookings.map((booking) => (
        <div className="booking-card-horizontal" key={booking.bookingId}>

          {/* LEFT: Image */}
          <div className="booking-image">
            <img
              src="https://cdn.kiwicollection.com/media/property/PR002928/ll/002928-01-TMPM_Ex_Gateway_0084_Crop.jpg"
              alt={booking.hotelName}
            />
          </div>

          {/* CENTER: Details */}
          <div className="booking-info">
            <div className="booking-title-row">
              <h2>{booking.hotelName}</h2>
              <span
                className={`booking-status ${
                  booking.status === "Confirmed"
                    ? "status-confirmed"
                    : "status-cancelled"
                }`}
              >
                {booking.status}
              </span>
            </div>

            <p className="booking-id">
              Booking ID: {booking.bookingId}
            </p>

            <p className="booking-location">
              📍 Prime Location • Free Cancellation
            </p>

            <div className="booking-meta">
              <span>👤 {booking.guestName}</span>
              <span>👥 {booking.guests} Guests</span>
              <span>🌙 {booking.nights} Nights</span>
            </div>

            <p className="booking-dates">
              📅 {booking.checkIn} → {booking.checkOut}
            </p>
          </div>

          {/* RIGHT: Price & Actions */}
          <div className="booking-price-box">
            <p className="old-price">
              ₹{(booking.totalPrice + 2500).toLocaleString("en-IN")}
            </p>

            <p className="final-price">
              ₹{booking.totalPrice.toLocaleString("en-IN")}
            </p>

            <p className="tax-text">+ taxes & fees</p>

            <button
              className="btn-select"
              onClick={() => downloadInvoice(booking)}
            >
              Invoice
            </button>

            {booking.status === "Confirmed" && (
              <button
                className="btn-cancel"
                onClick={() => cancelBooking(booking.bookingId)}
              >
                Cancel
              </button>
            )}
          </div>

        </div>
      ))}
    </div>
  </div>
);
}