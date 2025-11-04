import { students } from './data';

export default function handler(req, res) {
  const { id } = req.query;
  const studentId = parseInt(id);

  if (req.method === 'PUT') {
    const index = students.findIndex(s => s.id === studentId);
    if (index !== -1) {
      students[index] = { ...students[index], ...req.body };
      res.status(200).json(students[index]);
    } else {
      res.status(404).json({ error: 'Student not found' });
    }
  } else if (req.method === 'DELETE') {
    const index = students.findIndex(s => s.id === studentId);
    if (index !== -1) {
      students.splice(index, 1);
      res.status(204).end();
    } else {
      res.status(404).json({ error: 'Student not found' });
    }
  } else {
    res.status(405).end();
  }
}
