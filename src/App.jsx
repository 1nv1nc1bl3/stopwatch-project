import { useState, useEffect } from 'react';
import TimeDisplay from './components/TimeDisplay';
import Buttons from './components/Buttons';

function App() {
    const [time, setTime] = useState(0);
    const [running, setRunning] = useState(false);

    useEffect(() => {
        let interval;
        if (running) {
            interval = setInterval(() => {
                setTime((prevTime) => prevTime + 10);
            }, 10);
        } else if (!running) {
            clearInterval(interval);
        }
        return () => clearInterval(interval);
    }, [running]);

    return (
        <div className=' flex flex-col items-center justify-center py-8'>
            <h1 className='text-2xl font-semibold pb-2'>Stopwatch</h1>
            <TimeDisplay time={time} />
            <Buttons
                running={running}
                setRunning={setRunning}
                setTime={setTime}
            />
        </div>
    );
}

export default App;
