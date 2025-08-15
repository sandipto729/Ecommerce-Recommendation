const neo4j = require("neo4j-driver");

const driver = neo4j.driver(
  process.env.NEO4J_URI,
  neo4j.auth.basic(process.env.NEO4J_USER, process.env.NEO4J_PASSWORD)
);

const ConnectDB = async () => {
  try {
    await driver.verifyConnectivity();
    console.log("✅ Connected to Neo4j database successfully");
  } catch (error) {
    console.error("❌ Failed to connect to Neo4j database:", error.message);
    process.exit(1);
  }
};

module.exports = { ConnectDB, driver };
