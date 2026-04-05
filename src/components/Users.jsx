import { useEffect, useState } from "react";
export default function Users() {
    const [users, setUsers] = useState([]);
    const [loading, setLoading]= useState(true);
    const [error, setError]= useState("");

    useEffect(() => {
        fetch('https://jsonplaceholder.typicode.com/users')
        
      .then(response => response.json())
      .then(data => { setUsers(data); 
        setLoading(false);
      
    })

    .catch((error)=> {
    setError("Error fetching");
    setLoading(false);
});

}, []);

if (loading) return 
<p> Loading...</p>;
if (error) return 
<p> {error} </p>;

return (

    <div> 
        {users.map ((user => (
            <div key={users.id}>
                <p> {users.name}</p>
                <p> {users.email}</p>
                </div>
                ))} 
       
</div> 
         ) ;
           }         