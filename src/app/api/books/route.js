import clientPromise from "@/lib/mongodb";

export async function GET() {
  try {
    const client = await clientPromise;
    const db = client.db("bookstoreDB"); // Your DB name
    const books = await db.collection("books").find({}).toArray();

    // Debug: log the fetched books
    console.log("Books fetched:", books);

    // Always return an array
    return new Response(JSON.stringify(books), {
      status: 200,
      headers: { "Content-Type": "application/json" },
    });
  } catch (error) {
    console.error("Failed to fetch books:", error);
    return new Response(JSON.stringify([]), {  // return empty array on error
      status: 500,
      headers: { "Content-Type": "application/json" },
    });
  }
}
