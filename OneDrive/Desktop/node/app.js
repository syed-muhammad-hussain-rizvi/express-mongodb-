const express = require("express");
const { MongoClient, ObjectId } = require("mongodb");

const app = express();
app.use(express.json());

const url = "mongodb+srv://syedmuhammadhussainrizvi3_db_user:class2222@todocrud.chwabej.mongodb.net";
const client = new MongoClient(url);

let tasksCollection;

async function start() {
  await client.connect();
  const db = client.db("todoapp");   // database name
  tasksCollection = db.collection("tasks"); // collection name
  console.log("DB connected");
}

start();


app.post("/tasks", async (req, res) => {
  const task = req.body;
  await tasksCollection.insertOne(task);
  res.send("Task added");
});

app.get("/tasks", async (req, res) => {
  const tasks = await tasksCollection.find().toArray();
  res.send(tasks);
});


app.put("/tasks/:id", async (req, res) => {
  const id = req.params.id;
  const task = req.body;
  await tasksCollection.updateOne({ _id: new ObjectId(id) }, { $set: task });
  res.send("Task updated");
});


app.delete("/tasks/:id", async (req, res) => {
  const id = req.params.id;
  await tasksCollection.deleteOne({ _id: new ObjectId(id) });
  res.send("Task deleted");
});

app.listen(3000, () => {
  console.log("Server running on port 3000");
});