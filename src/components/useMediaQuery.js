import { useSyncExternalStore } from "react"

const subscribe = (query) => (notify) => {
  const mq = window.matchMedia(query)
  mq.addEventListener("change", notify)
  return () => mq.removeEventListener("change", notify)
}

export default function useMediaQuery(query) {
  return useSyncExternalStore(
    subscribe(query),
    () => window.matchMedia(query).matches,
    () => false,
  )
}
