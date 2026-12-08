import styled, { keyframes } from 'styled-components'
import parentHero from '@/assets/images/cat-duas.png'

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

export const Page = styled.main`
  min-height: 100dvh;
  width: 100%;
  overflow-x: hidden;
  background: linear-gradient(180deg, #eef4ff 0%, #e4efff 50%, #dce9ff 100%);
`

export const NavBar = styled.header`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1rem;
  padding: 0.75rem max(1rem, env(safe-area-inset-right)) 0.75rem
    max(1rem, env(safe-area-inset-left));
  background: rgba(255, 255, 255, 0.94);
  border-bottom: 1px solid rgba(255, 255, 255, 0.95);
  box-shadow: 0 6px 18px rgba(26, 43, 109, 0.08);
`

export const Brand = styled.div`
  display: flex;
  align-items: center;
  gap: 0.5rem;
  font-family: ${({ theme }) => theme.fonts.display};
  font-weight: 700;
  color: #1a3d7a;
`

export const BrandMark = styled.img`
  width: 2.6rem;
  height: 2.6rem;
  object-fit: contain;
  flex-shrink: 0;
  background: transparent;
`

export const SwitchBtn = styled.button`
  padding: 0.55rem 1rem;
  border-radius: 999px;
  background: rgba(43, 111, 224, 0.1);
  color: #1a3d7a;
  font-size: 0.85rem;
  font-weight: 800;
`

export const Hero = styled.section`
  width: 100%;
  min-height: clamp(220px, 34vw, 320px);
  display: flex;
  align-items: flex-end;
  padding: 1.5rem max(1.25rem, env(safe-area-inset-left)) 1.75rem;
  background:
    linear-gradient(105deg, rgba(12, 36, 82, 0.55) 0%, rgba(12, 36, 82, 0.2) 50%, transparent 75%),
    url(${parentHero}) center 40% / cover no-repeat;
  animation: ${rise} 0.4s ease;
`

export const HeroCopy = styled.div`
  max-width: 34rem;
  color: #fff;
`

export const HeroTitle = styled.h1`
  margin: 0 0 0.4rem;
  font-family: ${({ theme }) => theme.fonts.display};
  font-size: clamp(1.7rem, 3.5vw, 2.4rem);
  font-weight: 700;
`

export const HeroText = styled.p`
  margin: 0;
  font-size: 1rem;
  font-weight: 700;
  line-height: 1.4;
  color: rgba(255, 255, 255, 0.92);
`

export const Panel = styled.section`
  padding: 1.25rem max(1rem, env(safe-area-inset-right)) 1.75rem
    max(1rem, env(safe-area-inset-left));
`

export const Grid = styled.div`
  display: grid;
  gap: 0.9rem;

  @media (min-width: 800px) {
    grid-template-columns: repeat(3, minmax(0, 1fr));
  }
`

export const Card = styled.article`
  padding: 1.15rem 1.2rem;
  border-radius: 22px;
  background: rgba(255, 255, 255, 0.92);
  border: 1px solid rgba(255, 255, 255, 0.98);
  box-shadow: 0 10px 26px rgba(26, 43, 109, 0.1);
`

export const CardTitle = styled.h2`
  margin: 0 0 0.4rem;
  font-family: ${({ theme }) => theme.fonts.display};
  font-size: 1.2rem;
  color: #12305f;
`

export const CardText = styled.p`
  margin: 0;
  color: #3d4f7c;
  font-size: 0.92rem;
  font-weight: 600;
  line-height: 1.45;
`
