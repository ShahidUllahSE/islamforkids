import styled from 'styled-components'

const urdu = `'Noto Nastaliq Urdu', 'Amiri', serif`

export const Root = styled.div`
  flex: 1 1 auto;
  min-height: 0;
  display: flex;
  flex-direction: column;
  overflow: hidden;
`

export const Banner = styled.div`
  position: relative;
  flex: 0 0 auto;
  height: 150px;
  margin: 0.75rem 0.8rem 0.55rem;
  border-radius: 20px;
  overflow: hidden;
  background: linear-gradient(120deg, #7dd3fc 0%, #a5b4fc 45%, #86efac 100%);
  box-shadow: 0 8px 18px rgba(15, 23, 42, 0.08);

  @media (max-width: 900px) {
    height: 120px;
  }
`

export const BannerImage = styled.img`
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: center 30%;
`

export const BannerScrim = styled.div`
  position: absolute;
  inset: 0;
  background: linear-gradient(90deg, rgba(255, 255, 255, 0.1), transparent 40%, rgba(15, 23, 42, 0.08));
  pointer-events: none;
`

export const BannerBadge = styled.div`
  position: absolute;
  left: 50%;
  top: 50%;
  z-index: 2;
  transform: translate(-50%, -50%);
  width: max-content;
  max-width: min(94%, 420px);
  text-align: center;
  padding: 0.65rem 1.1rem;
  border-radius: 18px;
  background: rgba(255, 255, 255, 0.97);
  box-shadow: 0 10px 22px rgba(15, 23, 42, 0.14);
`

export const BannerTitle = styled.h1`
  margin: 0;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 0.4rem;
  font-family: ${({ theme }) => theme.fonts.display};
  font-size: 1.2rem;
  font-weight: 700;
  color: #6d28d9;
`

export const BannerUrdu = styled.p`
  margin: 0.15rem 0 0;
  font-family: ${urdu};
  font-size: 0.95rem;
  color: #1e3a6e;
  line-height: 1.8;
`

export const BannerText = styled.p`
  margin: 0.1rem 0 0;
  color: #64748b;
  font-size: 0.72rem;
  font-weight: 700;
`

export const Tabs = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 0.4rem;
  padding: 0 0.8rem;
  margin-bottom: 0.55rem;
`

export const Tab = styled.button<{ $active?: boolean }>`
  display: inline-flex;
  align-items: center;
  gap: 0.35rem;
  min-height: 36px;
  padding: 0 0.85rem;
  border-radius: 999px;
  font-family: ${({ theme }) => theme.fonts.display};
  font-size: 0.8rem;
  font-weight: 700;
  color: ${({ $active }) => ($active ? '#ffffff' : '#1e3a6e')};
  background: ${({ $active }) => ($active ? '#22c55e' : '#ffffff')};
  border: 1px solid ${({ $active }) => ($active ? '#22c55e' : '#e6edf5')};
  box-shadow: ${({ $active }) =>
    $active ? '0 6px 14px rgba(34, 197, 94, 0.25)' : '0 2px 6px rgba(15, 23, 42, 0.03)'};
`

export const Body = styled.div`
  flex: 1 1 auto;
  min-height: 0;
  display: grid;
  grid-template-columns: 250px minmax(0, 1fr);
  gap: 0.65rem;
  padding: 0 0.8rem 0.7rem;

  @media (max-width: 980px) {
    grid-template-columns: 1fr;
  }
`

export const LessonList = styled.div`
  min-height: 0;
  overflow: auto;
  display: flex;
  flex-direction: column;
  gap: 0.35rem;
`

export const LessonItem = styled.button<{ $active?: boolean }>`
  display: grid;
  grid-template-columns: auto auto 1fr auto;
  align-items: center;
  gap: 0.45rem;
  width: 100%;
  padding: 0.55rem 0.65rem;
  border-radius: 14px;
  text-align: left;
  background: ${({ $active }) => ($active ? '#e8f7ff' : '#ffffff')};
  border: 1px solid ${({ $active }) => ($active ? '#bfdbfe' : '#e6edf5')};
  box-shadow: 0 2px 6px rgba(15, 23, 42, 0.03);
`

export const LessonNumber = styled.span<{ $active?: boolean }>`
  width: 1.5rem;
  height: 1.5rem;
  display: grid;
  place-items: center;
  border-radius: 999px;
  font-size: 0.7rem;
  font-weight: 800;
  color: ${({ $active }) => ($active ? '#ffffff' : '#1e3a6e')};
  background: ${({ $active }) => ($active ? '#38bdf8' : '#e8eefc')};
`

export const LessonIcon = styled.span`
  font-size: 0.95rem;
`

export const LessonMeta = styled.span`
  display: flex;
  flex-direction: column;
  gap: 0.05rem;
  min-width: 0;
`

export const LessonTitle = styled.span`
  font-family: ${({ theme }) => theme.fonts.display};
  font-size: 0.8rem;
  font-weight: 700;
  color: #0f172a;
`

export const LessonUrdu = styled.span`
  font-family: ${urdu};
  font-size: 0.78rem;
  color: #64748b;
  line-height: 1.6;
`

export const Chevron = styled.span`
  color: #94a3b8;
  font-size: 1rem;
  font-weight: 700;
`

export const Detail = styled.div`
  min-height: 0;
  overflow: auto;
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
  padding: 0.55rem;
  border-radius: 18px;
  background: #ffffff;
  border: 1px solid #e6edf5;
`

export const LessonHero = styled.div`
  position: relative;
  overflow: hidden;
  border-radius: 14px;
  padding: 0.7rem 0.9rem;
  background:
    radial-gradient(circle at 85% 40%, rgba(250, 204, 21, 0.35), transparent 28%),
    linear-gradient(120deg, #dbeafe 0%, #e0f2fe 55%, #fef9c3 100%);
  border: 1px solid #dbeafe;
`

export const LessonHeroTitle = styled.h2`
  margin: 0;
  font-family: ${({ theme }) => theme.fonts.display};
  font-size: 1.15rem;
  color: #1e3a6e;
`

export const LessonHeroUrdu = styled.p`
  margin: 0.1rem 0 0;
  font-family: ${urdu};
  font-size: 1rem;
  color: #334155;
  line-height: 1.7;
`

export const LessonHeroMeta = styled.p`
  margin: 0.2rem 0 0;
  color: #64748b;
  font-size: 0.74rem;
  font-weight: 700;
`

export const ModeTabs = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 0.35rem;
`

export const ModeTab = styled.button<{ $active?: boolean }>`
  display: inline-flex;
  align-items: center;
  gap: 0.3rem;
  min-height: 32px;
  padding: 0 0.7rem;
  border-radius: 999px;
  font-size: 0.74rem;
  font-weight: 800;
  color: ${({ $active }) => ($active ? '#ffffff' : '#1e3a6e')};
  background: ${({ $active }) => ($active ? '#22c55e' : '#f8fafc')};
  border: 1px solid ${({ $active }) => ($active ? '#22c55e' : '#e2e8f0')};
`

export const Stepper = styled.div`
  display: grid;
  grid-template-columns: repeat(8, minmax(0, 1fr));
  gap: 0.25rem;
  padding: 0.35rem 0.15rem;
`

export const StepDot = styled.button<{ $active?: boolean; $done?: boolean }>`
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 0.2rem;
  min-width: 0;
  background: transparent;
  border: none;
  cursor: pointer;
`

export const StepCircle = styled.span<{ $active?: boolean; $done?: boolean }>`
  width: 1.55rem;
  height: 1.55rem;
  display: grid;
  place-items: center;
  border-radius: 999px;
  font-size: 0.68rem;
  font-weight: 800;
  color: ${({ $active, $done }) => ($active || $done ? '#ffffff' : '#1e3a6e')};
  background: ${({ $active, $done }) =>
    $active ? '#22c55e' : $done ? '#86efac' : '#e2e8f0'};
  box-shadow: ${({ $active }) => ($active ? '0 4px 10px rgba(34, 197, 94, 0.28)' : 'none')};
`

export const StepLabel = styled.span`
  font-size: 0.58rem;
  font-weight: 800;
  color: #64748b;
  text-align: center;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
  max-width: 100%;
`

export const StepCard = styled.article`
  display: flex;
  flex-direction: column;
  gap: 0.55rem;
  padding: 0.7rem;
  border-radius: 16px;
  background: #f8fafc;
  border: 1px solid #e6edf5;
`

export const StepHeader = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 0.5rem;
`

export const StepTitleWrap = styled.div`
  min-width: 0;
`

export const StepTitle = styled.h3`
  margin: 0;
  font-family: ${({ theme }) => theme.fonts.display};
  font-size: 1rem;
  color: #1e3a6e;
`

export const StepTitleUrdu = styled.p`
  margin: 0.05rem 0 0;
  font-family: ${urdu};
  font-size: 0.9rem;
  color: #64748b;
  line-height: 1.6;
`

export const Heart = styled.span`
  font-size: 1.1rem;
`

export const StepGrid = styled.div`
  display: grid;
  grid-template-columns: 180px minmax(0, 1fr);
  gap: 0.65rem;

  @media (max-width: 780px) {
    grid-template-columns: 1fr;
  }
`

export const PoseCard = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 0.35rem;
  min-height: 170px;
  padding: 0.7rem;
  border-radius: 14px;
  background: linear-gradient(180deg, #ecfeff 0%, #f0fdf4 100%);
  border: 1px solid #dbeafe;
  text-align: center;
`

export const PoseFigure = styled.div`
  width: 88px;
  height: 110px;
  display: grid;
  place-items: end center;
  font-size: 4.2rem;
  line-height: 1;
  filter: drop-shadow(0 8px 12px rgba(15, 23, 42, 0.12));
`

export const PoseLabel = styled.p`
  margin: 0;
  font-size: 0.74rem;
  font-weight: 800;
  color: #1e3a6e;
`

export const PoseUrdu = styled.p`
  margin: 0;
  font-family: ${urdu};
  font-size: 0.82rem;
  color: #64748b;
  line-height: 1.6;
`

export const InfoStack = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0.4rem;
  min-width: 0;
`

export const InfoBox = styled.div<{ $tone: 'green' | 'blue' | 'yellow' }>`
  padding: 0.55rem 0.7rem;
  border-radius: 12px;
  background: ${({ $tone }) =>
    $tone === 'green' ? '#ecfdf5' : $tone === 'blue' ? '#eff6ff' : '#fffbeb'};
  border: 1px solid
    ${({ $tone }) =>
      $tone === 'green' ? '#bbf7d0' : $tone === 'blue' ? '#bfdbfe' : '#fde68a'};
`

export const InfoLabel = styled.span`
  display: inline-block;
  margin-bottom: 0.2rem;
  font-size: 0.68rem;
  font-weight: 800;
  color: #1e3a6e;
`

export const InfoText = styled.p<{ $urdu?: boolean }>`
  margin: 0;
  font-size: ${({ $urdu }) => ($urdu ? '0.92rem' : '0.78rem')};
  font-weight: ${({ $urdu }) => ($urdu ? 400 : 700)};
  font-family: ${({ $urdu, theme }) => ($urdu ? urdu : theme.fonts.body)};
  color: #334155;
  line-height: ${({ $urdu }) => ($urdu ? 1.9 : 1.4)};
  direction: ${({ $urdu }) => ($urdu ? 'rtl' : 'ltr')};
`

export const AudioBar = styled.div`
  display: grid;
  grid-template-columns: auto 1fr auto auto;
  align-items: center;
  gap: 0.55rem;
  padding: 0.55rem 0.7rem;
  border-radius: 12px;
  background: #f1f5f9;
`

export const AudioPlay = styled.button`
  width: 2rem;
  height: 2rem;
  display: grid;
  place-items: center;
  border-radius: 999px;
  background: #22c55e;
  color: #fff;
  font-size: 0.8rem;
  box-shadow: 0 6px 12px rgba(34, 197, 94, 0.28);
`

export const AudioTrack = styled.div`
  height: 6px;
  border-radius: 999px;
  background: #dcfce7;
  overflow: hidden;

  span {
    display: block;
    width: 18%;
    height: 100%;
    background: #22c55e;
  }
`

export const AudioTime = styled.span`
  font-size: 0.68rem;
  font-weight: 800;
  color: #64748b;
  white-space: nowrap;
`

export const AudioSpeed = styled.button`
  padding: 0.25rem 0.5rem;
  border-radius: 999px;
  background: #ffffff;
  border: 1px solid #e2e8f0;
  color: #1e3a6e;
  font-size: 0.68rem;
  font-weight: 800;
`

export const NavRow = styled.div`
  display: grid;
  grid-template-columns: 1fr 1.2fr;
  gap: 0.5rem;
`

export const NavBtn = styled.button<{ $primary?: boolean; $disabled?: boolean }>`
  min-height: 42px;
  border-radius: 12px;
  font-family: ${({ theme }) => theme.fonts.display};
  font-size: 0.88rem;
  font-weight: 700;
  color: ${({ $primary, $disabled }) =>
    $disabled ? '#94a3b8' : $primary ? '#ffffff' : '#1e3a6e'};
  background: ${({ $primary, $disabled }) =>
    $disabled ? '#f1f5f9' : $primary ? '#22c55e' : '#ffffff'};
  border: 1px solid
    ${({ $primary, $disabled }) =>
      $disabled ? '#e2e8f0' : $primary ? '#22c55e' : '#cbd5e1'};
  box-shadow: ${({ $primary, $disabled }) =>
    $primary && !$disabled ? '0 8px 16px rgba(34, 197, 94, 0.28)' : 'none'};
  cursor: ${({ $disabled }) => ($disabled ? 'not-allowed' : 'pointer')};
`

export const Placeholder = styled.div`
  display: grid;
  place-items: center;
  min-height: 180px;
  border-radius: 14px;
  background: #f8fafc;
  border: 1px dashed #cbd5e1;
  color: #64748b;
  font-weight: 700;
  text-align: center;
  padding: 1rem;
`

export const SidebarPromo = styled.div`
  margin-top: 0.45rem;
  padding: 0.65rem 0.7rem;
  border-radius: 16px;
  background: linear-gradient(165deg, #dbeafe 0%, #fce7f3 55%, #dcfce7 100%);
  border: 1px solid #eef2f7;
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
