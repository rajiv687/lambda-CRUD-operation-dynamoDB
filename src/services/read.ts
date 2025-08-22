import { GetCommand, ScanCommand } from "@aws-sdk/lib-dynamodb";
import { docClient, TABLE_NAME } from "../dbClient";


export const readItem = async (id?: string) => {
  if (id) {
    const { Item } = await docClient.send(new GetCommand({
      TableName: TABLE_NAME,
      Key: { id }
    }));
    return Item || { message: "Not found" };
  } else {
    const { Items } = await docClient.send(new ScanCommand({
      TableName: TABLE_NAME
    }));
    return Items;
  }
};
