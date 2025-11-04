import { Modal, Form, Input } from 'antd';

const EditModal = ({ visible, onCancel, onSubmit, form }) => (
  <Modal
    title="Edit Student"
    open={visible}
    onCancel={onCancel}
    onOk={() => form.submit()}
    destroyOnClose
  >
    <Form form={form} layout="vertical" onFinish={onSubmit}>
      <Form.Item name="name" label="Name" rules={[{ required: true }]}>
        <Input />
      </Form.Item>
      <Form.Item name="email" label="Email" rules={[{ required: true, type: 'email' }]}>
        <Input />
      </Form.Item>
    </Form>
  </Modal>
);

export default EditModal;
