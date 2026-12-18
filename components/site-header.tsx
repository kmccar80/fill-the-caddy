import { Phone, ShoppingBasket } from 'lucide-react'

export function SiteHeader() {
  return (
    <header>
      <div className="wrap bar">
        <a className="brand" href="/" aria-label="Fill the Caddy home">
          <span className="mark" aria-hidden="true">
            <ShoppingBasket size={25} />
          </span>
          <span className="wordmark">
            fill the caddy<sup className="trademark">™</sup>
          </span>
        </a>
        <nav aria-label="Main navigation">
          <a href="#categories">Find essentials</a>
          <a href="#guide">SNAP guide</a>
          <a href="#about">About</a>
        </nav>
        <a className="helpline" href="tel:211">
          <Phone size={15} /> Call 211
        </a>
      </div>
    </header>
  )
}
