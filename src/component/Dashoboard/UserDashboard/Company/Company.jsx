import React, { useState } from 'react';
import { Form, Button, Modal,Row, Col, Container } from 'react-bootstrap';
import axios from 'axios'; // Import Axios here

const CompanyForm = () => {
  const [name, setName] = useState('');
  const [companyAddress, setCompanyAddress] = useState('');
  const [country, setCountry] = useState('');
  const [cvr, setCvr] = useState('');
  const [mobileNo, setMobileNo] = useState('');
  const [logo, setLogo] = useState(null);
  const [modalVisible, setModalVisible] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    // Prepare form data to send to the server
    const formData = new FormData();
    formData.append('logo', logo);
    formData.append('name', name);
    formData.append('address', companyAddress);
   // formData.append('country', country);
   // formData.append('cvr', cvr);
  //  formData.append('mobileNo', mobileNo);

 try {
     const response = await axios.post('http://localhost:8080/company/createCompany', formData, {
        headers: {
          'Content-Type': 'multipart/form-data'
        }
      });

      console.log("response status:"+response.status);
      if (response.status === 200) {;

             // Show modal dialog upon successful submission
             setModalVisible(true);
           } else {
             console.error('Failed to save company data:', response.statusText);
           }
    } catch (error) {
      // Handle error
      console.error('Error uploading data:', error);
    }
  //  try {
      // Call your REST API to save the company data
      // Example using fetch API
  //    const response = await fetch('your_api_endpoint', {
  //      method: 'POST',
 //       body: formData,
  //    });
  //    if (response.ok) {
        // Show modal dialog upon successful submission
    //    setModalVisible(true);
  //    } else {
  //      console.error('Failed to save company data:', response.statusText);
    //  }
//    } catch (error) {
 //     console.error('Error:', error);
 //   }
  };

  const handleModalClose = () => {
    setModalVisible(false);
    // Reset form fields after modal is closed
    setName('');
    setCompanyAddress('');
    setCvr('');
    setMobileNo('');
    setCountry('');
    setLogo(null);
  };

  return (
    <div className="align-items-center" style={{ backgroundColor: '#FFFFFF', margin: '0 auto', textAlign: 'center' }}>
      <div style={{ maxWidth: '600px', margin: '0 auto' }}>
        <h2 className="text-center">Add Company</h2>
        <Form onSubmit={handleSubmit}>
          <Form.Group controlId="formName">
            <Row className="mb-3">
              <Col><Form.Label>Name:</Form.Label></Col>
              <Col><Form.Control type="text" value={name} onChange={(e) => setName(e.target.value)} required /></Col>
            </Row>
          </Form.Group>
          <Form.Group controlId="formCompanyAddress">
            <Row className="mb-3">
              <Col><Form.Label>Company Address:</Form.Label></Col>
              <Col><Form.Control as="textarea" rows={3} value={companyAddress} onChange={(e) => setCompanyAddress(e.target.value)} required /></Col>
            </Row>
          </Form.Group>
          <Form.Group controlId="formCompanyCVR">
            <Row className="mb-3">
              <Col><Form.Label>Company CVR:</Form.Label></Col>
              <Col><Form.Control type="text" value={cvr} onChange={(e) => setCvr(e.target.value)} required /></Col>
            </Row>
          </Form.Group>
          <Form.Group controlId="formCompanyMobileNo">
            <Row className="mb-3">
              <Col><Form.Label>Company Mobile No/Telephone No:</Form.Label></Col>
              <Col><Form.Control type="text" value={mobileNo} onChange={(e) => setMobileNo(e.target.value)} required /></Col>
            </Row>
          </Form.Group>
          <Form.Group controlId="formCountry">
            <Row className="mb-3">
              <Col><Form.Label>Country:</Form.Label></Col>
              <Col>
                <Form.Control as="select" value={country} onChange={(e) => setCountry(e.target.value)} required>
                  <option value="">Select Country</option>
                  <option value="USA">USA</option>
                  <option value="UK">UK</option>
                  <option value="FI">Finland</option>
                  <option value="DK">Denmark</option>
                  <option value="GE">UGermanySA</option>
                  <option value="PL">POLAND</option>
                  <option value="SE">Sweden</option>
                  <option value="NO">Norway</option>


                </Form.Control>
              </Col>
            </Row>
          </Form.Group>
          <Form.Group controlId="formLogo">
            <Row className="mb-3">
              <Col><Form.Label>Logo:</Form.Label></Col>
              <Col><Form.Control type="file" accept="image/*" onChange={(e) => setLogo(e.target.files[0])} /></Col>
            </Row>
          </Form.Group>
          <Button variant="primary" type="submit" className="mb-3">Add</Button>
        </Form>
        <Modal show={modalVisible} onHide={handleModalClose}>
          <Modal.Header closeButton>
            <Modal.Title>Success</Modal.Title>
          </Modal.Header>
          <Modal.Body>Company has been saved successfully!</Modal.Body>
          <Modal.Footer>
            <Button variant="secondary" onClick={handleModalClose}>Close</Button>
          </Modal.Footer>
        </Modal>
      </div>
    </div>

  );
};

export default CompanyForm;
