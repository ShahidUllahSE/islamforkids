import styled, { keyframes } from 'styled-components'

const fadeIn = keyframes`
  from {
    opacity: 0;
  }
  to {
    opacity: 1;
  }
`

export const WelcomeRoot = styled.main`
  position: relative;
  width: 100%;
  height: 100dvh;
  overflow: hidden;
  user-select: none;
  background: #6eb6f5;
`

export const ArtworkLayer = styled.div`
  position: absolute;
  inset: 0;
  z-index: 0;
`

export const ArtworkSlide = styled.div<{ $active: boolean }>`
  position: absolute;
  inset: 0;
  opacity: ${({ $active }) => ($active ? 1 : 0)};
  transition: opacity 0.35s ease;
  pointer-events: none;
  animation: ${fadeIn} 0.35s ease;

  img {
    display: block;
    width: 100%;
    height: 100%;
    max-width: none;
    object-fit: cover;
    object-position: left center;
  }
`

export const BottomScrim = styled.div`
  position: absolute;
  left: 0;
  right: 0;
  bottom: 0;
  height: min(32%, 210px);
  z-index: 1;
  pointer-events: none;
  background: linear-gradient(
    to top,
    rgba(10, 28, 74, 0.45) 0%,
    rgba(10, 28, 74, 0.15) 50%,
    transparent 100%
  );
`

export const TopBar = styled.header`
  position: absolute;
  top: 0;
  right: 0;
  z-index: ${({ theme }) => theme.zIndex.controls};
  padding:
    max(1rem, env(safe-area-inset-top))
    max(1.25rem, env(safe-area-inset-right))
    0
    0;
`

export const SkipButton = styled.button`
  padding: 0.5rem 1.15rem;
  border-radius: ${({ theme }) => theme.radii.pill};
  background: rgba(255, 255, 255, 0.92);
  border: 1px solid rgba(255, 255, 255, 0.98);
  color: #1a2b6d;
  font-size: 0.85rem;
  font-weight: 800;
  backdrop-filter: blur(10px);
  box-shadow: 0 8px 22px rgba(15, 27, 77, 0.14);
  transition: transform 0.15s ease, background 0.15s ease;

  &:hover {
    background: #ffffff;
    transform: translateY(-1px);
  }

  &:active {
    transform: scale(0.98);
  }
`

export const Footer = styled.footer`
  position: absolute;
  left: 0;
  right: 0;
  bottom: 0;
  z-index: ${({ theme }) => theme.zIndex.controls};
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 0.85rem;
  padding:
    0
    max(1.25rem, env(safe-area-inset-right))
    max(1.35rem, env(safe-area-inset-bottom))
    max(1.25rem, env(safe-area-inset-left));

  @media (min-width: 768px) {
    gap: 1rem;
    padding-bottom: max(1.75rem, env(safe-area-inset-bottom));
  }
`

export const Dots = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 0.45rem;
`

export const Dot = styled.button<{ $active: boolean }>`
  height: 0.45rem;
  width: ${({ $active }) => ($active ? '1.6rem' : '0.45rem')};
  border-radius: ${({ theme }) => theme.radii.pill};
  background: ${({ $active }) =>
    $active ? 'linear-gradient(90deg, #2b6fe0, #3dbe5a)' : 'rgba(255, 255, 255, 0.7)'};
  transition: width 0.25s ease, background 0.25s ease;
  box-shadow: 0 2px 8px rgba(15, 27, 77, 0.18);
`

export const NextButton = styled.button`
  width: min(100%, 640px);
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 0.55rem;
  padding: 0.95rem 1.4rem;
  border-radius: ${({ theme }) => theme.radii.pill};
  background: linear-gradient(90deg, #2b6fe0 0%, #3dbe5a 100%);
  color: #ffffff;
  font-size: 1.05rem;
  font-weight: 800;
  box-shadow: 0 12px 28px rgba(43, 111, 224, 0.35);
  transition: transform 0.15s ease, opacity 0.15s ease;

  &:hover {
    opacity: 0.96;
  }

  &:active {
    transform: scale(0.985);
  }

  &:disabled {
    opacity: 0.75;
    cursor: wait;
  }

  svg {
    width: 1.2rem;
    height: 1.2rem;
  }

  @media (min-width: 768px) {
    padding: 1.05rem 1.6rem;
    font-size: 1.15rem;
  }
`

export const LoadingOverlay = styled.div`
  position: fixed;
  inset: 0;
  z-index: 200;
  display: grid;
  place-items: center;
  background: rgba(15, 27, 77, 0.55);
  backdrop-filter: blur(4px);
`

export const LoadingCard = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 0.75rem;
  color: #ffffff;
  font-weight: 700;
`

const spin = keyframes`
  to {
    transform: rotate(360deg);
  }
`

export const Spinner = styled.div`
  width: 2.25rem;
  height: 2.25rem;
  border-radius: 50%;
  border: 3px solid rgba(255, 255, 255, 0.35);
  border-top-color: #ffffff;
  animation: ${spin} 0.8s linear infinite;
`
