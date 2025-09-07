import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import './App.css'
import PokemonsList from './views/pokemons/list'

const queryClient = new QueryClient()

function App() {

  return (
    <QueryClientProvider client={queryClient}>
      <BrowserRouter>
        <Routes>
          <Route path='/' element={<PokemonsList />} />
        </Routes>
      </BrowserRouter>
    </QueryClientProvider>
  )
}

export default App
