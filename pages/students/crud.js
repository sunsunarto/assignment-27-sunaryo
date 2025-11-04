import { useEffect, useState } from 'react';
import {
  Table, Button, Modal, Form, Input, Popconfirm, message, Spin
} from 'antd';

export default function StudentCRUD() {
  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(false);
  const [modalOpen, setModalOpen] = useState(false);
  const [editingStudent, setEditingStudent] = useState(null);
  const [form] = Form.useForm();

  const fetchStudents = async () => {
    setLoading(true);
    try {
      const res = await fetch('/api/students');
      const data = await res.json();
      setStudents(data);
    } catch (err) {
      message.error('Failed to fetch students');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchStudents();
  }, []);

  const handleAdd = async values => {
    setLoading(true);
    try {
      const res = await fetch('/api/students', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(values),
      });
      if (res.ok) {
        message.success('Student added');
        fetchStudents();
        form.resetFields();
        setModalOpen(false);
      } else {
        message.error('Add failed');
      }
    } finally {
      setLoading(false);
    }
  };

  const handleEdit = async values => {
    setLoading(true);
    try {
      const res = await fetch(`/api/students/${editingStudent.id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(values),
      });
      if (res.ok) {
        message.success('Student updated');
        fetchStudents();
        form.resetFields();
        setModalOpen(false);
        setEditingStudent(null);
      } else {
        message.error('Update failed');
      }
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async id => {
    setLoading(true);
    try {
      const res = await fetch(`/api/students/${id}`, {
        method: 'DELETE',
      });
      if (res.ok) {
        message.success('Student deleted');
        fetchStudents();
      } else {
        message.error('Delete failed');
      }
    } finally {
      setLoading(false);
    }
  };

  const columns = [
    { title: 'Name', dataIndex: 'name' },
    { title: 'Email', dataIndex: 'email' },
    {
      title: 'Actions',
      render: (_, record) => (
        <>
          <Button
            type="link"
            onClick={() => {
              setEditingStudent(record);
              form.setFieldsValue(record);
              setModalOpen(true);
            }}
          >
            Edit
          </Button>
          <Popconfirm
            title="Are you sure to delete?"
            onConfirm={() => handleDelete(record.id)}
          >
            <Button type="link" danger>Delete</Button>
          </Popconfirm>
        </>
      ),
    },
  ];

  return (
    <div style={{ padding: 24 }}>
      <h2>Student Management</h2>
      <Button
        type="primary"
        onClick={() => {
          form.resetFields();
          setEditingStudent(null);
          setModalOpen(true);
        }}
        style={{ marginBottom: 16 }}
      >
        Add Student
      </Button>

      <Spin spinning={loading}>
        <Table
          rowKey="id"
          columns={columns}
          dataSource={students}
          pagination={{ pageSize: 5 }}
        />
      </Spin>

      <Modal
        title={editingStudent ? 'Edit Student' : 'Add Student'}
        open={modalOpen}
        onCancel={() => setModalOpen(false)}
        onOk={() => {
          form
            .validateFields()
            .then(values => {
              editingStudent ? handleEdit(values) : handleAdd(values);
            });
        }}
      >
        <Form form={form} layout="vertical">
          <Form.Item name="name" label="Name" rules={[{ required: true }]}>
            <Input />
          </Form.Item>
          <Form.Item name="email" label="Email" rules={[{ required: true }]}>
            <Input />
          </Form.Item>
        </Form>
      </Modal>
    </div>
  );
}
