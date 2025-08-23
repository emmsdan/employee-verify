import * as React from "react"

import { cn } from "~/ui/lib/utils"
import { GeneralInput } from "./input-general"
import { InputPassword } from "./input-password"

function Input({ className, type, ...props }: React.ComponentProps<"input">) {
  if(type === 'password'){
    return (
      <InputPassword
        className={className}
        {...props}
      />
    )
  }
  return (
    <GeneralInput
      type={type}
      {...props}
    />
  )
}

export { Input }
