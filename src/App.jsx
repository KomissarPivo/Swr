import { SWRConfig } from 'swr'
import { useState } from 'react'
import Delete from './components/Delete'
import Infinite from './components/Infinite'
import Search from './components/Search'

const preloadedData = {
  '/api/posts': [
    { id: 1, title: 'Предзагруженный пост 1', body: 'Этот пост был загружен на сервере', userId: 1 },
    { id: 2, title: 'Предзагруженный пост 2', body: 'Этот пост также был загружен на сервере', userId: 1 }
  ],
  'https://jsonplaceholder.typicode.com/posts?_page=1&_limit=3': [
    { id: 1, title: 'SSR Пост 1', body: 'Загружен при SSR', userId: 1 },
    { id: 2, title: 'SSR Пост 2', body: 'Тоже загружен при SSR', userId: 1 },
    { id: 3, title: 'SSR Пост 3', body: 'И этот загружен при SSR', userId: 1 }
  ]
}

function AppContent() {
  const [view, setView] = useState('delete')

  return (
    <div>
      <div>
        <button onClick={() => setView('delete')}>Удаление постов</button>
        <button onClick={() => setView('infinite')}>Бесконечная лента</button>
        <button onClick={() => setView('search')}>Поиск постов</button>
      </div>

      {view === 'delete' && <Delete />}
      {view === 'infinite' && <Infinite />}
      {view === 'search' && <Search />}
    </div>
  )
}

function App() {
  return (
    <SWRConfig value={{ 
      fallback: preloadedData,
      revalidateOnFocus: false,
      revalidateOnReconnect: false
    }}>
      <AppContent />
    </SWRConfig>
  )
}

export default App