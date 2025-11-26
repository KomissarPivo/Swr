import useSWR from 'swr'

const fetcher = async (url) => {
  const res = await fetch(url)
  if (!res.ok) {
    const error = new Error('Ошибка при загрузке данных')
    error.status = res.status
    throw error
  }
  return res.json()
}

export function useFetchWithErrorHandling(key, options = {}) {
  const swr = useSWR(key, fetcher, {
    onErrorRetry: (error, key, config, revalidate, { retryCount }) => {
      if (error.status === 404) return
      if (error.status === 500) return
      if (retryCount >= 3) return
      setTimeout(() => revalidate({ retryCount }), 2000)
    },
    ...options
  })

  return {
    ...swr,
    error: swr.error ? {
      message: swr.error.message,
      status: swr.error.status
    } : null
  }
}