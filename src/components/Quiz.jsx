import { useEffect, useState } from "react"
import axios from "axios"
import Timer from "./Timer"

function Quiz({ topic, setScore }) {

  const [questions, setQuestions] = useState([])
  const [index, setIndex] = useState(0)
  const [answers, setAnswers] = useState({})
  const [selected, setSelected] = useState(null)

  useEffect(() => {

    axios.get(`http://localhost:5000/api/questions/${topic}`)
      .then(res => setQuestions(res.data))

  }, [topic])

  if (!questions || questions.length === 0)
    return <h2>Loading...</h2>

  const q = questions[index]

  function selectAnswer(option) {
    setSelected(option)
    setAnswers({
      ...answers,
      [q.id]: option
    })
  }

  function nextQuestion() {
    setSelected(null)
    setIndex(index + 1)
  }

  async function submitQuiz() {

    const res = await axios.post(
      "http://localhost:5000/api/submit",
      { answers, topic }
    )

    setScore(res.data.score)
  }

  return (
    <div className="quiz-box">

      <Timer submitQuiz={submitQuiz} />

      <h2>Question {index + 1} of {questions.length}</h2>
      <h3>{q.question}</h3>

      <div className="options">
        {q.options.map((op, i) => (
          <button
            key={i}
            className={selected === op ? "active-option" : ""}
            onClick={() => selectAnswer(op)}
          >
            {op}
          </button>
        ))}
      </div>

      <div className="btn-group">

        {/* Manual Submit Button */}
        <button className="submit-btn" onClick={submitQuiz}>
          Finish Test
        </button>

        {/* Next or Final Submit */}
        {index < questions.length - 1 ? (
          <button
            className="next-btn"
            onClick={nextQuestion}
            disabled={!selected}
          >
            Next
          </button>
        ) : (
          <button
            className="final-btn"
            onClick={submitQuiz}
            disabled={!selected}
          >
            Submit
          </button>
        )}

      </div>

    </div>
  )
}

export default Quiz