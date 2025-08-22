import { PutCommand } from "@aws-sdk/lib-dynamodb";
import { docClient, TABLE_NAME } from "../dbClient";

export const createItem = async (item: any) => {
  item.id = item.id || Date.now().toString();
  await docClient.send(new PutCommand({
    TableName: TABLE_NAME,
    Item: item
  }));
  return { message: "Item created", item };
};
