import { useState, useEffect } from 'react'
import { useFetchWithErrorHandling } from '../hooks/useFetchWithErrorHandling'

function Infinite() {
  const [page, setPage] = useState(1)
  const { data: posts, error } = useFetchWithErrorHandling(
    `https://jsonplaceholder.typicode.com/posts?_page=${page}&_limit=3`
  )

  useEffect(() => {
    if (posts && posts.length > 0) {
      const nextPage = page + 1
      console.log(`Prefetching page ${nextPage}`)
    }
  }, [page, posts])

  const handleAddPost = () => {
    alert('Добавлен новый пост!')
  }

  if (error) {
    if (error.status === 404) return <div>Ошибка 404: Страница не найдена</div>
    if (error.status === 500) return <div>Ошибка 500: Проблема с сервером</div>
    return <div>Ошибка: {error.message}</div>
  }
  
  if (!posts) return <div>Загрузка...</div>

  return (
    <div>
      <div>
        <h2>Лента постов</h2>
        <button onClick={handleAddPost}>+ Добавить пост</button>
      </div>

      <div>
        {posts.map(post => (
          <div key={post.id}>
            <h3>{post.title}</h3>
            <p>{post.body}</p>
          </div>
        ))}
      </div>

      <div>
        <button 
          onClick={() => setPage(prev => Math.max(1, prev - 1))}
          disabled={page === 1}
        >
          Назад
        </button>
        <span>Страница {page}</span>
        <button onClick={() => setPage(prev => prev + 1)}>Вперед</button>
      </div>
    </div>
  )
}

export default Infinite