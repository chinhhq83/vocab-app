'use client';

import { useState } from 'react';

const vocabList = [
  { viet: 'Xin chào', eng: 'Hello' },
  { viet: 'Cảm ơn', eng: 'Thank you' },
  { viet: 'Tạm biệt', eng: 'Goodbye' }, // Xóa dòng này nếu chỉ muốn 2 từ
];

export default function Home() {
  const [audioSrc, setAudioSrc] = useState(null);
  const [playingWord, setPlayingWord] = useState(null);

  const playTts = async (text) => {
    try {
      setPlayingWord(text);
      const res = await fetch('/api/tts', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ text }),
      });
      if (!res.ok) throw new Error('Lỗi gọi TTS');
      const audioBlob = await res.blob();
      const url = URL.createObjectURL(audioBlob);
      setAudioSrc(url);
      const audio = new Audio(url);
      audio.play();
    } catch (error) {
      console.error('Lỗi TTS:', error);
      alert('Lỗi phát âm: ' + error.message);
    } finally {
      setPlayingWord(null);
    }
  };

  return (
    <div className="container mx-auto p-4">
      <h1 className="text-2xl font-bold mb-4">App Học Từ Vựng Tiếng Việt</h1>
      <ul className="space-y-4">
        {vocabList.map((item, index) => (
          <li key={index} className="flex items-center justify-between border p-2 rounded">
            <div>
              <p className="font-bold">{item.viet}</p>
              <p className="text-gray-600">{item.eng}</p>
            </div>
            <button
              onClick={() => playTts(item.viet)}
              className="bg-blue-500 text-white px-4 py-2 rounded"
              disabled={playingWord === item.viet}
            >
              {playingWord === item.viet ? 'Đang phát...' : 'Phát âm'}
            </button>
          </li>
        ))}
      </ul>
      {audioSrc && <audio src={audioSrc} className="hidden" />}
    </div>
  );
}