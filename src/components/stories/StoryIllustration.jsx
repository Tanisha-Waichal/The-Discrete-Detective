// src/components/stories/StoryIllustration.jsx

export default function StoryIllustration({ storyId, size = "large" }) {
  const isCompact = size === "small";
  const height = isCompact ? 160 : 280;

  switch (storyId) {
    case "royal-necklace":
      return (
        <div className={`story-artwork artwork-royal-necklace ${size}`}>
          <svg
            viewBox="0 0 500 300"
            width="100%"
            height={height}
            className="art-svg"
            xmlns="http://www.w3.org/2000/svg"
          >
            <defs>
              <radialGradient id="necklaceGlow" cx="50%" cy="50%" r="50%">
                <stop offset="0%" stopColor="#f59e0b" stopOpacity="0.4" />
                <stop offset="100%" stopColor="#f59e0b" stopOpacity="0" />
              </radialGradient>
              <linearGradient id="haveliStone" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#451a03" />
                <stop offset="50%" stopColor="#2e1065" />
                <stop offset="100%" stopColor="#0f172a" />
              </linearGradient>
            </defs>

            {/* Background Haveli Wall */}
            <rect width="500" height="300" fill="url(#haveliStone)" />
            <circle cx="250" cy="150" r="140" fill="url(#necklaceGlow)" />

            {/* Rajasthani Jharokha Archway */}
            <path
              d="M 120,290 L 120,130 Q 250,30 380,130 L 380,290"
              fill="none"
              stroke="#d97706"
              strokeWidth="4"
            />
            <path
              d="M 140,290 L 140,140 Q 250,50 360,140 L 360,290"
              fill="none"
              stroke="#fbbf24"
              strokeWidth="1.5"
              strokeDasharray="4,4"
            />

            {/* Royal Navratna Necklace Illustration */}
            {/* Gold Chain */}
            <path
              d="M 170,120 Q 250,220 330,120"
              fill="none"
              stroke="#f59e0b"
              strokeWidth="5"
              strokeLinecap="round"
            />
            <path
              d="M 190,130 Q 250,240 310,130"
              fill="none"
              stroke="#fbbf24"
              strokeWidth="3"
            />

            {/* Central Royal Pendant & 9 Gems */}
            <circle cx="250" cy="200" r="18" fill="#991b1b" stroke="#f59e0b" strokeWidth="3" />
            <circle cx="250" cy="200" r="8" fill="#ef4444" />

            {/* Surrounding Gems */}
            {[
              { cx: 215, cy: 180, color: "#10b981" },
              { cx: 285, cy: 180, color: "#3b82f6" },
              { cx: 195, cy: 160, color: "#facc15" },
              { cx: 305, cy: 160, color: "#ec4899" },
              { cx: 180, cy: 135, color: "#a855f7" },
              { cx: 320, cy: 135, color: "#06b6d4" },
              { cx: 235, cy: 228, color: "#fb923c" },
              { cx: 265, cy: 228, color: "#ffffff" }
            ].map((gem, i) => (
              <circle
                key={i}
                cx={gem.cx}
                cy={gem.cy}
                r="7"
                fill={gem.color}
                stroke="#f59e0b"
                strokeWidth="2"
              />
            ))}

            {/* Traditional Indian Diyas */}
            <g transform="translate(100, 240)">
              <path d="M 0,20 Q 25,40 50,20 Z" fill="#b45309" stroke="#f59e0b" strokeWidth="2" />
              <circle cx="25" cy="15" r="5" fill="#f59e0b" />
              <circle cx="25" cy="12" r="3" fill="#ffffff" />
            </g>
            <g transform="translate(350, 240)">
              <path d="M 0,20 Q 25,40 50,20 Z" fill="#b45309" stroke="#f59e0b" strokeWidth="2" />
              <circle cx="25" cy="15" r="5" fill="#f59e0b" />
              <circle cx="25" cy="12" r="3" fill="#ffffff" />
            </g>

            {/* Badges and Caption */}
            <text x="35" y="40" fill="#f59e0b" fontSize="10" fontFamily="DM Mono, monospace" letterSpacing="2">
              ROYAL HAVELI · RAJASTHAN
            </text>
            <text x="360" y="40" fill="#94a3b8" fontSize="9" fontFamily="DM Mono, monospace">
              NAVRATNA HEIRLOOM
            </text>
          </svg>
        </div>
      );

    case "ganpati-idol":
      return (
        <div className={`story-artwork artwork-ganpati-idol ${size}`}>
          <svg
            viewBox="0 0 500 300"
            width="100%"
            height={height}
            className="art-svg"
            xmlns="http://www.w3.org/2000/svg"
          >
            <defs>
              <radialGradient id="pujaGlow" cx="50%" cy="50%" r="50%">
                <stop offset="0%" stopColor="#ef4444" stopOpacity="0.35" />
                <stop offset="100%" stopColor="#ef4444" stopOpacity="0" />
              </radialGradient>
            </defs>

            {/* Wada Interior Background */}
            <rect width="500" height="300" fill="#1c0f13" />
            <circle cx="250" cy="150" r="140" fill="url(#pujaGlow)" />

            {/* Wada Wooden Pillars */}
            <rect x="50" y="30" width="30" height="250" fill="#451a03" stroke="#78350f" strokeWidth="2" />
            <rect x="420" y="30" width="30" height="250" fill="#451a03" stroke="#78350f" strokeWidth="2" />

            {/* Traditional Makhar Mandap Arch */}
            <polygon points="120,110 250,40 380,110" fill="#581c87" stroke="#fbbf24" strokeWidth="2" />
            <rect x="140" y="110" width="220" height="150" rx="8" fill="#3b0764" stroke="#ec4899" strokeWidth="2" />

            {/* Auspicious Ganpati Silhouette Motif */}
            <g transform="translate(210, 105)">
              {/* Crown / Mukut */}
              <polygon points="40,25 25,50 55,50" fill="#fbbf24" stroke="#f59e0b" strokeWidth="1" />
              {/* Head & Ears */}
              <circle cx="40" cy="65" r="16" fill="#f97316" />
              <ellipse cx="20" cy="65" rx="10" ry="14" fill="#ea580c" />
              <ellipse cx="60" cy="65" rx="10" ry="14" fill="#ea580c" />
              {/* Curved Trunk */}
              <path d="M 40,75 Q 36,92 26,92 Q 18,92 20,84" fill="none" stroke="#f97316" strokeWidth="6" strokeLinecap="round" />
              {/* Sacred Tika */}
              <line x1="34" y1="58" x2="46" y2="58" stroke="#ef4444" strokeWidth="2" />
              <circle cx="40" cy="55" r="2" fill="#ef4444" />
            </g>

            {/* Brass Aarti Samai Lamps on both sides */}
            <g transform="translate(100, 160)">
              <circle cx="15" cy="15" r="12" fill="#f59e0b" fillOpacity="0.3" />
              <polygon points="15,10 8,30 22,30" fill="#eab308" />
              <rect x="13" y="30" width="4" height="60" fill="#ca8a04" />
              <rect x="5" y="90" width="20" height="8" rx="2" fill="#a16207" />
            </g>
            <g transform="translate(370, 160)">
              <circle cx="15" cy="15" r="12" fill="#f59e0b" fillOpacity="0.3" />
              <polygon points="15,10 8,30 22,30" fill="#eab308" />
              <rect x="13" y="30" width="4" height="60" fill="#ca8a04" />
              <rect x="5" y="90" width="20" height="8" rx="2" fill="#a16207" />
            </g>

            {/* Marigold Flower Garland Across Top */}
            <path d="M 50,60 Q 250,110 450,60" fill="none" stroke="#f59e0b" strokeWidth="10" strokeDasharray="14,6" />

            <text x="35" y="35" fill="#f97316" fontSize="10" fontFamily="DM Mono, monospace" letterSpacing="2">
              SADASHIV PETH WADA · PUNE
            </text>
            <text x="330" y="35" fill="#94a3b8" fontSize="9" fontFamily="DM Mono, monospace">
              GANESH CHATURTHI EVE
            </text>
          </svg>
        </div>
      );

    case "mumbai-local":
      return (
        <div className={`story-artwork artwork-mumbai-local ${size}`}>
          <svg
            viewBox="0 0 500 300"
            width="100%"
            height={height}
            className="art-svg"
            xmlns="http://www.w3.org/2000/svg"
          >
            <defs>
              <linearGradient id="stationNight" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#0b1329" />
                <stop offset="100%" stopColor="#1e293b" />
              </linearGradient>
            </defs>

            {/* Station Background */}
            <rect width="500" height="300" fill="url(#stationNight)" />

            {/* Mumbai Local Train Front (Iconic Yellow and Purple/Red livery) */}
            <rect x="280" y="60" width="200" height="210" rx="18" fill="#1e3a8a" stroke="#facc15" strokeWidth="3" />
            {/* Windshield */}
            <rect x="300" y="80" width="75" height="55" rx="6" fill="#67e8f9" fillOpacity="0.4" stroke="#93c5fd" />
            <rect x="385" y="80" width="75" height="55" rx="6" fill="#67e8f9" fillOpacity="0.4" stroke="#93c5fd" />
            {/* Front Headlight */}
            <circle cx="380" cy="165" r="14" fill="#fef08a" />
            <circle cx="380" cy="165" r="26" fill="#fef08a" fillOpacity="0.25" />
            {/* Train Destination Board: BORIVALI SLOW */}
            <rect x="330" y="145" width="100" height="16" fill="#ef4444" rx="3" />
            <text x="380" y="157" fill="#ffffff" fontSize="8" fontWeight="bold" fontFamily="sans-serif" textAnchor="middle">
              BORIVALI SLOW
            </text>

            {/* Platform Floor & Yellow Safety Line */}
            <polygon points="0,220 280,220 280,300 0,300" fill="#334155" />
            <line x1="0" y1="225" x2="280" y2="225" stroke="#facc15" strokeWidth="6" strokeDasharray="16,8" />

            {/* The Tan Leather Suitcase with Brass Locks */}
            <rect x="70" y="180" width="105" height="75" rx="8" fill="#78350f" stroke="#d97706" strokeWidth="2.5" />
            <rect x="85" y="180" width="12" height="75" fill="#451a03" />
            <rect x="145" y="180" width="12" height="75" fill="#451a03" />
            {/* Suitcase Handle & Tag */}
            <rect x="105" y="165" width="35" height="15" rx="4" fill="none" stroke="#d97706" strokeWidth="3" />
            <rect x="110" y="210" width="25" height="15" rx="2" fill="#f59e0b" />
            <text x="122" y="221" fill="#451a03" fontSize="8" fontWeight="bold" fontFamily="sans-serif" textAnchor="middle">
              KS
            </text>

            {/* Cutting Chai Stall Glass */}
            <g transform="translate(195, 200)">
              <polygon points="5,0 20,0 17,25 8,25" fill="#fef08a" fillOpacity="0.4" stroke="#e2e8f0" strokeWidth="1" />
              <polygon points="6,6 19,6 17,23 8,23" fill="#b45309" />
              <path d="M 12,-4 Q 10,-8 14,-12" fill="none" stroke="#94a3b8" strokeWidth="1" />
            </g>

            {/* Station Signboard */}
            <rect x="25" y="30" width="170" height="36" rx="4" fill="#1e3a8a" stroke="#60a5fa" strokeWidth="2" />
            <text x="110" y="52" fill="#ffffff" fontSize="13" fontWeight="bold" fontFamily="sans-serif" textAnchor="middle">
              DADAR · दादर (PLATFORM 4)
            </text>
          </svg>
        </div>
      );

    case "haunted-haveli":
      return (
        <div className={`story-artwork artwork-haunted-haveli ${size}`}>
          <svg
            viewBox="0 0 500 300"
            width="100%"
            height={height}
            className="art-svg"
            xmlns="http://www.w3.org/2000/svg"
          >
            <defs>
              <radialGradient id="ghostMoon" cx="50%" cy="50%" r="50%">
                <stop offset="0%" stopColor="#c084fc" stopOpacity="0.4" />
                <stop offset="100%" stopColor="#c084fc" stopOpacity="0" />
              </radialGradient>
            </defs>

            {/* Dark Midnight Sky */}
            <rect width="500" height="300" fill="#070914" />

            {/* Misty Full Moon */}
            <circle cx="380" cy="80" r="45" fill="#f1f5f9" />
            <circle cx="380" cy="80" r="90" fill="url(#ghostMoon)" />

            {/* The Silhouette of Old Kadam Haveli */}
            <polygon points="60,300 60,140 120,80 180,140 180,300" fill="#1e1b4b" stroke="#6366f1" strokeWidth="1.5" />
            <polygon points="170,300 170,110 260,50 350,110 350,300" fill="#171438" stroke="#818cf8" strokeWidth="2" />

            {/* Arched Jharokha Balcony where the 'Ghost' Appears */}
            <path
              d="M 210,130 Q 260,80 310,130 L 310,210 L 210,210 Z"
              fill="#090a18"
              stroke="#a855f7"
              strokeWidth="2"
            />

            {/* The Glowing White Silk Apparition (The Optical Illusion!) */}
            <path
              d="M 245,120 Q 275,130 265,160 Q 285,170 250,195 Q 235,170 245,120 Z"
              fill="#f8fafc"
              fillOpacity="0.75"
              stroke="#c084fc"
              strokeWidth="2"
              className="ghost-glow-pulse"
            />

            {/* The Secret Brass Projector Lantern Beam */}
            <polygon points="120,180 240,140 240,180" fill="#facc15" fillOpacity="0.18" />
            <circle cx="120" cy="180" r="6" fill="#f59e0b" />

            {/* Bare Banyan / Peepal Tree Branches */}
            <path
              d="M 440,300 Q 420,200 460,120 Q 420,100 390,130 M 440,170 Q 480,140 495,110"
              fill="none"
              stroke="#292524"
              strokeWidth="4"
              strokeLinecap="round"
            />

            <text x="35" y="35" fill="#a855f7" fontSize="10" fontFamily="DM Mono, monospace" letterSpacing="2">
              BHAIRAVGARH · WESTERN GHATS
            </text>
            <text x="330" y="35" fill="#94a3b8" fontSize="9" fontFamily="DM Mono, monospace">
              MIDNIGHT ILLUSION
            </text>
          </svg>
        </div>
      );

    case "charminar-diamond":
      return (
        <div className={`story-artwork artwork-charminar-diamond ${size}`}>
          <svg viewBox="0 0 500 300" width="100%" height={height} className="art-svg" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <linearGradient id="charminarSky" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#082f49" />
                <stop offset="50%" stopColor="#0e3a5a" />
                <stop offset="100%" stopColor="#021424" />
              </linearGradient>
              <radialGradient id="gemShimmer" cx="50%" cy="50%" r="50%">
                <stop offset="0%" stopColor="#38bdf8" stopOpacity="0.8" />
                <stop offset="40%" stopColor="#06b6d4" stopOpacity="0.3" />
                <stop offset="100%" stopColor="#0284c7" stopOpacity="0" />
              </radialGradient>
            </defs>

            {/* Night Sky & Moonlight */}
            <rect width="500" height="300" fill="url(#charminarSky)" />
            <circle cx="250" cy="140" r="130" fill="url(#gemShimmer)" />

            {/* Charminar Architectural Silhouette Background */}
            <path
              d="M 140,290 L 140,110 L 160,110 L 160,70 L 170,70 L 170,110 L 190,110 L 190,290 M 310,290 L 310,110 L 330,110 L 330,70 L 340,70 L 340,110 L 360,110 L 360,290 M 190,200 Q 250,130 310,200 L 310,290 L 190,290 Z"
              fill="#082032"
              stroke="#0284c7"
              strokeWidth="2"
            />
            {/* Minaret Domes */}
            <path d="M 155,70 Q 165,50 175,70 Z M 325,70 Q 335,50 345,70 Z" fill="#38bdf8" />

            {/* Glowing Noor-e-Nizam Golconda Diamond (Faceted Hexagon) */}
            <polygon
              points="250,75 305,115 305,185 250,225 195,185 195,115"
              fill="#0e7490"
              stroke="#38bdf8"
              strokeWidth="3.5"
            />
            {/* Internal Facet Reflections */}
            <polygon points="250,75 250,225 305,185" fill="#06b6d4" fillOpacity="0.35" />
            <polygon points="250,75 195,115 250,150" fill="#bae6fd" fillOpacity="0.6" />
            <polygon points="250,75 305,115 250,150" fill="#e0f2fe" fillOpacity="0.75" />
            <polygon points="195,185 250,225 250,150" fill="#0891b2" fillOpacity="0.5" />

            {/* Antique Mughal Ledger Paper Banner */}
            <rect x="80" y="245" width="340" height="40" rx="6" fill="#1e293b" stroke="#0ea5e9" strokeWidth="1.5" />
            <text x="95" y="270" fill="#38bdf8" fontSize="11" fontFamily="DM Mono, monospace">
              LEDGER CIPHER: 18-GOLCONDA-NIZAM-80CT [ABJAD KEY]
            </text>

            <text x="35" y="35" fill="#38bdf8" fontSize="10" fontFamily="DM Mono, monospace" letterSpacing="2">
              OLD CITY HYDERABAD · LAAD BAZAAR
            </text>
            <text x="345" y="35" fill="#94a3b8" fontSize="9" fontFamily="DM Mono, monospace">
              GOLCONDA DIAMOND
            </text>
          </svg>
        </div>
      );

    case "bengaluru-cyber":
      return (
        <div className={`story-artwork artwork-bengaluru-cyber ${size}`}>
          <svg viewBox="0 0 500 300" width="100%" height={height} className="art-svg" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <linearGradient id="cyberSky" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#1e1035" />
                <stop offset="60%" stopColor="#0c0a1d" />
                <stop offset="100%" stopColor="#030712" />
              </linearGradient>
              <linearGradient id="neonCyan" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#8b5cf6" />
                <stop offset="100%" stopColor="#06b6d4" />
              </linearGradient>
            </defs>

            {/* Deep Cyber Night Grid */}
            <rect width="500" height="300" fill="url(#cyberSky)" />

            {/* Digital Grid Horizon Lines */}
            {[180, 210, 240, 270, 295].map((y, i) => (
              <line key={i} x1="0" y1={y} x2="500" y2={y} stroke="rgba(139, 92, 246, 0.15)" strokeWidth="1" />
            ))}

            {/* Tech Park High-Rise Skyscraper Silhouettes */}
            <rect x="50" y="90" width="60" height="200" fill="#0f0c29" stroke="#4c1d95" strokeWidth="1" />
            <rect x="130" y="60" width="80" height="230" fill="#15103a" stroke="#6d28d9" strokeWidth="1" />
            <rect x="300" y="70" width="75" height="220" fill="#15103a" stroke="#6d28d9" strokeWidth="1" />
            <rect x="395" y="110" width="65" height="180" fill="#0f0c29" stroke="#4c1d95" strokeWidth="1" />

            {/* Server Rack B-12 Chassis in Center */}
            <rect x="200" y="80" width="100" height="190" rx="8" fill="#181826" stroke="#8b5cf6" strokeWidth="2.5" />
            {/* Server Blades with Blinking Neon LEDs */}
            {[105, 135, 165, 195, 225].map((y, idx) => (
              <g key={idx}>
                <rect x="210" y={y} width="80" height="20" rx="3" fill="#0b0b14" stroke="#4c1d95" strokeWidth="1" />
                <circle cx="220" cy={y + 10} r="3" fill="#10b981" />
                <circle cx="230" cy={y + 10} r="3" fill="#06b6d4" />
                <line x1="242" y1={y + 10} x2="280" y2={y + 10} stroke="#38bdf8" strokeWidth="2" strokeDasharray="3,3" />
              </g>
            ))}

            {/* Stolen Quantum Hardware Key (Floating Hologram) */}
            <circle cx="250" cy="50" r="28" fill="#8b5cf6" fillOpacity="0.25" stroke="#a78bfa" strokeWidth="2" />
            <rect x="242" y="38" width="16" height="24" rx="3" fill="#c084fc" />
            <rect x="246" y="32" width="8" height="6" fill="#e9d5ff" />
            <circle cx="250" cy="50" r="3" fill="#ffffff" />

            <text x="35" y="35" fill="#a78bfa" fontSize="10" fontFamily="DM Mono, monospace" letterSpacing="2">
              ELECTRONIC CITY · BENGALURU
            </text>
            <text x="350" y="35" fill="#38bdf8" fontSize="9" fontFamily="DM Mono, monospace">
              RACK B-12 QUANTUM
            </text>
          </svg>
        </div>
      );

    default:
      return null;
  }
}
