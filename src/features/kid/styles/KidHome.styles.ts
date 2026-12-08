import styled, { keyframes } from 'styled-components'

const rise = keyframes`
  from {
    opacity: 0;
    transform: translateY(10px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
`

const float = keyframes`
  0%, 100% { transform: translateY(0); }
  50% { transform: translateY(-4px); }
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
    radial-gradient(circle at 12% 0%, rgba(125, 211, 252, 0.35), transparent 34%),
    radial-gradient(circle at 88% 8%, rgba(134, 239, 172, 0.28), transparent 30%),
    #f7f9fc;
`

export const Hero = styled.section`
  position: relative;
  overflow: hidden;
  min-height: 200px;
  border-radius: 24px;
  background: #7dd3fc;
  box-shadow: 0 12px 28px rgba(15, 23, 42, 0.1);
  animation: ${rise} 0.45s ease both;

  @media (max-width: 900px) {
    min-height: 170px;
  }
`

export const HeroImage = styled.img`
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: 72% center;
`

export const HeroScrim = styled.div`
  position: absolute;
  inset: 0;
  background: linear-gradient(
    105deg,
    rgba(15, 35, 80, 0.55) 0%,
    rgba(15, 35, 80, 0.28) 42%,
    rgba(15, 35, 80, 0.05) 70%,
    transparent 100%
  );
`

export const HeroCopy = styled.div`
  position: relative;
  z-index: 1;
  max-width: 420px;
  padding: 1.35rem 1.4rem;
  color: #ffffff;
`

export const HeroEyebrow = styled.p`
  margin: 0 0 0.35rem;
  font-size: 0.78rem;
  font-weight: 800;
  letter-spacing: 0.04em;
  text-transform: uppercase;
  color: #bbf7d0;
`

export const HeroTitle = styled.h1`
  margin: 0;
  font-family: ${({ theme }) => theme.fonts.display};
  font-size: clamp(1.55rem, 2.8vw, 2.15rem);
  font-weight: 700;
  line-height: 1.15;
  text-shadow: 0 2px 12px rgba(15, 23, 42, 0.25);
`

export const HeroText = styled.p`
  margin: 0.45rem 0 0;
  font-size: 0.9rem;
  font-weight: 700;
  line-height: 1.4;
  color: rgba(255, 255, 255, 0.92);
  max-width: 32ch;
`

export const HeroActions = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
  margin-top: 0.9rem;
`

export const PrimaryBtn = styled.button`
  display: inline-flex;
  align-items: center;
  gap: 0.35rem;
  min-height: 40px;
  padding: 0 1rem;
  border-radius: 999px;
  background: #22c55e;
  color: #ffffff;
  font-family: ${({ theme }) => theme.fonts.display};
  font-size: 0.88rem;
  font-weight: 700;
  box-shadow: 0 8px 18px rgba(34, 197, 94, 0.35);
`

export const GhostBtn = styled.button`
  display: inline-flex;
  align-items: center;
  gap: 0.35rem;
  min-height: 40px;
  padding: 0 1rem;
  border-radius: 999px;
  background: rgba(255, 255, 255, 0.92);
  color: #1e3a6e;
  font-family: ${({ theme }) => theme.fonts.display};
  font-size: 0.88rem;
  font-weight: 700;
`

export const Section = styled.section`
  animation: ${rise} 0.5s ease both;
  animation-delay: 0.06s;
`

export const SectionHead = styled.div`
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  gap: 0.75rem;
  margin-bottom: 0.55rem;
  padding: 0 0.15rem;
`

export const SectionTitle = styled.h2`
  margin: 0;
  font-family: ${({ theme }) => theme.fonts.display};
  font-size: 1.1rem;
  color: #1e3a6e;
`

export const SectionHint = styled.p`
  margin: 0;
  font-size: 0.75rem;
  font-weight: 700;
  color: #94a3b8;
`

export const ContinueGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 0.65rem;

  @media (max-width: 720px) {
    grid-template-columns: 1fr;
  }
`

export const ContinueCard = styled.button<{ $tone: 'green' | 'violet' }>`
  display: grid;
  grid-template-columns: auto 1fr auto;
  align-items: center;
  gap: 0.7rem;
  width: 100%;
  padding: 0.85rem 0.95rem;
  border-radius: 18px;
  text-align: left;
  background: ${({ $tone }) =>
    $tone === 'green'
      ? 'linear-gradient(135deg, #ecfdf5 0%, #ffffff 55%)'
      : 'linear-gradient(135deg, #f5f3ff 0%, #ffffff 55%)'};
  border: 1px solid ${({ $tone }) => ($tone === 'green' ? '#bbf7d0' : '#ddd6fe')};
  box-shadow: 0 6px 16px rgba(15, 23, 42, 0.05);
  transition: transform 0.18s ease, box-shadow 0.18s ease;

  &:hover {
    transform: translateY(-2px);
    box-shadow: 0 10px 22px rgba(15, 23, 42, 0.08);
  }
`

export const ContinueIcon = styled.span<{ $tone: 'green' | 'violet' }>`
  width: 2.6rem;
  height: 2.6rem;
  display: grid;
  place-items: center;
  border-radius: 14px;
  font-size: 1.25rem;
  background: ${({ $tone }) => ($tone === 'green' ? '#dcfce7' : '#ede9fe')};
  animation: ${float} 3.2s ease-in-out infinite;
`

export const ContinueMeta = styled.span`
  display: flex;
  flex-direction: column;
  gap: 0.15rem;
  min-width: 0;
`

export const ContinueLabel = styled.span`
  font-size: 0.7rem;
  font-weight: 800;
  color: #94a3b8;
  text-transform: uppercase;
  letter-spacing: 0.03em;
`

export const ContinueTitle = styled.span`
  font-family: ${({ theme }) => theme.fonts.display};
  font-size: 1rem;
  font-weight: 700;
  color: #0f172a;
`

export const ContinueSub = styled.span`
  font-size: 0.78rem;
  font-weight: 700;
  color: #64748b;
`

export const ContinueArrow = styled.span`
  color: #94a3b8;
  font-size: 1.2rem;
  font-weight: 700;
`

export const StatsRow = styled.div`
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 0.55rem;
  animation: ${rise} 0.55s ease both;
  animation-delay: 0.1s;

  @media (max-width: 720px) {
    grid-template-columns: 1fr;
  }
`

export const StatCard = styled.div<{ $accent: string }>`
  display: flex;
  align-items: center;
  gap: 0.65rem;
  padding: 0.75rem 0.85rem;
  border-radius: 16px;
  background: #ffffff;
  border: 1px solid #e6edf5;
  box-shadow: 0 4px 12px rgba(15, 23, 42, 0.04);

  &::before {
    content: '';
    width: 0.35rem;
    align-self: stretch;
    border-radius: 999px;
    background: ${({ $accent }) => $accent};
  }
`

export const StatIcon = styled.span`
  font-size: 1.2rem;
`

export const StatMeta = styled.span`
  display: flex;
  flex-direction: column;
  gap: 0.05rem;
`

export const StatValue = styled.span`
  font-family: ${({ theme }) => theme.fonts.display};
  font-size: 1.05rem;
  font-weight: 700;
  color: #1e3a6e;
`

export const StatLabel = styled.span`
  font-size: 0.72rem;
  font-weight: 700;
  color: #94a3b8;
`

export const CategoryGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 0.65rem;
  animation: ${rise} 0.6s ease both;
  animation-delay: 0.14s;

  @media (max-width: 980px) {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }

  @media (max-width: 560px) {
    grid-template-columns: 1fr;
  }
`

export const CategoryCard = styled.button`
  position: relative;
  overflow: hidden;
  display: flex;
  flex-direction: column;
  min-height: 150px;
  border-radius: 20px;
  text-align: left;
  background: #ffffff;
  border: 1px solid #e6edf5;
  box-shadow: 0 8px 18px rgba(15, 23, 42, 0.06);
  transition: transform 0.18s ease, box-shadow 0.18s ease;

  &:hover {
    transform: translateY(-3px);
    box-shadow: 0 14px 26px rgba(15, 23, 42, 0.1);
  }

  &:hover img {
    transform: scale(1.04);
  }
`

export const CategoryImage = styled.img`
  width: 100%;
  height: 96px;
  object-fit: cover;
  object-position: center 30%;
  transition: transform 0.35s ease;
`

export const CategoryBody = styled.span`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 0.5rem;
  padding: 0.7rem 0.8rem 0.8rem;
`

export const CategoryTitle = styled.span`
  font-family: ${({ theme }) => theme.fonts.display};
  font-size: 0.92rem;
  font-weight: 700;
  color: #1e3a6e;
`

export const CategoryTag = styled.span<{ $ready?: boolean }>`
  padding: 0.18rem 0.5rem;
  border-radius: 999px;
  font-size: 0.64rem;
  font-weight: 800;
  color: ${({ $ready }) => ($ready ? '#166534' : '#64748b')};
  background: ${({ $ready }) => ($ready ? '#dcfce7' : '#f1f5f9')};
`

export const TipBanner = styled.aside`
  display: grid;
  grid-template-columns: auto 1fr;
  gap: 0.7rem;
  align-items: center;
  padding: 0.85rem 1rem;
  border-radius: 18px;
  background: linear-gradient(120deg, #fff7ed 0%, #ffedd5 45%, #dbeafe 100%);
  border: 1px solid #fed7aa;
  animation: ${rise} 0.65s ease both;
  animation-delay: 0.18s;
`

export const TipIcon = styled.span`
  width: 2.5rem;
  height: 2.5rem;
  display: grid;
  place-items: center;
  border-radius: 14px;
  background: #ffffff;
  font-size: 1.2rem;
  box-shadow: 0 4px 10px rgba(15, 23, 42, 0.06);
`

export const TipCopy = styled.div`
  min-width: 0;
`

export const TipTitle = styled.p`
  margin: 0;
  font-family: ${({ theme }) => theme.fonts.display};
  font-size: 0.95rem;
  font-weight: 700;
  color: #9a3412;
`

export const TipText = styled.p`
  margin: 0.15rem 0 0;
  font-size: 0.78rem;
  font-weight: 700;
  color: #78716c;
  line-height: 1.35;
`
