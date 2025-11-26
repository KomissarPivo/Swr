import { useFetchWithErrorHandling } from '../hooks/useFetchWithErrorHandling'

function Delete() {
  const { data: posts, error, mutate } = useFetchWithErrorHandling(
    'https://jsonplaceholder.typicode.com/posts'
  )

  const handleDelete = async (postId) => {
    const optimisticPosts = posts.filter(post => post.id !== postId)
    mutate(optimisticPosts, false)
    
    setTimeout(() => {
      console.log('Пост удален на сервере:', postId)
    }, 1000)
  }

  if (error) {
    if (error.status === 404) return <div>Ошибка 404: Посты не найдены</div>
    if (error.status === 500) return <div>Ошибка 500: Проблема с сервером</div>
    return <div>Ошибка: {error.message}</div>
  }
  
  if (!posts) return <div>Загрузка...</div>

  return (
    <div>
      <h2>Список постов ({posts.length})</h2>
      
      <div>
        {posts.slice(0, 5).map(post => (
          <div key={post.id}>
            <div>
              <h3>{post.title}</h3>
              <button onClick={() => handleDelete(post.id)}>Удалить</button>
            </div>
            <p>{post.body}</p>
          </div>
        ))}
      </div>
    </div>
  )
}

export default Delete