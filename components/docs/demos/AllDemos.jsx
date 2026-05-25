'use client'
import { useState } from 'react'
import Button  from '@/components/ui/Button'
import Input   from '@/components/ui/Input'
import { Badge, Card, Toggle, Avatar, Modal } from '@/components/ui/components'

/* ─── Section wrapper ─────────────────────────────────────────── */
function DemoSection({ title, children }) {
  return (
    <div>
      {title && <p className="text-xs font-medium text-slate-400 uppercase tracking-widest mb-3">{title}</p>}
      <div className="border border-slate-100 rounded-xl bg-slate-50/40 p-6">
        {children}
      </div>
    </div>
  )
}

/* ─── Button Demo ─────────────────────────────────────────────── */
export function ButtonDemo() {
  const [loading, setLoading] = useState(false)
  const trigger = () => { setLoading(true); setTimeout(() => setLoading(false), 2000) }

  return (
    <div className="space-y-6">
      <DemoSection title="Variants">
        <div className="flex flex-wrap gap-3">
          {['primary','secondary','outline','ghost','danger'].map((v) => (
            <Button key={v} variant={v}>{v.charAt(0).toUpperCase() + v.slice(1)}</Button>
          ))}
        </div>
      </DemoSection>

      <DemoSection title="Sizes">
        <div className="flex flex-wrap items-center gap-3">
          <Button size="sm">Small</Button>
          <Button size="md">Medium</Button>
          <Button size="lg">Large</Button>
        </div>
      </DemoSection>

      <DemoSection title="States">
        <div className="flex flex-wrap gap-3">
          <Button loading={loading} onClick={trigger}>
            {loading ? 'Loading…' : 'Click to load'}
          </Button>
          <Button disabled>Disabled</Button>
          <Button
            variant="outline"
            leftIcon={<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/></svg>}
          >
            With Icon
          </Button>
        </div>
      </DemoSection>
    </div>
  )
}

/* ─── Input Demo ──────────────────────────────────────────────── */
export function InputDemo() {
  const [val, setVal] = useState('')
  return (
    <div className="space-y-5 max-w-sm">
      <Input label="Default" placeholder="Enter text…" value={val} onChange={(e) => setVal(e.target.value)} />
      <Input label="With helper text" placeholder="your@email.com" helperText="We'll never share your email." />
      <Input label="Error state" placeholder="Username" error="This username is already taken." defaultValue="isadev" />
      <Input label="Success state" placeholder="Username" success defaultValue="isaramdev" />
      <Input label="Disabled" placeholder="Can't touch this" disabled />
    </div>
  )
}

/* ─── Badge Demo ──────────────────────────────────────────────── */
export function BadgeDemo() {
  return (
    <div className="space-y-5">
      <DemoSection title="Variants">
        <div className="flex flex-wrap gap-2">
          {['default','brand','success','danger','warning'].map((v) => (
            <Badge key={v} variant={v}>{v.charAt(0).toUpperCase() + v.slice(1)}</Badge>
          ))}
        </div>
      </DemoSection>
      <DemoSection title="With dot">
        <div className="flex flex-wrap gap-2">
          <Badge variant="success" dot>Online</Badge>
          <Badge variant="danger"  dot>Offline</Badge>
          <Badge variant="warning" dot>Away</Badge>
          <Badge variant="default" dot>Unknown</Badge>
        </div>
      </DemoSection>
      <DemoSection title="Sizes">
        <div className="flex flex-wrap items-center gap-2">
          <Badge size="sm">Small</Badge>
          <Badge size="md">Medium</Badge>
        </div>
      </DemoSection>
    </div>
  )
}

/* ─── Card Demo ───────────────────────────────────────────────── */
export function CardDemo() {
  return (
    <div className="space-y-4 max-w-sm">
      <Card>
        <Card.Header>
          <p className="text-sm font-semibold text-slate-800">Card with subcomponents</p>
        </Card.Header>
        <Card.Body>
          <p className="text-sm text-slate-500">Card.Header, Card.Body, and Card.Footer compose naturally without enforced structure.</p>
        </Card.Body>
        <Card.Footer>
          <div className="flex justify-end gap-2">
            <Button variant="ghost" size="sm">Cancel</Button>
            <Button size="sm">Confirm</Button>
          </div>
        </Card.Footer>
      </Card>

      <Card hoverable>
        <Card.Body>
          <div className="flex items-center gap-3">
            <Avatar name="Isabel Ramirez" size="md" status="online" />
            <div>
              <p className="text-sm font-medium text-slate-800">Isabel Ramirez</p>
              <p className="text-xs text-slate-400">Senior Frontend Engineer</p>
            </div>
          </div>
        </Card.Body>
      </Card>
    </div>
  )
}

/* ─── Modal Demo ──────────────────────────────────────────────── */
export function ModalDemo() {
  const [open, setOpen] = useState(false)
  return (
    <DemoSection>
      <Button onClick={() => setOpen(true)}>Open Modal</Button>
      <Modal open={open} onClose={() => setOpen(false)} title="Confirm Action" size="sm">
        <div className="space-y-4">
          <p className="text-sm text-slate-600">
            Are you sure you want to delete this item? This action cannot be undone.
          </p>
          <div className="flex justify-end gap-2">
            <Button variant="outline" size="sm" onClick={() => setOpen(false)}>Cancel</Button>
            <Button variant="danger" size="sm" onClick={() => setOpen(false)}>Delete</Button>
          </div>
        </div>
      </Modal>
    </DemoSection>
  )
}

/* ─── Toggle Demo ─────────────────────────────────────────────── */
export function ToggleDemo() {
  const [states, setStates] = useState({ notifications: true, darkMode: false, emails: false })
  const set = (key) => (v) => setStates((s) => ({ ...s, [key]: v }))

  return (
    <DemoSection>
      <div className="space-y-4">
        <Toggle checked={states.notifications} onChange={set('notifications')} label="Push notifications" />
        <Toggle checked={states.darkMode}      onChange={set('darkMode')}      label="Dark mode" />
        <Toggle checked={states.emails}        onChange={set('emails')}        label="Marketing emails" />
        <Toggle checked={false} onChange={() => {}} label="Disabled toggle" disabled />
      </div>
    </DemoSection>
  )
}

/* ─── Avatar Demo ─────────────────────────────────────────────── */
export function AvatarDemo() {
  return (
    <div className="space-y-5">
      <DemoSection title="Sizes">
        <div className="flex items-end gap-4">
          {['xs','sm','md','lg','xl'].map((s) => (
            <Avatar key={s} name="Isabel Ramirez" size={s} />
          ))}
        </div>
      </DemoSection>
      <DemoSection title="Status indicators">
        <div className="flex items-center gap-4">
          <Avatar name="Isabel Ramirez" size="md" status="online" />
          <Avatar name="Alex Smith"     size="md" status="busy"   />
          <Avatar name="Jamie Lee"      size="md" status="away"   />
          <Avatar name="Sam Torres"     size="md" status="offline"/>
        </div>
      </DemoSection>
      <DemoSection title="Initials color palette">
        <div className="flex items-center gap-3 flex-wrap">
          {['Alice', 'Bob Chen', 'Carlos D', 'Diana E', 'Eve F'].map((n) => (
            <Avatar key={n} name={n} size="md" />
          ))}
        </div>
      </DemoSection>
    </div>
  )
}
