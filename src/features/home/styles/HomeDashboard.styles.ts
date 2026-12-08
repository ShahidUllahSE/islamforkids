import styled, { keyframes } from 'styled-components'
import homeHero from '@/assets/images/home-hero.png'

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
  height: 100dvh;
  width: 100%;
  overflow: hidden;
  background: linear-gradient(180deg, #e8f5ff 0%, #d7efff 45%, #cfe9ff 100%);
  color: ${({ theme }) => theme.colors.navy};
`

export const Shell = styled.div`
  width: 100%;
  height: 100%;
  display: flex;
  flex-direction: column;
  min-height: 0;
`

export const NavBar = styled.header`
  flex: 0 0 auto;
  z-index: 30;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1rem;
  width: 100%;
  padding: 0.65rem max(1rem, env(safe-area-inset-right)) 0.65rem
    max(1rem, env(safe-area-inset-left));
  background: rgba(255, 255, 255, 0.94);
  border-bottom: 1px solid rgba(255, 255, 255, 0.95);
  box-shadow: 0 6px 18px rgba(26, 43, 109, 0.08);
  backdrop-filter: blur(12px);

  @media (min-width: 900px) {
    padding-left: max(1.75rem, env(safe-area-inset-left));
    padding-right: max(1.75rem, env(safe-area-inset-right));
  }
`

export const Brand = styled.div`
  display: flex;
  align-items: center;
  gap: 0.5rem;
  flex-shrink: 0;
`

export const BrandMark = styled.img`
  width: 2.6rem;
  height: 2.6rem;
  object-fit: contain;
  flex-shrink: 0;
  background: transparent;
`

export const BrandName = styled.span`
  font-family: ${({ theme }) => theme.fonts.display};
  font-size: 1.05rem;
  font-weight: 700;
  color: #1f9d4a;
  letter-spacing: -0.02em;
  white-space: nowrap;
`

export const NavLinks = styled.nav`
  display: none;
  align-items: center;
  gap: 1.25rem;

  @media (min-width: 900px) {
    display: flex;
  }

  a {
    font-size: 0.9rem;
    font-weight: 800;
    color: #243868;
    transition: color 0.15s ease;

    &:hover {
      color: ${({ theme }) => theme.colors.blue};
    }
  }
`

export const NavCta = styled.button`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  padding: 0.55rem 1.05rem;
  border-radius: ${({ theme }) => theme.radii.pill};
  background: ${({ theme }) => theme.colors.blue};
  color: #fff;
  font-size: 0.85rem;
  font-weight: 800;
  box-shadow: 0 8px 18px rgba(43, 111, 224, 0.28);
  transition: transform 0.15s ease, opacity 0.15s ease;

  &:hover {
    opacity: 0.95;
    transform: translateY(-1px);
  }
`

export const SwitchRoleBtn = styled.button`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  padding: 0.55rem 1.05rem;
  border-radius: ${({ theme }) => theme.radii.pill};
  background: rgba(43, 111, 224, 0.1);
  color: #1a3d7a;
  font-size: 0.85rem;
  font-weight: 800;
`

export const NavActions = styled.div`
  display: flex;
  align-items: center;
  gap: 0.5rem;
  flex-shrink: 0;
`

export const Hero = styled.section`
  position: relative;
  flex: 1 1 auto;
  min-height: 0;
  width: 100%;
  overflow: hidden;
  background:
    linear-gradient(105deg, rgba(12, 36, 82, 0.22) 0%, rgba(12, 36, 82, 0.05) 38%, transparent 62%),
    url(${homeHero}) center 35% / cover no-repeat;
  animation: ${rise} 0.4s ease;
`

export const HeroContent = styled.div`
  position: relative;
  z-index: 1;
  height: 100%;
  display: flex;
  flex-direction: column;
  justify-content: center;
  width: min(100%, 38rem);
  padding: 1.25rem max(1.1rem, env(safe-area-inset-left));

  @media (min-width: 768px) {
    padding: 1.5rem max(2.25rem, env(safe-area-inset-left));
  }
`

export const HeroCopy = styled.div`
  width: fit-content;
  max-width: 100%;
  padding: 1rem 1.15rem 1.15rem;
  border-radius: 22px;
  background: linear-gradient(
    135deg,
    rgba(255, 255, 255, 0.18) 0%,
    rgba(255, 255, 255, 0.06) 100%
  );
  border: 1px solid rgba(255, 255, 255, 0.28);
  box-shadow: 0 8px 22px rgba(10, 30, 70, 0.08);
  backdrop-filter: blur(2px);

  @media (min-width: 768px) {
    padding: 1.2rem 1.4rem 1.35rem;
    border-radius: 26px;
  }
`

export const HeroTitle = styled.h1`
  margin: 0 0 0.35rem;
  font-family: ${({ theme }) => theme.fonts.display};
  font-size: clamp(1.9rem, 4.2vw, 3rem);
  font-weight: 700;
  line-height: 1.05;
  letter-spacing: -0.02em;
  color: #ffffff;
  text-shadow: 0 3px 16px rgba(10, 30, 70, 0.35);
`

export const TitleKids = styled.span`
  background: linear-gradient(90deg, #ffd84d 0%, #7dff9a 35%, #7ec8ff 68%, #ff8ec8 100%);
  -webkit-background-clip: text;
  background-clip: text;
  color: transparent;
  -webkit-text-stroke: 0.5px rgba(255, 255, 255, 0.35);
  filter: drop-shadow(0 2px 8px rgba(10, 30, 70, 0.25));
`

export const HeroSubtitle = styled.p`
  margin: 0 0 0.65rem;
  color: #12305f;
  font-size: clamp(0.95rem, 1.7vw, 1.15rem);
  font-weight: 800;
  line-height: 1.25;
  text-shadow: 0 1px 8px rgba(255, 255, 255, 0.55);
`

export const TopicRow = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 0.4rem;
  margin: 0 0 0.75rem;
`

export const TopicChip = styled.span`
  display: inline-flex;
  align-items: center;
  padding: 0.28rem 0.7rem;
  border-radius: 999px;
  background: rgba(255, 255, 255, 0.78);
  border: 1px solid rgba(255, 255, 255, 0.95);
  color: #1a3d7a;
  font-size: 0.72rem;
  font-weight: 800;
  letter-spacing: 0.01em;
  box-shadow: 0 4px 12px rgba(15, 27, 77, 0.08);

  @media (min-width: 768px) {
    font-size: 0.78rem;
  }
`

export const HeroGreeting = styled.p`
  margin: 0 0 0.95rem;
  font-family: ${({ theme }) => theme.fonts.display};
  font-size: clamp(1.35rem, 2.8vw, 1.9rem);
  font-weight: 700;
  line-height: 1.15;
  color: #0f2b63;
  text-shadow: 0 1px 8px rgba(255, 255, 255, 0.55);

  span {
    color: #2b6fe0;
  }
`

export const HeroActions = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 0.65rem;
`

export const PrimaryBtn = styled.a`
  display: inline-flex;
  align-items: center;
  gap: 0.4rem;
  padding: 0.7rem 1.15rem;
  border-radius: ${({ theme }) => theme.radii.pill};
  background: linear-gradient(90deg, #2b6fe0 0%, #3a8ef0 100%);
  color: #fff;
  font-size: 0.92rem;
  font-weight: 800;
  box-shadow: 0 10px 22px rgba(43, 111, 224, 0.32);
  transition: transform 0.15s ease, opacity 0.15s ease;

  &:hover {
    opacity: 0.95;
    transform: translateY(-1px);
  }

  svg {
    width: 1rem;
    height: 1rem;
  }
`

export const SecondaryBtn = styled.a`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  padding: 0.7rem 1.15rem;
  border-radius: ${({ theme }) => theme.radii.pill};
  background: rgba(255, 255, 255, 0.94);
  border: 1px solid rgba(255, 255, 255, 0.98);
  color: #1a2b6d;
  font-size: 0.92rem;
  font-weight: 800;
  box-shadow: 0 8px 18px rgba(15, 27, 77, 0.12);
  transition: transform 0.15s ease, background 0.15s ease;

  &:hover {
    background: #fff;
    transform: translateY(-1px);
  }
`

export const CategoriesPanel = styled.section`
  flex: 0 0 auto;
  width: 100%;
  padding:
    0.75rem
    max(0.85rem, env(safe-area-inset-right))
    max(0.9rem, env(safe-area-inset-bottom))
    max(0.85rem, env(safe-area-inset-left));
  background: rgba(176, 220, 255, 0.72);
  border-top: 1px solid rgba(255, 255, 255, 0.5);
  animation: ${rise} 0.45s ease 0.05s both;

  @media (min-width: 768px) {
    padding:
      0.9rem
      max(1.5rem, env(safe-area-inset-right))
      max(1rem, env(safe-area-inset-bottom))
      max(1.5rem, env(safe-area-inset-left));
  }
`

export const CategoryGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 0.65rem;
  width: 100%;

  @media (min-width: 700px) {
    grid-template-columns: repeat(6, minmax(0, 1fr));
    gap: 0.85rem;
  }
`

export const CategoryCard = styled.button`
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 0.35rem;
  padding: 0;
  background: transparent;
  text-align: center;
  transition: transform 0.18s ease;

  &:hover {
    transform: translateY(-3px);
  }

  &:hover img {
    box-shadow: 0 12px 24px rgba(26, 43, 109, 0.2);
  }
`

export const CategoryImage = styled.img`
  width: 100%;
  aspect-ratio: 16 / 10;
  object-fit: cover;
  object-position: center;
  border-radius: 14px;
  background: #fff;
  box-shadow: 0 6px 16px rgba(26, 43, 109, 0.12);
  transition: box-shadow 0.18s ease;

  @media (min-width: 768px) {
    border-radius: 16px;
  }
`

export const CategoryLabel = styled.span`
  font-size: 0.72rem;
  font-weight: 800;
  color: #1d356c;
  line-height: 1.2;

  @media (min-width: 768px) {
    font-size: 0.82rem;
  }
`
