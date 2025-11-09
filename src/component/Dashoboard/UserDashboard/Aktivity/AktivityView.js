import React, { useState, useEffect } from 'react';
import { Table, Button, Modal, Form, Row, Col } from 'react-bootstrap';
import { useAppContext } from '../../../../context';
import axios from 'axios';
const YourComponent = () => {
  const { state: { user, admin }, dispatch } = useAppContext();
  const [aktivities, setAktivities] = useState([]);
  const [shiftPlans, setShiftPlans] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [selectedAktivity, setSelectedAktivity] = useState(null);
  const [name, setName] = useState('');
  const [id, setId] = useState('');
  const [shiftPlanId, setShiftPlanId] = useState('');
  const [shiftPlanName, setShiftPlanName] = useState('');

  useEffect(() => {
    fetchData();
    fetchShiftPlans();
  }, []);

  const fetchData = async () => {
    try {
      const response = await fetch('http://localhost:8080/company/aktivity');
      if (!response.ok) {
        throw new Error('Failed to fetch company data');
      }

      const data = await response.json();
       console.log("response>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>> "+data);
      setAktivities(data);
    } catch (error) {
      console.error('Error fetching data:', error);
    }
  };

  const fetchShiftPlans = async () => {
    try {
      const response = await fetch('http://localhost:8080/companyshiftplan/shiftplan');
      if (!response.ok) {
        throw new Error('Failed to fetch shift plans');
      }
      const data = await response.json();
      setShiftPlans(data);
    } catch (error) {
      console.error('Error fetching shift plans:', error);
    }
  };

  const handleEdit = (aktivity) => {
    setName(aktivity.name);
    setShiftPlanId(aktivity.shiftPlanId);
    setSelectedAktivity(aktivity);
    setId(aktivity.id)
    setShowModal(true);
  };

  const handleDelete = async (id) => {
    try {
      await fetch(`http://localhost:8080/company/${id}`, {
        method: 'DELETE',
      });
      fetchData();
    } catch (error) {
      console.error('Error deleting company:', error);
    }
  };

  const handleModalClose = () => {
    setShowModal(false);
    setName('');
    setShiftPlanId('');
    setSelectedAktivity(null);
  };

  const handleSave = async () => {
    try {

      if (selectedAktivity) {
      try {
       const activityData = new FormData();
              activityData.append("id", id);
              activityData.append("name", name);
              activityData.append("shiftPlan", shiftPlanId);
              activityData.append("userId", "OFUYR5G0HO");
            const response = await fetch('http://localhost:8080/company/addActivity', activityData);
            if (!response.ok) {
              throw new Error('Failed to fetch activity data');
            }
            const data = await response.json();
          //  setShiftPlans(data);
            fetchData();
          } catch (error) {
            console.error('Error fetching data:', error);
          }
      } else {
      try {
       const activityData = new FormData();
                 activityData.append("id", null);
              activityData.append("name", name);
              activityData.append("shiftPlan", shiftPlanId);
              activityData.append("userId", "OFUYR5G0HO");
              alert("data called"+shiftPlanId);
        const response = await axios.post('http://localhost:8080/company/addActivity', activityData);
                  if (!response.ok) {
                    throw new Error('Failed to fetch activity data');
                  }
                  const data = await response.json();
                  alert("data returned:"+data);
                //  setShiftPlans(data);
                  fetchData();
                } catch (error) {
                  console.error('Error fetching data:', error);
                }
      }
      fetchData();
      handleModalClose();
    } catch (error) {
      console.error('Error saving activity:', error);
    }
  };

  const handleAddAktivity = () => {
    setSelectedAktivity(null);
    setName('');
    setShiftPlanId('');
    setShowModal(true);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    handleSave();
  };

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'center', margin: '20px 0' }}>
        <Button variant="success" onClick={handleAddAktivity}>Add Aktivity</Button>
      </div>
      <Table striped bordered hover>
        <thead>
          <tr>
            <th>Name</th>
            <th>Shift Plan</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {aktivities.map((aktivity) => (
            <tr key={aktivity.name}>
              <td>{aktivity.name}</td>
              <td>{aktivity.shiftPlan}</td>
              <td>
                <Button variant="primary" onClick={() => handleEdit(aktivity)}>Edit</Button>{' '}
                <Button variant="danger" onClick={() => handleDelete(aktivity.name)}>Delete</Button>
              </td>
            </tr>
          ))}
        </tbody>
      </Table>

      <Modal show={showModal} onHide={handleModalClose}>
        <Modal.Header closeButton>
          <Modal.Title>{selectedAktivity ? 'Edit Aktivity' : 'Add Aktivity'}</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <Form onSubmit={handleSubmit}>
            <Form.Group controlId="formName">
              <Row className="mb-3">
                <Col><Form.Label>Name:</Form.Label></Col>
                <Col><Form.Control type="text" value={name} onChange={(e) => setName(e.target.value)} required /></Col>
              </Row>
            </Form.Group>
            <Form.Group controlId="formShiftPlan">
              <Row className="mb-3">
                <Col><Form.Label>Shift Plan:</Form.Label></Col>
                <Col>
                  <Form.Control as="select" value={shiftPlanId} onChange={(e) => setShiftPlanId(e.target.value)} required>
                    <option value="">Select Shift Plan</option>
                    {shiftPlans.map((shiftPlan) => (
                      <option key={shiftPlan.fromTime -shiftPlan.toTime} value={shiftPlan.toTime}>{shiftPlan.fromTime}- {shiftPlan.toTime}</option>
                    ))}
                  </Form.Control>
                </Col>
              </Row>
            </Form.Group>
            <Button variant="primary" type="submit" className="mb-3">{selectedAktivity ? 'Save Changes' : 'Add Aktivity'}</Button>
          </Form>
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={handleModalClose}>Close</Button>
        </Modal.Footer>
      </Modal>
    </div>
  );
};

export default YourComponent;
