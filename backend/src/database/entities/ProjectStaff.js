import { client } from "../connectionManager"

const ProjectStaffTable = async function CreateProjectStaffTable() {
  try {
    const query = `CREATE TABLE IF NOT EXISTS project_staff (
      staff_id integer REFERENCES staffs(id),
      project_id integer REFERENCES projects(id),
      project_role varchar(40),
      PRIMARY KEY (staff_id, project_id)
      );`;

    await client.query(query);
    console.log('Table ProjectStaffs created successfully!')
  } catch(err) {
    console.error('Error creating ProjectStaffs table:',err)
  }
};

export {
  ProjectStaffTable
};

