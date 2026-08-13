import { useState } from 'react'
import ColorPicker from './components/ColorPicker'

function App() {
  const [bgColor, setBgColor] = useState('#0f172a') // Default Slate 900

  const handleRandomColor = () => {
    const randomHex = '#' + Math.floor(Math.random() * 16777215).toString(16).padStart(6, '0')
    setBgColor(randomHex)
  }

  return (
    <div
      style={{ backgroundColor: bgColor }}
      className="min-h-screen text-slate-100 flex flex-col justify-between font-sans antialiased p-4 md:p-8 transition-colors duration-500"
    >
      {/* Top Header */}
      <header className="max-w-4xl mx-auto w-full flex flex-col sm:flex-row items-center justify-between gap-4 pb-6 border-b border-white/10 backdrop-blur-md px-4 py-2 rounded-2xl bg-black/20">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-white/10 border border-white/20 flex items-center justify-center text-xl shadow-lg">
            🎨
          </div>
          <div>
            <h1 className="text-xl font-bold tracking-tight text-white">Background Color Changer</h1>
            <p className="text-xs text-slate-300">BCA Practical 04 • Event Handling & Dynamic Styling</p>
          </div>
        </div>
        <span className="px-3 py-1 text-xs font-mono font-semibold rounded-full bg-white/10 text-white border border-white/20">
          HEX: {bgColor.toUpperCase()}
        </span>
      </header>

      {/* Main Container rendering ColorPicker component */}
      <main className="max-w-xl mx-auto w-full my-8 flex-1 flex flex-col justify-center">
        <ColorPicker
          bgColor={bgColor}
          onColorChange={setBgColor}
          onRandomColor={handleRandomColor}
        />
      </main>

      {/* Footer */}
      <footer className="max-w-4xl mx-auto w-full pt-6 border-t border-white/10 text-center text-xs text-slate-400 backdrop-blur-md">
        React JS Practical Lab • Practical 04 • BCA Coursework
      </footer>
    </div>
  )
}

export default App
