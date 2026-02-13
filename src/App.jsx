import { useState, useEffect, useRef } from "react";
import confetti from "canvas-confetti";

function App() {
  const [envelopeOpen, setEnvelopeOpen] = useState(false);
  const [musicPlaying, setMusicPlaying] = useState(true);
  const audioRef = useRef(null);

  useEffect(() => {
    const stored = localStorage.getItem("envelopeOpen");
    if (stored === "true") setEnvelopeOpen(true);
    
    // Play music on load
    if (audioRef.current) {
      audioRef.current.volume = 0.3;
      audioRef.current.play().catch(() => setMusicPlaying(false));
    }
  }, []);

  const toggleEnvelope = () => {
    const newState = !envelopeOpen;
    setEnvelopeOpen(newState);
    localStorage.setItem("envelopeOpen", newState);

    // Confetti celebration when opening
    if (newState) {
      confetti({ 
        particleCount: 300, 
        spread: 150, 
        origin: { y: 0.5 },
        colors: ['#ff69b4', '#ff1493', '#ff69b4', '#ff69b4']
      });
      
      setTimeout(() => {
        confetti({ 
          particleCount: 200, 
          angle: 60, 
          spread: 55, 
          origin: { x: 0 },
          colors: ['#ff69b4', '#ff1493']
        });
        confetti({ 
          particleCount: 200, 
          angle: 120, 
          spread: 55, 
          origin: { x: 1 },
          colors: ['#ff69b4', '#ff1493']
        });
      }, 250);
    }
  };

  const toggleMusic = () => {
    if (audioRef.current) {
      if (musicPlaying) {
        audioRef.current.pause();
      } else {
        audioRef.current.play();
      }
      setMusicPlaying(!musicPlaying);
    }
  };

  return (
    <div className="gradient-bg min-h-screen flex flex-col items-center justify-center text-center px-4 sm:px-6 py-8 overflow-hidden relative">
      {/* Background Music */}
      <audio 
        ref={audioRef} 
        loop 
        src="/SEVENTEEN PLAYLIST (KILLING VOICE LIST) [MAu2hCrH2jU].mp3"
      />
      
      <button
        onClick={toggleMusic}
        className="absolute top-4 right-4 bg-pink-500 text-white px-4 py-2 rounded-full text-sm hover:bg-pink-600 transition shadow-lg z-10"
      >
        {musicPlaying ? "🔊" : "🔇"}
      </button>

      {/* Floating Hearts - Enhanced */}
      {[...Array(25)].map((_, i) => (
        <div 
          key={i} 
          className="heart text-pink-500 text-xl sm:text-2xl lg:text-3xl"
          style={{ 
            left: `${Math.random()*100}%`, 
            animationDelay: `${Math.random()*8}s`,
            fontSize: `${Math.random() * 20 + 16}px`
          }}
        >
          💗
        </div>
      ))}

      {/* Floating Sparkles */}
      {[...Array(15)].map((_, i) => (
        <div
          key={`sparkle-bg-${i}`}
          className="sparkle absolute text-yellow-200"
          style={{
            left: `${Math.random() * 100}%`,
            top: `${Math.random() * 100}%`,
            animationDelay: `${Math.random() * 2}s`,
            fontSize: `${Math.random() * 20 + 12}px`,
            zIndex: 5
          }}
        >
          ✨
        </div>
      ))}

      {/* Left Side Lily */}
      <div className="absolute left-4 sm:left-8 top-1/3 z-10">
        <img
          className="lily lily-glow object-contain"
          src="/liliy.png"
          alt="Lily Left"
          style={{
            width: '120px',
            height: '150px',
            animationDelay: '0s'
          }}
        />
      </div>

      {/* Right Side Lily */}
      <div className="absolute right-4 sm:right-8 top-1/3 z-10">
        <img
          className="lily lily-glow object-contain"
          src="/liliy.png"
          alt="Lily Right"
          style={{
            width: '120px',
            height: '150px',
            animationDelay: '1s'
          }}
        />
      </div>

      {/* Bottom Left Lily */}
      <div className="absolute left-4 sm:left-8 bottom-20 z-10">
        <img
          className="lily lily-glow object-contain"
          src="/liliy.png"
          alt="Lily Bottom Left"
          style={{
            width: '100px',
            height: '130px',
            animationDelay: '0.5s'
          }}
        />
      </div>

      {/* Bottom Right Lily */}
      <div className="absolute right-4 sm:right-8 bottom-20 z-10">
        <img
          className="lily lily-glow object-contain"
          src="/liliy.png"
          alt="Lily Bottom Right"
          style={{
            width: '100px',
            height: '130px',
            animationDelay: '1.5s'
          }}
        />
      </div>

      {/* Main Content */}
      <div className="z-20 max-w-3xl mx-auto">
        <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-pink-700 mb-8 sm:mb-12 animate-bounce drop-shadow-lg">
          May I be your Online Valentine's Day, Ep? 💖
        </h1>

        {/* Envelope */}
        <div className="flex flex-col items-center justify-center">
          {!envelopeOpen ? (
            <div className="envelope-closed group cursor-pointer mb-8" onClick={toggleEnvelope}>
              <div className="w-80 h-48 sm:w-96 sm:h-56 bg-pink-100 border-4 border-pink-400 rounded-sm shadow-xl relative transform transition-transform duration-300 hover:scale-105">
                {/* Envelope flap */}
                <div className="absolute top-0 left-0 w-full h-1/2 bg-pink-300 border-b-4 border-pink-400 rounded-sm" style={{
                  clipPath: 'polygon(0 0, 50% 50%, 100% 0, 100% 100%, 0 100%)'
                }}></div>
                
                {/* Heart decoration */}
                <div className="absolute top-12 left-1/2 transform -translate-x-1/2 text-5xl animate-pulse">
                  💌
                </div>
                
                {/* Click text */}
                <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 text-pink-600 font-semibold text-sm sm:text-base animate-bounce">
                  Click to Open 💝
                </div>
              </div>
            </div>
          ) : (
            <div className="letter-open w-80 sm:w-96 mb-8 animate-fade-in">
              {/* Letter */}
              <div className="bg-white border-4 border-pink-300 rounded-sm shadow-2xl p-6 sm:p-8 min-h-96 relative">
                {/* Decorative border */}
                <div className="absolute inset-2 border-2 border-pink-200 rounded-sm pointer-events-none"></div>
                
                {/* Letter content */}
                <div className="relative z-10">
                  <p className="text-pink-800 text-sm sm:text-base leading-relaxed font-serif whitespace-pre-line mb-6">
                    Hi Ferry Rose Bagol,
                  </p>
                  
                  <p className="text-pink-700 text-sm sm:text-base leading-relaxed drop-shadow-sm mb-8 text-justify">
                    I really enjoy the time we spend talking and getting to know each other. Even though we're still in the early stages, I feel a genuine connection with you.
                  </p>
                  
                  <p className="text-pink-700 text-sm sm:text-base leading-relaxed drop-shadow-sm mb-8 text-justify">
                    The way you share your thoughts and the little things about your day make me smile and feel comfortable. I appreciate having someone like you to talk to—someone who is kind, thoughtful, and real.
                  </p>
                  
                  <p className="text-pink-700 text-sm sm:text-base leading-relaxed drop-shadow-sm text-justify">
                    It may sound simple, but just knowing we can share these moments means a lot to me, and I look forward to learning more about you every day. 💗
                  </p>
                  
                  <div className="mt-8 text-right">
                    <p className="text-pink-700 text-sm font-serif">Your Biggest Fan Of Your Life,</p>
                    <p className="text-pink-700 text-lg font-bold">Chad RV G. Abcede💗</p>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Open/Close Button */}
          <button 
            onClick={toggleEnvelope}
            className="bg-pink-600 text-white px-8 sm:px-12 py-3 sm:py-4 rounded-full text-lg sm:text-xl hover:bg-pink-700 transition shadow-lg transform hover:scale-110 duration-200"
          >
            {envelopeOpen ? "Close Letter" : "Open Letter"} {envelopeOpen ? "📩" : "📮"}
          </button>
        </div>
      </div>

      {/* Lily Field Footer */}
      <footer className="absolute bottom-0 left-0 w-full flex justify-around items-end overflow-hidden h-40 sm:h-48 lg:h-56 relative">
        {/* Sparkles around lilies */}
        {[...Array(40)].map((_, i) => (
          <div
            key={`sparkle-${i}`}
            className="sparkle text-yellow-300 text-sm"
            style={{
              left: `${Math.random() * 100}%`,
              bottom: `${10 + Math.random() * 80}%`,
              animationDelay: `${Math.random() * 2}s`,
              fontSize: `${Math.random() * 12 + 8}px`
            }}
          >
            ✨
          </div>
        ))}

        {/* Main Lilies Row */}
        {[0, 1, 2, 3, 4].map((i) => (
          <div key={`lily-group-${i}`} className="relative" style={{ height: '100%', display: 'flex', alignItems: 'flex-end' }}>
            {/* Floating Petals */}
            {[...Array(2)].map((_, p) => (
              <div
                key={`petal-${i}-${p}`}
                className="petal absolute text-pink-400 text-2xl"
                style={{
                  left: `${-20 + Math.random() * 40}px`,
                  animationDelay: `${p * 1}s`,
                  opacity: 0.6
                }}
              >
                🌸
              </div>
            ))}

            {/* Main Lily Image */}
            <img 
              className="lily lily-glow object-contain" 
              src="/lilies.png"
              alt="Lily"
              style={{ 
                animationDelay: `${i * 0.4}s`,
                width: `${60 + i * 20}px`,
                height: `${80 + i * 20}px`
              }}
            />
          </div>
        ))}

        {/* Additional floating flowers */}
        {[...Array(8)].map((_, i) => (
          <div
            key={`flower-accent-${i}`}
            className="petal absolute"
            style={{
              left: `${Math.random() * 100}%`,
              bottom: `${20 + Math.random() * 60}%`,
              animationDelay: `${(i * 0.5)}s`,
              animation: `petalFloat ${4 + Math.random() * 2}s ease-in-out infinite`
            }}
          >
            🌸
          </div>
        ))}
      </footer>
    </div>
  );
}

export default App;