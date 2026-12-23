import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import confetti from 'canvas-confetti'
import { ArrowLeft, ArrowRight, Gift, Heart, Music2, Pause, Play, Sparkles, Volume2, VolumeX, X } from 'lucide-react'

const transition = { duration: 0.55, ease: [0.22, 1, 0.36, 1] }

function Scene({ children, className = '', ...props }) {
  return <motion.section className={`scene ${className}`} initial={{ opacity: 0, y: 18, scale: 0.99 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: -12, scale: 0.99 }} transition={transition} {...props}>{children}</motion.section>
}

function Eyebrow({ children }) {
  return <p className="eyebrow"><span />{children}<span /></p>
}

function PrimaryButton({ children, onClick, icon = <ArrowRight size={17} />, className = '' }) {
  return <motion.button type="button" className={`button button-primary ${className}`} onClick={onClick} whileHover={{ y: -2, scale: 1.025 }} whileTap={{ scale: 0.97 }}>{children}<span className="button-icon">{icon}</span></motion.button>
}

function Ambient({ onSecret }) {
  const details = [
    { icon: '♡', label: 'A tiny heart', message: "Someone thinks you're adorable! 💕", className: 'ambient-heart' },
    { icon: '✿', label: 'A little flower', message: 'A little flower for a lovely person. 🌷', className: 'ambient-flower' },
    { icon: '✦', label: 'A little star', message: "You're someone's favorite notification. ✨", className: 'ambient-star' },
    { icon: '🎁', label: 'A tiny gift', message: 'Sending you a virtual hug! 🧸', className: 'ambient-gift' },
  ]
  return <div className="ambient" aria-label="Little hidden surprises">{details.map((item) => <button key={item.label} type="button" className={`ambient-item ${item.className}`} aria-label={item.label} onClick={() => onSecret(item.message)}>{item.icon}</button>)}</div>
}

function FallingPetals() {
  return <div className="petal-rain" aria-hidden="true">{Array.from({ length: 9 }, (_, index) => <span key={index} className={`falling-petal petal-${index % 3}`} style={{ left: `${7 + ((index * 13) % 88)}%`, animationDelay: `${index * -1.7}s`, animationDuration: `${13 + (index % 4) * 2}s` }} />)}</div>
}

function MusicPlayer() {
  const audioRef = useRef(null)
  const [playing, setPlaying] = useState(false)
  const [muted, setMuted] = useState(false)
  const [volume, setVolume] = useState(0.35)
  const [notice, setNotice] = useState('')

  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.volume = volume
      audioRef.current.muted = muted
    }
  }, [volume, muted])

  async function togglePlayback() {
    const audio = audioRef.current
    if (!audio) return
    if (playing) {
      audio.pause()
      setPlaying(false)
      setNotice('')
      return
    }
    try {
      await audio.play()
      setPlaying(true)
      setNotice('')
    } catch {
      setNotice('Add a licensed track at public/audio/romantic-piano.mp3 to hear the music.')
      setPlaying(false)
    }
  }

  return <div className="music-player">
    <audio ref={audioRef} loop preload="none" onEnded={() => setPlaying(false)} onError={() => { setPlaying(false); setNotice('Add a licensed track at public/audio/romantic-piano.mp3 to hear the music.') }}><source src="/audio/romantic-piano.mp3" type="audio/mpeg" /></audio>
    <button className={`music-toggle ${playing ? 'is-playing' : ''}`} onClick={togglePlayback} type="button" aria-label={playing ? 'Pause background music' : 'Play background music'} title={playing ? 'Pause music' : 'Play music'}>
      {playing ? <Pause size={17} /> : <Play size={17} />}<span className="music-label">{playing ? 'Pause music' : 'Music'}</span>{playing && <Music2 className="music-wave" size={15} />}
    </button>
    <div className="music-settings">
      <button type="button" className="icon-button" onClick={() => setMuted((value) => !value)} aria-label={muted ? 'Unmute music' : 'Mute music'} title={muted ? 'Unmute' : 'Mute'}>{muted ? <VolumeX size={16} /> : <Volume2 size={16} />}</button>
      <input aria-label="Music volume" type="range" min="0" max="1" step="0.05" value={volume} onChange={(event) => setVolume(Number(event.target.value))} />
    </div>
    {notice && <p className="music-notice" role="status">{notice}</p>}
  </div>
}

function Progress({ step, onBack }) {
  const labels = ['hello', 'a note', 'little things', 'a daydream', 'the question', 'a happy ending']
  return <div className="journey-bar">
    {step > 0 && step < 5 ? <button type="button" className="back-button" onClick={onBack} aria-label="Go to the previous scene"><ArrowLeft size={17} /><span>Back</span></button> : <span className="journey-spacer" />}
    <div className="progress-wrap" aria-label={`Scene ${step + 1} of 6`}><div className="progress-track"><motion.span className="progress-fill" animate={{ width: `${((step + 1) / 6) * 100}%` }} transition={{ duration: 0.6 }} /></div><span className="progress-label">{labels[step]}</span></div>
    <span className="step-count">{String(step + 1).padStart(2, '0')} <i>/</i> 06</span>
  </div>
}

function Welcome({ onNext }) {
  return <Scene key="welcome" className="welcome-scene">
    <div className="welcome-layout">
      <div className="welcome-copy"><Eyebrow>A small story, made for you</Eyebrow>
        <h1 className="display-title">Hey Priya<span className="title-flower">✿</span><br /><em>this is for you.</em></h1>
        <motion.p className="scene-copy welcome-intro" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.65 }}>I made a little something just for you...<br />Because some people deserve something a little more special. ✨</motion.p>
        <PrimaryButton onClick={onNext} icon={<Gift size={17} />} className="heartbeat">Open your little surprise</PrimaryButton>
        <p className="tiny-note">A tiny world, one little moment at a time</p>
      </div>
      <div className="welcome-art" aria-label="A little flower and a love note" role="img"><div className="art-orbit orbit-one" /><div className="art-orbit orbit-two" /><div className="art-sun" /><div className="art-flower flower-main">🌷</div><div className="art-flower flower-small">🌼</div><div className="art-heart">♡</div><div className="art-note"><span>just for</span><strong>Priya</strong><i>with love, Root</i></div><span className="art-star star-one">✦</span><span className="art-star star-two">✧</span></div>
    </div>
  </Scene>
}

function Confession({ onNext }) {
  const [opened, setOpened] = useState(false)
  const [typedMessage, setTypedMessage] = useState('')
  const fullMessage = "Somewhere between the little moments, your smile started becoming my favorite thought. And honestly... I think you're really, really special. 🌷"

  useEffect(() => {
    if (!opened) {
      setTypedMessage('')
      return undefined
    }
    let position = 0
    const timer = window.setInterval(() => {
      position += 2
      setTypedMessage(fullMessage.slice(0, position))
      if (position >= fullMessage.length) window.clearInterval(timer)
    }, 24)
    return () => window.clearInterval(timer)
  }, [opened])

  return <Scene key="confession" className="confession-scene">
    <Eyebrow>A little confession</Eyebrow><h2 className="scene-title">Can I tell you something,<br /><em>Priya?</em> <span>🥺</span></h2>
    <p className="scene-copy confession-lead">I don't know exactly when it happened...</p>
    <button type="button" className={`letter-envelope ${opened ? 'opened' : ''}`} onClick={() => setOpened((value) => !value)} aria-expanded={opened} aria-label={opened ? 'Fold the letter closed' : 'Open the handwritten letter'}>
      <span className="envelope-back" /><span className="letter-paper"><span className="letter-salutation">Dear Priya,</span><span className="letter-message">{typedMessage}</span><span className="letter-signoff">— Root</span></span>
      <span className="envelope-front"><span>Tap to {opened ? 'close' : 'open'} your note</span><Heart size={20} fill="currentColor" /></span><span className="envelope-seal">♥</span>
    </button>
    <PrimaryButton onClick={onNext} icon={<Heart size={17} />}>Wait... there's more!</PrimaryButton><p className="tiny-note">A little note, with a lot of care</p>
  </Scene>
}

const compliments = [
  { title: 'Your smile', icon: '☼', copy: 'Somehow, it makes an ordinary day feel a little brighter.', color: 'peach' },
  { title: 'Your vibe', icon: '✧', copy: "There's just something about you that feels beautifully different.", color: 'lilac' },
  { title: 'Your presence', icon: '❀', copy: 'Even a small moment with you can become a lovely memory.', color: 'sage' },
  { title: 'Just being you', icon: '♡', copy: "And honestly, that's already enough to make you special.", color: 'rose' },
]

function SpecialThings({ onNext, onSecret }) {
  const [revealed, setRevealed] = useState([])
  const [hearted, setHearted] = useState(false)
  function reveal(index) { setRevealed((items) => items.includes(index) ? items : [...items, index]) }
  return <Scene key="special" className="special-scene">
    <Eyebrow>Things I notice</Eyebrow><h2 className="scene-title">Little things I adore<br /><em>about you</em> <span>💖</span></h2>
    <div className="compliment-grid">{compliments.map((item, index) => <motion.button key={item.title} type="button" className={`compliment-card ${item.color} ${revealed.includes(index) ? 'revealed' : ''}`} onClick={() => reveal(index)} whileHover={{ y: -5, rotateX: index % 2 ? 2 : -2, rotateY: index % 2 ? -2 : 2 }} whileTap={{ scale: 0.97 }} aria-expanded={revealed.includes(index)}><span className="card-icon">{item.icon}</span><span className="card-title">{item.title}</span><span className="card-copy">{revealed.includes(index) ? item.copy : 'A little thing I love about you...'}</span><span className="card-cue">{revealed.includes(index) ? '♡' : 'tap to open'}</span></motion.button>)}</div>
    <div className="scene-actions"><button type="button" className={`heart-reaction ${hearted ? 'hearted' : ''}`} onClick={() => { setHearted(true); onSecret('See? You’re pretty amazing! 🥰') }} aria-label="Send a little heart"><Heart size={20} fill={hearted ? 'currentColor' : 'none'} />{hearted ? 'You are pretty amazing!' : 'Send a little heart'}</button><PrimaryButton onClick={onNext} icon={<ArrowRight size={17} />}>Okay, one more thing...</PrimaryButton></div>
  </Scene>
}

function LittleDream({ onNext }) {
  const [wish, setWish] = useState(false)
  return <Scene key="dream" className="dream-scene">
    <div className="dream-sky" aria-hidden="true"><span className="dream-moon">☾</span><i className="dream-cloud cloud-one" /><i className="dream-cloud cloud-two" /><span className="dream-firefly firefly-one" /><span className="dream-firefly firefly-two" /><span className="dream-firefly firefly-three" /></div>
    <Eyebrow>A little daydream</Eyebrow><h2 className="scene-title">Sometimes I <em>imagine...</em> <span>🌙</span></h2>
    <div className="dream-list">{['Sharing random little conversations...', 'Laughing over the silliest things...', 'Making beautiful memories together...', 'Finding happiness in ordinary moments.'].map((line, index) => <motion.p key={line} initial={{ opacity: 0, x: -12 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.25 + index * 0.24 }}>{line}</motion.p>)}</div>
    <p className="dream-real">Maybe one day, we could make<br />some of those moments real. <span>💗</span></p>
    <button type="button" className={`wish-star ${wish ? 'wish-made' : ''}`} onClick={() => setWish(true)} aria-label="Make a wish on the shooting star">{wish ? '✦' : '✧'}<span>{wish ? 'My little wish? A chance to know you even better. 🌠' : 'Tap the little star to make a wish'}</span></button>
    <PrimaryButton onClick={onNext} icon={<Sparkles size={17} />}>There's something I want to ask...</PrimaryButton>
  </Scene>
}

function Proposal({ onYes, onSecret }) {
  const [showModal, setShowModal] = useState(false)
  return <Scene key="proposal" className="proposal-scene">
    <div className="proposal-halo" aria-hidden="true"><span>♡</span></div><Eyebrow>The honest part</Eyebrow>
    <motion.p className="proposal-priya" initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}>Priya... <span>💗</span></motion.p>
    <motion.h2 className="proposal-title" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.7 }}>I've been wanting to tell you something.<br /><em>You make my world feel a little brighter.</em></motion.h2>
    <motion.div className="question-wrap" initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 1.25, ...transition }}><h1>Would you like to<br /><em>go on a date with me?</em> <span>🌹</span></h1><p>No pressure at all. Whatever your answer is,<br />I'm really glad I got to tell you. 💕</p></motion.div>
    <div className="proposal-actions"><PrimaryButton onClick={onYes} icon={<Heart size={17} fill="currentColor" />} className="yes-button">Yes, I'd love to!</PrimaryButton><motion.button type="button" className="button button-soft" onClick={() => setShowModal(true)} whileHover={{ y: -2 }} whileTap={{ scale: 0.97 }}>Let me think about it <span>🌷</span></motion.button></div>
    <p className="tiny-note">Both answers are absolutely okay</p>
    <AnimatePresence>{showModal && <motion.div className="modal-backdrop" role="presentation" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setShowModal(false)}><motion.div className="choice-modal" role="dialog" aria-modal="true" aria-labelledby="choice-title" initial={{ opacity: 0, y: 18, scale: 0.97 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: 12 }} onClick={(event) => event.stopPropagation()}><button type="button" className="modal-close" onClick={() => setShowModal(false)} aria-label="Close dialog"><X size={18} /></button><span className="modal-flower">🌷</span><h2 id="choice-title">Of course, Priya!</h2><p>Take all the time you need. There's absolutely no pressure. Your happiness matters to me. 💗</p><button type="button" className="button button-primary modal-ok" onClick={() => { setShowModal(false); onSecret('Take all the time you need. Your happiness matters most. 💗') }}>Close <Heart size={16} /></button></motion.div></motion.div>}</AnimatePresence>
  </Scene>
}

function Celebration({ onRestart }) {
  const [letterOpen, setLetterOpen] = useState(false)
  const [bonus, setBonus] = useState(false)
  return <Scene key="celebration" className="celebration-scene">
    <div className="celebration-confetti" aria-hidden="true">✦　♡　✧　❀　♡　✦</div><Eyebrow>The happiest little ending</Eyebrow>
    <h1 className="celebration-title">Yayyy, Priya!!!<br /><em>you made this moment</em><br />a thousand times more special. <span>🥹💖</span></h1>
    <div className="celebration-copy"><p>I promise our first date will be full of smiles, laughter, and beautiful little memories. 🌷</p><p className="signature">With a very happy heart,<br /><em>Root</em> <span>❤️</span></p></div>
    <button type="button" className={`final-envelope ${letterOpen ? 'opened' : ''}`} onClick={() => setLetterOpen((value) => !value)} aria-expanded={letterOpen}><span className="final-envelope-flap">♥</span><span className="final-envelope-note">P.S. I might be smiling at my screen right now. 🥰</span><span className="final-envelope-label">{letterOpen ? 'A little P.S. just for you' : 'A little P.S. inside — tap to open'}</span></button>
    <div className="celebration-actions"><button type="button" className="button button-soft" onClick={onRestart}><Heart size={16} /> Relive our little story</button><button type="button" className="button button-primary" onClick={() => setBonus((value) => !value)}><Gift size={16} /> {bonus ? 'Close the surprise' : 'One more surprise'}</button></div>
    <AnimatePresence>{bonus && <motion.div className="bonus-note" initial={{ opacity: 0, y: 10, height: 0 }} animate={{ opacity: 1, y: 0, height: 'auto' }} exit={{ opacity: 0, y: 8, height: 0 }}><span>🌹　♡　🌹</span><p>Whatever happens next,<br />I'm happy our paths crossed. 💖</p></motion.div>}</AnimatePresence>
  </Scene>
}

export default function App() {
  const [step, setStep] = useState(0)
  const [toast, setToast] = useState('')
  const toastTimer = useRef(null)
  useEffect(() => () => window.clearTimeout(toastTimer.current), [])

  function showSecret(message) {
    setToast(message)
    window.clearTimeout(toastTimer.current)
    toastTimer.current = window.setTimeout(() => setToast(''), 3300)
  }

  function celebrate() {
    confetti({ particleCount: 110, spread: 78, origin: { y: 0.65 }, colors: ['#e9a4aa', '#f4d28c', '#c9bad9', '#fff6e9', '#a5b99d'] })
    setStep(5)
  }

  const scenes = [
    <Welcome key="welcome" onNext={() => setStep(1)} />,
    <Confession key="confession" onNext={() => setStep(2)} />,
    <SpecialThings key="special" onNext={() => setStep(3)} onSecret={showSecret} />,
    <LittleDream key="dream" onNext={() => setStep(4)} />,
    <Proposal key="proposal" onYes={celebrate} onSecret={showSecret} />,
    <Celebration key="celebration" onRestart={() => { setStep(0); setToast('') }} />,
  ]

  return <div className={`app-shell scene-${step}`}>
    <div className="ambient-glow glow-left" /><div className="ambient-glow glow-right" /><FallingPetals /><div className="grain" aria-hidden="true" />
    <div className="floating-decor" aria-hidden="true"><span>♡</span><span>✦</span><span>❀</span><span>·</span><span>✧</span><span>♡</span><span>·</span></div>
    <header className="topbar"><a className="wordmark" href="#top" onClick={(event) => event.preventDefault()}><span className="wordmark-icon">♡</span> little moments <span className="wordmark-dot">•</span> for Priya</a><MusicPlayer /></header>
    <main id="top" className="story-main"><Progress step={step} onBack={() => setStep((value) => Math.max(0, value - 1))} /><div className="scene-stage"><AnimatePresence mode="wait">{scenes[step]}</AnimatePresence></div></main>
    <Ambient onSecret={showSecret} /><footer className="site-footer"><span>made with a little courage</span><Heart size={12} fill="currentColor" /><span>and a lot of care</span></footer>
    <AnimatePresence>{toast && <motion.div className="secret-toast" role="status" initial={{ opacity: 0, y: 14, scale: 0.96 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: 10 }}><Sparkles size={16} />{toast}<button type="button" onClick={() => setToast('')} aria-label="Dismiss message"><X size={14} /></button></motion.div>}</AnimatePresence>
  </div>
}