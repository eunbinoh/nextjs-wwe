'use client'  

import { useState } from 'react'
import post from '../../data/post'
import { Card as CardUI, CardContent } from '@/components/ui/card'
import Image from 'next/image'
import '../globals.css'

export default function Post() {
  const [posts, setPosts] = useState<any[]>(post);

  return (
    <div className="post-container">
      {posts.map((p: any) => {
        return (
          <CardUI key={p.id}>
            <CardContent>
              <div key={p.id} className="posts">
                <div className="posts-contents">
                  <div className="posts-contents-header">
                    <div className="author-name">@ {p.author}</div>
                    <div className="like-button">
                      <img 
                        width="18" 
                        height="18" 
                        src="/assets/icon/like-post.svg" 
                        alt="Like" 
                      /> 
                      <span>{p.likeCnt}</span>
                    </div>
                  </div> 
                  <div className="posts-contents-box">
                    <div className="posts-img">
                      {p.imgFile === '' ? (
                        <Image
                          width={100}
                          height={50}
                          className="no-Image" 
                          src="/assets/icon/photo.svg" 
                          alt="No Image" 
                          loading="lazy"
                        /> 
                      ) : (
                        <Image
                          width={100}
                          height={100}
                          src={`/assets/images/${p.imgFile}`} 
                          alt="Post Image" 
                          loading="lazy"
                        /> 
                      )}
                      <button className="item-button"> 
                        #Item
                      </button> 
                    </div>
                    <div className="posts-context"> 
                      <textarea readOnly value={p.context} />
                      <br/>
                    </div> 
                  </div>
                </div>
              </div>
            </CardContent>
          </CardUI>
        );
      })}
    </div> 
  )
}