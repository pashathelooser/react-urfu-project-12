import { createContext, useContext } from 'react'
import { useStore } from 'zustand'

export const AuthStoreContext = createContext(null)

export const useAuthStore = (selector) => useStore(useContext(AuthStoreContext), selector)

export const UiStoreContext = createContext(null)

export const useUiStore = (selector) => useStore(useContext(UiStoreContext), selector)