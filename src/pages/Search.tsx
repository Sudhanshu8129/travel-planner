import { useState } from "react";
import hotels, { Hotel } from "../data/hotels.ts";

export default function Search() {
  const [selectedHotel, setSelectedHotel] = useState<Hotel | null>(null);

  // Booking inputs
  const [checkIn, setCheckIn] = useState("");
  const [checkOut, setCheckOut] = useState("");
  const [guests, setGuests] = useState(2);

  // Guest details
  const [title, setTitle] = useState("Mr");
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");
  const [mobile, setMobile] = useState("");

  const [bookingConfirmed, setBookingConfirmed] = useState(false);
  const [error, setError] = useState("");

  // Nights calculation
  const nights =
    checkIn && checkOut
      ? Math.ceil(
          (new Date(checkOut).getTime() -
            new Date(checkIn).getTime()) /
            (1000 * 60 * 60 * 24)
        )
      : 0;

  // Validation
  const isDateValid = nights > 0;
  const isGuestValid =
    firstName.trim() &&
    lastName.trim() &&
    email.includes("@") &&
    mobile.length === 10;

  const canConfirm = isDateValid && isGuestValid;

  const handleConfirm = () => {
    if (!isDateValid) {
      setError("Check-out date must be after check-in date.");
      return;
    }

    if (!isGuestValid) {
      setError("Please fill all guest details correctly.");
      return;
    }

    setError("");
    setBookingConfirmed(true);
  };

  return (
    <div>
      <h2 style={{ marginBottom: "20px" }}>Search Hotels in India</h2>

      {/* ================= HOTEL LIST ================= */}
      {!selectedHotel && (
        <div className="hotel-list">
          {hotels.map((hotel: Hotel) => (
            <div key={hotel.id} className="hotel-card-modern">
              <img src={hotel.image} alt={hotel.name} />

              <div className="hotel-details">
                <div className="hotel-header">
                  <h3>{hotel.name}</h3>
                  <div className="rating">
                    ⭐ {hotel.rating}
                    <span> / 5</span>
                  </div>
                </div>

                <p className="subtext">
                  {hotel.area} | {hotel.distance}
                </p>

                <p className="reviews">
                  {hotel.reviews.toLocaleString()} Ratings
                </p>

                <div className="amenities">
                  {hotel.amenities.slice(0, 3).map((a) => (
                    <span key={a}>{a}</span>
                  ))}
                  <span>& more</span>
                </div>

                <div className="badges">
                  {hotel.coupleFriendly && (
                    <span className="badge green">Couple Friendly</span>
                  )}
                  {hotel.freeCancellation && (
                    <span className="badge blue">Free Cancellation</span>
                  )}
                </div>

                <p className="offer">
                  Bank offer | ₹505 off using HSBC Bank Cards
                </p>
              </div>

              <div className="hotel-price">
                <p className="strike">₹{hotel.originalPrice}</p>
                <h2>₹{hotel.discountedPrice}</h2>
                <p className="tax">
                  +₹{hotel.taxes} taxes & fees <br />
                  <span>per night</span>
                </p>

                <button
                  className="select-btn"
                  onClick={() => {
                    setSelectedHotel(hotel);
                    setBookingConfirmed(false);
                    setError("");
                    setCheckIn("");
                    setCheckOut("");
                  }}
                >
                  Select
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* ================= BOOKING FLOW ================= */}
      {selectedHotel && (
        <div className="booking-panel">
          <button
            className="back-btn"
            onClick={() => {
              setSelectedHotel(null);
              setBookingConfirmed(false);
            }}
          >
            ← Back to hotel list
          </button>

          <h2>{selectedHotel.name}</h2>

          {/* MAP */}
          <iframe
            className="map"
            src={`https://maps.google.com/maps?q=${selectedHotel.lat},${selectedHotel.lng}&z=15&output=embed`}
          />

          {bookingConfirmed ? (
            /* ================= CONFIRMATION ================= */
            <div className="confirmation-box">
              <h2>✅ Booking Confirmed</h2>
              <p>
                {title} {firstName} {lastName}
              </p>
              <p>
                📅 {checkIn} → {checkOut} ({nights} night)
              </p>
              <p>👥 {guests} Adults</p>

              <strong>
                Total: ₹{selectedHotel.discountedPrice * nights}
              </strong>

              <button
                className="confirm-btn"
                onClick={() => setSelectedHotel(null)}
              >
                Done
              </button>
            </div>
          ) : (
            <>
              {/* ================= DATE INPUT ================= */}
              <div className="booking-grid">
                <div className="box">
                  <label>Check In</label>
                  <input
                    type="date"
                    value={checkIn}
                    onChange={(e) => {
                      setCheckIn(e.target.value);
                      setCheckOut("");
                    }}
                  />
                </div>

                <div className="box">
                  <label>Check Out</label>
                  <input
                    type="date"
                    value={checkOut}
                    min={checkIn}
                    onChange={(e) => setCheckOut(e.target.value)}
                  />
                </div>

                <div className="box">
                  <h4>Guests</h4>
                  <select
                    value={guests}
                    onChange={(e) => setGuests(Number(e.target.value))}
                  >
                    <option value={1}>1 Adult</option>
                    <option value={2}>2 Adults</option>
                    <option value={3}>3 Adults</option>
                    <option value={4}>4 Adults</option>
                  </select>
                </div>
              </div>

              {/* ================= GUEST DETAILS ================= */}
              <div className="guest-form">
                <h3>Guest Details</h3>

                <select
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                >
                  <option>Mr</option>
                  <option>Ms</option>
                  <option>Mrs</option>
                </select>

                <div className="form-row">
                  <input
                    placeholder="First Name"
                    value={firstName}
                    onChange={(e) => setFirstName(e.target.value)}
                  />
                  <input
                    placeholder="Last Name"
                    value={lastName}
                    onChange={(e) => setLastName(e.target.value)}
                  />
                </div>

                <input
                  placeholder="Email Address"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />

                <div className="form-row">
                  <input value="+91 India" disabled />
                  <input
                    placeholder="Mobile Number"
                    value={mobile}
                    maxLength={10}
                    onChange={(e) =>
                      setMobile(e.target.value.replace(/\D/g, ""))
                    }
                  />
                </div>
              </div>

              {/* ================= ERROR ================= */}
              {error && <p style={{ color: "red" }}>{error}</p>}

              {/* ================= CONFIRM ================= */}
              <button
                className="confirm-btn"
                disabled={!canConfirm}
                onClick={handleConfirm}
              >
                Confirm Booking
              </button>
            </>
          )}
        </div>
      )}
    </div>
  );
}