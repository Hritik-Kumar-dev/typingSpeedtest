import { useState, useEffect, useRef } from 'react'
import './App.css'
import TypingHeader from './components/TypingHeader'
import FuturisticKeyboard from './components/FuturisticKeyboard'
import Snowfall from 'react-snowfall'
import StartTestButton from './components/StartTestButton'
import paragraphs from './data/paragraphs.json'

function App() {
  const [testStarted, setTestStarted] = useState(false)
  const [timeLeft, setTimeLeft] = useState(60)
  const [currentText, setCurrentText] = useState('')
  const [userInput, setUserInput] = useState('')
  const [wpm, setWpm] = useState(0)
  const [accuracy, setAccuracy] = useState(100)
  const [testFinished, setTestFinished] = useState(false)
  const [difficulty, setDifficulty] = useState('medium')
  const [paragraphIndex, setParagraphIndex] = useState(0)
  const inputRef = useRef(null)

  // Get random paragraph from current difficulty
  const getRandomParagraph = (diff) => {
    const paragraphList = paragraphs[diff]
    const randomIdx = Math.floor(Math.random() * paragraphList.length)
    setParagraphIndex(randomIdx)
    return paragraphList[randomIdx]
  }

  // Initialize with first paragraph
  useEffect(() => {
    setCurrentText(getRandomParagraph(difficulty))
  }, [])

  // Timer effect
  useEffect(() => {
    let interval
    if (testStarted && timeLeft > 0 && !testFinished) {
      interval = setInterval(() => {
        setTimeLeft(prev => {
          if (prev === 1) {
            setTestFinished(true)
            setTestStarted(false)
            return 0
          }
          return prev - 1
        })
      }, 1000)
    }
    return () => clearInterval(interval)
  }, [testStarted, timeLeft, testFinished])

  // Auto-load next paragraph when current one is finished
  useEffect(() => {
    if (testStarted && !testFinished && userInput.length > 0) {
      // Check if user has typed the entire paragraph
      if (userInput.trim() === currentText.trim() && timeLeft > 0) {
        // Load next paragraph
        const newParagraph = getRandomParagraph(difficulty)
        setCurrentText(newParagraph)
        setUserInput('')
      }
    }
  }, [userInput, testStarted, testFinished, difficulty, currentText, timeLeft])

  // Calculate WPM and Accuracy
  useEffect(() => {
    if (testStarted && userInput.length > 0) {
      const words = userInput.trim().split(/\s+/).length
      const minutes = (60 - timeLeft) / 60
      const currentWpm = minutes > 0 ? Math.round(words / minutes) : 0
      setWpm(currentWpm)

      // Calculate accuracy
      let correctChars = 0
      for (let i = 0; i < Math.min(userInput.length, currentText.length); i++) {
        if (userInput[i] === currentText[i]) {
          correctChars++
        }
      }
      const currentAccuracy = userInput.length > 0 
        ? Math.round((correctChars / currentText.length) * 100)
        : 100
      setAccuracy(Math.max(0, currentAccuracy))
    }
  }, [userInput, timeLeft, testStarted, currentText])

  const handleStartTest = () => {
    setTestStarted(true)
    setTimeLeft(60)
    setUserInput('')
    setWpm(0)
    setAccuracy(100)
    setTestFinished(false)
    const newParagraph = getRandomParagraph(difficulty)
    setCurrentText(newParagraph)
    inputRef.current?.focus()
  }

  const handleInputChange = (e) => {
    if (testStarted && !testFinished) {
      setUserInput(e.target.value)
    }
  }

  const handleRestart = () => {
    setTestStarted(false)
    setTimeLeft(60)
    setUserInput('')
    setWpm(0)
    setAccuracy(100)
    setTestFinished(false)
  }

  const handleDifficultyChange = (newDifficulty) => {
    if (!testStarted && !testFinished) {
      setDifficulty(newDifficulty)
      const newParagraph = getRandomParagraph(newDifficulty)
      setCurrentText(newParagraph)
    }
  }

  return (
    <>
      <Snowfall snowflakeCount={80} radius={[0.5,1.75]} speed={[0,2]} wind={[0.5,1.5]}/>
      <div className="bg-gradient-to-br from-gray-900 via-black to-gray-900 fixed inset-0 -z-10"></div>
      <TypingHeader 
        wpm={wpm} 
        accuracy={accuracy} 
        timeLeft={testFinished ? 0 : timeLeft}
        difficulty={difficulty}
        onDifficultyChange={handleDifficultyChange}
        testActive={testStarted}
      />

      {/* Instructions Modal - Shows before test starts */}
      {!testStarted && !testFinished && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-40 flex items-center justify-center p-4">
          <div className="bg-gradient-to-br from-gray-900 to-black rounded-2xl p-8 border border-gray-700 shadow-2xl max-w-2xl w-full space-y-6">
            <div className="text-center">
              <h2 className="text-4xl font-bold bg-gradient-to-r from-cyan-400 to-blue-400 bg-clip-text text-transparent mb-2">
                Typing Speed Test
              </h2>
              <p className="text-gray-400 text-lg">Improve your typing skills and measure your speed</p>
            </div>

            <div className="space-y-4 text-gray-300">
              <div className="flex gap-3">
                <span className="text-cyan-400 font-bold text-xl">•</span>
                <p>Select a difficulty level (Easy, Medium, or Hard)</p>
              </div>
              <div className="flex gap-3">
                <span className="text-cyan-400 font-bold text-xl">•</span>
                <p>Click "Start Test" to begin - you'll have 60 seconds</p>
              </div>
              <div className="flex gap-3">
                <span className="text-cyan-400 font-bold text-xl">•</span>
                <p>Type the displayed paragraph as accurately as possible</p>
              </div>
              <div className="flex gap-3">
                <span className="text-cyan-400 font-bold text-xl">•</span>
                <p>New paragraphs load automatically when completed</p>
              </div>
              <div className="flex gap-3">
                <span className="text-cyan-400 font-bold text-xl">•</span>
                <p>Your WPM and accuracy are calculated in real-time</p>
              </div>
            </div>

            <div className="bg-gray-800/30 p-4 rounded-lg border border-gray-700 mt-6">
              <p className="text-gray-400 text-sm mb-2">Preview paragraph:</p>
              <p className="text-gray-300 leading-relaxed">
                {currentText}
              </p>
            </div>

            <button
              onClick={handleStartTest}
              className="w-full relative overflow-hidden px-8 py-3 text-lg font-semibold tracking-wide text-white rounded-lg bg-gradient-to-r from-cyan-500 to-blue-500 shadow-lg shadow-cyan-500/30 transition-all duration-300 ease-out hover:scale-105 hover:shadow-xl hover:shadow-cyan-500/50 active:scale-95"
            >
              <span className="relative z-10">Start Test</span>
            </button>
          </div>
        </div>
      )}

      <div className="container mx-auto flex justify-center items-center p-6 min-h-screen">
        <div className="relative max-w-4xl w-full">
          {/* Screen Display Area */}
          <div className="relative bg-gradient-to-br overflow-y-auto from-gray-900 to-black rounded-xl p-9 border border-gray-800 shadow-2xl min-h-64">
            {/* Subtle Inner Glow */}
            <div className="absolute inset-0 bg-gradient-to-br from-gray-800/20 to-transparent rounded-xl pointer-events-none"></div>
            
            {/* Content */}
            <div className="relative z-10">
              {testStarted && (
                <div className="space-y-4">
                  <div className="text-gray-300 text-lg md:text-xl leading-relaxed">
                    {currentText.split('').map((char, idx) => {
                      let charClass = 'text-gray-400'
                      if (idx < userInput.length) {
                        charClass = userInput[idx] === char ? 'text-green-400' : 'text-red-500'
                      } else if (idx === userInput.length) {
                        charClass = 'bg-cyan-500 text-white animate-pulse'
                      }
                      return (
                        <span key={idx} className={charClass}>
                          {char}
                        </span>
                      )
                    })}
                  </div>
                  
                  <input
                    ref={inputRef}
                    type="text"
                    value={userInput}
                    onChange={handleInputChange}
                    placeholder="Click here and start typing..."
                    className="w-full mt-6 px-4 py-3 bg-gray-800 border border-gray-700 rounded-lg text-white focus:outline-none focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500"
                    disabled={testFinished}
                  />
                </div>
              )}

              {testFinished && (
                <div className="space-y-6 text-center">
                  <h2 className="text-3xl font-bold text-cyan-400">Test Finished!</h2>
                  <div className="grid grid-cols-3 gap-4">
                    <div className="bg-gray-800/50 rounded-lg p-4 border border-gray-700">
                      <p className="text-gray-400 text-sm">Final WPM</p>
                      <p className="text-3xl font-bold text-cyan-400">{wpm}</p>
                    </div>
                    <div className="bg-gray-800/50 rounded-lg p-4 border border-gray-700">
                      <p className="text-gray-400 text-sm">Accuracy</p>
                      <p className={`text-3xl font-bold ${accuracy >= 95 ? 'text-green-400' : accuracy >= 80 ? 'text-yellow-400' : 'text-red-400'}`}>
                        {accuracy}%
                      </p>
                    </div>
                    <div className="bg-gray-800/50 rounded-lg p-4 border border-gray-700">
                      <p className="text-gray-400 text-sm">Difficulty</p>
                      <p className="text-3xl font-bold text-purple-400">{difficulty.charAt(0).toUpperCase() + difficulty.slice(1)}</p>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Keyboard and Button Section */}
          <div className="hidden sm:block mt-8">
            <FuturisticKeyboard/>
            <div className="flex justify-center mt-8">
              {!testStarted || testFinished ? (
                <StartTestButton onStart={handleStartTest} />
              ) : (
                <button
                  onClick={handleRestart}
                  className="relative overflow-hidden px-10 py-4 text-lg font-semibold tracking-wide text-white rounded-full bg-gradient-to-r from-orange-500 via-red-500 to-pink-500 shadow-lg shadow-red-500/30 transition-all duration-300 ease-out hover:scale-105 hover:shadow-xl hover:shadow-red-500/50 active:scale-95 focus:outline-none"
                >
                  <span className="relative z-10">Stop & Restart</span>
                </button>
              )}
            </div>
          </div>
        </div>
      </div>
    </>
  )
}

export default App
