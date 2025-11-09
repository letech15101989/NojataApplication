import React, { useState, useEffect } from 'react';
import { Table, Button, Modal, Form, Row, Col } from 'react-bootstrap';
import { useAppContext } from '../../../../context';
import axios from 'axios';
const YourComponent = () => {
  const { state: { user, admin }, dispatch } = useAppContext();
  const [companies, setCompanies] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [selectedCompany, setSelectedCompany] = useState(null);
  const [name, setName] = useState('');
  const [companyAddress, setCompanyAddress] = useState('');
  const [cvr, setCvr] = useState('');
  const [mobileNo, setMobileNo] = useState('');
  const [country, setCountry] = useState('');
  const [logo, setLogo] = useState(null);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      console.log("check user name :" + user.email);
      const response = await fetch('http://localhost:8080/company/company');
      if (!response.ok) {
        throw new Error('Failed to fetch company data');
      }
      const data = await response.json();
      setCompanies(data);
    } catch (error) {
      console.error('Error fetching data:', error);
    }
  };

  const handleEdit = (company) => {
  console.log("shamsher yadav inside...."+company);
    setSelectedCompany(company);
    setName(company.compName);
    setCompanyAddress(company.compAddress);
    setCvr(company.compPostalCode);
    setMobileNo(company.compMobileNo);
    alert("country :"+company.compCountry);
    setCountry(company.compCountry);
    setLogo(company.compLogo);
    setShowModal(true);
  };

  const handleDelete = async (id) => {
    const formData = new FormData();
              formData.append('compId', id);
              console.log("selected company :"+id);

      try {
            const response = await axios.delete('http://localhost:8080/company/delete', {
            params : {
                        compId:id
                    }
            });


                  console.log("response status:"+response.status);
                  if (response.status === 200) {;

                         // Show modal dialog upon successful submission
                       alert(id + "deleted successfully");
                       fetchData();
                       } else {
                         console.error('Failed to save company data:', response.statusText);
                       }
                } catch (error) {
                  // Handle error
                  console.error('Error uploading data:', error);
                }
  };

  const handleModalClose = () => {
    setShowModal(false);
    setSelectedCompany(null);
    setName('');
    setCompanyAddress('');
    setCvr('');
    setMobileNo('');
    setCountry('');
    setLogo(null);
  };

  const handleSave = async () => {
    try {
//      const companyData = {
//        compName: name,
//        compAddress: companyAddress,
//        compCVR: cvr,
//        compMobileNo: mobileNo,
//        compCountry: country,
//        compLogo: logo
//      };
console.log("selectedCompany:"+selectedCompany);
       const companyData = new FormData();
          companyData.append('logo', logo);
          companyData.append('name', name);
          companyData.append('cvr', cvr);
          companyData.append('country', country);
          companyData.append('mobileNo', mobileNo);
          companyData.append('address', companyAddress);
         // formData.append('country', country);
         // formData.append('cvr', cvr);
        //  formData.append('mobileNo', mobileNo);

         const formData = new FormData();
            formData.append('logo', logo);
            formData.append('name', name);
            formData.append('address', companyAddress);
      if (!selectedCompany) {
      //console.log("save button clicked selected inside :"+logo);
        console.log("save button clicked selected inside name:"+name);
        console.log("save button clicked selected companyAddress :"+companyAddress);

     /*   await fetch(`http://localhost:8080/company/${selectedCompany.compId}`, {
          method: 'PUT',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify(companyData),
        });*/
         try {
        const response = await axios.post('http://localhost:8080/company/createCompany', formData, {
                headers: {
                  'Content-Type': 'multipart/form-data'
                }
              });

              console.log("response status:"+response.status);
              if (response.status === 200) {;

                     // Show modal dialog upon successful submission
                    setShowModal(true);
                   } else {
                     console.error('Failed to save company data:', response.statusText);
                   }
            } catch (error) {
              // Handle error
              console.error('Error uploading data:', error);
            }
      } else {
            alert("selected company called in edit"+selectedCompany.compId);
             formData.append('compId', selectedCompany.compId);
         try {
              const response = await axios.post('http://localhost:8080/company/updatecompany', formData, {
                      headers: {
                        'Content-Type': 'multipart/form-data'
                      }
                    });

                    console.log("response status:"+response.status);
                    if (response.status === 200) {;

                           // Show modal dialog upon successful submission
                          setShowModal(true);
                         } else {
                           console.error('Failed to save company data:', response.statusText);
                         }
                  } catch (error) {
                    // Handle error
                    console.error('Error uploading data:', error);
                  }
      }
      fetchData();
      handleModalClose();
    } catch (error) {
      console.error('Error saving company:', error);
    }
  };

  const handleAddCompany = () => {

    setSelectedCompany(null);
    setName('');
    setCompanyAddress('');
    setCvr('');
    setMobileNo('');
    setCountry('');
    setLogo(null);
    setShowModal(true);
  };

  const handleSubmit = (e) => {
    console.log("clicked on save company");
    e.preventDefault();

    handleSave();
  };

  return (
    <div>

      <div style={{ display: 'flex', justifyContent: 'center', margin: '20px 0' }}>
        <Button variant="success" onClick={handleAddCompany}>Add Company</Button>
      </div>
      <Table striped bordered hover>
        <thead>
          <tr>
            <th>Company Name</th>
            <th>Postal Code</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {companies.map((company) => (
            <tr key={company.compId}>
              <td>{company.compName}</td>
              <td>{company.compPostalCode}</td>
              <td>
                <Button variant="primary" onClick={() => handleEdit(company)}>Edit</Button>{' '}
                <Button variant="danger" onClick={() => handleDelete(company.compId)}>Delete</Button>
              </td>
            </tr>
          ))}
        </tbody>
      </Table>

      <Modal show={showModal} onHide={handleModalClose}>
        <Modal.Header closeButton>
          <Modal.Title>{selectedCompany ? 'Edit Company' : 'Add Company'}</Modal.Title>
        </Modal.Header>
        <Modal.Body>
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
                    <option value="Finland">Finland</option>
                    <option value="Denmark">Denmark</option>
                    <option value="Germany">Germany</option>
                    <option value="Poland">Poland</option>
                    <option value="Sweden">Sweden</option>
                    <option value="Norway">Norway</option>
                    <option value="India">India</option>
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
            <Button variant="primary" type="submit" className="mb-3">{selectedCompany ? 'Save Changes' : 'Add Company'}</Button>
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
