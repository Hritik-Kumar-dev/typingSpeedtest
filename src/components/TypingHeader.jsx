
import { Keyboard, Trophy } from 'lucide-react'; // Using Lucide for the icons

const TypingHeader = ({ wpm = 0, accuracy = 100, timeLeft = 60, difficulty = 'medium', onDifficultyChange = () => {}, testActive = false }) => {
  return (
    <div className="w-full bg-[#0a0a0a] text-white p-6 font-sans sticky top-0 z-50 border-b border-gray-800">
      {/* Top Row: Title and Personal Best */}
      <div className="flex flex-col md:flex-row md:items-center justify-around mb-8">
        <div className="flex items-center gap-3">
          <div className="bg-gradient-to-br from-blue-400 to-cyan-300 p-2 rounded-lg">
            <Keyboard className="text-black w-6 h-6" />
          </div>
          <div>
            <h1 className="text-2xl font-bold tracking-tight">Typing Speed Test</h1>
            <p className="text-gray-500 text-sm">Type as fast as you can in 60 seconds</p>
          </div>
        </div>

        <div className="mt-4 md:mt-0 flex items-center gap-2 text-gray-400">
          <Trophy className="w-5 h-5 text-yellow-500" />
          <span className="text-sm">Personal best: <span className="text-white font-medium">92 WPM</span></span>
        </div>
      </div>

      <hr className="border-gray-800 mb-6" />

      {/* Bottom Row: Stats and Controls */}
      <div className="flex flex-wrap items-center justify-around gap-6">
        
        {/* Stats Section */}
        <div className="flex items-center gap-8">
          <div className="flex items-baseline gap-2">
            <span className="text-gray-500 font-medium">WPM:</span>
            <span className="text-3xl font-bold text-cyan-400">{wpm}</span>
          </div>
          
          <div className="h-8 w-px bg-gray-800 hidden sm:block"></div>

          <div className="flex items-baseline gap-2">
            <span className="text-gray-500 font-medium">Accuracy:</span>
            <span className={`text-3xl font-bold ${accuracy >= 95 ? 'text-green-400' : accuracy >= 80 ? 'text-yellow-400' : 'text-red-500'}`}>{accuracy}%</span>
          </div>

          <div className="h-8 w-px bg-gray-800 hidden sm:block"></div>

          <div className="flex items-baseline gap-2">
            <span className="text-gray-500 font-medium">Time:</span>
            <span className={`text-3xl font-bold ${timeLeft <= 10 ? 'text-red-400 animate-pulse' : 'text-yellow-400'}`}>0:{timeLeft.toString().padStart(2, '0')}</span>
          </div>
        </div>

        {/* Controls Section */}
        <div className="flex flex-wrap items-center gap-6">
          {/* Difficulty Group */}
          <div className="flex items-center gap-3">
            <span className="text-gray-500 text-sm uppercase tracking-wider">Difficulty:</span>
            <div className="flex bg-gray-900/50 p-1 rounded-lg border border-gray-800">
              {['easy', 'medium', 'hard'].map((lvl) => (
                <button 
                  key={lvl}
                  onClick={() => onDifficultyChange(lvl)}
                  disabled={testActive}
                  className={`px-4 py-1 text-sm rounded-md transition-all ${
                    difficulty === lvl 
                      ? 'bg-blue-600/20 text-blue-400 border border-blue-500/50' 
                      : 'text-gray-400 hover:text-white disabled:opacity-50 disabled:cursor-not-allowed'
                  }`}
                >
                  {lvl.charAt(0).toUpperCase() + lvl.slice(1)}
                </button>
              ))}
            </div>
          </div>

          <div className="h-8 w-px bg-gray-800 hidden lg:block"></div>

          {/* Mode Group */}
          <div className="flex items-center gap-3">
            <span className="text-gray-500 text-sm uppercase tracking-wider">Mode:</span>
            <div className="flex gap-2">
              <button className="px-4 py-1 text-sm rounded-lg bg-blue-600/20 text-blue-400 border border-blue-500/50">
                Timed (60s)
              </button>
              <button className="px-4 py-1 text-sm rounded-lg border border-gray-800 text-gray-400 hover:text-white transition-colors opacity-50 cursor-not-allowed">
                Passage
              </button>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
};

export default TypingHeader;