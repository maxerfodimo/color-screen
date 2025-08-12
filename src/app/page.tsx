'use client';

import { useState } from 'react';

const colors = [
  { name: 'Red', value: '#FF0000' },
  { name: 'Pink', value: '#FFC0CB' },
  { name: 'Purple', value: '#800080' },
  { name: 'Custom', value: '' }
];

export default function ColorScreen() {
  const [selectedColor, setSelectedColor] = useState(colors[0]);
  const [customHex, setCustomHex] = useState('');

  const handleColorChange = (value: string) => {
    if (value === '') {
      // Custom color option selected
      setSelectedColor(colors[3]);
    } else {
      const color = colors.find(c => c.value === value);
      if (color) {
        setSelectedColor(color);
        setCustomHex('');
      }
    }
  };

  const handleCustomHexChange = (hex: string) => {
    setCustomHex(hex);
    if (hex.match(/^#[0-9A-Fa-f]{6}$/)) {
      setSelectedColor({ name: 'Custom', value: hex });
    }
  };

  const currentColorValue = selectedColor.name === 'Custom' ? customHex : selectedColor.value;

  return (
    <div 
      className="min-h-screen w-full transition-colors duration-300"
      style={{ backgroundColor: currentColorValue }}
    >
      {/* Color Selector at the top */}
      <div className="absolute top-4 left-1/2 transform -translate-x-1/2 z-10">
        <div className="bg-white/20 backdrop-blur-sm rounded-lg p-4 shadow-lg">
          <div className="flex items-center gap-3">
            <select
              value={selectedColor.value}
              onChange={(e) => handleColorChange(e.target.value)}
              className="px-3 py-2 rounded-lg border border-white/30 bg-white/20 text-white backdrop-blur-sm focus:outline-none focus:ring-2 focus:ring-white/50"
            >
              {colors.map((color) => (
                <option key={color.value} value={color.value}>
                  {color.name}
                </option>
              ))}
            </select>
            
            {selectedColor.name === 'Custom' && (
              <input
                type="text"
                placeholder="#FFFFFF"
                value={customHex}
                onChange={(e) => handleCustomHexChange(e.target.value)}
                className="px-3 py-2 rounded-lg border border-white/30 bg-white/20 text-white backdrop-blur-sm focus:outline-none focus:ring-2 focus:ring-white/50 placeholder-white/50 w-24"
                maxLength={7}
              />
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
