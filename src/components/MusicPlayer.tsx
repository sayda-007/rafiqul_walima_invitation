import { forwardRef, useEffect, useImperativeHandle, useRef, useState } from 'react'
import { Volume2, VolumeX } from 'lucide-react'

export type MusicPlayerHandle = {
  /** Starts playback. Must be called from a user gesture (e.g. the Enter Invitation click). */
  start: () => void
}

type MusicPlayerProps = {
  /** Shows the control only on the invitation card. The audio element stays mounted regardless. */
  visible: boolean
}

const MUSIC_SRC = '/assets/background-music.mp3'
// ~68% configured volume (audible on mobile). This cannot override device hardware/mute settings.
const MUSIC_VOLUME = 0.68

export const MusicPlayer = forwardRef<MusicPlayerHandle, MusicPlayerProps>(
  function MusicPlayer({ visible }, ref) {
    const audioRef = useRef<HTMLAudioElement>(null)
    const [playing, setPlaying] = useState(false)
    const [available, setAvailable] = useState(true)

    // Single place that applies the shared playback settings and starts/resumes the track.
    const play = () => {
      const audio = audioRef.current
      if (!audio) return
      audio.volume = MUSIC_VOLUME
      audio.loop = true
      // Resuming a paused <audio> continues from its currentTime; it never restarts the track.
      const attempt = audio.play()
      if (attempt) {
        attempt.catch(() => {
          // Autoplay restriction or decode/network error: leave the control in the OFF state.
          setPlaying(false)
        })
      }
    }

    useImperativeHandle(ref, () => ({ start: play }), [])

    // Keep the control honest by mirroring the element's real playback events.
    useEffect(() => {
      const audio = audioRef.current
      if (!audio) return

      audio.volume = MUSIC_VOLUME
      audio.loop = true

      const handlePlay = () => setPlaying(true)
      const handlePause = () => setPlaying(false)
      const handleError = () => {
        setAvailable(false)
        setPlaying(false)
      }

      audio.addEventListener('play', handlePlay)
      audio.addEventListener('pause', handlePause)
      audio.addEventListener('error', handleError)

      return () => {
        audio.removeEventListener('play', handlePlay)
        audio.removeEventListener('pause', handlePause)
        audio.removeEventListener('error', handleError)
      }
    }, [])

    const toggle = () => {
      const audio = audioRef.current
      if (!audio || !available) return
      if (audio.paused) {
        play()
      } else {
        audio.pause()
      }
    }

    return (
      <>
        <audio ref={audioRef} src={MUSIC_SRC} preload="metadata" />
        {visible && available && (
          <button
            type="button"
            className={`music-control ${playing ? 'is-playing' : ''}`}
            onClick={toggle}
            aria-pressed={playing}
            aria-label={playing ? 'Turn music off' : 'Turn music on'}
            title={playing ? 'Turn music off' : 'Turn music on'}
          >
            <span className="music-control-icon" aria-hidden="true">
              {playing ? <Volume2 size={18} /> : <VolumeX size={18} />}
            </span>
          </button>
        )}
      </>
    )
  },
)
