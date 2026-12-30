import type * as React from 'react'

import { cn } from '~/lib/utils'

const fieldClass =
  'w-full rounded-md border-2 border-input bg-card px-4 py-2.5 text-[1.0625rem] text-foreground outline-none focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/50'

function Input({ className, ...props }: React.ComponentProps<'input'>) {
  return (
    <input
      data-slot="input"
      className={cn(fieldClass, 'min-h-12', className)}
      {...props}
    />
  )
}

function Textarea({ className, ...props }: React.ComponentProps<'textarea'>) {
  return (
    <textarea
      data-slot="textarea"
      className={cn(fieldClass, 'min-h-32', className)}
      {...props}
    />
  )
}

/** Liste de choix du navigateur : la plus simple à utiliser au téléphone. */
function NativeSelect({ className, ...props }: React.ComponentProps<'select'>) {
  return (
    <select
      data-slot="select"
      className={cn(fieldClass, 'min-h-12', className)}
      {...props}
    />
  )
}

export { Input, NativeSelect, Textarea }
