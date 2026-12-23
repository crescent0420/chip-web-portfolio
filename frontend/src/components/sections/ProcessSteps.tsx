import { useT } from '../../i18n'
import { delay } from '../ui/motion'

export function ProcessSteps() {
  const t = useT()
  return (
    <ol className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
      {t.process.map((step, i) => (
        <li key={step.title} className="reveal border-t border-line pt-6" style={delay(i * 80)}>
          <span className="eyebrow text-gold-800" aria-hidden="true">{String(i + 1).padStart(2, '0')}</span>
          <h3 className="mt-3 font-display text-2xl font-semibold tracking-tight">{step.title}</h3>
          <p className="mt-3 leading-relaxed text-muted">{step.text}</p>
        </li>
      ))}
    </ol>
  )
}
