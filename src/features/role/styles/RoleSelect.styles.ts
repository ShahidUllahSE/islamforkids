import styled, { keyframes } from 'styled-components'

const rise = keyframes`
  from {
    opacity: 0;
    transform: translateY(12px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
`

export const Page = styled.main`
  min-height: 100dvh;
  width: 100%;
  display: grid;
  place-items: center;
  padding: 1.5rem 1rem;
  background:
    radial-gradient(circle at top right, rgba(126, 200, 255, 0.55), transparent 40%),
    radial-gradient(circle at bottom left, rgba(125, 255, 154, 0.28), transparent 35%),
    linear-gradient(180deg, #e8f5ff 0%, #d7efff 50%, #cfe9ff 100%);
`

export const Shell = styled.section`
  width: min(980px, 100%);
  animation: ${rise} 0.4s ease;
`

export const Header = styled.header`
  text-align: center;
  margin-bottom: 1.5rem;
`

export const Eyebrow = styled.p`
  margin: 0 0 0.45rem;
  color: #2b6fe0;
  font-size: 0.85rem;
  font-weight: 800;
  letter-spacing: 0.08em;
  text-transform: uppercase;
`

export const Title = styled.h1`
  margin: 0 0 0.5rem;
  font-family: ${({ theme }) => theme.fonts.display};
  font-size: clamp(1.8rem, 4vw, 2.6rem);
  font-weight: 700;
  color: #12305f;
`

export const Subtitle = styled.p`
  margin: 0 auto;
  max-width: 34rem;
  color: #3d4f7c;
  font-size: 1rem;
  font-weight: 700;
  line-height: 1.45;
`

export const Grid = styled.div`
  display: grid;
  gap: 1rem;

  @media (min-width: 780px) {
    grid-template-columns: 1fr 1fr;
    gap: 1.25rem;
  }
`

export const RoleCard = styled.button`
  display: flex;
  flex-direction: column;
  text-align: left;
  overflow: hidden;
  border-radius: 28px;
  background: rgba(255, 255, 255, 0.86);
  border: 1px solid rgba(255, 255, 255, 0.95);
  box-shadow: 0 14px 34px rgba(26, 43, 109, 0.12);
  transition: transform 0.18s ease, box-shadow 0.18s ease;

  &:hover {
    transform: translateY(-4px);
    box-shadow: 0 18px 40px rgba(26, 43, 109, 0.18);
  }
`

export const RoleImage = styled.img`
  width: 100%;
  aspect-ratio: 16 / 10;
  object-fit: cover;
  object-position: center;
`

export const RoleBody = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0.45rem;
  padding: 1.15rem 1.2rem 1.25rem;
`

export const RoleBadge = styled.span<{ $tone: 'kid' | 'parent' }>`
  width: fit-content;
  padding: 0.28rem 0.7rem;
  border-radius: 999px;
  font-size: 0.72rem;
  font-weight: 800;
  letter-spacing: 0.02em;
  color: ${({ $tone }) => ($tone === 'kid' ? '#146c35' : '#1a3d7a')};
  background: ${({ $tone }) =>
    $tone === 'kid' ? 'rgba(61, 190, 90, 0.16)' : 'rgba(43, 111, 224, 0.14)'};
`

export const RoleTitle = styled.h2`
  margin: 0;
  font-family: ${({ theme }) => theme.fonts.display};
  font-size: 1.45rem;
  font-weight: 700;
  color: #12305f;
`

export const RoleDescription = styled.p`
  margin: 0;
  color: #3d4f7c;
  font-size: 0.95rem;
  font-weight: 600;
  line-height: 1.45;
`

export const RoleCta = styled.span<{ $tone: 'kid' | 'parent' }>`
  margin-top: 0.55rem;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 0.4rem;
  width: fit-content;
  padding: 0.7rem 1.1rem;
  border-radius: 999px;
  color: #fff;
  font-size: 0.9rem;
  font-weight: 800;
  background: ${({ $tone }) =>
    $tone === 'kid'
      ? 'linear-gradient(90deg, #2b6fe0 0%, #3dbe5a 100%)'
      : 'linear-gradient(90deg, #1a3d7a 0%, #2b6fe0 100%)'};
  box-shadow: 0 10px 22px rgba(43, 111, 224, 0.28);

  svg {
    width: 1rem;
    height: 1rem;
  }
`
