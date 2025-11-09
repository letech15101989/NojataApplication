import React, { useState, useEffect } from 'react';
import { Table, Button, Modal, Form, Row, Col } from 'react-bootstrap';
import { useAppContext } from '../../../../context';
import axios from 'axios';

const EmployeeComponent = () => {
  const { state: { user, admin }, dispatch } = useAppContext();
  const [employees, setEmployees] = useState([]);
  const [companies, setCompanies] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [selectedEmployee, setSelectedEmployee] = useState(null);
  const [name, setName] = useState('');
  const [address, setAddress] = useState('');
  const [mobileNo, setMobileNo] = useState('');
  const [companyId, setCompanyId] = useState('');

  useEffect(() => {
    fetchEmployees();
    fetchCompanies();
  }, []);

  const fetchEmployees = async () => {
    try {
      const response = await fetch('http://localhost:8080/employee');
      if (!response.ok) {
        throw new Error('Failed to fetch employee data');
      }
      const data = await response.json();
      setEmployees(data);
    } catch (error) {
      console.error('Error fetching employees:', error);
    }
  };

  const fetchCompanies = async () => {
    try {
      const response = await fetch('http://localhost:8080/company/company');
      if (!response.ok) {
        throw new Error('Failed to fetch company data');
      }
      const data = await response.json();
      setCompanies(data);
    } catch (error) {
      console.error('Error fetching companies:', error);
    }
  };

  const handleEdit = (employee) => {
    setSelectedEmployee(employee);
    setName(employee.name);
    setAddress(employee.address);
    setMobileNo(employee.mobileNo);
    setCompanyId(employee.companyId);
    setShowModal(true);
  };

  const handleDelete = async (id) => {
    try {
      await axios.delete(`http://localhost:8080/employee/${id}`);
      fetchEmployees();
    } catch (error) {
      console.error('Error deleting employee:', error);
    }
  };

  const handleModalClose = () => {
    setShowModal(false);
    setSelectedEmployee(null);
    setName('');
    setAddress('');
    setMobileNo('');
    setCompanyId('');
  };

  const handleSave = async () => {
  console.log("handleSave employee");
  }
    const employeeData = {
      name,
      address,
      mobileNo,
      companyId,
    };

    try {
      if (selectedEmployee) {
         axios.put(`http://localhost:8080/employee/${selectedEmployee.id}`, employeeData);
      } else {
        console.log("post method called in "+employeeData);
         axios.post('http://localhost:8080/employee', employeeData);
      }
      fetchEmployees();
      handleModalClose();
    } catch (error) {
      console.error('Error saving employee:', error);
    }
  };

  const handleAddEmployee = () => {
  console.log("handleAdd employee");

    setSelectedEmployee(null);
    setName('');
    setAddress('');
    setMobileNo('');
    setCompanyId('');
    setShowModal(true);
  };

  const handleSubmit = (e) => {
    console.log("handle submit button called");
    e.preventDefault();
    handleSave();
  }

  return (
    <div>
      <h2>Employee List</h2>
      <div style={{ display: 'flex', justifyContent: 'center', margin: '20px 0' }}>
        <Button variant="success" onClick={handleAddEmployee}>Add Employee</Button>
      </div>
      <Table striped bordered hover>
        <thead>
          <tr>
            <th>Name</th>
            <th>Address</th>
            <th>Mobile No</th>
            <th>Company</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {employees.map((employee) => (
            <tr key={employee.id}>
              <td>{employee.name}</td>
              <td>{employee.address}</td>
              <td>{employee.mobileNo}</td>
              <td>{companies.find(company => company.compId === employee.companyId)?.compName}</td>
              <td>
                <Button variant="primary" onClick={() => handleEdit(employee)}>Edit</Button>{' '}
                <Button variant="danger" onClick={() => handleDelete(employee.id)}>Delete</Button>
              </td>
            </tr>
          ))}
        </tbody>
      </Table>

      <Modal show={showModal} onHide={handleModalClose}>
        <Modal.Header closeButton>
          <Modal.Title>{selectedEmployee ? 'Edit Employee' : 'Add Employee'}</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <Form onSubmit={handleSubmit}>
            <Form.Group controlId="formName">
              <Row className="mb-3">
                <Col><Form.Label>Name:</Form.Label></Col>
                <Col><Form.Control type="text" value={name} onChange={(e) => setName(e.target.value)} required /></Col>
              </Row>
            </Form.Group>
            <Form.Group controlId="formAddress">
              <Row className="mb-3">
                <Col><Form.Label>Address:</Form.Label></Col>
                <Col><Form.Control as="textarea" rows={3} value={address} onChange={(e) => setAddress(e.target.value)} required /></Col>
              </Row>
            </Form.Group>
            <Form.Group controlId="formMobileNo">
              <Row className="mb-3">
                <Col><Form.Label>Mobile No/Telephone No:</Form.Label></Col>
                <Col><Form.Control type="text" value={mobileNo} onChange={(e) => setMobileNo(e.target.value)} required /></Col>
              </Row>
            </Form.Group>
            <Form.Group controlId="formCompany">
              <Row className="mb-3">
                <Col><Form.Label>Company:</Form.Label></Col>
                <Col>
                  <Form.Control as="select" value={companyId} onChange={(e) => setCompanyId(e.target.value)} required>
                    <option value="">Select Company</option>
                    {companies.map((company) => (
                      <option key={company.compId} value={company.compId}>{company.compName}</option>
                    ))}
                  </Form.Control>
                </Col>
              </Row>
            </Form.Group>
            <Button variant="primary" type="submit" className="mb-3">{selectedEmployee ? 'Save Changes' : 'Add Employee'}</Button>
          </Form>
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={handleModalClose}>Close</Button>
        </Modal.Footer>
      </Modal>
    </div>
  );
}

export default EmployeeComponent;
