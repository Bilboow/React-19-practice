import { useFormStatus } from "react-dom"


const FormButton = () => {

    //const form = useFormStatus(); {action,data,model,pending}
    const {pending} = useFormStatus();
    console.log(pending)

  return (
    <button className="bg-black text-white m-3 px-4 py-2" type="submit" disabled={pending}> {pending? 'Submitting...':'Submit'} </button>
  )
}

export default FormButton