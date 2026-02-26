import { getItems, insertItem, deleteItem } from "../models/index.js"

async function getAllListItems(req, res) {

    const response = await getItems()
    res.json(response.rows)

}
async function insertAListItem(req, res) {
    const data = req.body.values
    const response = await insertItem(data);
    res.json(response.rows[0])

}
async function deleteAListItem(req, res) {
    try {
        const id = req.params.id
        await deleteItem(id)
        res.json("success")
    } catch (err) {
        res.json("failure")
    }
}

export { getAllListItems, insertAListItem, deleteAListItem }