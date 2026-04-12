import { client } from "../connectionManager"

const SuppliersTable = async function CreateSuppliersTable() {
  try {
    const query = `CREATE TABLE IF NOT EXISTS suppliers (
      id varchar(40) PRIMARY KEY,
      abn varchar(40) NOT NULL UNIQUE,
      name varchar(40) NOT NULL,
      email varchar(40) UNIQUE
      );`;

    await client.query(query);
    console.log('Table Suppliers created successfully!')
  } catch(err) {
    console.error('Error creating Suppliers table:',err)
  }
};

export {
  SuppliersTable
};

