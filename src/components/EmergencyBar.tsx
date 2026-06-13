import { biz } from '../content'
import { Icon } from './ui'

export default function EmergencyBar() {
  return (
    <div className="bg-emergency text-white">
      <a
        href={biz.tel}
        className="mx-auto flex max-w-content items-center justify-center gap-2 px-5 py-2 text-center text-sm font-semibold"
      >
        <Icon name="phone" className="h-4 w-4" />
        24/7 Emergency HVAC Service — Call {biz.phone}
      </a>
    </div>
  )
}
