import { useActionState } from "react"

async function increment(previousState,formData) {
    console.log(formData.get('name'));
    return previousState + 1;
}

const Count = () => {
    const [state,formAction] = useActionState(increment,0);
  return (
    <form>
        <h1 className="text-3xl">{state}</h1>
        <button className="px-4 py-2 m-3 bg-blue-400 border-2 border-black rounded text-white" formAction={formAction} >Increment</button>

        <br />

        <input type="text" placeholder="Please enter your name" id="name" name="name" className="border-2 rounded"/>
    </form>
  )
}

export default Count