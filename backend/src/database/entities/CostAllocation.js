import { client } from "../connectionManager"

const CostAllocationTable = async function CreateCostAllocationTable() {
  try {
    const query = `CREATE TABLE IF NOT EXISTS cost_allocation (
      project_id integer REFERENCES projects(id),
      cost_code varchar(40),
      description varchar(60),
      amount float(10) NOT NULL,
      CONSTRAINT approval_status_check 
        CHECK (approval_status IN ('pending','approved','rejected'))
      );`;

    await client.query(query);
    console.log('Table CostAllocation created successfully!')
  } catch(err) {
    console.error('Error creating CostAllocation table:',err)
  }
};

export {
  CostAllocationTable
};
