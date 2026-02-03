import { useState } from 'react'
import './App.css'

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

const studyRooms = {
  "alone-silent-natural-light": {
    name: "Suzzallo Reading Room",
    description: "The iconic cathedral-like reading room offers stunning architecture, natural light through grand windows, and a quiet atmosphere perfect for focused solo study."
  },
  "alone-silent-tech": {
    name: "Odegaard Quiet Floor",
    description: "The upper floors of Odegaard provide silent study with plenty of outlets and modern tech amenities for individual work."
  },
  "alone-silent-comfort": {
    name: "Allen Library South",
    description: "Cozy corners with comfortable seating and a peaceful atmosphere for solo studying in silence."
  },
  "partner-quiet-tech": {
    name: "Odegaard Study Rooms",
    description: "Reservable study rooms perfect for pair programming or collaborative study with all the tech you need."
  },
  "small-group-moderate-tech": {
    name: "Paccar Hall Study Rooms",
    description: "Modern group study rooms with whiteboards, screens, and comfortable seating for productive team sessions."
  },
  "large-group-lively-food": {
    name: "The HUB",
    description: "The Husky Union Building offers a vibrant atmosphere with food options, group seating, and a lively campus vibe."
  },
  "default": {
    name: "Mary Gates Hall Commons",
    description: "A versatile study space that accommodates various study styles with good lighting, available outlets, and a balanced noise level."
  }
}

function getRecommendation(answers) {
  const key = answers.join('-')
  return studyRooms[key] || studyRooms["default"]
}

function App() {
  const [currentQuestion, setCurrentQuestion] = useState(0)
  const [answers, setAnswers] = useState([])
  const [showResult, setShowResult] = useState(false)

  const handleOptionClick = (value) => {
    const newAnswers = [...answers, value]
    setAnswers(newAnswers)
    
    if (currentQuestion < questions.length - 1) {
      setCurrentQuestion(currentQuestion + 1)
    } else {
      setShowResult(true)
    }
  }

  const restartQuiz = () => {
    setCurrentQuestion(0)
    setAnswers([])
    setShowResult(false)
  }

  const recommendation = getRecommendation(answers)

  return (
    <div className="app">
      <header className="header">
        <h1 className="header-title">Studi <span>UW</span></h1>
      </header>

      {!showResult ? (
        <div className="quiz-container" key={currentQuestion}>
          <div className="progress-container">
            {questions.map((_, index) => (
              <div 
                key={index}
                className={`progress-dot ${
                  index === currentQuestion ? 'active' : 
                  index < currentQuestion ? 'completed' : ''
                }`}
              />
            ))}
          </div>
          
          <h2 className="question-number">Question {questions[currentQuestion].id}</h2>
          <p className="question-text">{questions[currentQuestion].question}</p>
          
          <div className="options-container">
            {questions[currentQuestion].options.map((option, index) => (
              <div 
                key={index}
                className="option-card"
                onClick={() => handleOptionClick(option.value)}
              >
                <span className="option-text">{option.text}</span>
              </div>
            ))}
          </div>
        </div>
      ) : (
        <div className="result-container">
          <h2 className="result-title">Your Perfect Study Spot</h2>
          <p className="result-recommendation">{recommendation.name}</p>
          <p className="result-description">{recommendation.description}</p>
          <button className="restart-button" onClick={restartQuiz}>
            Take Quiz Again
          </button>
        </div>
      )}
    </div>
  )
}

export default App
