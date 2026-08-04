export default function Post ({post}){
    const {title, body, userId} = post;
    return (
        <div className="card">
            <h4>Title :{title} </h4>
            <h6>Body: {body}</h6>
            <h1>User Id: {userId}</h1>
        </div>
    )
}