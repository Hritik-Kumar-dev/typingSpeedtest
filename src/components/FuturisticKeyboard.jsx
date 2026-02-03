import React, { useState, useEffect } from 'react';

export default function FuturisticKeyboard() {
  const [pressedKey, setPressedKey] = useState(null);

  const keyboardLayout = [
    ['`', '1', '2', '3', '4', '5', '6', '7', '8', '9', '0', '-', '=', 'Backspace'],
    ['Tab', 'Q', 'W', 'E', 'R', 'T', 'Y', 'U', 'I', 'O', 'P', '[', ']', '\\'],
    ['Caps', 'A', 'S', 'D', 'F', 'G', 'H', 'J', 'K', 'L', ';', "'", 'Enter'],
    ['Shift', 'Z', 'X', 'C', 'V', 'B', 'N', 'M', ',', '.', '/', 'Shift'],
    ['Ctrl', 'Win', 'Alt', 'Space', 'Alt', 'Fn', 'Ctrl']
  ];

  // Map keyboard keys to display names
  const keyMap = {
    'Backspace': 'Backspace',
    'Tab': 'Tab',
    'Enter': 'Enter',
    'Shift': 'Shift',
    'Control': 'Ctrl',
    'Alt': 'Alt',
    'CapsLock': 'Caps',
    ' ': 'Space',
    '`': '`',
    '-': '-',
    '=': '=',
    '[': '[',
    ']': ']',
    '\\': '\\',
    ';': ';',
    "'": "'",
    ',': ',',
    '.': '.',
    '/': '/'
  };

  useEffect(() => {
    const handleKeyDown = (event) => {
      let displayKey = event.key.toUpperCase();
      
      // Handle special keys
      if (event.key === 'Backspace') displayKey = 'Backspace';
      else if (event.key === 'Tab') displayKey = 'Tab';
      else if (event.key === 'Enter') displayKey = 'Enter';
      else if (event.key === 'Shift') displayKey = 'Shift';
      else if (event.key === 'Control') displayKey = 'Ctrl';
      else if (event.key === 'Alt') displayKey = 'Alt';
      else if (event.key === 'CapsLock') displayKey = 'Caps';
      else if (event.key === ' ') displayKey = 'Space';
      else if (event.key === '`') displayKey = '`';
      else if (event.key === '-' || event.key === '_') displayKey = '-';
      else if (event.key === '=' || event.key === '+') displayKey = '=';
      else if (event.key === '[' || event.key === '{') displayKey = '[';
      else if (event.key === ']' || event.key === '}') displayKey = ']';
      else if (event.key === '\\' || event.key === '|') displayKey = '\\';
      else if (event.key === ';' || event.key === ':') displayKey = ';';
      else if (event.key === "'" || event.key === '"') displayKey = "'";
      else if (event.key === ',' || event.key === '<') displayKey = ',';
      else if (event.key === '.' || event.key === '>') displayKey = '.';
      else if (event.key === '/' || event.key === '?') displayKey = '/';

      setPressedKey(displayKey);
    };

    const handleKeyUp = () => {
      setPressedKey(null);
    };

    window.addEventListener('keydown', handleKeyDown);
    window.addEventListener('keyup', handleKeyUp);

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('keyup', handleKeyUp);
    };
  }, []);

  const handleKeyPress = (key) => {
    setPressedKey(key);
    setTimeout(() => setPressedKey(null), 200);
  };

  const getKeyWidth = (key) => {
    if (key === 'Space') return 'w-96';
    if (key === 'Backspace') return 'w-28';
    if (key === 'Enter') return 'w-28';
    if (key === 'Tab' || key === 'Caps') return 'w-20';
    if (key === 'Shift') return 'w-24';
    return 'w-14';
  };

  return (
    <div className="max-w-5xl mx-auto w-full p-5 ">
       <div className="space-y-3">
            {keyboardLayout.map((row, rowIndex) => (
              <div key={rowIndex} className="flex justify-center gap-2">
                {row.map((key, keyIndex) => {
                  const keyId = key.toLowerCase().replace(/\s+/g, '-');
                  const isPressed = pressedKey === key;
                  
                  return (
                    <button
                      key={keyIndex}
                      id={keyId}
                      onClick={() => handleKeyPress(key)}
                      className={`
                        ${getKeyWidth(key)}
                        h-14
                        relative
                        bg-gradient-to-b from-gray-700 to-gray-800
                        hover:from-gray-600 hover:to-gray-700
                        active:from-gray-800 active:to-gray-900
                        rounded-lg
                        border border-gray-600
                        shadow-lg
                        transition-all duration-150
                        font-semibold
                        text-sm
                        ${isPressed 
                          ? 'scale-95 shadow-cyan-500/50 border-cyan-500 text-cyan-400' 
                          : 'text-gray-200 hover:text-white hover:border-cyan-500/50'
                        }
                        before:absolute
                        before:inset-0
                        before:rounded-lg
                        before:bg-gradient-to-b
                        before:from-white/10
                        before:to-transparent
                        before:opacity-0
                        hover:before:opacity-100
                        before:transition-opacity
                        flex
                        items-center
                        justify-center
                        overflow-hidden
                        group
                      `}
                    >
                      <span className="relative z-10 tracking-wider">
                        {key}
                      </span>
                      {isPressed && (
                        <span className="absolute inset-0 bg-cyan-500/20 rounded-lg animate-pulse"></span>
                      )}
                      <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-gradient-to-r from-transparent via-cyan-500 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></span>
                    </button>
                  );
                })}
              </div>
            ))}
          </div>
        </div>
  );
}