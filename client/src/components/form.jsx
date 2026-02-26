import { useState } from "react"

function Form({ onadd }) {
    const [state, setState] = useState("")

    function handleSubmit(e) {
        e.preventDefault(); 
        onadd(state)
        setState("")
    }

    return (
        <form className="form" onSubmit={handleSubmit}>
            <input
                type="text"
                placeholder="enter your todo item here"
                onChange={(e) => setState(e.target.value)}
                value={state}
                required
            />

            <button type="submit">
                <span>ADD</span>
            </button>
        </form>
    )
}

export default Form