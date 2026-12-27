import type {ReactNode} from "react"
import "./observatory.css"
import "../instrument.css"

export default function ObservatoryLayout({children}:{children:ReactNode}) {
  return <div className="ao">{children}</div>
}
