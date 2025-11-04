import { students } from './data';

export default function handler(req, res) {
  if (req.method === 'GET') {
    res.status(200).json(students);
  } else if (req.method === 'POST') {
    const newStudent = { id: Date.now(), ...req.body };
    students.push(newStudent);
    res.status(201).json(newStudent);
  } else {
    res.status(405).end();
  }
}
