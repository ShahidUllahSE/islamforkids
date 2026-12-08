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
  background: linear-gradient(120deg, #fdba74 0%, #f9a8d4 45%, #a5b4fc 100%);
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
  object-position: center 28%;
`

export const BannerScrim = styled.div`
  position: absolute;
  inset: 0;
  background: linear-gradient(90deg, rgba(67, 20, 7, 0.2), transparent 45%, rgba(15, 23, 42, 0.1));
  pointer-events: none;
`

export const BannerBadge = styled.div`
  position: absolute;
  left: 50%;
  top: 50%;
  z-index: 2;
  transform: translate(-50%, -50%);
  width: max-content;
  max-width: min(94%, 400px);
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
  color: #c2410c;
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
  color: ${({ $active }) => ($active ? '#ffffff' : '#9a3412')};
  background: ${({ $active }) => ($active ? '#f59e0b' : '#ffffff')};
  border: 1px solid ${({ $active }) => ($active ? '#f59e0b' : '#fed7aa')};
  box-shadow: ${({ $active }) =>
    $active ? '0 6px 14px rgba(245, 158, 11, 0.28)' : '0 2px 6px rgba(15, 23, 42, 0.03)'};
`

export const Body = styled.div`
  flex: 1 1 auto;
  min-height: 0;
  display: grid;
  grid-template-columns: 260px minmax(0, 1fr);
  gap: 0.65rem;
  padding: 0 0.8rem 0.7rem;

  @media (max-width: 980px) {
    grid-template-columns: 1fr;
  }
`

export const DuaList = styled.div`
  min-height: 0;
  overflow: auto;
  display: flex;
  flex-direction: column;
  gap: 0.35rem;
`

export const DuaItem = styled.button<{ $active?: boolean }>`
  display: grid;
  grid-template-columns: auto 1fr auto;
  align-items: center;
  gap: 0.55rem;
  width: 100%;
  padding: 0.65rem 0.75rem;
  border-radius: 14px;
  text-align: left;
  background: ${({ $active }) => ($active ? '#fff7ed' : '#ffffff')};
  border: 1px solid ${({ $active }) => ($active ? '#fdba74' : '#e6edf5')};
  box-shadow: 0 2px 6px rgba(15, 23, 42, 0.03);
`

export const DuaIcon = styled.span`
  width: 2rem;
  height: 2rem;
  display: grid;
  place-items: center;
  border-radius: 10px;
  background: #ffedd5;
  font-size: 0.95rem;
`

export const DuaMeta = styled.span`
  display: flex;
  flex-direction: column;
  gap: 0.08rem;
  min-width: 0;
`

export const DuaTitle = styled.span`
  font-family: ${({ theme }) => theme.fonts.display};
  font-size: 0.86rem;
  font-weight: 700;
  color: #0f172a;
`

export const DuaUrdu = styled.span`
  font-family: ${urdu};
  font-size: 0.8rem;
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
  gap: 0.55rem;
  padding: 0.7rem;
  border-radius: 18px;
  background: #fffaf5;
  border: 1px solid #ffedd5;
`

export const DetailHero = styled.div`
  padding: 0.75rem 0.9rem;
  border-radius: 14px;
  background:
    radial-gradient(circle at 90% 30%, rgba(251, 191, 36, 0.35), transparent 28%),
    linear-gradient(120deg, #ffedd5 0%, #fce7f3 55%, #e0e7ff 100%);
  border: 1px solid #fed7aa;
`

export const DetailTitle = styled.h2`
  margin: 0;
  font-family: ${({ theme }) => theme.fonts.display};
  font-size: 1.2rem;
  color: #9a3412;
`

export const DetailTitleUrdu = styled.p`
  margin: 0.15rem 0 0;
  font-family: ${urdu};
  font-size: 1.05rem;
  color: #334155;
  line-height: 1.7;
`

export const WhenChip = styled.p`
  margin: 0.35rem 0 0;
  display: inline-flex;
  align-items: center;
  gap: 0.3rem;
  padding: 0.25rem 0.65rem;
  border-radius: 999px;
  background: rgba(255, 255, 255, 0.85);
  color: #9a3412;
  font-size: 0.74rem;
  font-weight: 800;
`

export const ArabicCard = styled.div`
  padding: 1rem 1.1rem;
  border-radius: 16px;
  background: #ffffff;
  border: 1px solid #fed7aa;
  box-shadow: 0 4px 12px rgba(15, 23, 42, 0.04);
`

export const Arabic = styled.p`
  margin: 0;
  font-family: 'Amiri', serif;
  font-size: clamp(1.35rem, 2.2vw, 1.75rem);
  line-height: 1.85;
  color: #0f172a;
  text-align: right;
  direction: rtl;
`

export const Transliteration = styled.p`
  margin: 0.55rem 0 0;
  color: #ea580c;
  font-size: 0.9rem;
  font-weight: 700;
  font-style: italic;
`

export const InfoGrid = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 0.5rem;

  @media (max-width: 720px) {
    grid-template-columns: 1fr;
  }
`

export const InfoBox = styled.div<{ $tone: 'green' | 'blue' | 'yellow' }>`
  padding: 0.65rem 0.75rem;
  border-radius: 12px;
  background: ${({ $tone }) =>
    $tone === 'green' ? '#ecfdf5' : $tone === 'blue' ? '#eff6ff' : '#fffbeb'};
  border: 1px solid
    ${({ $tone }) =>
      $tone === 'green' ? '#bbf7d0' : $tone === 'blue' ? '#bfdbfe' : '#fde68a'};
`

export const InfoLabel = styled.span`
  display: inline-block;
  margin-bottom: 0.25rem;
  font-size: 0.68rem;
  font-weight: 800;
  color: #1e3a6e;
`

export const InfoText = styled.p<{ $urdu?: boolean }>`
  margin: 0;
  font-size: ${({ $urdu }) => ($urdu ? '0.95rem' : '0.82rem')};
  font-weight: ${({ $urdu }) => ($urdu ? 400 : 700)};
  font-family: ${({ $urdu, theme }) => ($urdu ? urdu : theme.fonts.body)};
  color: #334155;
  line-height: ${({ $urdu }) => ($urdu ? 1.9 : 1.4)};
  direction: ${({ $urdu }) => ($urdu ? 'rtl' : 'ltr')};
`

export const TipBox = styled.div`
  display: grid;
  grid-template-columns: auto 1fr;
  gap: 0.55rem;
  align-items: start;
  padding: 0.7rem 0.8rem;
  border-radius: 14px;
  background: #fff7ed;
  border: 1px solid #fdba74;
`

export const TipIcon = styled.span`
  font-size: 1.15rem;
`

export const TipText = styled.p`
  margin: 0;
  font-size: 0.82rem;
  font-weight: 700;
  color: #9a3412;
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
  background: #f59e0b;
  color: #ffffff;
  font-size: 0.8rem;
  font-weight: 800;
  box-shadow: 0 6px 12px rgba(245, 158, 11, 0.28);
`

export const BookmarkBtn = styled.button`
  display: inline-flex;
  align-items: center;
  gap: 0.35rem;
  min-height: 38px;
  padding: 0 0.95rem;
  border-radius: 999px;
  background: #ffffff;
  color: #9a3412;
  font-size: 0.8rem;
  font-weight: 800;
  border: 1px solid #fed7aa;
`

export const Empty = styled.div`
  display: grid;
  place-items: center;
  min-height: 160px;
  border-radius: 14px;
  background: #ffffff;
  border: 1px dashed #fdba74;
  color: #9a3412;
  font-weight: 700;
  text-align: center;
  padding: 1rem;
`

export const SidebarPromo = styled.div`
  margin-top: 0.45rem;
  padding: 0.65rem 0.7rem;
  border-radius: 16px;
  background: linear-gradient(165deg, #ffedd5 0%, #fce7f3 55%, #e0e7ff 100%);
  border: 1px solid #ffedd5;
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
  color: #9a3412;
`

export const PromoText = styled.p`
  margin: 0.2rem 0 0;
  font-size: 0.66rem;
  font-weight: 700;
  color: #78716c;
  line-height: 1.35;
`
