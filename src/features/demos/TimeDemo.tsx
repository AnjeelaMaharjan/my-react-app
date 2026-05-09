import { useState, useEffect } from 'react';
import './TimeDemo.css';

function Time() {
    const [time, setTime] = useState(new Date().toLocaleTimeString());

    useEffect(() => {
        const interval = setInterval(() => {
            setTime(new Date().toLocaleTimeString());
        }, 1000);
        return () => clearInterval(interval);
    }, []);

    return (
        <div className="time-display">
            Time: {time}
        </div>
    );
}

export default Time;



