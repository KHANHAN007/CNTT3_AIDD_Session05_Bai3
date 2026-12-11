import {useState} from 'react';
import {createRoot} from 'react-dom/client';
import BookingForm from './BookingForm.jsx';
import MyBookings from './MyBookings.jsx';
import Rooms from './Rooms.jsx';
import RoomBookings from './RoomBookings.jsx';
import './styles.css';

const TITLES = {
  rooms: 'Phòng họp',
  book: 'Đặt phòng họp',
  my: 'Lịch của tôi',
  roomBookings: 'Lịch theo phòng',
};

function App() {
  const [screen, setScreen] = useState('rooms');
  const [selectedRoomId, setSelectedRoomId] = useState(null);

  const handleBookRoom = (roomId) => {
    setSelectedRoomId(roomId ?? null);
    setScreen('book');
  };

  return (
    <main className="app-container">
      <header className="app-header">
        <h1>{TITLES[screen]}</h1>
        <nav className="app-nav" aria-label="Điều hướng chính">
          <button
            type="button"
            className={screen === 'rooms' ? 'nav-btn active' : 'nav-btn'}
            onClick={() => setScreen('rooms')}
          >
            Phòng họp
          </button>
          <button
            type="button"
            className={screen === 'book' ? 'nav-btn active' : 'nav-btn'}
            onClick={() => setScreen('book')}
          >
            Đặt phòng
          </button>
          <button
            type="button"
            className={screen === 'my' ? 'nav-btn active' : 'nav-btn'}
            onClick={() => setScreen('my')}
          >
            Lịch của tôi
          </button>
          <button
            type="button"
            className={screen === 'roomBookings' ? 'nav-btn active' : 'nav-btn'}
            onClick={() => setScreen('roomBookings')}
          >
            Lịch theo phòng
          </button>
        </nav>
      </header>
      {screen === 'rooms' && <Rooms onBookRoom={handleBookRoom} />}
      {screen === 'book' && <BookingForm initialRoomId={selectedRoomId} />}
      {screen === 'my' && <MyBookings onBookRoom={() => handleBookRoom()} />}
      {screen === 'roomBookings' && <RoomBookings />}
    </main>
  );
}

createRoot(document.getElementById('root')).render(<App />);
