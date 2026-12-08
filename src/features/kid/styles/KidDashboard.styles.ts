import styled from 'styled-components'

export const Page = styled.main`
  display: grid;
  grid-template-columns: 252px minmax(0, 1fr);
  width: 100%;
  height: 100dvh;
  overflow: hidden;
  background: #e8eef5;

  @media (max-width: 1024px) {
    grid-template-columns: 1fr;
  }
`

export const Sidebar = styled.aside`
  position: relative;
  display: flex;
  flex-direction: column;
  gap: 0.2rem;
  min-height: 0;
  padding: 1.15rem 0.9rem 0.9rem;
  background:
    radial-gradient(circle at 0% 0%, rgba(125, 211, 252, 0.22), transparent 42%),
    radial-gradient(circle at 100% 100%, rgba(167, 243, 208, 0.2), transparent 40%),
    linear-gradient(180deg, #ffffff 0%, #f8fbff 100%);
  border-right: 1px solid rgba(226, 232, 240, 0.9);
  box-shadow: 4px 0 24px rgba(15, 23, 42, 0.03);

  &::before {
    content: '';
    position: absolute;
    inset: 0.65rem;
    border-radius: 24px;
    border: 1px solid rgba(226, 232, 240, 0.65);
    pointer-events: none;
  }

  @media (max-width: 1024px) {
    display: none;
  }
`

export const Brand = styled.div`
  position: relative;
  z-index: 1;
  display: flex;
  align-items: center;
  gap: 0.55rem;
  padding: 0.2rem 0.35rem 0.85rem;
`

export const BrandMark = styled.img`
  width: 3.25rem;
  height: 3.25rem;
  object-fit: contain;
  flex-shrink: 0;
  background: transparent;
`

export const BrandName = styled.span`
  font-family: ${({ theme }) => theme.fonts.display};
  font-size: 1.02rem;
  font-weight: 700;
  color: #1e3a6e;
  letter-spacing: -0.02em;
  line-height: 1.15;
`

export const NavList = styled.nav`
  position: relative;
  z-index: 1;
  display: flex;
  flex-direction: column;
  gap: 0.28rem;
  flex: 1;
  min-height: 0;
  overflow: auto;
  padding: 0 0.15rem;
`

export const NavItem = styled.button<{ $active?: boolean }>`
  display: flex;
  align-items: center;
  gap: 0.7rem;
  width: 100%;
  padding: 0.62rem 0.75rem;
  border-radius: 18px;
  text-align: left;
  font-family: ${({ theme }) => theme.fonts.display};
  font-size: 0.94rem;
  font-weight: 700;
  color: ${({ $active }) => ($active ? '#ffffff' : '#1e3a6e')};
  background: ${({ $active }) =>
    $active
      ? 'linear-gradient(135deg, #34d399 0%, #22c55e 55%, #16a34a 100%)'
      : 'transparent'};
  border: 1px solid ${({ $active }) => ($active ? 'rgba(21, 128, 61, 0.35)' : 'transparent')};
  box-shadow: ${({ $active }) =>
    $active
      ? '0 10px 20px rgba(34, 197, 94, 0.28), inset 0 1px 0 rgba(255,255,255,0.28)'
      : 'none'};
  transition:
    background 0.18s ease,
    transform 0.18s ease,
    box-shadow 0.18s ease;

  &:hover {
    background: ${({ $active }) =>
      $active
        ? 'linear-gradient(135deg, #34d399 0%, #22c55e 55%, #16a34a 100%)'
        : 'rgba(241, 245, 249, 0.9)'};
    transform: ${({ $active }) => ($active ? 'none' : 'translateX(2px)')};
  }
`

export const NavIcon = styled.span<{ $tone?: string; $active?: boolean }>`
  width: 2rem;
  height: 2rem;
  display: grid;
  place-items: center;
  border-radius: 12px;
  font-size: 1.05rem;
  background: ${({ $active, $tone }) =>
    $active ? 'rgba(255, 255, 255, 0.24)' : $tone || '#e2e8f0'};
  box-shadow: ${({ $active }) =>
    $active ? 'inset 0 1px 0 rgba(255,255,255,0.35)' : '0 2px 6px rgba(15, 23, 42, 0.04)'};
  transition: transform 0.18s ease;

  ${NavItem}:hover & {
    transform: scale(1.05);
  }
`

export const SidebarUser = styled.div`
  position: relative;
  z-index: 1;
  display: flex;
  flex-direction: column;
  align-items: stretch;
  gap: 0.5rem;
  margin-top: 0.45rem;
  padding: 0.75rem 0.55rem 0.2rem;
  border-top: 1px solid rgba(226, 232, 240, 0.95);
`

export const SidebarArt = styled.div`
  position: relative;
  z-index: 1;
  margin-top: 0.55rem;
  height: 92px;
  border-radius: 20px;
  overflow: hidden;
  background:
    radial-gradient(circle at 22% 72%, #fda4af 0%, transparent 34%),
    radial-gradient(circle at 78% 38%, #86efac 0%, transparent 36%),
    radial-gradient(circle at 50% 10%, #fde68a 0%, transparent 40%),
    linear-gradient(165deg, #dbeafe 0%, #ffedd5 100%);
  border: 1px solid rgba(255, 255, 255, 0.8);
  box-shadow:
    0 8px 18px rgba(15, 23, 42, 0.06),
    inset 0 1px 0 rgba(255, 255, 255, 0.75);

  &::before {
    content: '☪';
    position: absolute;
    top: 0.55rem;
    right: 0.7rem;
    font-size: 0.95rem;
    color: rgba(255, 255, 255, 0.85);
    filter: drop-shadow(0 2px 4px rgba(30, 58, 110, 0.2));
  }

  &::after {
    content: '';
    position: absolute;
    left: 22%;
    right: 22%;
    bottom: 12%;
    height: 54%;
    border: 2.5px solid rgba(255, 255, 255, 0.92);
    border-bottom: 0;
    border-radius: 999px 999px 0 0;
    box-shadow: 0 -4px 12px rgba(255, 255, 255, 0.25);
  }
`

export const Main = styled.section`
  display: flex;
  flex-direction: column;
  min-width: 0;
  min-height: 0;
  padding: 0.75rem 0.85rem 0.85rem;
`

export const MainPanel = styled.div`
  flex: 1 1 auto;
  min-height: 0;
  display: flex;
  flex-direction: column;
  background: #f7f9fc;
  border-radius: 28px;
  border: 1px solid #e6edf5;
  overflow: hidden;
  box-shadow: 0 10px 28px rgba(15, 23, 42, 0.06);
`

export const Greeting = styled.span`
  color: #1e3a6e;
  font-family: ${({ theme }) => theme.fonts.display};
  font-size: 0.92rem;
  font-weight: 700;
  padding: 0 0.25rem;
`

export const GhostBtn = styled.button`
  width: 100%;
  padding: 0.5rem 0.95rem;
  border-radius: 999px;
  background: linear-gradient(180deg, #ffffff 0%, #f8fafc 100%);
  color: #1e3a6e;
  font-family: ${({ theme }) => theme.fonts.display};
  font-size: 0.82rem;
  font-weight: 700;
  border: 1.5px solid #1e3a6e;
  box-shadow: 0 4px 10px rgba(30, 58, 110, 0.08);
  transition:
    transform 0.15s ease,
    box-shadow 0.15s ease;

  &:hover {
    transform: translateY(-1px);
    box-shadow: 0 6px 14px rgba(30, 58, 110, 0.12);
  }
`

export const Banner = styled.div`
  position: relative;
  flex: 0 0 auto;
  width: calc(100% - 1.6rem);
  height: 220px;
  margin: 0.8rem 0.8rem 0.7rem;
  border-radius: 20px;
  overflow: hidden;
  background:
    radial-gradient(circle at 18% 70%, rgba(34, 197, 94, 0.35), transparent 28%),
    radial-gradient(circle at 78% 35%, rgba(250, 204, 21, 0.45), transparent 30%),
    linear-gradient(120deg, #7dd3fc 0%, #38bdf8 42%, #a7f3d0 100%);
  box-shadow: 0 8px 18px rgba(15, 23, 42, 0.08);

  @media (max-width: 900px) {
    height: 170px;
  }
`

export const BannerImage = styled.img`
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: center 35%;
`

export const BannerScrim = styled.div`
  position: absolute;
  inset: 0;
  background: linear-gradient(
    90deg,
    rgba(255, 255, 255, 0.08) 0%,
    rgba(255, 255, 255, 0) 50%,
    rgba(15, 23, 42, 0.08) 100%
  );
  pointer-events: none;
`

export const BannerBadge = styled.div`
  position: absolute;
  left: 50%;
  top: 50%;
  z-index: 2;
  transform: translate(-50%, -50%);
  width: max-content;
  max-width: min(92%, 360px);
  text-align: center;
  padding: 0.7rem 1.15rem;
  border-radius: 18px;
  background: rgba(255, 255, 255, 0.97);
  box-shadow: 0 10px 22px rgba(15, 23, 42, 0.16);
`

export const BannerTitle = styled.h1`
  margin: 0;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 0.4rem;
  font-family: ${({ theme }) => theme.fonts.display};
  font-size: 1.25rem;
  font-weight: 700;
  color: #1e3a6e;
`

export const BannerText = styled.p`
  margin: 0.2rem 0 0;
  color: #64748b;
  font-size: 0.78rem;
  font-weight: 600;
`

export const Toolbar = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 0.55rem;
  align-items: center;
  padding: 0 0.8rem;
  margin-bottom: 0.7rem;
`

export const SearchBox = styled.label`
  flex: 1 1 240px;
  display: flex;
  align-items: center;
  gap: 0.5rem;
  min-height: 42px;
  padding: 0 1rem;
  border-radius: 999px;
  background: #ffffff;
  border: 1px solid #e6edf5;
  color: #94a3b8;
  font-weight: 700;
  font-size: 0.88rem;
  box-shadow: 0 2px 8px rgba(15, 23, 42, 0.03);
`

export const SearchInput = styled.input`
  width: 100%;
  border: none;
  outline: none;
  background: transparent;
  font: inherit;
  font-size: 0.88rem;
  font-weight: 700;
  color: #0f172a;

  &::placeholder {
    color: #94a3b8;
  }
`

export const ToolBtn = styled.button`
  display: inline-flex;
  align-items: center;
  gap: 0.4rem;
  min-height: 42px;
  padding: 0 1rem;
  border-radius: 999px;
  background: #ffffff;
  border: 1px solid #e6edf5;
  color: #1e3a6e;
  font-size: 0.84rem;
  font-weight: 700;
  box-shadow: 0 2px 8px rgba(15, 23, 42, 0.03);
`

export const Content = styled.div`
  flex: 1 1 auto;
  min-height: 0;
  display: grid;
  grid-template-columns: 250px minmax(0, 1fr);
  gap: 0.7rem;
  padding: 0 0.8rem;
  margin-bottom: 0.55rem;

  @media (max-width: 900px) {
    grid-template-columns: 1fr;
  }
`

export const SurahList = styled.div`
  min-height: 0;
  overflow: auto;
  display: flex;
  flex-direction: column;
  gap: 0.45rem;
  padding-right: 0.15rem;
`

export const SurahItem = styled.button<{ $active?: boolean }>`
  display: grid;
  grid-template-columns: auto 1fr auto;
  align-items: center;
  gap: 0.65rem;
  width: 100%;
  padding: 0.7rem 0.8rem;
  border-radius: 16px;
  text-align: left;
  background: ${({ $active }) => ($active ? '#e9f9ef' : '#ffffff')};
  border: 1px solid ${({ $active }) => ($active ? '#bbf7d0' : '#e6edf5')};
  box-shadow: 0 2px 8px rgba(15, 23, 42, 0.03);
`

export const SurahNumber = styled.span<{ $active?: boolean }>`
  width: 1.85rem;
  height: 1.85rem;
  display: grid;
  place-items: center;
  border-radius: 999px;
  font-size: 0.78rem;
  font-weight: 800;
  color: ${({ $active }) => ($active ? '#ffffff' : '#1e3a6e')};
  background: ${({ $active }) => ($active ? '#22c55e' : '#e8eefc')};
`

export const SurahMeta = styled.span`
  display: flex;
  flex-direction: column;
  gap: 0.1rem;
  min-width: 0;
`

export const SurahName = styled.span`
  font-family: ${({ theme }) => theme.fonts.display};
  font-size: 0.92rem;
  font-weight: 700;
  color: #0f172a;
`

export const SurahMeaning = styled.span`
  font-size: 0.74rem;
  font-weight: 600;
  color: #94a3b8;
`

export const SurahChevron = styled.span`
  color: #94a3b8;
  font-size: 1.1rem;
  font-weight: 700;
`

export const Reader = styled.div`
  min-height: 0;
  overflow: auto;
  border-radius: 18px;
  background: #fffaf1;
  border: 1px solid #f1e4c8;
  padding: 0.75rem;
`

export const ReaderHeader = styled.div`
  text-align: center;
  padding: 0.85rem 0.65rem 0.9rem;
  margin-bottom: 0.65rem;
  border-radius: 16px;
  background:
    radial-gradient(circle at 14% 40%, rgba(34, 197, 94, 0.12), transparent 30%),
    radial-gradient(circle at 86% 40%, rgba(34, 197, 94, 0.12), transparent 30%),
    linear-gradient(180deg, #fff4d8 0%, #fffaf1 100%);
  border: 1px solid #f0e0b4;
`

export const ReaderTitle = styled.h2`
  margin: 0;
  font-family: ${({ theme }) => theme.fonts.display};
  font-size: 1.3rem;
  color: #1e3a6e;
`

export const ReaderSubtitle = styled.p`
  margin: 0.15rem 0 0.55rem;
  color: #94a3b8;
  font-size: 0.84rem;
  font-weight: 600;
`

export const ChipRow = styled.div`
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 0.4rem;
`

export const Chip = styled.span`
  padding: 0.28rem 0.7rem;
  border-radius: 999px;
  background: #e8eefc;
  color: #1e3a6e;
  font-size: 0.74rem;
  font-weight: 700;
`

export const AyahList = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0.55rem;
`

export const AyahCard = styled.article`
  display: grid;
  grid-template-columns: auto minmax(0, 1fr) auto;
  gap: 0.7rem;
  align-items: start;
  padding: 0.8rem 0.85rem;
  border-radius: 16px;
  background: #ffffff;
  border: 1px solid #edf2f7;
  box-shadow: 0 2px 8px rgba(15, 23, 42, 0.03);
`

export const AyahNumber = styled.span`
  width: 1.85rem;
  height: 1.85rem;
  display: grid;
  place-items: center;
  border-radius: 999px;
  border: 1.5px solid #d4af37;
  background: #fff8e1;
  color: #b8860b;
  font-size: 0.78rem;
  font-weight: 800;
`

export const AyahBody = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0.25rem;
  min-width: 0;
`

export const Arabic = styled.p`
  margin: 0;
  font-family: 'Amiri', serif;
  font-size: clamp(1.2rem, 1.8vw, 1.55rem);
  line-height: 1.7;
  color: #0f172a;
  text-align: right;
  direction: rtl;
`

export const Transliteration = styled.p`
  margin: 0;
  color: #64748b;
  font-size: 0.82rem;
  font-weight: 600;
  font-style: italic;
`

export const Translation = styled.p`
  margin: 0;
  color: #2563eb;
  font-size: 0.86rem;
  font-weight: 600;
  line-height: 1.4;
`

export const AyahActions = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0.3rem;
`

export const IconBtn = styled.button<{ $primary?: boolean }>`
  width: 1.85rem;
  height: 1.85rem;
  display: grid;
  place-items: center;
  border-radius: 999px;
  font-size: 0.75rem;
  color: ${({ $primary }) => ($primary ? '#ffffff' : '#1e3a6e')};
  background: ${({ $primary }) => ($primary ? '#22c55e' : '#eef2ff')};
`

export const Player = styled.footer`
  flex: 0 0 auto;
  display: grid;
  grid-template-columns: 1fr auto 1fr;
  align-items: center;
  gap: 0.65rem;
  padding: 0.65rem 1rem;
  background: #ffffff;
  border-top: 1px solid #e6edf5;

  @media (max-width: 800px) {
    grid-template-columns: 1fr;
    justify-items: center;
  }
`

export const ProgressWrap = styled.div`
  display: flex;
  align-items: center;
  gap: 0.5rem;
  color: #94a3b8;
  font-size: 0.74rem;
  font-weight: 700;
  min-width: 0;

  @media (max-width: 800px) {
    width: 100%;
  }
`

export const ProgressBar = styled.div`
  flex: 1;
  height: 6px;
  border-radius: 999px;
  background: #dcfce7;
  overflow: hidden;

  span {
    display: block;
    width: 38%;
    height: 100%;
    border-radius: inherit;
    background: #22c55e;
  }
`

export const PlayerControls = styled.div`
  display: flex;
  align-items: center;
  gap: 0.45rem;
`

export const PlayBtn = styled.button`
  width: 2.4rem;
  height: 2.4rem;
  display: grid;
  place-items: center;
  border-radius: 999px;
  background: #22c55e;
  color: #ffffff;
  font-size: 0.95rem;
  box-shadow: 0 8px 16px rgba(34, 197, 94, 0.3);
`

export const SpeedBtn = styled.button`
  justify-self: end;
  padding: 0.4rem 0.7rem;
  border-radius: 999px;
  background: #eef2ff;
  color: #1e3a6e;
  font-size: 0.78rem;
  font-weight: 700;

  @media (max-width: 800px) {
    justify-self: center;
  }
`
