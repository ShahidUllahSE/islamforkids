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
  background: linear-gradient(120deg, #fde68a 0%, #fdba74 40%, #f9a8d4 100%);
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
  object-position: center 35%;
`

export const BannerScrim = styled.div`
  position: absolute;
  inset: 0;
  background: linear-gradient(95deg, rgba(67, 20, 7, 0.28), transparent 48%, rgba(15, 23, 42, 0.08));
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
  color: #b45309;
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
  color: ${({ $active }) => ($active ? '#ffffff' : '#92400e')};
  background: ${({ $active }) => ($active ? '#d97706' : '#ffffff')};
  border: 1px solid ${({ $active }) => ($active ? '#d97706' : '#fde68a')};
  box-shadow: ${({ $active }) =>
    $active ? '0 6px 14px rgba(217, 119, 6, 0.28)' : '0 2px 6px rgba(15, 23, 42, 0.03)'};
`

export const Body = styled.div`
  flex: 1 1 auto;
  min-height: 0;
  display: grid;
  grid-template-columns: 270px minmax(0, 1fr);
  gap: 0.65rem;
  padding: 0 0.8rem 0.7rem;

  @media (max-width: 980px) {
    grid-template-columns: 1fr;
  }
`

export const StoryList = styled.div`
  min-height: 0;
  overflow: auto;
  display: flex;
  flex-direction: column;
  gap: 0.4rem;
`

export const StoryItem = styled.button<{ $active?: boolean }>`
  display: grid;
  grid-template-columns: auto 1fr auto;
  align-items: center;
  gap: 0.55rem;
  width: 100%;
  padding: 0.7rem 0.75rem;
  border-radius: 14px;
  text-align: left;
  background: ${({ $active }) => ($active ? '#fffbeb' : '#ffffff')};
  border: 1px solid ${({ $active }) => ($active ? '#fcd34d' : '#e6edf5')};
  box-shadow: 0 2px 6px rgba(15, 23, 42, 0.03);
`

export const StoryEmoji = styled.span`
  width: 2.3rem;
  height: 2.3rem;
  display: grid;
  place-items: center;
  border-radius: 12px;
  background: linear-gradient(160deg, #fef3c7, #ffedd5);
  font-size: 1.15rem;
`

export const StoryMeta = styled.span`
  display: flex;
  flex-direction: column;
  gap: 0.1rem;
  min-width: 0;
`

export const StoryTitle = styled.span`
  font-family: ${({ theme }) => theme.fonts.display};
  font-size: 0.86rem;
  font-weight: 700;
  color: #0f172a;
`

export const StoryUrdu = styled.span`
  font-family: ${urdu};
  font-size: 0.78rem;
  color: #64748b;
  line-height: 1.55;
`

export const StoryMins = styled.span`
  font-size: 0.66rem;
  font-weight: 800;
  color: #b45309;
  white-space: nowrap;
`

export const Reader = styled.div`
  min-height: 0;
  overflow: auto;
  display: flex;
  flex-direction: column;
  gap: 0.55rem;
  padding: 0.7rem;
  border-radius: 18px;
  background: #fffdf7;
  border: 1px solid #fde68a;
`

export const Cover = styled.div`
  display: grid;
  grid-template-columns: auto 1fr;
  gap: 0.75rem;
  align-items: center;
  padding: 0.85rem 0.95rem;
  border-radius: 16px;
  background:
    radial-gradient(circle at 90% 20%, rgba(251, 191, 36, 0.4), transparent 30%),
    linear-gradient(125deg, #fef3c7 0%, #ffedd5 50%, #fce7f3 100%);
  border: 1px solid #fcd34d;
`

export const CoverEmoji = styled.div`
  width: 3.4rem;
  height: 3.4rem;
  display: grid;
  place-items: center;
  border-radius: 16px;
  background: #ffffff;
  font-size: 1.8rem;
  box-shadow: 0 6px 14px rgba(15, 23, 42, 0.08);
`

export const CoverCopy = styled.div`
  min-width: 0;
`

export const CoverTitle = styled.h2`
  margin: 0;
  font-family: ${({ theme }) => theme.fonts.display};
  font-size: 1.15rem;
  color: #92400e;
`

export const CoverUrdu = styled.p`
  margin: 0.1rem 0 0;
  font-family: ${urdu};
  font-size: 0.95rem;
  color: #57534e;
  line-height: 1.65;
`

export const CoverSummary = styled.p`
  margin: 0.35rem 0 0;
  font-size: 0.8rem;
  font-weight: 700;
  color: #78716c;
  line-height: 1.35;
`

export const ChipRow = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 0.35rem;
  margin-top: 0.45rem;
`

export const Chip = styled.span`
  padding: 0.2rem 0.55rem;
  border-radius: 999px;
  background: rgba(255, 255, 255, 0.85);
  color: #92400e;
  font-size: 0.68rem;
  font-weight: 800;
`

export const PageCard = styled.article`
  padding: 0.85rem 0.95rem;
  border-radius: 16px;
  background: #ffffff;
  border: 1px solid #fde68a;
  box-shadow: 0 4px 12px rgba(15, 23, 42, 0.04);
`

export const PageLabel = styled.p`
  margin: 0 0 0.35rem;
  font-size: 0.68rem;
  font-weight: 800;
  letter-spacing: 0.04em;
  text-transform: uppercase;
  color: #d97706;
`

export const PageTitle = styled.h3`
  margin: 0;
  font-family: ${({ theme }) => theme.fonts.display};
  font-size: 1.05rem;
  color: #1e3a6e;
`

export const PageText = styled.p`
  margin: 0.45rem 0 0;
  font-size: 0.92rem;
  font-weight: 700;
  color: #334155;
  line-height: 1.55;
`

export const MoralBox = styled.div`
  display: grid;
  grid-template-columns: auto 1fr;
  gap: 0.55rem;
  align-items: start;
  padding: 0.7rem 0.8rem;
  border-radius: 14px;
  background: #ecfdf5;
  border: 1px solid #bbf7d0;
`

export const MoralIcon = styled.span`
  font-size: 1.15rem;
`

export const MoralText = styled.p`
  margin: 0;
  font-size: 0.84rem;
  font-weight: 700;
  color: #166534;
  line-height: 1.4;
`

export const Actions = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 0.45rem;
`

export const ListenBtn = styled.button`
  display: inline-flex;
  align-items: center;
  gap: 0.35rem;
  min-height: 38px;
  padding: 0 0.95rem;
  border-radius: 999px;
  background: #d97706;
  color: #ffffff;
  font-size: 0.8rem;
  font-weight: 800;
  box-shadow: 0 6px 12px rgba(217, 119, 6, 0.28);
`

export const NavRow = styled.div`
  display: grid;
  grid-template-columns: 1fr 1.15fr;
  gap: 0.5rem;
`

export const NavBtn = styled.button<{ $primary?: boolean; $disabled?: boolean }>`
  min-height: 42px;
  border-radius: 12px;
  font-family: ${({ theme }) => theme.fonts.display};
  font-size: 0.88rem;
  font-weight: 700;
  color: ${({ $primary, $disabled }) =>
    $disabled ? '#94a3b8' : $primary ? '#ffffff' : '#92400e'};
  background: ${({ $primary, $disabled }) =>
    $disabled ? '#f8fafc' : $primary ? '#d97706' : '#ffffff'};
  border: 1px solid
    ${({ $primary, $disabled }) =>
      $disabled ? '#e2e8f0' : $primary ? '#d97706' : '#fcd34d'};
  box-shadow: ${({ $primary, $disabled }) =>
    $primary && !$disabled ? '0 8px 16px rgba(217, 119, 6, 0.28)' : 'none'};
  cursor: ${({ $disabled }) => ($disabled ? 'not-allowed' : 'pointer')};
`

export const Progress = styled.div`
  display: flex;
  gap: 0.3rem;
  flex-wrap: wrap;
`

export const Dot = styled.button<{ $active?: boolean; $done?: boolean }>`
  width: 0.55rem;
  height: 0.55rem;
  border-radius: 999px;
  background: ${({ $active, $done }) =>
    $active ? '#d97706' : $done ? '#fcd34d' : '#e7e5e4'};
  border: none;
  cursor: pointer;
`

export const SidebarPromo = styled.div`
  margin-top: 0.45rem;
  padding: 0.65rem 0.7rem;
  border-radius: 16px;
  background: linear-gradient(165deg, #fef3c7 0%, #ffedd5 50%, #fce7f3 100%);
  border: 1px solid #fde68a;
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
  color: #92400e;
`

export const PromoText = styled.p`
  margin: 0.2rem 0 0;
  font-size: 0.66rem;
  font-weight: 700;
  color: #78716c;
  line-height: 1.35;
`
