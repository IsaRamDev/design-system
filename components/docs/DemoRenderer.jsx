'use client'
import {
  ButtonDemo, InputDemo, BadgeDemo,
  CardDemo, ModalDemo, ToggleDemo, AvatarDemo,
} from './demos/AllDemos'

const DEMO_MAP = {
  button:  ButtonDemo,
  input:   InputDemo,
  badge:   BadgeDemo,
  card:    CardDemo,
  modal:   ModalDemo,
  toggle:  ToggleDemo,
  avatar:  AvatarDemo,
}

/**
 * Renders the interactive demo for a given component slug.
 * Lives in its own client boundary so the parent page stays a server component.
 */
export default function DemoRenderer({ slug }) {
  const Demo = DEMO_MAP[slug]
  if (!Demo) return (
    <p className="text-sm text-slate-400 italic">No demo available for "{slug}".</p>
  )
  return <Demo />
}
