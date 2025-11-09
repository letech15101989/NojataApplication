import React, { useState } from 'react';
import { Button, Form } from 'react-bootstrap';

const EditCompany = ({ company, onSave, onCancel }) => {
  const [name, setName] = useState(company.name);
  const [cvr, setCvr] = useState(company.cvr);

  const handleSave = () => {
    onSave({ ...company, name, cvr });
  };

  return (
    <div>
      <h2>Edit Company</h2>
      <Form>
        <Form.Group controlId="formName">
          <Form.Label>Company Name:</Form.Label>
          <Form.Control type="text" value={name} onChange={(e) => setName(e.target.value)} />
        </Form.Group>
        <Form.Group controlId="formCvr">
          <Form.Label>CVR Number:</Form.Label>
          <Form.Control type="text" value={cvr} onChange={(e) => setCvr(e.target.value)} />
        </Form.Group>
      </Form>
      <Button variant="primary" onClick={handleSave}>Save</Button>{' '}
      <Button variant="secondary" onClick={onCancel}>Cancel</Button>
    </div>
  );
};

export default EditCompany;
