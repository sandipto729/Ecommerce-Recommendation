const { driver } = require("../config/db");

const addProduct = async (name, category, price, description, imageUrl, brand, rating) => {
  const session = driver.session();
  try {
    const result = await session.run(
      `
      MERGE (c:Category {name: $category})
      CREATE (p:Product {
        name: $name, 
        price: $price, 
        description: $description, 
        imageUrl: $imageUrl, 
        brand: $brand, 
        rating: $rating,
        createdAt: datetime()
      })
      MERGE (p)-[:BELONGS_TO]->(c)
      RETURN p, c, id(p) as productId
      `,
      { name, category, price: parseFloat(price), description, imageUrl, brand, rating: parseFloat(rating) }
    );

    return {
      success: true,
      product: {
        id: result.records[0].get("productId").low,
        ...result.records[0].get("p").properties
      },
      category: result.records[0].get("c").properties
    };
  } catch (error) {
    return { success: false, error: error.message };
  } finally {
    await session.close();
  }
};


const getProducts = async () => {
  const session = driver.session();
  try {
    const result = await session.run(`
      MATCH (p:Product)-[:BELONGS_TO]->(c:Category) 
      RETURN p, c, id(p) as productId
      ORDER BY p.createdAt DESC
    `);
    return result.records.map(record => ({
      id: record.get("productId").low,
      ...record.get("p").properties,
      category: record.get("c").properties.name
    }));
  } finally {
    await session.close();
  }
};

const getProductById = async (id) => {
  const session = driver.session();
  try {
    const result = await session.run(
      `MATCH (p:Product)-[:BELONGS_TO]->(c:Category) 
       WHERE id(p) = $id 
       RETURN p, c, id(p) as productId`,
      { id: parseInt(id, 10) }
    );
    if (result.records.length === 0) return null;
    
    return {
      id: result.records[0].get("productId").low,
      ...result.records[0].get("p").properties,
      category: result.records[0].get("c").properties.name
    };
  } finally {
    await session.close();
  }
};


const getRecommendedProducts = async (productId) => {
  const session = driver.session();
  try {
    const result = await session.run(
      `MATCH (p:Product)-[:BELONGS_TO]->(c:Category)<-[:BELONGS_TO]-(rec:Product) 
       WHERE id(p) = $productId AND rec <> p 
       RETURN rec, id(rec) as recId, c.name as category
       ORDER BY rec.rating DESC
       LIMIT 4`,
      { productId: parseInt(productId, 10) }
    );
    return result.records.map(record => ({
      id: record.get("recId").low,
      ...record.get("rec").properties,
      category: record.get("category")
    }));
  } finally {
    await session.close();
  }
};

module.exports = { addProduct, getProducts, getProductById, getRecommendedProducts };
