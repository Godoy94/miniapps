export type ClockParts = {
  hours: string
  minutes: string
  seconds: string
  dateLabel: string
  iso: string
}

const timeZone = 'America/Sao_Paulo'

function part(parts: Intl.DateTimeFormatPart[], type: Intl.DateTimeFormatPartTypes): string {
  return parts.find((item) => item.type === type)?.value ?? ''
}

export function readBrasiliaClock(date: Date): ClockParts {
  const timeParts = new Intl.DateTimeFormat('pt-BR', {
    timeZone,
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    hourCycle: 'h23',
  }).formatToParts(date)

  const formattedDate = new Intl.DateTimeFormat('pt-BR', {
    timeZone,
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  }).format(date)
  const dateLabel = formattedDate.charAt(0).toLocaleUpperCase('pt-BR') + formattedDate.slice(1)

  const stamp = new Intl.DateTimeFormat('sv-SE', {
    timeZone,
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    hourCycle: 'h23',
  }).format(date)

  return {
    hours: part(timeParts, 'hour').padStart(2, '0'),
    minutes: part(timeParts, 'minute').padStart(2, '0'),
    seconds: part(timeParts, 'second').padStart(2, '0'),
    dateLabel,
    iso: stamp.replace(' ', 'T'),
  }
}
