import { useEffect, useMemo, useState } from "react"
import { PostsApi } from "../../api/PostsApi"
import type { Post } from "../../types/PostInterface"
import Styles from './Posts.module.css'
import PostsFilter from "../PostsFilter/PostsFilter"

export default function Posts() {
    const [posts, setPosts] = useState<Post[]>([])
    const [filter, setFilter] = useState('')

    const api = useMemo(() => new PostsApi(), [])

    useEffect(() => {
        (async () => {
            const postArr = await api.getPosts()
            setPosts(postArr)
        })()
    }, [api])

    const filteredPosts = useMemo(() => {
        return posts.filter((post) =>
            post.title.toLowerCase().includes(filter.toLowerCase())
        )
    }, [posts, filter])

    if (posts.length === 0) {
        return <div>Posts not found</div>
    }

    return (
        <>
            <PostsFilter filter={filter} setFilter={setFilter} />
            <div className={Styles.wrapper}>
                {filteredPosts.map((post) => (
                    <div className={Styles.post} key={post.id}>
                        <h1>{post.title}</h1>
                        <p>{post.body}</p>
                    </div>
                ))}
            </div>
        </>
    )
}