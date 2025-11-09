import React, { useState, useEffect } from 'react';
import { Table, Button, Modal, Form, Row, Col } from 'react-bootstrap';
import { useAppContext } from '../../../../context';
import axios from 'axios';
const YourComponent = () => {
  const { state: { user, admin }, dispatch } = useAppContext();
  const [shiftplans, setShiftPlans] = useState([]);
  const [selectedShiftPlan, setSelectedShiftPlan] = useState(null);
  const [showModal, setShowModal] = useState(false);
  const [id, setId] = useState('');
  const [name, setName] = useState('');
  const [fromTime, setFromTime] = useState('');
  const [toTime, setToTime] = useState('');
  const [error, setError] = useState('');

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const response = await fetch('http://localhost:8080/companyshiftplan/shiftplan');
      if (!response.ok) {
        throw new Error('Failed to fetch company data');
      }
      const data = await response.json();
      setShiftPlans(data);
    } catch (error) {
      console.error('Error fetching data:', error);
    }
  };

  const handleEdit = (shiftplan) => {
    setSelectedShiftPlan(shiftplan);
    setName(shiftplan.shift_name);
    setFromTime(shiftplan.fromTime);
    setToTime(shiftplan.toTime);
    setId(shiftplan.id);
    setShowModal(true);
  };

  const handleDelete = async (id) => {
    try {
     const shiftData = new FormData();


          shiftData.append("id", id);
        //  alert("id in delete::"+id);
       await axios.post('http://localhost:8080/companyshiftplan/deleteshiftplan', shiftData);
      fetchData();
    } catch (error) {
      console.error('Error deleting shift plan:', error);
    }
  };

  const handleModalClose = () => {
    setShowModal(false);
    setName('');
    setFromTime('');
    setToTime('');
    setId('');
    setError('');
  };

  const handleSave = async () => {
    const fromTimeObj = new Date(`1970-01-01T${fromTime}:00`);
    const toTimeObj = new Date(`1970-01-01T${toTime}:00`);
    const diff = (toTimeObj - fromTimeObj) / (1000 * 60 * 60);

    if (diff > 10) {
      setError('Shift duration cannot exceed 10 hours');
      return;
    }






    try {
      if (selectedShiftPlan) {
       const shiftData = new FormData();

          shiftData.append("name", name);
      shiftData.append("id", id);
       shiftData.append("fromTime", fromTime);
                  shiftData.append("toTime", toTime);
      alert("id::"+shiftData);
        await axios.put('http://localhost:8080/companyshiftplan/updateShiftplan', shiftData);
        fetchData();
     /*   await fetch("http://localhost:8080/companyshiftplan/updateShiftplan", {
          method: 'PUT',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify(shiftData),
        });*/
      } else {
       const shiftData = new FormData();

          shiftData.append("name", name);
 shiftData.append("fromTime", fromTime+":00");
            shiftData.append("toTime", toTime+":00");
        alert("shiftplane:"+shiftData);
         await axios.post('http://localhost:8080/companyshiftplan/createShiftplan', shiftData);
          fetchData();
      }

      handleModalClose();
    } catch (error) {
      console.error('Error saving shift plan:', error);
    }
  };

  const handleAddShiftPlan = () => {
    setSelectedShiftPlan(null);
    setName('');
    setFromTime('');
    setToTime('');
    setShowModal(true);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    handleSave();
  };

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'center', margin: '20px 0' }}>
        <Button variant="success" onClick={handleAddShiftPlan}>Add Shift Plan</Button>
      </div>
      <Table striped bordered hover>
        <thead>
          <tr>
            <th>Name</th>
            <th>From Time</th>
            <th>To Time</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {shiftplans.map((shiftplan) => (
            <tr key={shiftplan.id}>
              <td>{shiftplan.shift_name}</td>
              <td>{shiftplan.fromTime}</td>
              <td>{shiftplan.toTime}</td>
              <td>
                <Button variant="primary" onClick={() => handleEdit(shiftplan)}>Edit</Button>{' '}
                <Button variant="danger" onClick={() => handleDelete(shiftplan.id)}>Delete</Button>
              </td>
            </tr>
          ))}
        </tbody>
      </Table>

      <Modal show={showModal} onHide={handleModalClose}>
        <Modal.Header closeButton>
          <Modal.Title>{selectedShiftPlan ? 'Edit Shift Plan' : 'Add Shift Plan'}</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <Form onSubmit={handleSubmit}>
          <Form.Group controlId="formId">

                        <Form.Control type="hidden" value={id} onChange={(e) => setId(e.target.value)}  />
                      </Form.Group>
            <Form.Group controlId="formName">
              <Form.Label>Name</Form.Label>
              <Form.Control type="text" value={name} onChange={(e) => setName(e.target.value)} required />
            </Form.Group>
            <Form.Group controlId="formFromTime">
              <Form.Label>From Time</Form.Label>
              <Form.Control type="time" value={fromTime} onChange={(e) => setFromTime(e.target.value)} required />
            </Form.Group>
            <Form.Group controlId="formToTime">
              <Form.Label>To Time</Form.Label>
              <Form.Control type="time" value={toTime} onChange={(e) => setToTime(e.target.value)} required />
            </Form.Group>
            {error && <p className="text-danger">{error}</p>}
            <Button variant="primary" type="submit" className="mb-3">
              {selectedShiftPlan ? 'Save Changes' : 'Add Shift Plan'}
            </Button>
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
