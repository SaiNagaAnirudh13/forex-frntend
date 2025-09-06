import React from 'react';
import { Container, Row, Col, Card } from 'react-bootstrap';
import { FaBolt, FaLock, FaClock, FaGlobe, FaBell, FaCheckCircle } from 'react-icons/fa';

const Features = () => {
  return (
    <div>
      {/* Features Header */}
      <section className="py-5 bg-light">
        <Container>
          <div className="text-center mb-5">
            <h1 className="fw-bold mb-4" style={{ fontSize: '2.5rem' }}>
              Key <span className="text-success">Features</span>
            </h1>
            <p className="text-muted mx-auto" style={{ maxWidth: '700px', fontSize: '1.1rem', lineHeight: '1.6' }}>
              Discover the powerful features that make our forex cards the preferred choice for
              international travelers and businesses.
            </p>
          </div>
        </Container>
      </section>

      {/* Features Grid - 6 boxes in 2 columns */}
      <section className="py-5">
        <Container>
          <Row>
            {/* Left Column - 3 Features */}
            <Col lg={6} className="pe-lg-4">
              {/* Instant Activation */}
              <Card className="mb-4 border-0 shadow-sm" style={{ borderRadius: '15px' }}>
                <Card.Body className="p-4">
                  <div className="d-flex align-items-start">
                    <div
                      className="me-3 d-flex align-items-center justify-content-center flex-shrink-0"
                      style={{
                        width: '60px',
                        height: '60px',
                        backgroundColor: '#e8f5e8',
                        borderRadius: '50%'
                      }}
                    >
                      <FaBolt size={24} className="text-success" />
                    </div>
                    <div>
                      <h5 className="fw-bold mb-3" style={{ fontSize: '1.3rem' }}>Instant Activation</h5>
                      <p className="text-muted mb-0" style={{ fontSize: '0.95rem', lineHeight: '1.5' }}>
                        Get your forex card activated instantly and
                        start using it immediately.
                      </p>
                    </div>
                  </div>
                </Card.Body>
              </Card>

              {/* Advanced Security */}
              <Card className="mb-4 border-0 shadow-sm" style={{ borderRadius: '15px' }}>
                <Card.Body className="p-4">
                  <div className="d-flex align-items-start">
                    <div
                      className="me-3 d-flex align-items-center justify-content-center flex-shrink-0"
                      style={{
                        width: '60px',
                        height: '60px',
                        backgroundColor: '#e8f5e8',
                        borderRadius: '50%'
                      }}
                    >
                      <FaLock size={24} className="text-success" />
                    </div>
                    <div>
                      <h5 className="fw-bold mb-3" style={{ fontSize: '1.3rem' }}>Advanced Security</h5>
                      <p className="text-muted mb-0" style={{ fontSize: '0.95rem', lineHeight: '1.5' }}>
                        Chip and PIN technology with 24/7 fraud
                        monitoring and instant blocking.
                      </p>
                    </div>
                  </div>
                </Card.Body>
              </Card>

              {/* 24/7 Support */}
              <Card className="mb-4 border-0 shadow-sm" style={{ borderRadius: '15px' }}>
                <Card.Body className="p-4">
                  <div className="d-flex align-items-start">
                    <div
                      className="me-3 d-flex align-items-center justify-content-center flex-shrink-0"
                      style={{
                        width: '60px',
                        height: '60px',
                        backgroundColor: '#e8f5e8',
                        borderRadius: '50%'
                      }}
                    >
                      <FaClock size={24} className="text-success" />
                    </div>
                    <div>
                      <h5 className="fw-bold mb-3" style={{ fontSize: '1.3rem' }}>24/7 Support</h5>
                      <p className="text-muted mb-0" style={{ fontSize: '0.95rem', lineHeight: '1.5' }}>
                        Round-the-clock customer support for all
                        your queries and assistance.
                      </p>
                    </div>
                  </div>
                </Card.Body>
              </Card>
            </Col>

            {/* Right Column - 3 Features */}
            <Col lg={6} className="ps-lg-4">
              {/* Global Acceptance */}
              <Card className="mb-4 border-0 shadow-sm" style={{ borderRadius: '15px' }}>
                <Card.Body className="p-4">
                  <div className="d-flex align-items-start">
                    <div
                      className="me-3 d-flex align-items-center justify-content-center flex-shrink-0"
                      style={{
                        width: '60px',
                        height: '60px',
                        backgroundColor: '#e8f5e8',
                        borderRadius: '50%'
                      }}
                    >
                      <FaGlobe size={24} className="text-success" />
                    </div>
                    <div>
                      <h5 className="fw-bold mb-3" style={{ fontSize: '1.3rem' }}>Global Acceptance</h5>
                      <p className="text-muted mb-0" style={{ fontSize: '0.95rem', lineHeight: '1.5' }}>
                        Accepted at millions of locations
                        worldwide including ATMs, shops, and
                        restaurants.
                      </p>
                    </div>
                  </div>
                </Card.Body>
              </Card>

              {/* Real-time Alerts */}
              <Card className="mb-4 border-0 shadow-sm" style={{ borderRadius: '15px' }}>
                <Card.Body className="p-4">
                  <div className="d-flex align-items-start">
                    <div
                      className="me-3 d-flex align-items-center justify-content-center flex-shrink-0"
                      style={{
                        width: '60px',
                        height: '60px',
                        backgroundColor: '#e8f5e8',
                        borderRadius: '50%'
                      }}
                    >
                      <FaBell size={24} className="text-success" />
                    </div>
                    <div>
                      <h5 className="fw-bold mb-3" style={{ fontSize: '1.3rem' }}>Real-time Alerts</h5>
                      <p className="text-muted mb-0" style={{ fontSize: '0.95rem', lineHeight: '1.5' }}>
                        Instant SMS and email notifications for all
                        transactions and balance updates.
                      </p>
                    </div>
                  </div>
                </Card.Body>
              </Card>

              {/* Zero Foreign Fees */}
              <Card className="mb-4 border-0 shadow-sm" style={{ borderRadius: '15px' }}>
                <Card.Body className="p-4">
                  <div className="d-flex align-items-start">
                    <div
                      className="me-3 d-flex align-items-center justify-content-center flex-shrink-0"
                      style={{
                        width: '60px',
                        height: '60px',
                        backgroundColor: '#e8f5e8',
                        borderRadius: '50%'
                      }}
                    >
                      <FaCheckCircle size={24} className="text-success" />
                    </div>
                    <div>
                      <h5 className="fw-bold mb-3" style={{ fontSize: '1.3rem' }}>Zero Foreign Fees</h5>
                      <p className="text-muted mb-0" style={{ fontSize: '0.95rem', lineHeight: '1.5' }}>
                        Complete protection with zero foreign
                        transactions and currency conversion fees.
                      </p>
                    </div>
                  </div>
                </Card.Body>
              </Card>
            </Col>
          </Row>
        </Container>
      </section>
    </div>
  );
};

export default Features;