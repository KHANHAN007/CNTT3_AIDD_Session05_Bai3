import {useEffect, useState} from 'react';

const WEEKDAYS = ['Chủ Nhật', 'Thứ Hai', 'Thứ Ba', 'Thứ Tư', 'Thứ Năm', 'Thứ Sáu', 'Thứ Bảy'];

function formatDate(isoDate) {
  const [year, month, day] = isoDate.split('-').map(Number);
  const date = new Date(year, month - 1, day);
  const dd = String(day).padStart(2, '0');
  const mm = String(month).padStart(2, '0');
  return `${WEEKDAYS[date.getDay()]}, ${dd}/${mm}`;
}

export default function RoomBookings() {
  const [rooms, setRooms] = useState([]);
  const [selectedRoomId, setSelectedRoomId] = useState('');
  const [bookings, setBookings] = useState([]);
  const [loadingRooms, setLoadingRooms] = useState(true);
  const [loadingBookings, setLoadingBookings] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    let active = true;
    fetch('/api/rooms')
      .then((response) => {
        if (!response.ok) throw new Error('Không tải được danh sách phòng');
        return response.json();
      })
      .then((data) => {
        if (!active) return;
        setRooms(data);
        if (data.length > 0) setSelectedRoomId(String(data[0].id));
        setLoadingRooms(false);
      })
      .catch((err) => {
        if (active) {
          setError(err.message);
          setLoadingRooms(false);
        }
      });
    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    if (!selectedRoomId) {
      setBookings([]);
      return undefined;
    }
    let active = true;
    setLoadingBookings(true);
    setError('');
    fetch(`/api/bookings?roomId=${encodeURIComponent(selectedRoomId)}`)
      .then((response) => {
        if (!response.ok) throw new Error('Không tải được lịch của phòng');
        return response.json();
      })
      .then((data) => {
        if (active) {
          setBookings(data);
          setLoadingBookings(false);
        }
      })
      .catch((err) => {
        if (active) {
          setError(err.message);
          setLoadingBookings(false);
        }
      });
    return () => {
      active = false;
    };
  }, [selectedRoomId]);

  if (loadingRooms) {
    return <p className="status-text">Đang tải danh sách phòng...</p>;
  }

  return (
    <section aria-label="Lịch theo phòng">
      {rooms.length === 0 ? (
        <div className="empty-state">
          <p>Chưa có phòng họp nào.</p>
        </div>
      ) : (
        <>
          <label className="room-filter">
            Chọn phòng
            <select
              value={selectedRoomId}
              onChange={(event) => setSelectedRoomId(event.target.value)}
            >
              {rooms.map((room) => (
                <option key={room.id} value={room.id}>{room.name}</option>
              ))}
            </select>
          </label>

          {error && <p className="error-text">{error}</p>}
          {loadingBookings ? (
            <p className="status-text">Đang tải lịch đặt phòng...</p>
          ) : bookings.length === 0 ? (
            <div className="empty-state">
              <p>Phòng này chưa có lịch đặt nào.</p>
            </div>
          ) : (
            <div className="booking-list">
              {bookings.map((booking) => (
                <article key={booking.id} className="booking-card">
                  <h2 className="booking-title">{booking.title}</h2>
                  <p className="booking-owner">Người đặt: {booking.owner}</p>
                  <p className="booking-time">
                    {formatDate(booking.date)} · {booking.startTime}–{booking.endTime}
                  </p>
                </article>
              ))}
            </div>
          )}
        </>
      )}
    </section>
  );
}
