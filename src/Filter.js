import React from 'react';
import { Form, Row, Col } from 'react-bootstrap';
import { mockCompanies } from './data/mockCompanies';

const Filter = ({ filters, onFilterChange }) => {
  // Get unique values from actual data
  const industries = [...new Set(mockCompanies.map(company => company.industry))].sort();
  const locations = [...new Set(mockCompanies.map(company => company.location))].sort();
  const sizes = [...new Set(mockCompanies.map(company => company.size))].sort();

  return (
    <div className="mb-3 p-3 bg-light rounded">
      <Row className="g-2">
        <Col xs={12} md={3}>
          <Form.Group>
            <Form.Control
              type="text"
              placeholder="Search by name, industry, location..."
              value={filters.search}
              onChange={(e) => onFilterChange('search', e.target.value)}
            />
          </Form.Group>
        </Col>
        
        <Col xs={12} md={3}>
          <Form.Group>
            <Form.Select
              value={filters.industry}
              onChange={(e) => onFilterChange('industry', e.target.value)}
            >
              <option value="">All Industries</option>
              {industries.map(industry => (
                <option key={industry} value={industry}>{industry}</option>
              ))}
            </Form.Select>
          </Form.Group>
        </Col>
        
        <Col xs={12} md={3}>
          <Form.Group>
            <Form.Select
              value={filters.location}
              onChange={(e) => onFilterChange('location', e.target.value)}
            >
              <option value="">All Locations</option>
              {locations.map(location => (
                <option key={location} value={location}>{location}</option>
              ))}
            </Form.Select>
          </Form.Group>
        </Col>
        
        <Col xs={12} md={3}>
          <Form.Group>
            <Form.Select
              value={filters.size}
              onChange={(e) => onFilterChange('size', e.target.value)}
            >
              <option value="">All Sizes</option>
              {sizes.map(size => (
                <option key={size} value={size}>{size}</option>
              ))}
            </Form.Select>
          </Form.Group>
        </Col>
      </Row>
    </div>
  );
};

export default Filter;
