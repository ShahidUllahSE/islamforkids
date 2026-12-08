import styled, { keyframes } from 'styled-components'

const rise = keyframes`
  from {
    opacity: 0;
    transform: translateY(8px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
`

const fill = keyframes`
  from { width: 0; }
`

export const Root = styled.div`
  flex: 1 1 auto;
  min-height: 0;
  overflow: auto;
  padding: 0.8rem;
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
  background:
    radial-gradient(circle at 10% 0%, rgba(251, 191, 36, 0.22), transparent 32%),
    radial-gradient(circle at 90% 5%, rgba(56, 189, 248, 0.18), transparent 28%),
    #f7f9fc;
`

export const Hero = styled.section`
  display: grid;
  grid-template-columns: 1fr auto;
  gap: 0.85rem;
  align-items: center;
  padding: 1.1rem 1.2rem;
  border-radius: 22px;
  background: linear-gradient(125deg, #1e3a6e 0%, #2563eb 48%, #0ea5e9 100%);
  color: #ffffff;
  box-shadow: 0 12px 28px rgba(37, 99, 235, 0.28);
  animation: ${rise} 0.4s ease both;

  @media (max-width: 720px) {
    grid-template-columns: 1fr;
  }
`

export const HeroCopy = styled.div`
  min-width: 0;
`

export const HeroEyebrow = styled.p`
  margin: 0;
  font-size: 0.74rem;
  font-weight: 800;
  letter-spacing: 0.04em;
  text-transform: uppercase;
  color: #bae6fd;
`

export const HeroTitle = styled.h1`
  margin: 0.25rem 0 0;
  font-family: ${({ theme }) => theme.fonts.display};
  font-size: clamp(1.4rem, 2.5vw, 1.9rem);
`

export const HeroText = styled.p`
  margin: 0.35rem 0 0;
  font-size: 0.86rem;
  font-weight: 700;
  color: rgba(255, 255, 255, 0.9);
  max-width: 40ch;
  line-height: 1.4;
`

export const LevelCard = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 0.25rem;
  min-width: 120px;
  padding: 0.85rem 1rem;
  border-radius: 18px;
  background: rgba(255, 255, 255, 0.14);
  border: 1px solid rgba(255, 255, 255, 0.22);
  text-align: center;
`

export const LevelIcon = styled.span`
  font-size: 1.6rem;
`

export const LevelValue = styled.span`
  font-family: ${({ theme }) => theme.fonts.display};
  font-size: 1.2rem;
  font-weight: 700;
`

export const LevelLabel = styled.span`
  font-size: 0.7rem;
  font-weight: 800;
  color: #e0f2fe;
`

export const StatsGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 0.55rem;
  animation: ${rise} 0.45s ease both;
  animation-delay: 0.05s;

  @media (max-width: 900px) {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
`

export const StatCard = styled.div`
  display: flex;
  align-items: center;
  gap: 0.6rem;
  padding: 0.75rem 0.85rem;
  border-radius: 16px;
  background: #ffffff;
  border: 1px solid #e6edf5;
  box-shadow: 0 4px 12px rgba(15, 23, 42, 0.04);
`

export const StatIcon = styled.span<{ $accent: string }>`
  width: 2.3rem;
  height: 2.3rem;
  display: grid;
  place-items: center;
  border-radius: 12px;
  background: ${({ $accent }) => `${$accent}22`};
  font-size: 1.1rem;
`

export const StatMeta = styled.span`
  display: flex;
  flex-direction: column;
  gap: 0.05rem;
`

export const StatValue = styled.span`
  font-family: ${({ theme }) => theme.fonts.display};
  font-size: 1.15rem;
  font-weight: 700;
  color: #1e3a6e;
`

export const StatLabel = styled.span`
  font-size: 0.7rem;
  font-weight: 700;
  color: #94a3b8;
`

export const Grid = styled.div`
  display: grid;
  grid-template-columns: 1.2fr 0.9fr;
  gap: 0.65rem;
  animation: ${rise} 0.5s ease both;
  animation-delay: 0.08s;

  @media (max-width: 980px) {
    grid-template-columns: 1fr;
  }
`

export const Panel = styled.section`
  padding: 0.85rem;
  border-radius: 18px;
  background: #ffffff;
  border: 1px solid #e6edf5;
  box-shadow: 0 4px 12px rgba(15, 23, 42, 0.04);
`

export const PanelTitle = styled.h2`
  margin: 0 0 0.7rem;
  font-family: ${({ theme }) => theme.fonts.display};
  font-size: 1.05rem;
  color: #1e3a6e;
`

export const SkillList = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0.65rem;
`

export const SkillRow = styled.button`
  display: grid;
  grid-template-columns: auto 1fr auto;
  gap: 0.65rem;
  align-items: center;
  width: 100%;
  padding: 0.55rem 0.15rem;
  text-align: left;
  background: transparent;
  border: none;
  border-radius: 12px;
  cursor: pointer;

  &:hover {
    background: #f8fafc;
  }
`

export const SkillIcon = styled.span`
  width: 2.2rem;
  height: 2.2rem;
  display: grid;
  place-items: center;
  border-radius: 12px;
  background: #f1f5f9;
  font-size: 1.05rem;
`

export const SkillMeta = styled.span`
  display: flex;
  flex-direction: column;
  gap: 0.25rem;
  min-width: 0;
`

export const SkillTop = styled.span`
  display: flex;
  justify-content: space-between;
  gap: 0.5rem;
`

export const SkillName = styled.span`
  font-family: ${({ theme }) => theme.fonts.display};
  font-size: 0.88rem;
  font-weight: 700;
  color: #0f172a;
`

export const SkillPercent = styled.span`
  font-size: 0.78rem;
  font-weight: 800;
  color: #64748b;
`

export const SkillDetail = styled.span`
  font-size: 0.72rem;
  font-weight: 700;
  color: #94a3b8;
`

export const Track = styled.div<{ $track: string }>`
  height: 8px;
  border-radius: 999px;
  background: ${({ $track }) => $track};
  overflow: hidden;
`

export const Fill = styled.span<{ $tone: string; $percent: number }>`
  display: block;
  height: 100%;
  width: ${({ $percent }) => `${$percent}%`};
  border-radius: inherit;
  background: ${({ $tone }) => $tone};
  animation: ${fill} 0.7s ease both;
`

export const Chart = styled.div`
  display: grid;
  grid-template-columns: repeat(7, minmax(0, 1fr));
  gap: 0.4rem;
  align-items: end;
  min-height: 140px;
  padding-top: 0.4rem;
`

export const DayCol = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 0.35rem;
  min-width: 0;
`

export const BarWrap = styled.div`
  width: 100%;
  height: 110px;
  display: flex;
  align-items: flex-end;
  justify-content: center;
`

export const Bar = styled.div<{ $height: number; $active?: boolean }>`
  width: 70%;
  max-width: 28px;
  height: ${({ $height }) => `${$height}%`};
  min-height: 8px;
  border-radius: 999px 999px 8px 8px;
  background: ${({ $active }) =>
    $active
      ? 'linear-gradient(180deg, #38bdf8 0%, #2563eb 100%)'
      : 'linear-gradient(180deg, #bfdbfe 0%, #93c5fd 100%)'};
`

export const DayLabel = styled.span`
  font-size: 0.68rem;
  font-weight: 800;
  color: #94a3b8;
`

export const DayMins = styled.span`
  font-size: 0.64rem;
  font-weight: 800;
  color: #1e3a6e;
`

export const BadgeGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 0.55rem;
  animation: ${rise} 0.55s ease both;
  animation-delay: 0.12s;

  @media (max-width: 900px) {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
`

export const BadgeCard = styled.div<{ $earned?: boolean }>`
  display: flex;
  flex-direction: column;
  gap: 0.3rem;
  padding: 0.75rem;
  border-radius: 16px;
  background: ${({ $earned }) => ($earned ? '#ffffff' : '#f8fafc')};
  border: 1px solid ${({ $earned }) => ($earned ? '#fde68a' : '#e2e8f0')};
  opacity: ${({ $earned }) => ($earned ? 1 : 0.72)};
  box-shadow: ${({ $earned }) =>
    $earned ? '0 6px 14px rgba(245, 158, 11, 0.12)' : 'none'};
`

export const BadgeIcon = styled.span`
  font-size: 1.35rem;
`

export const BadgeTitle = styled.span`
  font-family: ${({ theme }) => theme.fonts.display};
  font-size: 0.86rem;
  font-weight: 700;
  color: #1e3a6e;
`

export const BadgeText = styled.span`
  font-size: 0.72rem;
  font-weight: 700;
  color: #94a3b8;
  line-height: 1.3;
`

export const BadgeTag = styled.span<{ $earned?: boolean }>`
  align-self: flex-start;
  margin-top: 0.15rem;
  padding: 0.15rem 0.45rem;
  border-radius: 999px;
  font-size: 0.64rem;
  font-weight: 800;
  color: ${({ $earned }) => ($earned ? '#92400e' : '#64748b')};
  background: ${({ $earned }) => ($earned ? '#fef3c7' : '#e2e8f0')};
`

export const ActivityList = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0.45rem;
  animation: ${rise} 0.6s ease both;
  animation-delay: 0.15s;
`

export const ActivityItem = styled.div`
  display: grid;
  grid-template-columns: auto 1fr auto;
  gap: 0.65rem;
  align-items: center;
  padding: 0.7rem 0.8rem;
  border-radius: 14px;
  background: #ffffff;
  border: 1px solid #e6edf5;
`

export const ActivityIcon = styled.span`
  width: 2.2rem;
  height: 2.2rem;
  display: grid;
  place-items: center;
  border-radius: 12px;
  background: #eff6ff;
  font-size: 1.05rem;
`

export const ActivityMeta = styled.span`
  display: flex;
  flex-direction: column;
  gap: 0.1rem;
  min-width: 0;
`

export const ActivityTitle = styled.span`
  font-size: 0.84rem;
  font-weight: 800;
  color: #0f172a;
`

export const ActivitySub = styled.span`
  font-size: 0.7rem;
  font-weight: 700;
  color: #94a3b8;
`

export const ActivityStars = styled.span`
  font-size: 0.78rem;
  font-weight: 800;
  color: #d97706;
  white-space: nowrap;
`

export const CtaRow = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 0.45rem;
`

export const CtaBtn = styled.button<{ $primary?: boolean }>`
  display: inline-flex;
  align-items: center;
  gap: 0.35rem;
  min-height: 38px;
  padding: 0 0.95rem;
  border-radius: 999px;
  font-family: ${({ theme }) => theme.fonts.display};
  font-size: 0.82rem;
  font-weight: 700;
  color: ${({ $primary }) => ($primary ? '#ffffff' : '#1e3a6e')};
  background: ${({ $primary }) => ($primary ? '#2563eb' : '#ffffff')};
  border: 1px solid ${({ $primary }) => ($primary ? '#2563eb' : '#bfdbfe')};
  box-shadow: ${({ $primary }) =>
    $primary ? '0 8px 16px rgba(37, 99, 235, 0.28)' : 'none'};
`

export const SidebarPromo = styled.div`
  margin-top: 0.45rem;
  padding: 0.65rem 0.7rem;
  border-radius: 16px;
  background: linear-gradient(165deg, #dbeafe 0%, #e0e7ff 50%, #fef3c7 100%);
  border: 1px solid #bfdbfe;
  text-align: center;
`

export const PromoArt = styled.div`
  font-size: 1.6rem;
  line-height: 1;
  margin-bottom: 0.3rem;
`

export const PromoTitle = styled.p`
  margin: 0;
  font-family: ${({ theme }) => theme.fonts.display};
  font-size: 0.78rem;
  font-weight: 700;
  color: #1e3a6e;
`

export const PromoText = styled.p`
  margin: 0.2rem 0 0;
  font-size: 0.66rem;
  font-weight: 700;
  color: #64748b;
  line-height: 1.35;
`

export const SectionHead = styled.div`
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  gap: 0.5rem;
  margin-bottom: 0.55rem;
`

export const SectionTitle = styled.h2`
  margin: 0;
  font-family: ${({ theme }) => theme.fonts.display};
  font-size: 1.05rem;
  color: #1e3a6e;
`

export const SectionHint = styled.span`
  font-size: 0.72rem;
  font-weight: 700;
  color: #94a3b8;
`
