import { useCallback, useEffect, useRef, useState } from 'react'

export type KidTrack = {
  id: string
  label: string
  src?: string
  speakText?: string
}

const SPEEDS = [0.75, 1, 1.25, 1.5] as const

function formatTime(seconds: number) {
  if (!Number.isFinite(seconds) || seconds < 0) return '0:00'
  const mins = Math.floor(seconds / 60)
  const secs = Math.floor(seconds % 60)
  return `${mins}:${String(secs).padStart(2, '0')}`
}

export function useKidPlayer() {
  const audioRef = useRef<HTMLAudioElement | null>(null)
  const rafRef = useRef<number | null>(null)
  const speechEndRef = useRef<number | null>(null)
  const [track, setTrack] = useState<KidTrack | null>(null)
  const [playing, setPlaying] = useState(false)
  const [current, setCurrent] = useState(0)
  const [duration, setDuration] = useState(0)
  const [speedIndex, setSpeedIndex] = useState(1)

  const speed = SPEEDS[speedIndex]

  const stopRaf = () => {
    if (rafRef.current != null) {
      cancelAnimationFrame(rafRef.current)
      rafRef.current = null
    }
  }

  const stopSpeech = () => {
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.cancel()
    }
    if (speechEndRef.current != null) {
      window.clearTimeout(speechEndRef.current)
      speechEndRef.current = null
    }
  }

  const stopAudio = () => {
    const audio = audioRef.current
    if (!audio) return
    audio.pause()
    audio.removeAttribute('src')
    audio.load()
  }

  const resetProgress = () => {
    setCurrent(0)
    setDuration(0)
    setPlaying(false)
  }

  const stopAll = useCallback(() => {
    stopRaf()
    stopSpeech()
    stopAudio()
    resetProgress()
  }, [])

  useEffect(() => () => stopAll(), [stopAll])

  const tickAudio = useCallback(() => {
    const audio = audioRef.current
    if (!audio) return
    setCurrent(audio.currentTime)
    setDuration(audio.duration || 0)
    if (!audio.paused && !audio.ended) {
      rafRef.current = requestAnimationFrame(tickAudio)
    }
  }, [])

  const playSpeech = useCallback(
    (text: string, rate: number) => {
      stopSpeech()
      stopAudio()
      stopRaf()

      const utterance = new SpeechSynthesisUtterance(text)
      utterance.rate = rate
      const estimated = Math.max(4, text.split(/\s+/).length / (2.2 * rate))
      setDuration(estimated)
      setCurrent(0)
      setPlaying(true)

      const started = performance.now()
      const update = () => {
        const elapsed = (performance.now() - started) / 1000
        setCurrent(Math.min(elapsed, estimated))
        if (elapsed < estimated && window.speechSynthesis.speaking) {
          rafRef.current = requestAnimationFrame(update)
        }
      }
      rafRef.current = requestAnimationFrame(update)

      utterance.onend = () => {
        stopRaf()
        setCurrent(estimated)
        setPlaying(false)
      }
      utterance.onerror = () => {
        stopRaf()
        setPlaying(false)
      }

      window.speechSynthesis.speak(utterance)
    },
    [],
  )

  const playSrc = useCallback(
    (src: string, rate: number, fallbackText?: string) => {
      stopSpeech()
      stopRaf()

      if (!audioRef.current) {
        audioRef.current = new Audio()
      }
      const audio = audioRef.current
      audio.pause()
      audio.src = src
      audio.playbackRate = rate
      audio.onloadedmetadata = () => setDuration(audio.duration || 0)
      audio.onended = () => {
        stopRaf()
        setPlaying(false)
        setCurrent(audio.duration || 0)
      }
      audio.onerror = () => {
        stopRaf()
        if (fallbackText) {
          playSpeech(fallbackText, rate)
          return
        }
        setPlaying(false)
      }

      void audio
        .play()
        .then(() => {
          setPlaying(true)
          rafRef.current = requestAnimationFrame(tickAudio)
        })
        .catch(() => {
          if (fallbackText) playSpeech(fallbackText, rate)
          else setPlaying(false)
        })
    },
    [tickAudio, playSpeech],
  )

  const playTrack = useCallback(
    (next: KidTrack) => {
      setTrack(next)
      setSpeedIndex(1)
      if (next.src) {
        playSrc(next.src, SPEEDS[1], next.speakText)
      } else if (next.speakText) {
        playSpeech(next.speakText, SPEEDS[1])
      }
    },
    [playSrc, playSpeech],
  )

  const toggle = useCallback(() => {
    if (!track) return

    if (track.src && audioRef.current) {
      const audio = audioRef.current
      if (playing) {
        audio.pause()
        stopRaf()
        setPlaying(false)
      } else {
        void audio.play().then(() => {
          setPlaying(true)
          rafRef.current = requestAnimationFrame(tickAudio)
        })
      }
      return
    }

    if (track.speakText) {
      if (playing) {
        stopSpeech()
        stopRaf()
        setPlaying(false)
      } else {
        playSpeech(track.speakText, speed)
      }
    }
  }, [track, playing, speed, playSpeech, tickAudio])

  const cycleSpeed = useCallback(() => {
    setSpeedIndex((index) => {
      const next = (index + 1) % SPEEDS.length
      const nextSpeed = SPEEDS[next]
      if (audioRef.current) audioRef.current.playbackRate = nextSpeed
      if (track?.speakText && playing) {
        playSpeech(track.speakText, nextSpeed)
      }
      return next
    })
  }, [track, playing, playSpeech])

  const close = useCallback(() => {
    stopAll()
    setTrack(null)
  }, [stopAll])

  const progress = duration > 0 ? Math.min(100, (current / duration) * 100) : 0

  return {
    track,
    playing,
    progress,
    currentLabel: formatTime(current),
    durationLabel: formatTime(duration || 15),
    speedLabel: speed === 1 ? '1.0x' : `${speed}x`,
    playTrack,
    toggle,
    cycleSpeed,
    close,
  }
}
