export default function Friend ({friend}){

    const {name} = friend;
    const {email}= friend;
    const {username}= friend;
    const {phone}= friend;
    return(
        <div className="card">
            <h1>Name: {name} </h1>
            <h1>Email: {email} </h1>
            <h2>User Name: {username}</h2>
            <h1>Phone: {phone}</h1>
        </div>
    )


}