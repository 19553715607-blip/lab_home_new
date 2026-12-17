import { useEffect, useRef, type ReactNode } from 'react'
import { ChevronLeft, ChevronRight, X } from 'lucide-react'
import type { TeamKey } from './content'

export type Preview = TeamKey | 'recruit' | 'list' | 'daily'

export function Arrows({ shift, name }: { shift: (amount: number) => void; name: string }) {
  return <span className="arrows">
    <button className="circle" aria-label={'上一' + name} onClick={() => shift(-1)}><ChevronLeft /></button>
    <button className="circle" aria-label={'下一' + name} onClick={() => shift(1)}><ChevronRight /></button>
  </span>
}

export function Modal({ children, label, close, wide = false }: {
  children: ReactNode; label: string; close: () => void; wide?: boolean
}) {
  const ref = useRef<HTMLDialogElement>(null)
  useEffect(() => {
    const dialog = ref.current!
    dialog.showModal()
    return () => dialog.close()
  }, [])
  return <dialog ref={ref} className={wide ? 'wide' : ''} aria-label={label} onCancel={close}
    onClick={e => { if (e.target === e.currentTarget) close() }}>
    <div className="panel">
      <button aria-label="关闭" className="circle close" onClick={close}><X /></button>
      {children}
    </div>
  </dialog>
}
