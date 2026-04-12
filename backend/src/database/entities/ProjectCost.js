import { client } from "../connectionManager"

const ProjectCostTable = async function CreateProjectCostTable() {
  try {
    const query = `CREATE TABLE IF NOT EXISTS project_cost (
      id varchar(20) PRIMARY KEY,
      project_id integer REFERENCES projects(id),
      supplier_id varchar(40) REFERENCES suppliers(id),
      date date NOT NULL,
      invoice_no varchar(40),
      description varchar(60),
      value float(10) NOT NULL,
      approval_status varchar(20) NOT NULL DEFAULT 'pending',
      CONSTRAINT approval_status_check 
        CHECK (approval_status IN ('pending','approved','rejected'))
      );`;

    await client.query(query);
    console.log('Table ProjectCost created successfully!')
  } catch(err) {
    console.error('Error creating ProjectCost table:',err)
  }
};

export {
  ProjectCostTable
};
