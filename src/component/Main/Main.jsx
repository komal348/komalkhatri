import React, { useEffect, useState } from "react";
import mockQuestion from "../../Data/mockQuestion";
import Card from "../../common/Card";


export default function Main() {
  const [questions, setQuestions] = useState([]);

  useEffect(() => {
    setQuestions(mockQuestion);
  }, []);

  return (
    <>
      {questions.map((q) => (
        <Card key={q.id} {...q} />
      ))}
    </>
  );
}
