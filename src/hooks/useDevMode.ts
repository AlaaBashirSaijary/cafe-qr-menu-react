import { createContext, useContext } from 'react'

export const DevModeContext = createContext(false)

/** hook صغير فوق useContext: أي كومبوننت بيعرف إذا وضع المطوّر شغّال بدون ما نمرّر props */
export const useDevMode = () => useContext(DevModeContext)
