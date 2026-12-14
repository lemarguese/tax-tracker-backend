import multer from 'multer';

// Keep the file in memory (req.file.buffer) so the service can stream it to S3.
const upload = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: 10 * 1024 * 1024 }, // 10 MB
});

export default upload;
