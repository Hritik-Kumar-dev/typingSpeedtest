
import { Keyboard, Trophy } from 'lucide-react'; // Using Lucide for the icons

const TypingHeader = () => {
  return (
    <div className="w-full bg-[#0a0a0a] text-white p-6 font-sans">
      {/* Top Row: Title and Personal Best */}
      <div className="flex flex-col md:flex-row md:items-center justify-around mb-8">
        <div className="flex items-center gap-3">
          <div className="bg-linear-to-br from-blue-400 to-cyan-300 p-2 rounded-lg">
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
      <div className="flex  flex-wrap items-center justify-around gap-6">
        
        {/* Stats Section */}
        <div className="flex items-center gap-8">
          <div className="flex items-baseline gap-2">
            <span className="text-gray-500 font-medium">WPM:</span>
            <span className="text-3xl font-bold">40</span>
          </div>
          
          <div className="h-8 w-px bg-gray-800 hidden sm:block"></div>

          <div className="flex items-baseline gap-2">
            <span className="text-gray-500 font-medium">Accuracy:</span>
            <span className="text-3xl font-bold text-red-500">94%</span>
          </div>

          <div className="h-8 w-px bg-gray-800 hidden sm:block"></div>

          <div className="flex items-baseline gap-2">
            <span className="text-gray-500 font-medium">Time:</span>
            <span className="text-3xl font-bold text-yellow-400">0:46</span>
          </div>
        </div>

        {/* Controls Section */}
        <div className="flex flex-wrap items-center gap-6">
          {/* Difficulty Group */}
          <div className="flex items-center gap-3">
            <span className="text-gray-500 text-sm uppercase tracking-wider">Difficulty:</span>
            <div className="flex bg-gray-900/50 p-1 rounded-lg border border-gray-800">
              {['Easy', 'Medium', 'Hard'].map((lvl) => (
                <button 
                  key={lvl}
                  className={`px-4 py-1 text-sm rounded-md transition-all ${
                    lvl === 'Hard' ? 'bg-blue-600/20 text-blue-400 border border-blue-500/50' : 'text-gray-400 hover:text-white'
                  }`}
                >
                  {lvl}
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
              <button className="px-4 py-1 text-sm rounded-lg border border-gray-800 text-gray-400 hover:text-white transition-colors">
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