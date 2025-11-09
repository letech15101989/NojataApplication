import React, { useState, useEffect } from 'react';
import { Table, Button, Modal, Form, Row, Col } from 'react-bootstrap';
import { useAppContext } from '../../../../context';
import axios from 'axios';

const Employee = () => {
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
      const response = await fetch('http://localhost:8080/emp/getAllEmp');
      if (!response.ok) {
        throw new Error('Failed to fetch employee data');
      }
      const data = await response.json();
      setEmployees(data);
      console.log("all employee and data"+employees);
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

  console.log("called handleEdit"+employee);
    setSelectedEmployee(employee);
    setName(employee.empFirstName);
    setAddress(employee.empAddress);
    setMobileNo(employee.empMobileNumber);
    setCompanyId(employee.empCompany);
    setShowModal(true);
  };

  const handleDelete = async (id) => {
    try {
       alert("Id is :"+"http://localhost:8080/emp/deleteEmployee?empId="+id);
      const formData = new FormData();
      formData.append("empId", id);
      await axios.post("http://localhost:8080/emp/deleteEmployee",formData);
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

console.log("handle save called");
    const employeeData = {
      name,
      address,
      mobileNo,
      companyId,
    };
      const formData = new FormData();
                formData.append('name', name);
                formData.append('address', address);
                formData.append('mobileNo', mobileNo);
                formData.append('companyId', companyId);
    try {
      if (selectedEmployee) {
      alert("selectedEmployee.empId"+selectedEmployee.empId)
       formData.append('empId', selectedEmployee.empId);
        await axios.post('http://localhost:8080/emp/updateEmployee', formData);
      } else {
         console.log("create employee called"+formData);

        await axios.post('http://localhost:8080/emp/createEmployee', formData);
      }
      fetchEmployees();
      handleModalClose();
    } catch (error) {
      console.error('Error saving employee:', error);
    }
  };

  const handleAddEmployee = () => {
    setSelectedEmployee(null);
    setName('');
    setAddress('');
    setMobileNo('');
    setCompanyId('');
    setShowModal(true);
  };

  const handleSubmit = (e) => {

  console.log("called handle submit");
    e.preventDefault();
    handleSave();
  };

  return (
    <div>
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
            <tr key={employee.empId}>
              <td>{employee.empFirstName}</td>
              <td>{employee.empAddress}</td>
              <td>{employee.empMobileNumber}</td>
              <td>{companies.find(company => company.compId === employee.companyId)?.compName}</td>
              <td>
                <Button variant="primary" onClick={() => handleEdit(employee)}>Edit</Button>{' '}
                <Button variant="danger" onClick={() => handleDelete(employee.empId)}>Delete</Button>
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
                <Col><Form.Label>Mobile No:</Form.Label></Col>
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
            <Button variant="primary" type="submit">{selectedEmployee ? 'Edit' : 'Add Employee'}</Button>
          </Form>
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={handleModalClose}>Close</Button>
        </Modal.Footer>
      </Modal>
    </div>
  );
};

export default Employee;
