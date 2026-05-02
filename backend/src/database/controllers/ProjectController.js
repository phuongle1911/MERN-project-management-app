import express from "express";
import { checkJwt } from "../middleware/JwtValidation";
import { client } from "../connectionManager";

const router = express.Router();

// GET projects from id
router.get("/:projectId", checkJwt, async (req, res) => {
  const projectId = req.params.projectId;

  try {
    const query = `
      SELECT *
      FROM projects
      WHERE id = ${projectId}
    `;

    const result = await client.query(query, [projectId]);

    if (result.rows.length === 0) {
      return res.status(404).json({
        message: "Project not found",
      });
    }

    return res.status(200).json({
      project: result.rows[0],
    });
  } catch (error) {
    console.error("Error fetching project details:", error.message);
    return res.status(500).json({
      message: "Failed to fetch project details",
    });
  }
});

// POST: create new project
router.post("/", checkJwt, async (req, res) => {
  const {
    name,
    client:projectClient,
    location,
    start_date,
    es_completion_date,
    status = "active",
    contract_value,
    budget,
  } = req.body;

  if (
    !name ||
    !projectClient ||
    !location ||
    !start_date ||
    contract_value === undefined ||
    budget === undefined
  ) {
    return res.status(400).json({
      message:
        "name, client, location, start_date, contract_value, and budget are required",
    });
  }

  try {
    const query = `
      INSERT INTO projects
        (name, client, location, start_date, es_completion_date, status, contract_value, budget)
      VALUES
        ($1, $2, $3, $4, $5, $6, $7, $8)
      RETURNING *
    `;

    const values = [
      name,
      projectClient,
      location,
      start_date,
      es_completion_date || null,
      status,
      contract_value,
      budget,
    ];

    const result = await client.query(query, values);

    return res.status(201).json({
      message: "Project created successfully",
      project: result.rows[0],
    });
  } catch (error) {
    console.error("Error creating project:", error.message);
    return res.status(500).json({
      message: "Failed to create project",
      error: error.message,
    });
  }
});

export default router;
