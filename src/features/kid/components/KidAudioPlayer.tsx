import styled from 'styled-components'

const Bar = styled.div`
  flex: 0 0 auto;
  display: grid;
  grid-template-columns: auto minmax(0, 1fr) auto auto;
  align-items: center;
  gap: 0.65rem;
  margin: 0 0.8rem 0.75rem;
  padding: 0.55rem 0.75rem;
  border-radius: 14px;
  background: #f1f5f9;
  border: 1px solid #e2e8f0;
  box-shadow: 0 4px 12px rgba(15, 23, 42, 0.05);
`

const Play = styled.button`
  width: 2.15rem;
  height: 2.15rem;
  display: grid;
  place-items: center;
  border-radius: 999px;
  background: #22c55e;
  color: #ffffff;
  font-size: 0.85rem;
  box-shadow: 0 6px 12px rgba(34, 197, 94, 0.28);
`

const Track = styled.div`
  height: 6px;
  border-radius: 999px;
  background: #dcfce7;
  overflow: hidden;

  span {
    display: block;
    height: 100%;
    border-radius: inherit;
    background: #22c55e;
    transition: width 0.08s linear;
  }
`

const Time = styled.span`
  font-size: 0.72rem;
  font-weight: 800;
  color: #64748b;
  white-space: nowrap;
`

const Speed = styled.button`
  padding: 0.3rem 0.55rem;
  border-radius: 999px;
  background: #ffffff;
  border: 1px solid #e2e8f0;
  color: #1e3a6e;
  font-size: 0.72rem;
  font-weight: 800;
`

type Props = {
  playing: boolean
  progress: number
  currentLabel: string
  durationLabel: string
  speedLabel: string
  onToggle: () => void
  onCycleSpeed: () => void
}

export function KidAudioPlayer({
  playing,
  progress,
  currentLabel,
  durationLabel,
  speedLabel,
  onToggle,
  onCycleSpeed,
}: Props) {
  return (
    <Bar>
      <Play type="button" aria-label={playing ? 'Pause' : 'Play'} onClick={onToggle}>
        {playing ? '❚❚' : '▶'}
      </Play>
      <Track aria-hidden>
        <span style={{ width: `${progress}%` }} />
      </Track>
      <Time>
        {currentLabel} / {durationLabel}
      </Time>
      <Speed type="button" onClick={onCycleSpeed} aria-label="Change playback speed">
        {speedLabel} ▾
      </Speed>
    </Bar>
  )
}
