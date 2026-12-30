import { useId } from 'react'

function CricketArt() {
  const background = useId()
  const glow = useId()
  const chart = useId()
  const ball = useId()

  return (
    <div className="h-full w-full overflow-hidden">
      <svg role="img" aria-label="Cricket analytics dashboard in a blue stadium with charts, a batter, and a cricket ball" className="h-full w-full" viewBox="0 0 600 352" fill="none">
        <defs>
          <linearGradient id={background} x1="20" y1="12" x2="564" y2="346" gradientUnits="userSpaceOnUse">
            <stop stopColor="#11185c" />
            <stop offset=".52" stopColor="#071532" />
            <stop offset="1" stopColor="#091c47" />
          </linearGradient>
          <radialGradient id={glow} cx="0" cy="0" r="1" gradientTransform="matrix(245 0 0 168 324 204)" gradientUnits="userSpaceOnUse">
            <stop stopColor="#4338ff" stopOpacity=".62" />
            <stop offset="1" stopColor="#1c34b8" stopOpacity="0" />
          </radialGradient>
          <linearGradient id={chart} x1="0" y1="80" x2="0" y2="154" gradientUnits="userSpaceOnUse">
            <stop stopColor="#28b9ff" stopOpacity=".48" />
            <stop offset="1" stopColor="#4a54ff" stopOpacity="0" />
          </linearGradient>
          <radialGradient id={ball} cx=".28" cy=".2" r=".9">
            <stop stopColor="#ff8792" />
            <stop offset=".55" stopColor="#e33162" />
            <stop offset="1" stopColor="#781743" />
          </radialGradient>
        </defs>
        <rect width="600" height="352" fill={`url(#${background})`} />
        <rect width="600" height="352" fill={`url(#${glow})`} />
        <path d="M0 238c92-46 171-51 260-23s192 22 340-49v186H0V238Z" fill="#08102b" fillOpacity=".65" />
        <path d="M0 268c110-48 205-44 302-14 109 34 202 24 298-25M0 298c113-41 200-37 299-11 110 29 205 18 301-19" stroke="#7186ff" strokeOpacity=".2" />
        <path d="M0 328h600" stroke="#8da1ff" strokeOpacity=".26" />
        <g fill="#b9d1ff">
          <path d="m43 52 4-23 4 23h7l4-21 4 21h7l4-18 4 18h6l4-20 4 20h8v8H43v-8Z" opacity=".8" />
          <path d="m503 67 4-23 4 23h7l4-21 4 21h7l4-18 4 18h6l4-20 4 20h8v8h-56v-8Z" opacity=".78" />
        </g>
        <path d="M45 62v71m511-63v74" stroke="#83a6ff" strokeOpacity=".27" />
        <g opacity=".76" fill="#7e98ff">
          <circle cx="35" cy="153" r="2" /><circle cx="55" cy="166" r="2" /><circle cx="73" cy="149" r="2" />
          <circle cx="527" cy="157" r="2" /><circle cx="548" cy="171" r="2" /><circle cx="570" cy="151" r="2" />
        </g>
        <g>
          <rect x="119" y="25" width="270" height="110" rx="12" fill="#09152f" fillOpacity=".9" stroke="#5576ff" strokeOpacity=".75" />
          <text x="137" y="47" fill="#a9baff" fontFamily="Arial, sans-serif" fontSize="10" fontWeight="700" letterSpacing="1.1">RUN RATE / OVERS</text>
          <path d="M138 107h231M138 83h231M138 59h231" stroke="#7584d7" strokeOpacity=".2" />
          <path d="m143 101 33-16 30 9 31-29 31 12 32-35 31 12 34-27" stroke="#24bcff" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
          <path d="m143 101 33-16 30 9 31-29 31 12 32-35 31 12 34-27v68H143Z" fill={`url(#${chart})`} />
          <g fill="#8fe7ff">
            <circle cx="143" cy="101" r="3" /><circle cx="206" cy="94" r="3" /><circle cx="268" cy="77" r="3" />
            <circle cx="331" cy="54" r="3" /><circle cx="365" cy="27" r="3" />
          </g>
        </g>
        <g>
          <rect x="278" y="154" width="154" height="123" rx="11" fill="#09152f" fillOpacity=".94" stroke="#536cff" strokeOpacity=".7" />
          <text x="293" y="174" fill="#a9baff" fontFamily="Arial, sans-serif" fontSize="9" fontWeight="700" letterSpacing="1">RUNS / MATCH</text>
          <path d="M294 250h123" stroke="#7481d0" strokeOpacity=".35" />
          <g fill="#576aff">
            <rect x="299" y="224" width="12" height="26" rx="2" />
            <rect x="319" y="210" width="12" height="40" rx="2" />
            <rect x="339" y="218" width="12" height="32" rx="2" />
            <rect x="359" y="192" width="12" height="58" rx="2" />
            <rect x="379" y="182" width="12" height="68" rx="2" />
            <rect x="399" y="198" width="12" height="52" rx="2" />
          </g>
          <g fill="#b9c9ff" fontFamily="Arial, sans-serif" fontSize="7">
            <text x="298" y="264">1</text><text x="319" y="264">2</text><text x="339" y="264">3</text>
            <text x="359" y="264">4</text><text x="379" y="264">5</text><text x="399" y="264">6</text>
          </g>
        </g>
        <g opacity=".95">
          <circle cx="493" cy="92" r="13" fill="#6375ff" />
          <path d="M482 108c12-8 26-4 31 9l8 27-16 10-19-20-15 17-17-10 18-27 10-6Z" fill="#4557eb" />
          <path d="m483 119-36-16-18 12 7 11 23-5 18 20m23-18 22-29 19 5-15 39-23 15" fill="#6376ff" stroke="#8699ff" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
          <path d="m516 94 36-49 10 7-34 56Z" fill="#a8b8ff" stroke="#7488ff" strokeWidth="3" strokeLinejoin="round" />
          <path d="m495 148-19 32 12 28-14 29m29-77 9 33 25 15 13 27" stroke="#6579ff" strokeWidth="12" strokeLinecap="round" strokeLinejoin="round" />
          <path d="m467 176-21 22m77-1 20 24" stroke="#596cff" strokeWidth="8" strokeLinecap="round" />
        </g>
        <g transform="translate(137 270) rotate(-28)">
          <circle r="53" fill={`url(#${ball})`} stroke="#ff9cab" strokeOpacity=".9" strokeWidth="2" />
          <path d="M-11-50C-31-23-31 22-11 50M11-50C-9-23-9 22 11 50" stroke="#ffe0e7" strokeWidth="2" />
          <path d="M-15-45C-35-20-35 20-15 45M15-45C-5-20-5 20 15 45" stroke="#ffe0e7" strokeWidth="4" strokeDasharray="1 7" strokeLinecap="round" />
          <ellipse cx="-18" cy="-23" rx="17" ry="8" fill="#fff" fillOpacity=".18" />
        </g>
        <path d="M55 316h490" stroke="#788cff" strokeOpacity=".26" />
        <text x="45" y="338" fill="#bdc9ff" fontFamily="Arial, sans-serif" fontSize="9" letterSpacing="1.4">ODI DATA / VISUAL ANALYSIS</text>
        <text x="552" y="338" textAnchor="end" fill="#bdc9ff" fontFamily="Arial, sans-serif" fontSize="9" letterSpacing="1.4">OVERS →</text>
      </svg>
    </div>
  )
}

function ZeionArt() {
  const background = useId()
  const glow = useId()
  const meadow = useId()

  return (
    <div className="h-full w-full overflow-hidden">
      <svg role="img" aria-label="Zeion mobile petting zoo website shown on a laptop and phone with animal illustrations" className="h-full w-full" viewBox="0 0 600 352" fill="none">
        <defs>
          <linearGradient id={background} x1="24" y1="14" x2="583" y2="346" gradientUnits="userSpaceOnUse">
            <stop stopColor="#26116c" />
            <stop offset=".54" stopColor="#3022a8" />
            <stop offset="1" stopColor="#0d4cbd" />
          </linearGradient>
          <radialGradient id={glow} cx="0" cy="0" r="1" gradientTransform="matrix(320 0 0 180 323 178)" gradientUnits="userSpaceOnUse">
            <stop stopColor="#8954ff" stopOpacity=".48" />
            <stop offset="1" stopColor="#5739ed" stopOpacity="0" />
          </radialGradient>
          <linearGradient id={meadow} x1="269" y1="104" x2="447" y2="234" gradientUnits="userSpaceOnUse">
            <stop stopColor="#ecf4dc" />
            <stop offset="1" stopColor="#9cc68d" />
          </linearGradient>
        </defs>
        <rect width="600" height="352" fill={`url(#${background})`} />
        <rect width="600" height="352" fill={`url(#${glow})`} />
        <path d="M0 275c81-35 148-23 221 3 81 29 147 17 229-23 58-28 107-32 150-19v116H0V275Z" fill="#15104e" fillOpacity=".62" />
        <g fill="#9b7aff" opacity=".65">
          <circle cx="46" cy="54" r="5" /><circle cx="62" cy="39" r="3" /><circle cx="78" cy="54" r="3" /><circle cx="62" cy="68" r="3" /><circle cx="62" cy="54" r="7" />
          <circle cx="548" cy="56" r="5" /><circle cx="564" cy="41" r="3" /><circle cx="580" cy="56" r="3" /><circle cx="564" cy="70" r="3" /><circle cx="564" cy="56" r="7" />
        </g>
        <path d="M77 302h419" stroke="#b49cff" strokeOpacity=".25" />
        <ellipse cx="300" cy="298" rx="230" ry="20" fill="#060a2c" fillOpacity=".48" />
        <g>
          <rect x="67" y="31" width="409" height="246" rx="15" fill="#11152b" stroke="#97a4ff" strokeOpacity=".8" strokeWidth="3" />
          <rect x="78" y="42" width="387" height="223" rx="8" fill="#fbfcff" />
          <path d="M78 77h387" stroke="#e6e9f4" />
          <g fill="#211e47">
            <circle cx="96" cy="60" r="3" /><circle cx="105" cy="56" r="3" /><circle cx="114" cy="60" r="3" />
          </g>
          <g fill="#211f38" fontFamily="Arial, sans-serif">
            <text x="94" y="99" fontSize="15" fontWeight="700">Zeion</text>
            <text x="94" y="134" fontSize="23" fontWeight="700">Mobile</text>
            <text x="94" y="160" fontSize="23" fontWeight="700">Petting Zoo</text>
            <text x="94" y="181" fill="#7a7d8f" fontSize="9">Fun · Learn · Experience</text>
          </g>
          <rect x="94" y="194" width="79" height="25" rx="12" fill="#6845e8" />
          <text x="133.5" y="210" textAnchor="middle" fill="#fff" fontFamily="Arial, sans-serif" fontSize="9" fontWeight="700">Book Now</text>
          <rect x="261" y="87" width="187" height="157" rx="8" fill={`url(#${meadow})`} />
          <path d="M261 205c28-28 47-27 72-4 32-36 71-22 115 10v33H261v-39Z" fill="#85b47e" fillOpacity=".65" />
          <circle cx="418" cy="110" r="16" fill="#fff1ba" fillOpacity=".8" />
          <g transform="translate(325 179)">
            <ellipse cx="0" cy="36" rx="42" ry="8" fill="#435b3f" fillOpacity=".18" />
            <path d="M-32 22c1-26 16-43 38-42 24 1 36 20 31 45l-10 16h-48l-11-19Z" fill="#f3e8d3" stroke="#6b5543" strokeWidth="2" />
            <path d="M-21-9c-10-19-8-34 0-35 10-1 17 15 17 31m25 7c7-21 17-30 25-25 8 6-1 22-10 34" fill="#f1dfbf" stroke="#6b5543" strokeWidth="2" strokeLinejoin="round" />
            <path d="M-16 6h5m29 0h5" stroke="#42352e" strokeWidth="3" strokeLinecap="round" />
            <ellipse cx="7" cy="18" rx="12" ry="8" fill="#d89f8f" />
            <path d="m-20 36-2 12m41-12 3 12" stroke="#6b5543" strokeWidth="5" strokeLinecap="round" />
          </g>
          <g transform="translate(397 189)">
            <ellipse cx="0" cy="29" rx="31" ry="6" fill="#435b3f" fillOpacity=".18" />
            <path d="M-25 17c0-20 11-31 27-30 18 1 27 15 22 34l-7 12h-35l-7-16Z" fill="#fff9ee" stroke="#a9a39a" strokeWidth="2" />
            <path d="M-12-8c-3-25 0-42 8-42 9 0 11 18 8 41m6 2c5-25 13-38 20-34 7 5 0 22-7 37" fill="#fff9ee" stroke="#a9a39a" strokeWidth="2" strokeLinejoin="round" />
            <circle cx="-8" cy="7" r="2" fill="#504846" /><circle cx="12" cy="7" r="2" fill="#504846" />
            <path d="m0 12 4 3-4 3-4-3 4-3Zm-12 32-1 9m25-9 2 9" stroke="#a9a39a" strokeWidth="3" strokeLinecap="round" />
          </g>
          <path d="M52 278h440l-36 35H85l-33-35Z" fill="#5b6488" stroke="#aab5ec" strokeWidth="2" />
          <path d="M77 281h389l-28 24H102l-25-24Z" fill="#252c49" />
          <path d="M202 287h94l-9 10h-76l-9-10Z" fill="#7c85a8" />
        </g>
        <g>
          <rect x="441" y="106" width="112" height="216" rx="18" fill="#101426" stroke="#c1c5ff" strokeWidth="3" />
          <rect x="449" y="119" width="96" height="189" rx="11" fill="#fbfcff" />
          <rect x="478" y="111" width="37" height="5" rx="2.5" fill="#8990ad" />
          <g fill="#24213b" fontFamily="Arial, sans-serif">
            <text x="458" y="139" fontSize="9" fontWeight="700">Zeion</text>
            <text x="458" y="161" fontSize="12" fontWeight="700">Mobile</text>
            <text x="458" y="175" fontSize="12" fontWeight="700">Petting Zoo</text>
            <text x="458" y="188" fill="#858799" fontSize="6">Fun · Learn · Experience</text>
          </g>
          <rect x="458" y="194" width="79" height="56" rx="5" fill={`url(#${meadow})`} />
          <circle cx="481" cy="219" r="17" fill="#f3e8d3" stroke="#6b5543" strokeWidth="1.5" />
          <path d="M473 206c-7-16-3-24 2-23 6 1 7 11 6 22m7 1c5-16 12-19 15-15 3 4-3 12-8 19" fill="#f3e8d3" stroke="#6b5543" strokeWidth="1.5" />
          <circle cx="475" cy="218" r="1.5" fill="#42352e" /><circle cx="487" cy="218" r="1.5" fill="#42352e" />
          <circle cx="516" cy="226" r="15" fill="#fff9ee" stroke="#a9a39a" strokeWidth="1.5" />
          <path d="M509 213c-2-14 0-22 5-22 5 0 7 9 4 22m3 0c3-13 9-17 13-14 4 3 0 11-4 17" fill="#fff9ee" stroke="#a9a39a" strokeWidth="1.5" />
          <rect x="458" y="259" width="79" height="18" rx="9" fill="#6845e8" />
          <text x="497.5" y="271" textAnchor="middle" fill="#fff" fontFamily="Arial, sans-serif" fontSize="7" fontWeight="700">Book Now</text>
          <circle cx="497" cy="299" r="3" fill="#a9aeca" />
        </g>
      </svg>
    </div>
  )
}

export default function ProjectArt({ name, art, imageUrl }) {
  if (imageUrl) return (
    <div className="h-full w-full overflow-hidden bg-[#080e20]">
      <img
        src={imageUrl}
        alt={`${name} project preview`}
        className="h-full w-full object-cover"
      />
    </div>
  )

  if (art === 'cricket') return <CricketArt />
  if (art === 'zeion') return <ZeionArt />

  return (
    <div role="img" aria-label={`${name} project image not configured`} className="grid h-full w-full place-items-center bg-[#10152b] text-sm text-muted">
      Add a preview image in Admin
    </div>
  )
}
