import * as React from "react"

import { cn } from "~/ui/lib/utils"
import { GeneralInput } from "./input-general"
import { InputPassword } from "./input-password"

function Input({ type, ...props }: React.ComponentProps<"input">) {
  if(type === 'password'){
    return (
      <InputPassword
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
