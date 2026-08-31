import { ObjectId } from "mongodb";
import clientPromise from "../../../../../lib/mongodb";

export async function PUT(req, { params }) {
  const body = await req.json();
  const { id } = await params;

  const { name, category, price, quantity, description, stockStatus } = body;

  const client = await clientPromise;
  const db = client.db("inventory");
  const collections = db.collection("data");
  const data = await collections.findOneAndUpdate(
    {
      _id: new ObjectId(id),
    },
    {
      $set: {
        name,
        category,
        price,
        quantity,
        description,
        stockStatus,
      },
    },
    {
      returnDocument: "after",
    },
  );
  return Response.json(
    { message: "Item has been updated", data: data },
    { status: 200 },
  );
}

export async function DELETE(req, { params }) {
  const { id } = await params;

  const client = await clientPromise;
  const db = client.db("inventory");
  const collections = db.collection("data");
  const data = await collections.deleteOne({ _id: new ObjectId(id) });

  return Response.json(
    {
      message: "Item has been deleted",
      data: data,
    },
    { status: 200 },
  );
}
