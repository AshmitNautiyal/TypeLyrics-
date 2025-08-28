import React, { useEffect, useRef , useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import axios from 'axios';

const TypingPage = () => {
  const { state } = useLocation();
  const { song, artist, time } = state;
  const [lyrics, setLyrics] = useState('');
  const [userInput, setUserInput] = useState('');
  const [currentIndex, setCurrentIndex] = useState(0); 
  const [secondsLeft, setSecondsLeft] = useState(time);
  const [isStart , setIsStart] = useState(false);
  const lastTypedCharRef = useRef(null);
  const navigate = useNavigate();

  useEffect(() => {
    // Fetch lyrics from API when component mounts
    const fetchLyrics = async () => {
      try {
        const res = await axios.get(`http://localhost:5000/api/lyrics?song=${song}&artist=${artist}`);
        setLyrics(res.data.lyrics);
      // var l = res.data.lyrics.split('\n');
     //   setLyrics(l);
      } catch (error) {
        console.error('Failed to fetch lyrics', error);
      }
    };
    fetchLyrics();
  }, [song, artist]);

  useEffect(() => {
    // Timer to track time left
    if(isStart){
    const timer = setInterval(() => {
      if (secondsLeft > 0) {
        setSecondsLeft(secondsLeft - 1);
      } else {
        handleFinish();
      }
    }, 1000);
    return () => clearInterval(timer);
    }
    
  }, [secondsLeft , isStart]);



  const handleFinish = async () => {
    // Send data to the backend for WPM and accuracy calculation
    try {
      const res = await axios.post('http://localhost:5000/api/typing-stats', {
        lyrics,
        userTyped: userInput,
        timeChosen: time,
      });

      // Redirect to results page with stats
      navigate('/results', { state: { stats: res.data } });
    } catch (error) {
      console.error('Error calculating stats:', error);
    }
  };
   

  const handleKeyPress = (e) => {
    const pressedKey = e.key;
    if (pressedKey === ' ') {
        e.preventDefault();
      }

    // Look ahead in the lyrics to find the next newline character
    let nextCharacters = lyrics.slice(currentIndex, currentIndex + 2);
    
    // Check for different types of line breaks
    if (lyrics[currentIndex] === '\n' || 
        lyrics[currentIndex] === '\r' ||
        (currentIndex > 0 && lyrics[currentIndex - 1] === '.' && lyrics[currentIndex] === ' ') ||
        nextCharacters.includes('\n') ||
        nextCharacters.includes('\r')) {
      
      // Add a newline to user input
      setUserInput((prev) => prev + '\n');
      
      // Skip any combination of whitespace and newline characters
      let newIndex = currentIndex;
      while (newIndex < lyrics.length && 
             (lyrics[newIndex] === '\n' || 
              lyrics[newIndex] === '\r' || 
              lyrics[newIndex] === ' ')) {
        newIndex++;
      }
      
      setCurrentIndex(newIndex);
    }
       
    
    // Check if pressed key matches the current character
    if (pressedKey === lyrics[currentIndex]) {
      setUserInput((prev) => prev + pressedKey);
      setCurrentIndex((prevIndex) => prevIndex + 1); // Move to next character
    } else if (pressedKey === 'Backspace' && userInput.length > 0) {
      // Allow backspace to correct mistakes
      setUserInput(userInput.slice(0, -1));
      setCurrentIndex(currentIndex - 1);
    }
  };

    useEffect(()=>{
     const startTyping = ()=>{
      setIsStart(true);
     }
     window.addEventListener('keydown' , startTyping);

     return ()=>{
     window.removeEventListener('keydown' ,startTyping);
     }

    } , []);
  

  useEffect(() => {
    // Listen for key presses
    window.addEventListener('keydown', handleKeyPress);

    return () => {
      // Cleanup the event listener
      window.removeEventListener('keydown', handleKeyPress);
    };
  }, [currentIndex, userInput, lyrics]);

  useEffect(()=>{
    if(lastTypedCharRef.current){
      lastTypedCharRef.current.scrollIntoView({
        behavior : 'smooth',
        block : 'center'
      });
    }
  } ,[currentIndex]);

  return (
    <div className="min-h-screen bg-gray-50 p-4 overflow-auto">
      <div className="max-w-3xl mx-auto">
        <div className="text-center mb-4">
          <h2 className="text-xl font-bold">Time left: {secondsLeft} sec</h2>
        </div>

        <div className="bg-white p-6 rounded-md shadow-lg  overflow-y-auto">
          <p className="text-gray-800 text-xl whitespace-pre-wrap">
            {lyrics.split('').map((char, index) => (
              <span
                key={index}
                ref={index === currentIndex ? lastTypedCharRef : null}
                className={
                  index < currentIndex
                    ? 'text-green-500'
                    : index === currentIndex
                    ? 'text-black underline' // The current character user needs to type
                    : 'text-gray-400'
                }
              >
                {char}
              </span>
            ))}
          </p>
        </div>

        <button onClick={handleFinish} className="mt-4 p-2 bg-blue-500 text-white rounded-md">
          Finish Typing
        </button>
      </div>
    </div>
  );
};

export default TypingPage;
