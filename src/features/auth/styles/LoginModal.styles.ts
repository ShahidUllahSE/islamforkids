import styled, { keyframes } from 'styled-components'

const fadeIn = keyframes`
  from {
    opacity: 0;
  }
  to {
    opacity: 1;
  }
`

const rise = keyframes`
  from {
    opacity: 0;
    transform: translateY(12px) scale(0.98);
  }
  to {
    opacity: 1;
    transform: translateY(0) scale(1);
  }
`

export const Overlay = styled.div`
  position: fixed;
  inset: 0;
  z-index: 100;
  display: grid;
  place-items: center;
  padding: 1rem;
  background: rgba(10, 28, 70, 0.45);
  backdrop-filter: blur(3px);
  animation: ${fadeIn} 0.2s ease;
`

export const ModalCard = styled.section`
  position: relative;
  width: min(400px, 100%);
  padding: 1.5rem 1.35rem 1.35rem;
  border-radius: 26px;
  background: rgba(255, 255, 255, 0.96);
  border: 1px solid rgba(255, 255, 255, 0.98);
  box-shadow: 0 22px 48px rgba(10, 30, 70, 0.28);
  animation: ${rise} 0.25s ease;
`

export const CloseBtn = styled.button`
  position: absolute;
  top: 0.85rem;
  right: 0.85rem;
  width: 2rem;
  height: 2rem;
  display: grid;
  place-items: center;
  border-radius: 999px;
  background: rgba(43, 111, 224, 0.1);
  color: #1a3d7a;
  font-size: 1.1rem;
  font-weight: 800;
  line-height: 1;
`

export const Brand = styled.div`
  display: flex;
  align-items: center;
  gap: 0.55rem;
  margin-bottom: 1rem;
  padding-right: 2rem;
`

export const BrandMark = styled.img`
  width: 2.75rem;
  height: 2.75rem;
  object-fit: contain;
  flex-shrink: 0;
  background: transparent;
`

export const BrandName = styled.span`
  font-family: ${({ theme }) => theme.fonts.display};
  font-size: 1.1rem;
  font-weight: 700;
  color: #1f9d4a;
`

export const Title = styled.h2`
  margin: 0 0 0.3rem;
  font-family: ${({ theme }) => theme.fonts.display};
  font-size: 1.55rem;
  font-weight: 700;
  color: #12305f;
`

export const Subtitle = styled.p`
  margin: 0 0 1.1rem;
  color: #3d4f7c;
  font-size: 0.9rem;
  font-weight: 700;
  line-height: 1.4;
`

export const Form = styled.form`
  display: flex;
  flex-direction: column;
  gap: 0.8rem;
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
  margin-top: 0.15rem;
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

  &:disabled {
    opacity: 0.7;
    cursor: wait;
  }

  svg {
    width: 1.05rem;
    height: 1.05rem;
  }
`
