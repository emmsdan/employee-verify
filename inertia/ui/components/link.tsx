import React from "react"

export const Link: React.FC<React.PropsWithChildren<HTMLAnchorElement['attributes']>> = (props)=>{
    return <a {...props} />
}