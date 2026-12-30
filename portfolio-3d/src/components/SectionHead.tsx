type Props = {
  index: string
  label: string
  title: React.ReactNode
  lede?: string
}

export default function SectionHead({ index, label, title, lede }: Props) {
  return (
    <div className="section-head">
      <span className="eyebrow" data-reveal>
        <span className="num">{index}</span> {label}
      </span>
      <h2 className="section-title" data-reveal style={{ '--delay': '70ms' } as React.CSSProperties}>
        {title}
      </h2>
      {lede && (
        <p className="lede" data-reveal style={{ '--delay': '130ms' } as React.CSSProperties}>
          {lede}
        </p>
      )}
    </div>
  )
}
