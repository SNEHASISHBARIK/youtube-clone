import React, { useEffect, useState } from "react";
import './Recommended.css'
import { API_KEY, value_converter } from "../../Data";
import { Link } from "react-router-dom";

const Recommended = ({ categoryId }) => {

    const [apiData, setApiData] = useState([]);

    const fetchRecommendedData = async () => {
        try {
            const relatedVideo_url = `https://youtube.googleapis.com/youtube/v3/videos?part=snippet,contentDetails,statistics&chart=mostPopular&maxResults=20&videoCategoryId=${categoryId}&key=${API_KEY}`;
            const response = await fetch(relatedVideo_url);
            const data = await response.json();
            if (data.items) {
                setApiData(data.items);
            }
        } catch (error) {
            console.error("Could not fetch recommended videos", error);
        }
    }

    useEffect(() => {
        if (categoryId) {
            fetchRecommendedData();
        }
    }, [categoryId])

    return (
        <div className="recommended">
            {apiData.map((item) => (
                <Link to={`/video/${item.snippet.categoryId}/${item.id}`} key={item.id} className="side-video-list">
                    <img src={item.snippet.thumbnails.medium.url} alt={item.snippet.title} />
                    <div className="vid-info">
                        <h4>{item.snippet.title}</h4>
                        <p className="channel-name">{item.snippet.channelTitle}</p>
                        <p className="views-time">{value_converter(item.statistics.viewCount)} Views</p>
                    </div>
                </Link>
            ))}
        </div>
    )
}


export default Recommended