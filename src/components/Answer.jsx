import React, { useState } from "react";
import "./answer.css";

function Answer({ onSubmitAnswer }) {
  const [value, setValue] = useState("");
  const handleSubmit = (e) => {
    e.preventDefault();
    if (value === "") return;
    onSubmitAnswer(value);
    setValue("");
  };

  return (
    <form className="answer" onSubmit={handleSubmit}>
      ,
      <input
        type="number"
        inputMode="numeric"
        placeholder="Enter the answer"
        value={value}
        onChange={(e) => setValue(e.target.value)}
      />
      ,
      <button type="submit" disabled={value === ""}>
        Cheked
      </button>
    </form>
  );
}

export default Answer;
