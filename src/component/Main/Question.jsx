import { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import mockQuestions from "../../Data/mockQuestion";

export default function Question() {
  const { id } = useParams();
  const [question, setQuestion] = useState(null);

  useEffect(() => {
    const foundQuestion = mockQuestions.find(
      (item) => item.id === parseInt(id)
    );
    setQuestion(foundQuestion);

    console.log(`Fetching details for question with id: ${id}`);
  }, [id]);

  return (
    <>
      {!question && (
        <div className="text-center text-2xl text-gray-500">
          Loading question details...
        </div>
      )}

      {question && (
        <div className="bg-white shadow-lg rounded-xl p-5 border border-gray-200 hover:shadow-xl transition-shadow duration-300 max-w-md">
          <h2 className="text-xl font-bold text-gray-800 mb-3">
            {question.question}
          </h2>
          <p className="text-gray-700">{question.body}</p>
        </div>
      )}
    </>
  );
}
