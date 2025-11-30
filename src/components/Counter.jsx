import React, { useEffect, useState } from "react";
import HeadingWhite from "../components/styles/HeadingWhite";

const Counter = ({ date, setDate }) => {
  const [nowDate, setNowDate] = useState("");
  const [endDate, setEndDate] = useState(() => {
    return new Date("2024-12-15 16:00:00").getTime();
  });
  const [leftTime, setLeftTime] = useState("");
  const [days, setDays] = useState("");
  const [hours, setHours] = useState("");
  const [minutes, setMinutes] = useState("");
  const [seconds, setSeconds] = useState("");

  const [counter, setCounter] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
  });

  useEffect(() => {
    const interval = setInterval(() => {
      const weddingDate = new Date(date);
      const now = new Date();
      const difference = Math.abs(weddingDate - now);
      const days = Math.floor(difference / (1000 * 60 * 60 * 24));
      const hours = Math.floor((difference / (1000 * 60 * 60)) % 24);
      const minutes = Math.floor((difference / 1000 / 60) % 60);
      const seconds = Math.floor((difference / 1000) % 60);
      setCounter({
        days,
        hours,
        minutes,
        seconds,
      });
    }, 1000);
    return () => clearInterval(interval);
  }, [date]);

  return (
    <h1 className="text-[160px] tracking-wider uppercase font-bold max-[1000px]:text-[100px] max-[650px]:text-[80px] max-[500px]:text-[60px] ">
      <span className="d">
        {counter.days < 10 ? "0" + counter.days : counter.days}
      </span>
      :
      <span className="h">
        {counter.hours < 10 ? "0" + counter.hours : counter.hours}
      </span>
      :
      <span className="m">
        {counter.minutes < 10 ? "0" + counter.minutes : counter.minutes}
      </span>
      :
      <span className="s">
        {counter.seconds < 10 ? "0" + counter.seconds : counter.seconds}
      </span>
    </h1>
  );
};

export default Counter;
