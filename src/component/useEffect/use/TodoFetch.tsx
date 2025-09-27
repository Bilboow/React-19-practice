import { use } from "react";

const fetchData = async ()=>{
    const res = await fetch("https://jsonplaceholder.typicode.com/todos/1");
    console.log(res.json());
    const result = await res.json();
    return  result;           
}

const TodoFetch = () => {
    const data = use(fetchData());
  return (
    <div>
        {data.title}
    </div>
  )
}

export default TodoFetch