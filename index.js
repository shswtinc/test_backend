import express from "express";
const app = express();
const port = 3000;
app.get('/', (req, res) => {
    res.send('hello World!');
});
app.listen(port, () => {
    console.log(`Listening on ${port}`);
});
app.use(express.json())
let teaData = [];
let nextId = 1;
//create tea
app.post("/teas", (req, res) => {
    const { name, price } = req.body;
    const newTea = { id: nextId++, name, price };
    teaData.push(newTea)
    return res
        .status(200)
        .send(newTea)

});
//get all tea
app.get("/teas", (req, res) => {
    res.status(200).send(teaData);

})
//get a tea with id
app.get("/teas/:id", (req, res) => {
    const tea = teaData.find(t => t.id === parseInt(req.params.id))
    if (!tea) {
        return res
            .status(404)
            .send("FAILED: Tea not not found");
    }
    return res.status(200).send(tea);
});
//update tea
app.put("/teas/:id", (req, res) => {
    const tea = teaData.find(t => t.id === parseInt(req.params.id));
    if (!tea) {
        return res
            .status(404)
            .send("Tea not found");
    }
    const { name, price } = req.body
    tea.name = name;
    tea.price = price;
    res.status(200).send(tea);
});
//delete tea
app.delete('/teas/:id', (req, res) => {
    const index = teaData.findIndex(t => t.id === parseInt(req.params.id));
    if (index === -1) {
        return res.status(404).send("Tea not found");
    }
    teaData.splice(index, 1);
     res.status(204).send("SUCCESS:Deleted");
});
