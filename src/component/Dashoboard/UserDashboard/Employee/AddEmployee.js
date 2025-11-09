import React, { useState } from 'react';
import { Form, Button, Modal, Container } from 'react-bootstrap';

const EmployeeForm = () => {
  const [firstName, setFirstName] = useState('');
  const [middleName, setMiddleName] = useState('');
  const [lastName, setLastName] = useState('');
  const [address, setAddress] = useState('');
  const [mobileNo, setMobileNo] = useState('');
  const [telephoneNo, setTelephoneNo] = useState('');
  const [role, setRole] = useState('');
  const [company, setCompany] = useState('');
  const [modalVisible, setModalVisible] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    // Prepare form data to send to the server
    const formData = {
      firstName,
      middleName,
      lastName,
      address,
      mobileNo,
      telephoneNo,
      role,
      company
    };

    try {
      // Call your REST API to save the employee data
      // Example using fetch API
      const response = await fetch("http://localhost:8080/emp/getAllEmp", {
        method: 'GET',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(formData),
      });
      if (response.ok) {
        // Show modal dialog upon successful submission
        setModalVisible(true);
      } else {
        console.error('Failed to save employee data:', response.statusText);
      }
    } catch (error) {
      console.error('Error:', error);
    }
  };

  const handleModalClose = () => {
    setModalVisible(false);
    // Reset form fields after modal is closed
    setFirstName('');
    setMiddleName('');
    setLastName('');
    setAddress('');
    setMobileNo('');
    setTelephoneNo('');
    setRole('');
    setCompany('');
  };

  return (
    <Container className="d-flex justify-content-center align-items-center" style={{ minHeight: '20vh' }}>
      <div>
        <h2 className="text-center">Employee Details</h2>
        <Form onSubmit={handleSubmit}>
          <Form.Group controlId="formFirstName">
            <Form.Label>First Name:</Form.Label>
            <Form.Control type="text" value={firstName} onChange={(e) => setFirstName(e.target.value)} required />
          </Form.Group>
          <Form.Group controlId="formMiddleName">
            <Form.Label>Middle Name:</Form.Label>
            <Form.Control type="text" value={middleName} onChange={(e) => setMiddleName(e.target.value)} />
          </Form.Group>
          <Form.Group controlId="formLastName">
            <Form.Label>Last Name:</Form.Label>
            <Form.Control type="text" value={lastName} onChange={(e) => setLastName(e.target.value)} required />
          </Form.Group>
          <Form.Group controlId="formAddress">
            <Form.Label>Address:</Form.Label>
            <Form.Control as="textarea" rows={3} value={address} onChange={(e) => setAddress(e.target.value)} required />
          </Form.Group>
          <Form.Group controlId="formMobileNo">
            <Form.Label>Mobile No:</Form.Label>
            <Form.Control type="tel" value={mobileNo} onChange={(e) => setMobileNo(e.target.value)} required />
          </Form.Group>
          <Form.Group controlId="formTelephoneNo">
            <Form.Label>Telephone No:</Form.Label>
            <Form.Control type="tel" value={telephoneNo} onChange={(e) => setTelephoneNo(e.target.value)} />
          </Form.Group>
          <Form.Group controlId="formRole">
            <Form.Label>Role:</Form.Label>
            <Form.Control as="select" value={role} onChange={(e) => setRole(e.target.value)} required>
              <option value="">Select Role</option>
              <option value="admin">Admin</option>
              <option value="superadmin">Super Admin</option>
              <option value="supervisor">Supervisor</option>
              <option value="driver">Driver</option>
            </Form.Control>
          </Form.Group>
          <Form.Group controlId="formCompany">
            <Form.Label>Company:</Form.Label>
            <Form.Control as="select" value={company} onChange={(e) => setCompany(e.target.value)} required>
              <option value="">Select Company</option>
              <option value="ISG">ISG</option>
              <option value="Nojata">Nojata</option>
              {/* Add more options as needed */}
            </Form.Control>
          </Form.Group>
          <Button style={{ margin: '2vh' }} variant="primary" type="submit">
            Add
          </Button>
        </Form>
        <Modal show={modalVisible} onHide={handleModalClose}>
          <Modal.Header closeButton>
            <Modal.Title>Success</Modal.Title>
          </Modal.Header>
          <Modal.Body>Employee has been saved successfully!</Modal.Body>
          <Modal.Footer>
            <Button variant="secondary" onClick={handleModalClose}>
              Close
            </Button>
          </Modal.Footer>
        </Modal>
      </div>
    </Container>
  );
};

export default EmployeeForm;
