import React, { useEffect, useState } from 'react'

export default function StopWatch() {

  const [counter, setCounter] = useState(0);
  const [isRunning, setIsRunning] = useState(false);
  const [laps, setLaps] = useState([]);

  useEffect(() => {
    if (!isRunning) return;

    const id = setInterval(() => {
      setCounter(prev => prev + 1)
    }, 1000);

    return () => clearInterval(id);

  }, [isRunning])

  const formatTime = (time) => {
    const hrs = String(Math.floor(time / 3600)).padStart(2, "0");
    const mins = String(Math.floor((time % 3600) / 60)).padStart(2, "0");
    const secs = String(time % 60).padStart(2, "0");

    return `${hrs}:${mins}:${secs}`;
  };

  return (
    <div className='flex justify-center items-center pt-16 bg-blue-200 w-screen h-screen'>
      <div className='bg-white shadow-md rounded-lg p-6 w-80 flex flex-col items-center'>
        <h1 className='text-lg font-semibold text-gray-600 mb-2'>
          Stop Watch
        </h1>

        <h4 className='text-4xl font-bold tracking-wider mb-4'>
          {formatTime(counter)}
        </h4>

        <div className='flex gap-2 mb-4'>
          <button
            className={`px-3 py-1 rounded-md text-sm transition 
            ${!isRunning 
              ? "bg-yellow-200 text-gray-500 cursor-not-allowed" 
              : "bg-yellow-300 hover:bg-yellow-400"}`}
            onClick={() => setIsRunning(false)}
            disabled={!isRunning} >
            Pause
          </button>

          <button
            className={`px-3 py-1 rounded-md text-sm transition 
            ${isRunning 
              ? "bg-green-200 text-gray-500 cursor-not-allowed" 
              : "bg-green-300 hover:bg-green-400"}`}
            onClick={() => setIsRunning(true)}
            disabled={isRunning}>
            Play
          </button>

          <button
            className='px-3 py-1 rounded-md text-sm bg-blue-300 hover:bg-blue-400 transition'
            onClick={() => setLaps([...laps, counter])}>
            Lap
          </button>

          <button
            className='px-3 py-1 rounded-md text-sm bg-gray-200 hover:bg-gray-300 transition'
            onClick={() => {
              setIsRunning(false);
              setCounter(0);
              setLaps([]);
            }}>
            Reset
          </button>
        </div>

        {laps.length > 0 && (
          <div className='w-full border-t pt-3 max-h-40 overflow-y-auto'>
            <h5 className='text-sm font-semibold text-gray-600 mb-2'>
              Laps
            </h5>

            <div className='flex flex-col gap-1 text-sm'>
              {laps.map((lap, index) => (
                <div key={index} className='flex justify-between px-2'>
                  <span>Lap {index + 1}</span>
                  <span>{formatTime(lap)}</span>
                </div>
              ))}
            </div>
          </div>
        )}

      </div>
    </div>
  )
}