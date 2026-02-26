function list({ content, id, deletes }) {
    function deleter() {
        deletes(id)


    }


    return (
        <>
            <li className="note">{content}
                <button onClick={deleter}>DELETE</button>
            </li>
        </>


    )




}
export default list