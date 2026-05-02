import { client } from "../connectionManager"

const UsersTable = async function CreateUsersTable() {
  try {
    const query = `CREATE TABLE IF NOT EXISTS users (
      id varchar(20) PRIMARY KEY,
      auth0_sub varchar(30) UNIQUE,
      name varchar(40) NOT NULL,
      email varchar(40) UNIQUE NOT NULL, 
      role varchar(20) NOT NULL DEFAULT 'staff',
      CONSTRAINT role_check 
      CHECK (role IN ('staff','project manager','admin'))

      );`;

    await client.query(query);
    console.log('Table Users created successfully!')
  } catch(err) {
    console.error('Error creating Users table:',err)
  }
};

export {
  UsersTable
};

