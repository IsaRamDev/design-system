/**
 * Central registry of all design system components.
 * Each entry defines the component's metadata, usage code, and props API.
 * This is a plain JS module — imported by the Next.js server component page.
 */

export const REGISTRY = {
  button: {
    title:       'Button',
    description: 'Triggers actions or navigation. Supports multiple variants, sizes, a loading state, and icon slots. Built with forwardRef so it works with form libraries and third-party tools.',
    usage: `import { Button } from '@/components/ui'

// Primary (default)
<Button>Save changes</Button>

// With variant and size
<Button variant="outline" size="lg">Cancel</Button>

// Loading state
<Button loading>Saving…</Button>

// With icons
<Button leftIcon={<PlusIcon />}>New item</Button>`,
    props: [
      { name: 'variant',   type: "'primary' | 'secondary' | 'outline' | 'ghost' | 'danger'", default: "'primary'", description: 'Visual style of the button.' },
      { name: 'size',      type: "'sm' | 'md' | 'lg'", default: "'md'", description: 'Controls padding and font size.' },
      { name: 'loading',   type: 'boolean', default: 'false', description: 'Shows a spinner and disables interaction.' },
      { name: 'disabled',  type: 'boolean', default: 'false', description: 'Prevents interaction and reduces opacity.' },
      { name: 'leftIcon',  type: 'ReactNode', default: '—', description: 'Element rendered before children.' },
      { name: 'rightIcon', type: 'ReactNode', default: '—', description: 'Element rendered after children.' },
      { name: 'className', type: 'string', default: "''", description: 'Additional Tailwind classes.' },
    ],
  },

  input: {
    title:       'Input',
    description: 'Text input with built-in label association using useId(), validation states, and helper text. Accessible by default — aria-invalid and aria-describedby are set automatically.',
    usage: `import { Input } from '@/components/ui'

// Default
<Input label="Email" placeholder="you@example.com" />

// With validation
<Input
  label="Username"
  error="Username is already taken."
  defaultValue="isadev"
/>

// Success state
<Input label="Username" success defaultValue="isaramdev" />`,
    props: [
      { name: 'label',      type: 'string',  default: '—',     description: 'Visible label, correctly associated via useId().' },
      { name: 'helperText', type: 'string',  default: '—',     description: 'Hint text displayed below the field.' },
      { name: 'error',      type: 'string',  default: '—',     description: 'Error message. Sets aria-invalid and red border.' },
      { name: 'success',    type: 'boolean', default: 'false', description: 'Green border and checkmark icon.' },
      { name: 'size',       type: "'sm' | 'md' | 'lg'", default: "'md'", description: 'Controls field size.' },
      { name: 'required',   type: 'boolean', default: 'false', description: 'Adds visual asterisk and required attribute.' },
      { name: 'disabled',   type: 'boolean', default: 'false', description: 'Disables the field.' },
    ],
  },

  badge: {
    title:       'Badge',
    description: 'Compact label for statuses, categories, or counts. Accepts a colored dot indicator and comes in five semantic variants.',
    usage: `import { Badge } from '@/components/ui'

<Badge variant="success" dot>Active</Badge>
<Badge variant="danger">Deprecated</Badge>
<Badge variant="brand" size="sm">New</Badge>`,
    props: [
      { name: 'variant', type: "'default' | 'brand' | 'success' | 'danger' | 'warning'", default: "'default'", description: 'Color scheme of the badge.' },
      { name: 'size',    type: "'sm' | 'md'", default: "'md'", description: 'Controls padding and font size.' },
      { name: 'dot',     type: 'boolean', default: 'false', description: 'Prepends a colored status dot.' },
    ],
  },

  card: {
    title:       'Card',
    description: 'Content container using a compound component pattern. Card.Header, Card.Body, and Card.Footer are optional subcomponents — use any combination without enforced structure.',
    usage: `import { Card } from '@/components/ui'

<Card>
  <Card.Header>
    <h3>Title</h3>
  </Card.Header>
  <Card.Body>
    <p>Content goes here.</p>
  </Card.Body>
  <Card.Footer>
    <Button size="sm">Action</Button>
  </Card.Footer>
</Card>

// Hoverable (clickable cards)
<Card hoverable onClick={handleClick}>
  <Card.Body>Click me</Card.Body>
</Card>`,
    props: [
      { name: 'hoverable', type: 'boolean', default: 'false', description: 'Adds lift shadow and scale on hover.' },
      { name: 'className', type: 'string',  default: "''",    description: 'Extra classes on the root element.' },
    ],
  },

  modal: {
    title:       'Modal',
    description: 'Accessible dialog overlay. Traps focus within the dialog, closes on Escape key press, locks background scroll, and restores it on unmount.',
    usage: `import { Modal } from '@/components/ui'
import { useState } from 'react'

function Example() {
  const [open, setOpen] = useState(false)

  return (
    <>
      <Button onClick={() => setOpen(true)}>Open</Button>
      <Modal
        open={open}
        onClose={() => setOpen(false)}
        title="Confirm"
        size="sm"
      >
        <p>Are you sure?</p>
      </Modal>
    </>
  )
}`,
    props: [
      { name: 'open',      type: 'boolean',    required: true, default: '—',    description: 'Controls visibility.' },
      { name: 'onClose',   type: '() => void', required: true, default: '—',    description: 'Called when the user dismisses the modal.' },
      { name: 'title',     type: 'string',     default: '—',   description: 'Dialog title (used for aria-labelledby).' },
      { name: 'size',      type: "'sm' | 'md' | 'lg'", default: "'md'", description: 'Max width of the dialog.' },
    ],
  },

  toggle: {
    title:       'Toggle',
    description: 'Controlled boolean switch. Uses role="switch" for correct ARIA semantics and animates smoothly between states.',
    usage: `import { Toggle } from '@/components/ui'
import { useState } from 'react'

function Example() {
  const [enabled, setEnabled] = useState(false)

  return (
    <Toggle
      checked={enabled}
      onChange={setEnabled}
      label="Enable notifications"
    />
  )
}`,
    props: [
      { name: 'checked',  type: 'boolean',            required: true, default: '—',    description: 'Controlled state of the toggle.' },
      { name: 'onChange', type: '(value: boolean) => void', required: true, default: '—', description: 'Called with the new boolean value.' },
      { name: 'label',    type: 'string',  default: '—',    description: 'Visible label next to the switch.' },
      { name: 'disabled', type: 'boolean', default: 'false', description: 'Prevents interaction.' },
      { name: 'size',     type: "'sm' | 'md'", default: "'md'", description: 'Controls switch dimensions.' },
    ],
  },

  avatar: {
    title:       'Avatar',
    description: 'Displays a user\'s profile image with an automatic initials fallback. The initials background color is derived deterministically from the name, so the same person always gets the same color.',
    usage: `import { Avatar } from '@/components/ui'

// With image
<Avatar src="/photo.jpg" name="Isabel Ramirez" size="md" />

// Initials fallback (auto-generated)
<Avatar name="Isabel Ramirez" size="lg" />

// With status indicator
<Avatar name="Isabel Ramirez" status="online" />`,
    props: [
      { name: 'name',   type: 'string', required: true, default: '—',    description: 'Used for alt text and initials fallback.' },
      { name: 'src',    type: 'string', default: '—',    description: 'Image URL. Falls back to initials if omitted or broken.' },
      { name: 'size',   type: "'xs' | 'sm' | 'md' | 'lg' | 'xl'", default: "'md'", description: 'Controls width/height.' },
      { name: 'status', type: "'online' | 'offline' | 'busy' | 'away'", default: '—', description: 'Colored dot indicator on the bottom-right.' },
    ],
  },
}

/** Returns metadata for a component slug. */
export function getComponentData(slug) {
  return REGISTRY[slug] ?? null
}

/** Returns all valid slugs for generateStaticParams. */
export function getAllSlugs() {
  return Object.keys(REGISTRY)
}
