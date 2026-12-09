import { useEffect, useRef, useState } from 'react'
import { Volume2, VolumeX } from 'lucide-react'

type MusicPlayerProps = { shouldPlay: boolean }

export function MusicPlayer({ shouldPlay }: MusicPlayerProps) {
  const audioRef = useRef<HTMLAudioElement>(null)
  const [playing, setPlaying] = useState(false)
  const [available, setAvailable] = useState(true)

  useEffect(() => {
    const audio = audioRef.current
    if (!audio) return
    if (!shouldPlay) return
    audio.volume = 0.25
    audio.loop = true
    const p = audio.play()
    if (p) {
      p.then(() => setPlaying(true)).catch(() => setPlaying(false))
    }
  }, [shouldPlay])

  const toggle = async () => {
    if (!available) return
    const audio = audioRef.current
    if (!audio) return
    if (playing) {
      audio.pause()
      setPlaying(false)
    } else {
      try {
        audio.volume = 0.25
        await audio.play()
        setPlaying(true)
      } catch {
        setPlaying(false)
      }
    }
  }

  return (
    <>
      <audio
        ref={audioRef}
        src="/assets/background-music.mp3"
        preload="none"
        onError={() => setAvailable(false)}
      />
      {available && shouldPlay && (
        <button
          type="button"
          className={`music-control ${playing ? 'is-playing' : ''}`}
          onClick={toggle}
          aria-label={playing ? 'Pause background music' : 'Play background music'}
          title={playing ? 'Pause music' : 'Play music'}
        >
          {playing ? <Volume2 size={18} /> : <VolumeX size={18} />}
        </button>
      )}
    </>
  )
}
