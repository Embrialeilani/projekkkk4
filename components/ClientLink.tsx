// components/ClientLink.tsx
"use client"
import Link from "next/link"
import React from "react"

type Props = React.ComponentProps<typeof Link> & {
  /** Optional serializable id to track clicks from server components */
  trackId?: number
}

export default function ClientLink({ trackId, children, ...props }: Props) {
  function handleClick() {
    if (typeof trackId !== 'undefined') {
      // client-side tracking / debugging
      // replace with real analytics if needed
      console.log('Navigating to berita ID:', trackId)
    }
  }

  return (
    <Link {...props} onClick={handleClick}>
      {children}
    </Link>
  )
}