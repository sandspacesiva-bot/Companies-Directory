import React, { useState, useMemo } from 'react';
import { Container, Row, Col, Alert, Pagination } from 'react-bootstrap';
import Filter from './Filter';
import CompanyCard from './CompanyCard';
import { mockCompanies as companies } from './data/mockCompanies';
import 'bootstrap/dist/css/bootstrap.min.css';

function App() {
  const [filters, setFilters] = useState({
    search: '',
    industry: '',
    location: '',
    size: ''
  });
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 6;

  // Filter companies based on current filters
  const filteredCompanies = useMemo(() => {
    return companies.filter(company => {
      const matchesSearch = !filters.search || 
        company.name.toLowerCase().includes(filters.search.toLowerCase()) ||
        company.industry.toLowerCase().includes(filters.search.toLowerCase()) ||
        company.location.toLowerCase().includes(filters.search.toLowerCase()) ||
        company.description.toLowerCase().includes(filters.search.toLowerCase());
      
      const matchesIndustry = !filters.industry || company.industry === filters.industry;
      const matchesLocation = !filters.location || company.location === filters.location;
      const matchesSize = !filters.size || company.size === filters.size;

      return matchesSearch && matchesIndustry && matchesLocation && matchesSize;
    });
  }, [filters]);

  // Paginate filtered companies
  const paginatedCompanies = useMemo(() => {
    const startIndex = (currentPage - 1) * itemsPerPage;
    return filteredCompanies.slice(startIndex, startIndex + itemsPerPage);
  }, [filteredCompanies, currentPage]);

  const totalPages = Math.ceil(filteredCompanies.length / itemsPerPage);

  const handleFilterChange = (filterType, value) => {
    setFilters(prev => ({
      ...prev,
      [filterType]: value
    }));
    setCurrentPage(1); // Reset to first page when filters change
  };

  const handlePageChange = (event, page) => {
    setCurrentPage(page);
  };

  return (
    <Container className="py-4">
      <h1 className="text-center mb-4">Companies Directory</h1>
      
      <Filter filters={filters} onFilterChange={handleFilterChange} />
      
      {filteredCompanies.length === 0 ? (
        <Alert variant="info" className="mt-3">
          No companies found matching your criteria. Try adjusting your filters.
        </Alert>
      ) : (
        <>
          <h5 className="mb-3">Showing {filteredCompanies.length} companies</h5>
          
          <Row className="g-3">
            {paginatedCompanies.map(company => (
              <Col xs={12} sm={6} md={4} key={company.id}>
                <CompanyCard company={company} />
              </Col>
            ))}
          </Row>
          
          {totalPages > 1 && (
            <div className="d-flex justify-content-center mt-4">
              <Pagination>
                <Pagination.Prev 
                  disabled={currentPage === 1}
                  onClick={() => handlePageChange(null, currentPage - 1)}
                />
                {Array.from({ length: totalPages }, (_, i) => (
                  <Pagination.Item
                    key={i + 1}
                    active={currentPage === i + 1}
                    onClick={() => handlePageChange(null, i + 1)}
                  >
                    {i + 1}
                  </Pagination.Item>
                ))}
                <Pagination.Next 
                  disabled={currentPage === totalPages}
                  onClick={() => handlePageChange(null, currentPage + 1)}
                />
              </Pagination>
            </div>
          )}
        </>
      )}
    </Container>
  );
}

export default App;
