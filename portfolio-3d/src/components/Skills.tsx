import { skillGroups } from '../data/site'
import SectionHead from './SectionHead'

export default function Skills() {
  return (
    <section className="section" id="skills">
      <div className="shell">
        <SectionHead
          index="02"
          label="Skills"
          title={<>The tools I actually <em>work in</em></>}
          lede="Grouped the way I use them, not the way a checklist looks. Backend is where the depth is; the rest is what I need to ship something end to end."
        />

        <div className="skills-grid">
          {skillGroups.map((group, gi) => (
            <div
              className="skill-col"
              key={group.title}
              data-reveal
              style={{ '--delay': `${gi * 90}ms` } as React.CSSProperties}
            >
              <h3>{group.title}</h3>
              <span className="note">{group.note}</span>
              <ul className="chips">
                {group.items.map((item, i) => (
                  <li className={`chip${gi === 0 && i < 2 ? ' lead' : ''}`} key={item}>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
