import { useEffect, useState } from "react";
import "../styles/stats.css";

function Counter({ target }) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    let start = 0;
    const duration = 1000;
    const stepTime = Math.abs(Math.floor(duration / target));

    const timer = setInterval(() => {
      start += 1;
      setCount(start);
      if (start === target) clearInterval(timer);
    }, stepTime);

    return () => clearInterval(timer);
  }, [target]);

  return <h2>{count}+</h2>;
}

export default function Stats() {
  return (
    <div className="stats">
      <div>
        <Counter target={22} />
        <p>Projects</p>
      </div>
      <div>
        <Counter target={500} />
        <p>Commits</p>
      </div>
      <div>
        <Counter target={2} />
        <p>Research</p>
      </div>
    </div>
  );
}