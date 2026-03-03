import { useState } from 'react'
import './Quiz.css'

const questions = [
  {
    id: 1,
    question: "How many others do you want in the room working alongside you?",
    options: [
      { text: "Alone", value: "alone" },
      { text: "One other person", value: "partner" },
      { text: "Small Group", value: "small-group" },
      { text: "Large Group/Public Area", value: "large-group" }
    ]
  },
  {
    id: 2,
    question: "What noise level do you prefer while studying?",
    options: [
      { text: "Complete silence", value: "silent" },
      { text: "Quiet whispers", value: "quiet" },
      { text: "Light background noise", value: "moderate" },
      { text: "Lively atmosphere", value: "lively" }
    ]
  },
  {
    id: 3,
    question: "What's most important to you in a study space?",
    options: [
      { text: "Natural lighting & windows", value: "natural-light" },
      { text: "Access to outlets & tech", value: "tech" },
      { text: "Comfortable seating", value: "comfort" },
      { text: "Food & drinks nearby", value: "food" }
    ]
  }
]

function Quiz() {
  const [currentQuestion, setCurrentQuestion] = useState(0)
  const [answers, setAnswers] = useState({})

  const handleOptionClick = (questionId, value) => {
    setAnswers({ ...answers, [questionId]: value })

    if (currentQuestion < questions.length - 1) {
      setCurrentQuestion(currentQuestion + 1)
    }
  }

  const handleDotClick = (index) => {
    setCurrentQuestion(index)
  }

  const handleSubmit = () => {
    const answerValues = questions.map(q => answers[q.id])
    console.log('Quiz submitted with answers:', answerValues)
    // TODO: Handle submission (e.g., send to backend)
  }

  const allAnswered = questions.every(q => answers[q.id] !== undefined)

  return (
    <div className="app">
      <header className="header">
        <h1 className="header-title">Studi <span>UW</span></h1>
      </header>

      <div className="quiz-container" key={currentQuestion}>
        <div className="progress-container">
          {questions.map((_, index) => (
            <div
              key={index}
              className={`progress-dot ${
                index === currentQuestion ? 'active' :
                answers[questions[index].id] !== undefined ? 'completed' : ''
              }`}
              onClick={() => handleDotClick(index)}
            />
          ))}
        </div>

        <h2 className="question-number">Question {questions[currentQuestion].id}</h2>
        <p className="question-text">{questions[currentQuestion].question}</p>

        <div className="options-container">
          {questions[currentQuestion].options.map((option, index) => (
            <div
              key={index}
              className={`option-card ${answers[questions[currentQuestion].id] === option.value ? 'selected' : ''}`}
              onClick={() => handleOptionClick(questions[currentQuestion].id, option.value)}
            >
              <span className="option-text">{option.text}</span>
            </div>
          ))}
        </div>

        <button
          className="submit-button"
          onClick={handleSubmit}
          disabled={!allAnswered}
        >
          Submit
        </button>
      </div>
    </div>
  )
}

export default Quiz
