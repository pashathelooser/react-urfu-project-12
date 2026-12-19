import { create } from 'zustand'

export const createUiStore = () =>
  create((set) => ({
    currentChannelId: null,
    setCurrentChannelId: (id) => set({ currentChannelId: id }),
    modal: null,
    openModal: (modal) => set({ modal }),
    closeModal: () => set({ modal: null }),
  }))