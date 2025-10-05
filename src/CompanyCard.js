import React from 'react';
import { Card } from 'react-bootstrap';

const CompanyCard = ({ company }) => {
  return (
    <Card className="h-100">
      <Card.Body>
        <Card.Title>{company.name}</Card.Title>
        
        <div className="mb-2">
          <span className="badge bg-primary me-1 mb-1">{company.industry}</span>
          <span className="badge bg-secondary me-1 mb-1">{company.size}</span>
        </div>
        
        <Card.Text className="text-muted small mb-1">
          📍 {company.location}
        </Card.Text>
        
        <Card.Text className="text-muted small mb-1">
          👥 {company.employees} employees
        </Card.Text>
        
        <Card.Text className="text-muted small mb-2">
          📅 Founded: {company.founded}
        </Card.Text>
        
        <Card.Text className="small">
          {company.description}
        </Card.Text>
      </Card.Body>
    </Card>
  );
};

export default CompanyCard;
