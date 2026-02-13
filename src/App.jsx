import { useState, useEffect, useRef } from "react";
import confetti from "canvas-confetti";

function App() {
  const [envelopeOpen, setEnvelopeOpen] = useState(false);
  const [musicPlaying, setMusicPlaying] = useState(true);
  const [currentQuote, setCurrentQuote] = useState(null);
  const audioRef = useRef(null);

  const quotes = [
    "You make every moment feel special.",
    "I love the way you smile at me.",
    "Getting to know you is my favorite adventure.",
    "You make my heart race in the best way.",
    "I'm grateful for the time we spend together.",
    "You are worth every effort I make.",
    "I can't wait to see what our story becomes.",
    "You bring out the best in me.",
    "Every day with you feels like a blessing.",
    "I'm falling for you more and more.",
    "You are someone truly special.",
    "I love how you make me feel.",
    "With you, I found something beautiful.",
    "You inspire me to be better.",
    "I'm so lucky to have you in my life.",
    "You are exactly what I've been looking for.",
    "I appreciate everything about you.",
    "You make my life brighter.",
    "I hope we continue this journey together.",
    "You are worth taking a chance on."
  ];

  useEffect(() => {
    // Set initial random quote
    setCurrentQuote(quotes[Math.floor(Math.random() * quotes.length)]);
    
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

  const getNewQuote = () => {
    const randomQuote = quotes[Math.floor(Math.random() * quotes.length)];
    setCurrentQuote(randomQuote);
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

        {/* Love Quotes Section */}
        {currentQuote && (
          <div className="mb-8 bg-white bg-opacity-90 rounded-lg shadow-lg p-6 sm:p-8 border-2 border-pink-300 animate-fade-in">
            <p className="text-pink-700 text-base sm:text-lg italic font-serif mb-6 text-center leading-relaxed">
              "{currentQuote}"
            </p>
            <div className="flex justify-center">
              <button
                onClick={getNewQuote}
                className="bg-pink-500 text-white px-6 sm:px-8 py-2 sm:py-3 rounded-full text-sm sm:text-base hover:bg-pink-600 transition shadow-md transform hover:scale-105 duration-200"
              >
                New Quote ✨
              </button>
            </div>
          </div>
        )}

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
                    My Dearest Ferry Rose,
                  </p>
                  
                  <p className="text-pink-700 text-sm sm:text-base leading-relaxed drop-shadow-sm mb-8 text-justify">
                    I wanted to tell you something on this special day. Getting to know you has been such a wonderful journey. Every conversation with you brings a smile to my face and makes my heart feel lighter.
                  </p>
                  
                  <p className="text-pink-700 text-sm sm:text-base leading-relaxed drop-shadow-sm mb-8 text-justify">
                    I admire your kindness, your laughter, and the way you make me feel special. There's something truly magical about you that draws me closer with each passing day.
                  </p>
                  
                  <p className="text-pink-700 text-sm sm:text-base leading-relaxed drop-shadow-sm text-justify">
                    I don't know what the future holds, but I know I want you to be a part of it. Thank you for giving me a chance. You mean more to me than words can express. 💗
                  </p>
                  
                  <div className="mt-8 text-right">
                    <p className="text-pink-700 text-sm font-serif">Yours with all my heart,</p>
                    <p className="text-pink-700 text-lg font-bold">Chad 💗</p>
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