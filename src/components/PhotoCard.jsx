import React from 'react'
import { Link } from 'react-router-dom';


const PhotoCard = ({photo}) => {
    const thumb = `https://picsum.photos/id/${photo.id}/400/300`;
    return (
        <Link to={`/photo/${photo.id}`}
        >
            <img
            src={thumb}
            alt={photo.author}
            loading='lazy'
            className='w-full h-48 object-cover'>
            </img>
            <div>
                <p className='font-semibold text-gray-500'> {photo.author}</p>
            </div>

        </Link>
    )
}

export default PhotoCard