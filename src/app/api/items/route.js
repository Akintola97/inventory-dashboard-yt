import clientPromise from "../../../../lib/mongodb";

export async function POST(req) {
  const body = await req.json();

  const { name, category, price, quantity, description, stockStatus } = body;

  const inventoryData = {
    name,
    category,
    price,
    quantity,
    description,
    stockStatus,
  };

  const client = await clientPromise;
  const db = client.db("inventory");
  const collections = db.collection("data");
  await collections.insertOne(inventoryData);

  return Response.json(
    { message: "Data has been created", data: inventoryData },
    { status: 201 },
  );
}

export async function GET() {
  const client = await clientPromise;
  const db = client.db("inventory");
  const collections = db.collection("data");
  const data = await collections.find({}).toArray();

  return Response.json(
    { message: "Items retrieved", data: data },
    { status: 200 },
  );
}
