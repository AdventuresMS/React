import { useEffect, useState } from "react";

const Clock = () => {
  const [color, setColor] = useState("green");
  const [time, setTime] = useState(0);

  useEffect(() => {
    setInterval(() => {
      setTime(new Date().toLocaleTimeString());
    }, 1000);
  }, []);

  return (
    <div>
      <h1>Digital Clock in ReactJs</h1>

      <select onChange={(e) => setColor(e.target.value)}>
        <option value={"red"}>Red</option>
        <option value={"blue"}>Blue</option>
        <option value={"green"}>Green</option>
      </select>

      <div>
        <h1
          style={{
            color: color,
            backgroundColor: "#000",
            width: "15rem",
            borderRadius: "10px",
            padding: "10px",
          }}
        >
          {time}
        </h1>
      </div>
    </div>
  );
};

export default Clock;
