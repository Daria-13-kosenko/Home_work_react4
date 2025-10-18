import React, { useState, useCallback } from "react";
import Answer from "./Answer.jsx";
import "./answer.css";

function randomInt(min = 0, max = 10) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

function MathQuiz() {
  const [a, setA] = useState(() => randomInt());
  const [b, setB] = useState(() => randomInt());
  const [points, setPoints] = useState(0);
  const [message, setMessage] = useState("");

  const newTask = useCallback(() => {
    setA(random());
    setB(random());
  }, []);

  const updatePoints = useCallback(
    (userValue) => {
      const correct = a + b;
      if (Number(userValue) === correct) {
        setPoints((p) => p + 1);
        setMessage("Right! +1 ");
      } else {
        setPoints((p) => (p > 0 ? p - 1 : 0));
        setMessage(`Wrong (right: ${correct})! -1`);
      }
      newTask();
    },
    [a, b, newTask]
  );

  return (
    <div className="quiz">
      <div className="score">Your points: {points}</div>
      <div className="task">
        <span className="expr">
          {a} + {b} = ?
        </span>
      </div>
      <Answer onSubmitAnswer={updatePoints} />
      {message && <div className="message">{message}</div>}
    </div>
  );
}

export default MathQuiz;
