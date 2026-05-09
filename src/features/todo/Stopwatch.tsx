import { useState, useEffect, useRef } from "react";
import './Stopwatch.css';

function Stopwatch(){

    const [isRunning, setIsRunning] = useState(false);
    const [elapsedTime, setElapsedTime] = useState(0);
    const intervalIdRef = useRef<any>(null);
    const startTimeRef = useRef(0);

    useEffect(() => {

        if(isRunning){
            intervalIdRef.current = setInterval(() => {
                setElapsedTime(Date.now() - startTimeRef.current);
            }, 10);
        }

        return () => {
            clearInterval(intervalIdRef.current);
        }
    }, [isRunning]);

    function start(){
        setIsRunning(true);
        startTimeRef.current = Date.now() - elapsedTime;
    }

    function stop(){
        setIsRunning(false);
    }

    function reset(){
        setElapsedTime(0);
        setIsRunning(false);
    }

    function formatTime(){

        let hours:number|string = Math.floor(elapsedTime / (1000 * 60 * 60));
        let minutes :number|string= Math.floor(elapsedTime / (1000 * 60) % 60);
        let seconds :number|string = Math.floor(elapsedTime / (1000) % 60);
        let milliseconds  :number|string = Math.floor((elapsedTime % 1000) / 10);

        hours = String(hours).padStart(2, "0");
        minutes = String(minutes).padStart(2, "0");
        seconds = String(seconds).padStart(2, "0");
        milliseconds = String(milliseconds).padStart(2, "0");

        return { hours, minutes, seconds, milliseconds };
    }

    const { hours, minutes, seconds, milliseconds } = formatTime();

    return (
        <div className="stopwatch-card">
            <div className="stopwatch-title">Performance Timer</div>
            <div className="stopwatch-display">
                <span>{hours}</span>:<span>{minutes}</span>:<span>{seconds}</span>.<small>{milliseconds}</small>
            </div>
            <div className="stopwatch-controls">
                {!isRunning ? (
                    <button className="control-btn start-btn" onClick={start}>Start</button>
                ) : (
                    <button className="control-btn stop-btn" onClick={stop}>Stop</button>
                )}
                <button className="control-btn reset-btn" onClick={reset}>Reset</button>
            </div>
        </div>
    );
}
export default Stopwatch;