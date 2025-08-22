import { APIGatewayProxyEvent, APIGatewayProxyResult } from "aws-lambda";
import { createItem } from "./services/create";
import { readItem } from "./services/read";
import { updateItem } from "./services/update";
import { deleteItem } from "./services/delete";

export const handler = async (event: APIGatewayProxyEvent): Promise<APIGatewayProxyResult> => {
  const method = event.httpMethod;
  const id = event.pathParameters?.id;
  const body = event.body ? JSON.parse(event.body) : {};

  try {
    let result;
    switch (method) {
      case "POST":
        result = await createItem(body);
        break;
      case "GET":
        result = await readItem(id);
        break;
      case "PUT":
        if (!id) throw new Error("ID is required for update");
        result = await updateItem(id, body);
        break;
      case "DELETE":
        if (!id) throw new Error("ID is required for delete");
        result = await deleteItem(id);
        break;
      default:
        return { statusCode: 400, body: JSON.stringify({ message: "Unsupported method" }) };
    }

    return { statusCode: 200, body: JSON.stringify(result) };
  } catch (err: any) {
    return { statusCode: 500, body: JSON.stringify({ error: err.message }) };
  }
};
