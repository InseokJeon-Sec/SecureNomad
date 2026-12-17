import React from 'react';
import Link from '@docusaurus/Link';
import useBaseUrl from '@docusaurus/useBaseUrl';

// 하위 사이트 상단 표기 규격: [방패] SecureNomad / Wiki
// - 방패 + SecureNomad → 대문(https://securenomad.kr/, 같은 탭)
// - Wiki(사이트 이름) → 위키 첫 화면
// - 좁은 화면: 방패 + 사이트 이름(Wiki)만
export default function Logo(props) {
  const {className, imageClassName} = props;
  const logoSrc = useBaseUrl('img/logo.svg');
  return (
    <div className={`sn-brand ${className || ''}`}>
      <a
        href="https://securenomad.kr/"
        className="sn-brand__home"
        aria-label="SecureNomad 대문으로 이동">
        <img src={logoSrc} alt="SecureNomad" className={imageClassName} />
        <b className="sn-brand__name">SecureNomad</b>
      </a>
      <span className="sn-brand__sep" aria-hidden="true">/</span>
      <Link to="/" className="sn-brand__site" aria-label="Wiki 첫 화면">
        Wiki
      </Link>
    </div>
  );
}
