import { Link } from 'react-router';
import { Menu, X, ArrowUpRight } from 'lucide-react';
import { useDisclosure } from '@/hooks/use-disclosure';
export function SiteHeader() {
 const menu = useDisclosure();
 return <header className="site-header"><Link to="/" className="brand" aria-label="Panaramic Stone and Paint home"><img src="/logo.svg" width={46} height={46} alt="" className="brand-logo"/><span className="brand-word"><span className="brand-name">PANARAMIC</span><small>Stone &amp; Paint</small></span></Link><nav className="desktop-nav" aria-label="Main navigation"><a href="/#services">Our expertise</a><a href="/#approach">Our approach</a><a href="/#contact">Contact</a></nav><a className="header-cta" href="/#contact">Let’s build something <ArrowUpRight size={17}/></a><button className="menu-toggle" {...menu.triggerProps} aria-label={menu.isOpen ? 'Close menu' : 'Open menu'}>{menu.isOpen ? <X/> : <Menu/>}</button>{menu.isOpen && <nav className="mobile-nav" {...menu.panelProps} aria-label="Mobile navigation"><a href="/#services" onClick={menu.close}>Our expertise</a><a href="/#approach" onClick={menu.close}>Our approach</a><a href="/#contact" onClick={menu.close}>Request an estimate</a></nav>}</header>;
}
