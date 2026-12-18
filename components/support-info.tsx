import { ArrowUpRight } from 'lucide-react'

export function SupportInfo() {
  return (
    <section className="wrap more">
      <article id="guide">
        <span className="kicker">KNOW YOUR BENEFITS</span>
        <h2>What does SNAP cover?</h2>
        <p>
          SNAP helps pay for eligible groceries. It doesn’t cover nonfood items like soap,
          diapers, paper products, or pet food.
        </p>
        <a href="https://www.fns.usda.gov/snap/eligible-food-items">
          Read the official USDA guide <ArrowUpRight size={16} />
        </a>
      </article>
      <article id="about">
        <span className="kicker">ABOUT THIS GUIDE</span>
        <h2>A starting point for support</h2>
        <p>
          Fill the Caddy connects you with organizations that help with everyday essentials.
          Availability and eligibility vary by provider. Call ahead before visiting.
        </p>
        <a href="https://www.211.org/">
          Connect with your local 211 <ArrowUpRight size={16} />
        </a>
      </article>
    </section>
  )
}
