import React, { useEffect, useState } from 'react'
import './PlayVideo.css'
import { API_KEY, value_converter } from '../../Data'
import moment from 'moment'

import like from '../../assets/like.png'
import dislike from '../../assets/dislike.png'
import share from '../../assets/share.png'
import save from '../../assets/save.png'


const PlayVideo = ({ VideoId }) => {

    const [apiData, setApiData] = useState(null);
    const [channelData, setChannelData] = useState(null);
    const [commentData, setCommentData] = useState([]);

    const fetchVideoData = async () => {
        try {
            const videoDetails_url = `https://youtube.googleapis.com/youtube/v3/videos?part=snippet,contentDetails,statistics&id=${VideoId}&key=${API_KEY}`;
            const response = await fetch(videoDetails_url);
            const data = await response.json();
            setApiData(data.items[0]);
        } catch (error) {
            console.error("Error fetching video data:", error);
        }
    }

    const fetchOtherData = async () => {
        if (apiData) {
            try {
                // Fetching channel data
                const channelData_url = `https://youtube.googleapis.com/youtube/v3/channels?part=snippet,statistics&id=${apiData.snippet.channelId}&key=${API_KEY}`;
                const channelResponse = await fetch(channelData_url);
                const channelJson = await channelResponse.json();
                setChannelData(channelJson.items[0]);

                // Fetching comment data
                const comment_url = `https://youtube.googleapis.com/youtube/v3/commentThreads?part=snippet,replies&videoId=${VideoId}&key=${API_KEY}`;
                const commentResponse = await fetch(comment_url);
                const commentJson = await commentResponse.json();
                setCommentData(commentJson.items);
            } catch (error) {
                console.error("Error fetching other data:", error);
            }
        }
    }

    useEffect(() => {
        fetchVideoData();
    }, [VideoId])

    useEffect(() => {
        fetchOtherData();
    }, [apiData])


    return (
        <div className='play-video' >
            <iframe src={`https://www.youtube.com/embed/${VideoId}?autoplay=1`} frameBorder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerPolicy="strict-origin-when-cross-origin" allowFullScreen></iframe>
            <h3>{apiData ? apiData.snippet.title : "Title Here"}</h3>
            <div className="play-video-info">
                <p>{apiData ? value_converter(apiData.statistics.viewCount) : "16K"} Views &bull; {apiData ? moment(apiData.snippet.publishedAt).fromNow() : ""}</p>
                <div className="video-actions">
                    <div className="like-dislike">
                        <span><img src={like} alt="like" /> {apiData ? value_converter(apiData.statistics.likeCount) : 155}</span>
                        <span><img src={dislike} alt="" /></span>
                    </div>
                    <div className="action-btn"><span><img src={share} alt="share" /> Share</span></div>
                    <div className="action-btn"><span><img src={save} alt="save" /> Save</span></div>
                </div>
            </div>
            <hr />
            <div className="publisher">
                <img src={channelData ? channelData.snippet.thumbnails.default.url : ""} alt="channel" />
                <div>
                    <p>{apiData ? apiData.snippet.channelTitle : ""}</p>
                    <span>{channelData ? value_converter(channelData.statistics.subscriberCount) : "1M"} Subscribers</span>
                </div>
                <button>Subscribe</button>
            </div>
            <div className="vid-description">
                <p>{apiData ? apiData.snippet.description.slice(0, 250) : "Description Here"}</p>
                <hr />
                <h4>{apiData ? value_converter(apiData.statistics.commentCount) : 102} Comments</h4>
                {commentData.map((item, index) => {
                    return (
                        <div key={index} className="comment">
                            <img src={item.snippet.topLevelComment.snippet.authorProfileImageUrl} alt="commenter profile" />
                            <div>
                                <h3>{item.snippet.topLevelComment.snippet.authorDisplayName} <span>{moment(item.snippet.topLevelComment.snippet.publishedAt).fromNow()}</span></h3>
                                <p dangerouslySetInnerHTML={{ __html: item.snippet.topLevelComment.snippet.textDisplay }}></p>
                                <div className="comment-saction">
                                    <img src={like} alt="like" />
                                    <span>{value_converter(item.snippet.topLevelComment.snippet.likeCount)}</span>
                                    <img src={dislike} alt="dislike" />
                                </div>
                            </div>
                        </div>
                    )
                })}
            </div>

        </div>
    )
}

export default PlayVideo