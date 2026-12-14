import { PutObjectCommand, S3Client } from '@aws-sdk/client-s3';
import { randomUUID } from 'node:crypto';
import path from 'node:path';

class DocumentService {
  private readonly s3: S3Client;
  private readonly bucket: string;
  private readonly bucketUrl: string;
  private readonly awsUrl: string;

  constructor () {
    this.bucket = process.env.AWS_SPACES_BUCKET as string;
    this.bucketUrl = process.env.AWS_SPACES_BUCKET_URL as string;
    this.awsUrl = process.env.AWS_SPACES_URL as string;

    // Credentials are picked up automatically from env vars
    // (AWS_ACCESS_KEY_ID / AWS_SECRET_ACCESS_KEY) or an IAM role.
    this.s3 = new S3Client({
      endpoint: process.env.AWS_SPACES_URL,
      region: process.env.AWS_SPACES_REGION,
      credentials: {
        accessKeyId: process.env.AWS_ACCESS_KEY_ID,
        secretAccessKey: process.env.AWS_SECRET_ACCESS_KEY,
      },
    });
  }

  async upload (file: Express.Multer.File, folder: string): Promise<string> {
    const ext = path.extname(file.originalname);
    const key = `documents/${folder}/${randomUUID()}${ext}`;

    await this.s3.send(
      new PutObjectCommand({
        Bucket: this.bucket,
        Key: key,
        Body: file.buffer,
        ContentType: file.mimetype,
        ACL: 'public-read',
      }),
    );

    return `${this.bucketUrl}/${key}`;
  }
}

export default DocumentService;
