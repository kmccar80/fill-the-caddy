'use client'
import { useRef, useState } from 'react'
import { ArrowRight, ArrowUpRight, Gift, X } from 'lucide-react'

const givingOptions = [
  {
    category: 'Personal care',
    organization: 'Alliance for Period Supplies',
    donateUrl: 'https://allianceforperiodsupplies.org/donate/',
    suppliesUrl: 'https://allianceforperiodsupplies.org/allied-programs/',
  },
  {
    category: 'Baby essentials',
    organization: 'National Diaper Bank Network',
    donateUrl: 'https://nationaldiaperbanknetwork.org/donate/',
    suppliesUrl: 'https://nationaldiaperbanknetwork.org/member-directory/',
  },
  {
    category: 'Household supplies',
    organization: 'Giving the Basics',
    donateUrl: 'https://givingthebasics.org/donate-kc/',
    suppliesUrl: 'https://givingthebasics.org/product-donations/',
  },
  {
    category: 'Pet support',
    organization: 'Feeding Pets of the Homeless',
    donateUrl: 'https://petsofthehomeless.org/?form=donate2026',
    suppliesUrl: 'https://petsofthehomeless.org/get-help/find-locations/',
  },
]

export function HolidayGiving() {
  const dialog = useRef<HTMLDialogElement>(null)
  const [selectedIndex, setSelectedIndex] = useState(0)
  const selectedOption = givingOptions[selectedIndex]

  return (
    <>
      <aside className="giving">
        <div className="wrap giftrow">
          <Gift size={29} strokeWidth={1.5} />
          <div>
            <span className="kicker">HOLIDAY GIVING</span>
            <p>Give the essentials food drives often miss.</p>
          </div>
          <button onClick={() => dialog.current?.showModal()}>
            Donate essentials <ArrowRight size={16} />
          </button>
        </div>
      </aside>

      <dialog
        ref={dialog}
        aria-labelledby="giving-title"
        onClick={(event) => {
          if (event.target === event.currentTarget) dialog.current?.close()
        }}
      >
        <div className="dialoginner">
          <button
            className="close"
            aria-label="Close giving guide"
            onClick={() => dialog.current?.close()}
          >
            <X size={20} />
          </button>
          <span className="kicker">HOLIDAY GIVING GUIDE</span>
          <h2 id="giving-title">Give everyday essentials</h2>
          <p className="intro">
            Choose a need to support. Your gift goes directly to the organization you choose, not
            through this site.
          </p>

          <label className="givinglabel" htmlFor="need">
            What would you like to support?
          </label>
          <select
            id="need"
            value={selectedIndex}
            onChange={(event) => setSelectedIndex(Number(event.target.value))}
          >
            {givingOptions.map((option, index) => (
              <option value={index} key={option.category}>
                {option.category}
              </option>
            ))}
          </select>

          <article className="result" aria-live="polite">
            <span className="kicker">{selectedOption.category}</span>
            <h3>{selectedOption.organization}</h3>
            <p>
              Support this organization’s work with a financial gift, or check how to contribute
              supplies.
            </p>
            <div className="donateactions">
              <a href={selectedOption.donateUrl}>
                Give money <ArrowUpRight size={15} />
              </a>
              <a href={selectedOption.suppliesUrl}>
                Give supplies <ArrowUpRight size={15} />
              </a>
            </div>
          </article>

          <div className="localresult">
            <div>
              <strong>Planning a holiday supply drive?</strong>
              <p>
                Ask the receiving organization which items and sizes it needs most, whether
                packages must be unopened, and when it accepts drop-offs.
              </p>
            </div>
          </div>
        </div>
      </dialog>
    </>
  )
}
