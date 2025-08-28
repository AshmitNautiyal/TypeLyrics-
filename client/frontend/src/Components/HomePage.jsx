import React from "react";
import { useNavigate } from 'react-router-dom';
import { useState , useEffect } from "react";

const HomePage = () => {
  const [song, setSong] = useState('');
  const [artist, setArtist] = useState('');
  const [time, setTime] = useState(null);
  const navigate = useNavigate();

  const handleSearch = () => {
    if (song && artist && time) {
      // Redirect to typing page with search details and time
      navigate('/type', { state: { song, artist, time } });
    } else {
      alert('Please fill out all fields.');
    }
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gray-50">
      <h1 className="text-4xl font-bold mb-6">Type Lyrics</h1>

      <div className="w-full max-w-md space-y-4">
        <input
          type="text"
          placeholder="Enter song name"
          value={song}
          onChange={(e) => setSong(e.target.value)}
          className="w-full p-3 border border-gray-300 rounded-md"
        />

        <input
          type="text"
          placeholder="Enter artist name"
          value={artist}
          onChange={(e) => setArtist(e.target.value)}
          className="w-full p-3 border border-gray-300 rounded-md"
        />

        <div className="flex space-x-4 mt-4">
          {[30, 60, 120, 180].map((timeOption) => (
            <button
              key={timeOption}
              className={`p-2 border rounded-md ${time === timeOption ? 'bg-blue-500 text-white' : 'bg-white text-gray-800'}`}
              onClick={() => setTime(timeOption)}
            >
              {timeOption} sec
            </button>
          ))}
        </div>

        <button
          onClick={handleSearch}
          className="w-full p-3 bg-blue-500 text-white rounded-md"
        >
          Start Typing
        </button>
      </div>
    </div>
  );
};

export default HomePage;
