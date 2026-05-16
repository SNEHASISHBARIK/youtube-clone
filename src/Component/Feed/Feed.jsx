import React, { useEffect, useState } from 'react'
import './Feed.css'
import { Link } from 'react-router-dom'
import { API_KEY, value_converter } from '../../Data'
import moment from 'moment'

// Mock data
const mockData = [
  {
    id: '1',
    snippet: {
      title: 'Learn React Hooks in 2024',
      channelTitle: 'Web Dev Simplified',
      thumbnails: {
        medium: {
          url: 'https://via.placeholder.com/320x180?text=React+Hooks'
        }
      },
      categoryId: '28',
      publishedAt: '2024-01-01T00:00:00Z'
    },
    statistics: {
      viewCount: '125000'
    }
  },
  {
    id: '2',
    snippet: {
      title: 'JavaScript Tutorial for Beginners',
      channelTitle: 'The Net Ninja',
      thumbnails: {
        medium: {
          url: 'https://via.placeholder.com/320x180?text=JavaScript'
        }
      },
      categoryId: '28',
      publishedAt: '2024-01-08T00:00:00Z'
    },
    statistics: {
      viewCount: '250000'
    }
  }
]

const Feed = ({ category }) => {
  const [data, setData] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  const fetchData = async () => {
    setLoading(true)
    setError(null)

    try {
      if (API_KEY === 'YOUR_API_KEY') {
        setData(mockData)
        return
      }

      const baseUrl =
        'https://youtube.googleapis.com/youtube/v3/videos?part=snippet,contentDetails,statistics&chart=mostPopular&regionCode=IN&maxResults=20'
      const videoList_url = category
        ? `${baseUrl}&videoCategoryId=${category}&key=${API_KEY}`
        : `${baseUrl}&key=${API_KEY}`

      const response = await fetch(videoList_url)
      const result = await response.json()

      if (!response.ok || !result.items) {
        throw new Error(result.error?.message || 'Failed to load videos')
      }

      setData(result.items)
    } catch (fetchError) {
      console.error(fetchError)
      setError('Could not load videos. Showing sample content instead.')
      setData(mockData)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchData()
  }, [category])

  if (loading) {
    return <h1>Loading...</h1>
  }

  return (
    <div className="feed">
      {error && <div className="error-message">{error}</div>}

      {data.map((item) => {
        const snippet = item.snippet || {}
        const thumbnail = snippet.thumbnails?.medium?.url || ''
        const title = snippet.title || 'No Title'
        const channelTitle = snippet.channelTitle || 'Unknown Channel'
        const publishedAt = snippet.publishedAt || ''
        const categoryId = snippet.categoryId || category || '0'
        const views = item.statistics?.viewCount || '0'

        return (
          <Link
            to={`/video/${categoryId}/${item.id}`}
            className="card"
            key={item.id}
          >
            <img src={thumbnail} alt={title} />
            <h2>{title}</h2>
            <h3>{channelTitle}</h3>
            <p>
              {value_converter(views)} views &bull; {publishedAt ? moment(publishedAt).fromNow() : 'Unknown'}
            </p>
          </Link>
        )
      })}
    </div>
  )
}

export default Feed;