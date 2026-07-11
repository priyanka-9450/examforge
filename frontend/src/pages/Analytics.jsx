function Analytics() {

  const data = [
    {
      subject: "Reasoning",
      score: 90
    },
    {
      subject: "GK",
      score: 75
    },
    {
      subject: "Math",
      score: 85
    },
    {
      subject: "English",
      score: 80
    }
  ];

  return (
    <div>

      <h1>Performance Analytics 📊</h1>

      <h2>Overall Score: 82%</h2>

      <h3>Subject Wise Performance</h3>

      {
        data.map((item,index)=>(
          <div key={index}>
            <p>
              {item.subject}: {item.score}%
            </p>

            <progress 
              value={item.score}
              max="100"
            >
            </progress>

          </div>
        ))
      }


      <h3>AI Recommendation 🤖</h3>

      <p>
        Your GK score needs improvement.
        Practice more current affairs quizzes.
      </p>

    </div>
  );
}

export default Analytics;