'use client'

import { useState } from 'react'

export default function LikeButton() {
    // État pour compter le nombre de likes
    const [likes, setLikes] = useState(0)

    // État pour savoir si l'utilisateur a déjà liké
    const [liked, setLiked] = useState(false)

    function handleLike() {
        // Si déjà liké, on retire le like
        if (liked) {
            setLikes((l) => l - 1)
            setLiked(false)
        }
        // Sinon, on ajoute un like
        else {
            setLikes((l) => l + 1)
            setLiked(true)
        }
    }

    return (
        <div className="flex items-center gap-4">
            <button
                onClick={handleLike}
                className={`flex items-center gap-2 px-4 py-2 rounded-lg border transition-all ${
                    liked
                        ? 'border-red-500 bg-red-500/10 text-red-400'
                        : 'border-gray-700 text-gray-400 hover:border-red-500 hover:text-red-400'
                }`}
            >
                <span className="text-lg">{liked ? '❤️' : '🤍'}</span>

                <span className="text-sm font-medium">
          {likes} {likes === 1 ? 'like' : 'likes'}
        </span>
            </button>

            <p className="text-xs text-gray-500">
                {liked ? 'Merci !' : 'Cet article vous a été utile ?'}
            </p>
        </div>
    )
}