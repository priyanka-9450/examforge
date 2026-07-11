import { useState } from "react";

function MockTest() {

  const questions = [
    {
      question: "India ki capital kya hai?",
      options: ["Mumbai", "Delhi", "Kolkata", "Chennai"],
      answer: "Delhi"
    },
    {
      question: "React kis language par based hai?",
      options: ["Python", "JavaScript", "Java", "C++"],
      answer: "JavaScript"
    }
  ];

  const [current, setCurrent] = useState(0);
  const [score, setScore] = useState(0);
  const [selected, setSelected] = useState("");

  function nextQuestion() {

    if(selected === questions[current].answer){
      setScore(score + 1);
    }

    setSelected("");

    if(current < questions.length - 1){
      setCurrent(current + 1);
    }
    else{
      alert(`Test Completed. Your Score: ${score + 1}/${questions.length}`);
    }
  }


  return (
    <div>

      <h1>Mock Test 📝</h1>

      <h2>
        Question {current + 1}/{questions.length}
      </h2>

      <h3>
        {questions[current].question}
      </h3>


      {
        questions[current].options.map((option,index)=>(
          <div key={index}>
            <button 
              onClick={()=>setSelected(option)}
            >
              {option}
            </button>
          </div>
        ))
      }


      <br />

      <button onClick={nextQuestion}>
        Next
      </button>


    </div>
  );
}

export default MockTest;