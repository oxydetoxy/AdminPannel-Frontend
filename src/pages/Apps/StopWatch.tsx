import React, { useEffect, useState } from "react";
import AdminSidebar from "../../components/AdminSidebar";


const formatTime = (timeInSeconds: number) => {
  const hours = String(Math.floor(timeInSeconds / 3600)).padStart(2, "0");
  const minutes = String(Math.floor((timeInSeconds % 3600) / 60)).padStart(2, "0");
  const seconds = String(timeInSeconds % 60).padStart(2, "0");
  return `${hours}:${minutes}:${seconds}`;
};

const StopWatch = () => {
  const [time, setTime] = useState<number>(0);
  const [isRunning, setIsRunning] = useState<boolean>(false);

  useEffect(() => {
    if (!isRunning) return; 

    const intervalId =setInterval(() => {
      setTime((prev) => prev + 1);
    }, 1000);

 
    return () => {
    clearInterval(intervalId);
    };
  }, [isRunning]);

  const handleReset = () => {
    setIsRunning(false);
    setTime(0);
  };

  return (
    <div className="adminContainer">
      <AdminSidebar />
      <main className="dashboard-stopwatch">
        <h1>Stopwatch</h1>
        <section className="stopwatch">
          <h2>{formatTime(time)}</h2>

          <button onClick={() => setIsRunning((prev) => !prev)}>
            {isRunning ? "Pause" : "Start"}
          </button>

          <button onClick={handleReset}>Reset</button>
        </section>
      </main>
    </div>
  );
};

export default StopWatch;
