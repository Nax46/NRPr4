import { useState } from 'react'

function ColorPicker({ bgColor, onColorChange, onRandomColor }) {
  const [copied, setCopied] = useState(false)

  const presetColors = [
    { name: 'Dark Slate', hex: '#0f172a' },
    { name: 'Royal Indigo', hex: '#312e81' },
    { name: 'Deep Emerald', hex: '#064e3b' },
    { name: 'Crimson Red', hex: '#881337' },
    { name: 'Warm Amber', hex: '#78350f' },
    { name: 'Mystic Purple', hex: '#581c87' },
    { name: 'Ocean Teal', hex: '#134e4a' },
    { name: 'Midnight Blue', hex: '#172554' },
  ]

  const handleCopyHex = () => {
    navigator.clipboard.writeText(bgColor)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <div className="rounded-3xl bg-black/40 border border-white/15 p-8 sm:p-10 shadow-2xl backdrop-blur-xl space-y-6">
      {/* Header & Badges */}
      <div className="text-center space-y-2">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 text-white text-xs font-mono border border-white/20">
          <span className="w-2.5 h-2.5 rounded-full border border-white" style={{ backgroundColor: bgColor }}></span>
          Event Handling Demo
        </div>
        <h2 className="text-2xl font-bold text-white">Select or Pick a Color</h2>
        <p className="text-xs text-slate-300">
          Click any preset button or pick a custom color to trigger state update via event handler.
        </p>
      </div>

      {/* Color Display & Copy */}
      <div className="flex items-center justify-between p-4 rounded-2xl bg-white/5 border border-white/10">
        <div className="flex items-center gap-3">
          <div
            className="w-10 h-10 rounded-xl border border-white/30 shadow-inner"
            style={{ backgroundColor: bgColor }}
          ></div>
          <div>
            <span className="text-[10px] text-slate-400 font-mono block">CURRENT COLOR</span>
            <span className="text-base font-mono font-bold text-white">{bgColor.toUpperCase()}</span>
          </div>
        </div>

        <button
          onClick={handleCopyHex}
          className="px-3 py-1.5 text-xs font-medium rounded-lg bg-white/10 hover:bg-white/20 text-white border border-white/20 transition-all active:scale-95"
        >
          {copied ? '✓ Copied!' : '📋 Copy Hex'}
        </button>
      </div>

      {/* Color Presets Grid */}
      <div className="space-y-2">
        <span className="text-xs font-semibold text-slate-300 uppercase tracking-wider block">Color Presets</span>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
          {presetColors.map((color) => (
            <button
              key={color.hex}
              onClick={() => onColorChange(color.hex)}
              className={`p-3 rounded-xl border text-left transition-all active:scale-95 flex flex-col gap-1.5 ${
                bgColor.toLowerCase() === color.hex.toLowerCase()
                  ? 'border-white bg-white/20 ring-2 ring-white/50'
                  : 'border-white/10 bg-white/5 hover:bg-white/10'
              }`}
            >
              <span
                className="w-full h-4 rounded-md border border-white/20"
                style={{ backgroundColor: color.hex }}
              ></span>
              <span className="text-[11px] font-medium text-white truncate">{color.name}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Controls: Custom Picker & Randomizer */}
      <div className="pt-4 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-3">
        {/* Custom Color Input */}
        <label className="w-full sm:w-auto flex items-center gap-2 cursor-pointer px-4 py-2 rounded-xl bg-white/10 hover:bg-white/15 border border-white/20 text-xs font-semibold text-white transition-all">
          <input
            type="color"
            value={bgColor}
            onChange={(e) => onColorChange(e.target.value)}
            className="w-6 h-6 rounded border-0 cursor-pointer bg-transparent"
          />
          <span>Custom Color Picker</span>
        </label>

        {/* Random Color Button */}
        <button
          onClick={onRandomColor}
          className="w-full sm:w-auto px-4 py-2 rounded-xl bg-gradient-to-r from-purple-500 to-indigo-600 hover:from-purple-600 hover:to-indigo-700 text-white text-xs font-bold shadow-lg transition-all active:scale-95 flex items-center justify-center gap-1.5"
        >
          <span>🎲</span> Random Color
        </button>
      </div>
    </div>
  )
}

export default ColorPicker
