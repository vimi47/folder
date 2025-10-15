const express = require('express');
const cors = require('cors');
const bodyparser = require('body-parser');
const mongoose = require('mongoose');
const path = require('path');  

const app = express();
app.use(bodyparser.json());
app.use(cors());

app.use(express.static(__dirname));

app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'home.html'));
});

mongoose.connect('mongodb+srv://vimithar:1234@cluster.fbvvxvq.mongodb.net/?retryWrites=true&w=majority&appName=Cluster')
  .then(() => console.log("MongoDB Connected"));

const studentschema = new mongoose.Schema({
  name: String,
  age: Number,
  course: String
});

const Student = mongoose.model('Student', studentschema);

app.get('/students', async (req, res) => {
  const students = await Student.find();
  res.json(students);
});

app.post('/students', async (req, res) => {
  const student = new Student(req.body);
  await student.save();
  res.json({ message: 'student added' });
});

app.delete('/students/:name', async (req, res) => {
  await Student.findOneAndDelete({ name: req.params.name });
  res.json({ message: "student deleted" });
});

app.put('/students/:name', async (req, res) => {
  const updatedstudent = await Student.findOneAndUpdate(
    { name: req.params.name },
    req.body,
    { new: true }
  );
  if (updatedstudent) {
    res.json({ message: "student updated" });
  }
});

app.listen(3000, () => console.log('server listening at port 3000!!!'));