import db from "../connection.js"


async function getItems() {
    return await db.query("SELECT * FROM todo")
}
async function insertItem(data) {
    return await db.query("INSERT INTO todo (content) VALUES($1) RETURNING *", [data])
}
async function deleteItem(id) {
    return await db.query("DELETE FROM todo WHERE id=$1", [id])
}



export { getItems, insertItem, deleteItem }