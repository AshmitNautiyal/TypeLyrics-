import React from 'react';
import { useLocation, useNavigate } from 'react-router-dom';

const ResultPage = () => {
  const { state } = useLocation();
  const { stats } = state;
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-gray-50 p-6 flex flex-col items-center">
      <h1 className="text-2xl font-bold mb-4">Your Results</h1>

      <div className="bg-white p-6 rounded-md shadow-lg w-full max-w-lg">
        <p><strong>WPM:</strong> {stats.wpm}</p>
        <p><strong>Accuracy:</strong> {stats.accuracy}%</p>
        <p><strong>Time Chosen:</strong> {stats.timeChosen} sec</p>
        <p><strong>Total Characters Typed:</strong> {stats.totalCharacterTyped}</p>

        {/* Example placeholder for chart data
        <div className="mt-4">
          <h3 className="text-lg font-bold">Typing Progress:</h3>
          <p>Chart data will go here (use libraries like Chart.js or others)</p>
        </div> */}

      </div>

      <button
        onClick={() => navigate('/')}
        className="mt-6 p-3 bg-blue-500 text-white rounded-md"
      >
        Start New Session
      </button>
    </div>
  );
};

export default ResultPage;
