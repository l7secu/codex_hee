"use client";

import { Menu, ShieldCheck, X } from "lucide-react";
import { useState } from "react";

const links = [
  ["솔루션", "#solution"],
  ["AI OCR", "#demo"],
  ["검증 자료", "#proof"],
  ["고객지원", "#contact"],
];

export function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="site-header">
      <div className="container header-inner">
        <a className="brand" href="#top" aria-label="엘세븐시큐리티 홈">
          <span className="brand-mark"><ShieldCheck size={22} strokeWidth={2.2} /></span>
          <span>엘세븐시큐리티</span>
        </a>
        <nav className="desktop-nav" aria-label="주요 메뉴">
          {links.map(([label, href]) => <a key={href} href={href}>{label}</a>)}
        </nav>
        <a className="button button-small desktop-cta" href="#contact">무료 POC 상담</a>
        <button className="menu-button" onClick={() => setOpen(!open)} aria-expanded={open} aria-label="메뉴 열기">
          {open ? <X /> : <Menu />}
        </button>
      </div>
      {open && (
        <nav className="mobile-nav" aria-label="모바일 메뉴">
          {links.map(([label, href]) => <a key={href} href={href} onClick={() => setOpen(false)}>{label}</a>)}
          <a className="button" href="#contact" onClick={() => setOpen(false)}>무료 POC 상담</a>
        </nav>
      )}
    </header>
  );
}
