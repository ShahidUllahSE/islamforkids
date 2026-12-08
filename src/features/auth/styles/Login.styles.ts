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
  position: relative;
  width: 100%;
  height: 100dvh;
  overflow: hidden;
  background: #6eb6f5;
`

export const Backdrop = styled.div`
  position: absolute;
  inset: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  background: #6eb6f5;

  img {
    width: 100%;
    height: 100%;
    max-width: none;
    object-fit: contain;
    object-position: center center;
  }
`

export const SoftScrim = styled.div`
  position: absolute;
  inset: 0;
  z-index: 1;
  pointer-events: none;
  background: linear-gradient(
    90deg,
    rgba(10, 28, 70, 0.16) 0%,
    rgba(10, 28, 70, 0.04) 40%,
    transparent 65%
  );
`

export const CardWrap = styled.div`
  position: relative;
  z-index: 2;
  height: 100%;
  width: 100%;
  display: flex;
  align-items: center;
  justify-content: flex-start;
  padding: 1.25rem max(1.25rem, env(safe-area-inset-right)) 1.25rem
    max(1.25rem, env(safe-area-inset-left));

  @media (min-width: 768px) {
    padding-left: max(3rem, env(safe-area-inset-left));
  }
`

export const Card = styled.section`
  width: min(400px, 100%);
  padding: 1.45rem 1.3rem 1.35rem;
  border-radius: 26px;
  background: rgba(255, 255, 255, 0.92);
  border: 1px solid rgba(255, 255, 255, 0.98);
  box-shadow: 0 18px 42px rgba(10, 30, 70, 0.2);
  animation: ${rise} 0.4s ease;
  backdrop-filter: blur(2px);

  @media (min-width: 768px) {
    padding: 1.7rem 1.55rem 1.55rem;
  }
`

export const Brand = styled.div`
  display: flex;
  align-items: center;
  gap: 0.55rem;
  margin-bottom: 1rem;
`

export const BrandMark = styled.img`
  width: 3rem;
  height: 3rem;
  object-fit: contain;
  flex-shrink: 0;
  background: transparent;
`

export const BrandName = styled.span`
  font-family: ${({ theme }) => theme.fonts.display};
  font-size: 1.15rem;
  font-weight: 700;
  color: #1f9d4a;
`

export const Title = styled.h1`
  margin: 0 0 0.35rem;
  font-family: ${({ theme }) => theme.fonts.display};
  font-size: 1.65rem;
  font-weight: 700;
  color: #12305f;
`

export const Subtitle = styled.p`
  margin: 0 0 1.15rem;
  color: #3d4f7c;
  font-size: 0.92rem;
  font-weight: 700;
  line-height: 1.4;
`

export const Form = styled.form`
  display: flex;
  flex-direction: column;
  gap: 0.85rem;
`

export const Field = styled.label`
  display: flex;
  flex-direction: column;
  gap: 0.35rem;
  font-size: 0.85rem;
  font-weight: 800;
  color: #1a3d7a;
`

export const Input = styled.input`
  width: 100%;
  padding: 0.8rem 0.95rem;
  border-radius: 14px;
  border: 1.5px solid rgba(43, 111, 224, 0.18);
  background: #f7fbff;
  color: #12305f;
  font: inherit;
  font-size: 0.95rem;
  font-weight: 700;
  outline: none;
  transition: border-color 0.15s ease, box-shadow 0.15s ease;

  &::placeholder {
    color: #8aa0c4;
    font-weight: 600;
  }

  &:focus {
    border-color: ${({ theme }) => theme.colors.blue};
    box-shadow: 0 0 0 3px rgba(43, 111, 224, 0.15);
  }
`

export const ErrorText = styled.p`
  margin: 0;
  color: #d64545;
  font-size: 0.85rem;
  font-weight: 700;
`

export const SubmitBtn = styled.button`
  margin-top: 0.2rem;
  width: 100%;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 0.45rem;
  padding: 0.9rem 1.2rem;
  border-radius: 999px;
  background: linear-gradient(90deg, #2b6fe0 0%, #3dbe5a 100%);
  color: #fff;
  font-size: 1rem;
  font-weight: 800;
  box-shadow: 0 12px 26px rgba(43, 111, 224, 0.3);
  transition: transform 0.15s ease, opacity 0.15s ease;

  &:hover:not(:disabled) {
    opacity: 0.96;
    transform: translateY(-1px);
  }

  &:disabled {
    opacity: 0.7;
    cursor: wait;
  }

  svg {
    width: 1.05rem;
    height: 1.05rem;
  }
`

export const Hint = styled.p`
  margin: 0.9rem 0 0;
  text-align: center;
  color: #6b7ea8;
  font-size: 0.78rem;
  font-weight: 700;
`
