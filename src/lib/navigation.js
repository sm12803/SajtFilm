import { createContext, useContext } from 'react'

export const FilmNavigation = createContext(null)
export const useFilmNavigation = () => useContext(FilmNavigation)
