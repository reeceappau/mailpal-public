import {
  BedrockRuntimeClient,
  InvokeModelCommand,
} from '@aws-sdk/client-bedrock-runtime';

// Initialize the Bedrock client
export const bedrockClient = new BedrockRuntimeClient({
  region: process.env.AWS_REGION || 'us-east-1',
  credentials: {
    accessKeyId: process.env.AWS_ACCESS_KEY_ID || '',
    secretAccessKey: process.env.AWS_SECRET_ACCESS_KEY || '',
  },
});

// Helper function to call Claude via Bedrock
export async function invokeClaudeModel(
  prompt: string,
  systemPrompt?: string
): Promise<string> {
  try {
    // Use cross-region inference profile instead of direct model ID
    const modelId = 'us.anthropic.claude-3-5-sonnet-20241022-v2:0';

    // Validate credentials
    if (!process.env.AWS_ACCESS_KEY_ID || !process.env.AWS_SECRET_ACCESS_KEY) {
      throw new Error('AWS credentials are not configured. Please check your .env.local file.');
    }

    const payload = {
      anthropic_version: 'bedrock-2023-05-31',
      max_tokens: 2000,
      messages: [
        {
          role: 'user',
          content: prompt,
        },
      ],
      ...(systemPrompt && { system: systemPrompt }),
    };

    const command = new InvokeModelCommand({
      modelId,
      contentType: 'application/json',
      accept: 'application/json',
      body: JSON.stringify(payload),
    });

    const response = await bedrockClient.send(command);
    const responseBody = JSON.parse(new TextDecoder().decode(response.body));

    // Extract the text from Claude's response
    const text = responseBody.content?.[0]?.text || '';
    return text;
  } catch (error: any) {
    console.error('Bedrock API Error Details:', {
      message: error.message,
      code: error.code,
      statusCode: error.$metadata?.httpStatusCode,
      region: process.env.AWS_REGION,
    });

    // Provide helpful error messages
    if (error.code === 'AccessDeniedException') {
      throw new Error('Access denied to AWS Bedrock. Please check: 1) Your AWS credentials are correct, 2) You have Bedrock permissions, 3) You have requested model access in the Bedrock console.');
    } else if (error.code === 'ResourceNotFoundException') {
      throw new Error('Bedrock model not found. Please request access to Claude 3.5 Sonnet in the AWS Bedrock console.');
    } else if (error.message?.includes('credentials')) {
      throw new Error('AWS credentials error. Please restart your dev server after adding credentials to .env.local');
    } else {
      throw new Error(`Bedrock error: ${error.message}`);
    }
  }
}
