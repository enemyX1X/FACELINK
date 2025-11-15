export default function PostCard({post}){
  return (<div style={{border:'1px solid #ccc', padding:10}}>
    <div><strong>{post.author}</strong></div>
    <div>{post.content}</div>
  </div>)
}
