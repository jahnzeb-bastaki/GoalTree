import { defineEventHandler, readBody } from 'h3'
import { DynamoDBClient } from '@aws-sdk/client-dynamodb'
import { DynamoDBDocumentClient, PutCommand, GetCommand } from '@aws-sdk/lib-dynamodb'

// 1️⃣ Create DynamoDB client
const client = new DynamoDBClient({
  region: process.env.AWS_REGION,
  credentials: {
    accessKeyId: process.env.AWS_ACCESS_KEY_ID!,
    secretAccessKey: process.env.AWS_SECRET_ACCESS_KEY!,
  },
})

// 2️⃣ Wrap it with DocumentClient
const ddb = DynamoDBDocumentClient.from(client)

export default defineEventHandler(async (event) => {
  const body = await readBody(event)

  const { action, item, key, tableName } = body

  try {
    if (action === 'put') {
      // Insert or update an item
      await ddb.send(
        new PutCommand({
          TableName: tableName,
          Item: item,
        })
      )
      return { success: true, message: 'Item saved' }
    }

    if (action === 'get') {
      // Get an item by key
      const result = await ddb.send(
        new GetCommand({
          TableName: tableName,
          Key: key,
        })
      )
      return { success: true, item: result.Item || null }
    }

    return { success: false, message: 'Unknown action' }
  } catch (err) {
    const errorMessage = err instanceof Error ? err.message : 'Unknown error'
    return { success: false, error: errorMessage }
  }
})
