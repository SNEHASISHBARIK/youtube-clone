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
      categoryId: '28'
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
      categoryId: '28'
    },
    statistics: {
      viewCount: '250000'
    }
  }
]

const Feed = ({ category }) => {

  const [data, setData] = useState([])
  const [loading, setLoading] = useState(true)

  const fetchData = async () => {

    try {

      if (API_KEY === "YOUR_API_KEY") {
        setData(mockData)
        setLoading(false)
        return
      }

      const videoList_url =
        `https://youtube.googleapis.com/youtube/v3/videos?part=snippet,contentDetails,statistics&chart=mostPopular&regionCode=IN&maxResults=20&videoCategoryId=${category}&key=${API_KEY}`

      const response = await fetch(videoList_url)
      const result = await response.json()

      setData(result.items)

    } catch (error) {
      console.log(error)
      setData(mockData)
    }

    setLoading(false)
  }

  useEffect(() => {
    fetchData()
  }, [category])

  if (loading) {
    return <h1>Loading...</h1>
  }

  return (
    <div className="feed">

      {data.map((item) => (

        <Link
          to={`/video/${item.snippet.categoryId}/${item.id}`}
          className='card'
          key={item.id}
        >

          <img
            src={item.snippet.thumbnails.medium.url}
            alt={item.snippet.title}
          />

          <h2>{item.snippet.title}</h2>

          <h3>{item.snippet.channelTitle}</h3>

          <p>
            {value_converter(item.statistics.viewCount)} views &bull; {moment(item.snippet.publishedAt).fromNow()}
          </p>

        </Link>

      ))}

    </div>
  )
}

export default Feed;