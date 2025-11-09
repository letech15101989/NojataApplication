import React, { useEffect, useState } from 'react';
import { Elements } from '@stripe/react-stripe-js';
import { loadStripe } from '@stripe/stripe-js';
import { Form, Col, Row, Toast } from 'react-bootstrap';
import './Book.css'; // Import your CSS file for additional styling
import axios from 'axios';
import ifoIcon from '../../../../Assets/info.svg';
import Checkout from './Checkout';
import { SET_SELECTED_SERVICE, useAppContext } from '../../../../context';

const Book = () => {
    const { state: { selectedService }, dispatch} = useAppContext()
    const [services, setServices] = useState([]);
    const [show, setShow] = useState(true);

    useEffect(() => {
        axios.get(`https://immense-river-40491.herokuapp.com/services`)
        .then(res => {
            setServices(res.data)
            if(!selectedService.name){
                dispatch({type: SET_SELECTED_SERVICE, payload: res.data[0]})
            }
        })
    }, [selectedService.name, dispatch])

    const handleSelection = e => {
        const getService = services.find(({name}) => e.target.value === name)
        dispatch({type: SET_SELECTED_SERVICE, payload: getService})
    }

    const stripePromise = loadStripe('pk_test_51Ii2KaCKKXM4eFaOJWCOr8pS4GVkoCerGCRHefo7hDpLYMcjpGqPNpoeydvFApWXDSSMnfXNzdtwRcF1o8XmTk3H00xDH8wKZc');
    setTimeout(() => {
        setShow(false);
    }, 7000)

    return (
        <div className="bookFormContainer">
            <div className="bookForm">
                <Toast show={show} onClose={() => setShow(!show)} className="bookToast">
                    <Toast.Header>
                        <img src={`${ifoIcon}`} className="rounded mr-2 toastIcon" alt=""/>
                        <strong className="mr-auto">Info</strong>
                        <small> 02 seconds ago</small>
                    </Toast.Header>
                    <Toast.Body> </Toast.Body>
                </Toast>
                <Row>
                    <Col md={4} xs={12} className="my-3">
                     <Form.Group>
                                <Form.Label style={{ fontWeight: "bold" }}>First Name</Form.Label>
                                <Form.Control
                                  type="text"
                                  defaultValue={''}

                                  placeholder="Enter first name" />
                              </Form.Group>

                    </Col>
                    <Col md={4} xs={12} className="my-3">
                     <Form.Group>
                                                    <Form.Label style={{ fontWeight: "bold" }}>Middle Name</Form.Label>
                                                    <Form.Control
                                                      type="text"
                                                      defaultValue={''}

                                                      placeholder="Enter middle name" />
                                                  </Form.Group>

                                        </Col>
                      <Col md={4} xs={12} className="my-3">
                       <Form.Group>
                                                      <Form.Label style={{ fontWeight: "bold" }}>Last Name</Form.Label>
                                                      <Form.Control
                                                        type="text"
                                                        defaultValue={''}

                                                        placeholder="Enter first name" />
                                                    </Form.Group>

                           </Col>

                </Row>
                <Elements stripe={stripePromise}>
                    <Checkout/>
                </Elements>
            </div>
        </div>
    );
};

export default Book;
