import { useState, useEffect } from 'react'
import { useFetchWithErrorHandling } from '../hooks/useFetchWithErrorHandling'

function Search() {
  const [searchTerm, setSearchTerm] = useState('')
  const [debouncedSearch, setDebouncedSearch] = useState('')

  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedSearch(searchTerm)
    }, 500)

    return () => clearTimeout(timer)
  }, [searchTerm])

  const { data: posts, error, isLoading } = useFetchWithErrorHandling(
    debouncedSearch ? `https://jsonplaceholder.typicode.com/posts?q=${debouncedSearch}` : null
  )

  const handleSearch = (e) => {
    setSearchTerm(e.target.value)
  }

  return (
    <div>
      <div>
        <h2>Поиск постов</h2>
      </div>

      <div>
        <input
          type="text"
          placeholder="Введите поисковый запрос..."
          value={searchTerm}
          onChange={handleSearch}
        />
        <div>
          {debouncedSearch && (
            <span>Поиск: "{debouncedSearch}"</span>
          )}
        </div>
      </div>

      {error && (
        <div>
          {error.status === 404 ? 'Ошибка 404: Ничего не найдено' : 
           error.status === 500 ? 'Ошибка 500: Проблема с сервером' : 
           `Ошибка: ${error.message}`}
        </div>
      )}

      {isLoading && debouncedSearch && (
        <div>Поиск...</div>
      )}

      {!debouncedSearch && (
        <div>Введите поисковый запрос для отображения результатов</div>
      )}

      {debouncedSearch && posts && (
        <div>
          <h3>Найдено постов: {posts.length}</h3>
          
          <div>
            {posts.length > 0 ? (
              posts.slice(0, 10).map(post => (
                <div key={post.id}>
                  <h3>{post.title}</h3>
                  <p>{post.body}</p>
                  <small>Post ID: {post.id}</small>
                </div>
              ))
            ) : (
              <div>Посты не найдены</div>
            )}
          </div>
        </div>
      )}
    </div>
  )
}

export default Search