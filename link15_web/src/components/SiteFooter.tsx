import { useRequestCatalog } from './RequestCatalogProvider'
import { Link } from 'react-router-dom'
export default function SiteFooter() {
  const { openCatalog } = useRequestCatalog()
  return (
    <footer className="site-footer">
      <div><Link className="site-brand" to="/" aria-label="LINK15 홈"><img className="site-brand-logo" src="/brand/link15-wordmark.svg" alt="" /></Link><p>세종대 학생을 위한 도움 연결.</p></div>
      <nav aria-label="하단 메뉴"><button type="button" aria-haspopup="dialog" aria-controls="category-catalog" onClick={() => openCatalog()}>도움 요청</button><Link to="/explore">동료 찾기</Link><Link to="/#how">이용 방법</Link><Link to="/#faq">자주 묻는 질문</Link></nav>
      <div className="site-footer-note"><span>LINK15</span><small>테스트 서비스 · 세종대 포털 인증 연동 준비 중</small></div>
    </footer>
  )
}
