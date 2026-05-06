import type { Dispatch, SetStateAction } from "react";

interface IPostsFilter {
    filter: string;
    setFilter: Dispatch<SetStateAction<string>>
}

export default function PostsFilter({ filter, setFilter}: IPostsFilter) {
    console.log(setFilter)
  return (
    <div>
        <input value={filter} onChange={(e) => setFilter(e.target.value)} />
    </div>
  )
}
