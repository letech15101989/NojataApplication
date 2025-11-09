import React, { useState } from 'react';

function CompanyList({ companies, onDelete }) {
  return (
    <ul>
      {companies && companies.map((company) => ( // Check if companies is not undefined before mapping
        <li key={company.comp_id}>
          {company.comp_name}
          {/* Display other company details */}
          <button onClick={() => onDelete(company.comp_id)}>Delete</button>
        </li>
      ))}
    </ul>
  );
}

export default CompanyList;
