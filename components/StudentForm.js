import { Form, Input, Button } from 'antd';

const StudentForm = ({ form, onFinish, isEditing }) => (
  <Form form={form} layout="inline" onFinish={onFinish}>
    <Form.Item name="name" rules={[{ required: true, message: 'Please input name' }]}>
      <Input placeholder="Name" />
    </Form.Item>
    <Form.Item name="email" rules={[{ required: true, type: 'email', message: 'Valid email required' }]}>
      <Input placeholder="Email" />
    </Form.Item>
    <Form.Item>
      <Button type="primary" htmlType="submit">
        {isEditing ? 'Update' : 'Add'}
      </Button>
    </Form.Item>
  </Form>
);

export default StudentForm;
