import "dotenv/config";
import { existsSync } from "node:fs";
import { fileURLToPath } from "node:url";
import path from "node:path";
import express from "express";
import multer from "multer";
import { Clothsy } from "clothsy-ai";

const app = express();
const port = Number(process.env.PORT ?? 3001);
const host = process.env.HOST ?? "127.0.0.1";
const maxImageBytes = 4 * 1024 * 1024;
const allowedTypes = new Set(["image/jpeg", "image/png"]);
const serverDirectory = path.dirname(fileURLToPath(import.meta.url));
const clientDistDirectory = path.resolve(serverDirectory, "../client/dist");

class RequestError extends Error {
  readonly status: number;

  constructor(status: number, message: string) {
    super(message);
    this.name = "RequestError";
    this.status = status;
  }
}

const upload = multer({
  storage: multer.memoryStorage(),
  limits: { files: 2, fileSize: maxImageBytes },
  fileFilter: (_request, file, callback) => {
    if (!allowedTypes.has(file.mimetype)) {
      callback(new RequestError(400, "Choose JPG or PNG images."));
      return;
    }
    callback(null, true);
  },
});

function getImageContentType(
  file: Express.Multer.File,
): "image/jpeg" | "image/png" {
  const bytes = file.buffer;
  const isJpeg = bytes[0] === 0xff && bytes[1] === 0xd8 && bytes[2] === 0xff;
  const isPng =
    bytes.length >= 8 &&
    bytes[0] === 0x89 &&
    bytes[1] === 0x50 &&
    bytes[2] === 0x4e &&
    bytes[3] === 0x47 &&
    bytes[4] === 0x0d &&
    bytes[5] === 0x0a &&
    bytes[6] === 0x1a &&
    bytes[7] === 0x0a;

  if (file.mimetype === "image/jpeg" && isJpeg) return "image/jpeg";
  if (file.mimetype === "image/png" && isPng) return "image/png";
  throw new RequestError(400, "The selected files are not valid JPG or PNG images.");
}

app.get("/api/health", (_request, response) => {
  response.json({ status: "ok" });
});

app.post(
  "/api/try-on",
  upload.fields([
    { name: "personImage", maxCount: 1 },
    { name: "garmentImage", maxCount: 1 },
  ]),
  async (request, response) => {
    const files = request.files as
      | Record<string, Express.Multer.File[]>
      | undefined;
    const personImage = files?.personImage?.[0];
    const garmentImage = files?.garmentImage?.[0];
    const garmentTitle = String(request.body?.garmentTitle ?? "").trim();

    if (!personImage || !garmentImage) {
      throw new RequestError(400, "Add both a person photo and a garment photo.");
    }
    if (request.body?.consent !== "true") {
      throw new RequestError(400, "Confirm adult consent before continuing.");
    }
    if (garmentTitle.length > 120) {
      throw new RequestError(400, "Keep the garment name under 120 characters.");
    }

    const personContentType = getImageContentType(personImage);
    const garmentContentType = getImageContentType(garmentImage);
    const apiKey = process.env.CLOTHSY_API_KEY;
    if (!apiKey) {
      throw new RequestError(
        503,
        "The Clothsy API key is missing. Add it to server/.env to enable try-ons.",
      );
    }

    try {
      const clothsy = new Clothsy({ apiKey });
      const [person, garment] = await Promise.all([
        clothsy.images.upload(personImage.buffer, {
          filename: personContentType === "image/png" ? "person.png" : "person.jpg",
          contentType: personContentType,
        }),
        clothsy.images.upload(garmentImage.buffer, {
          filename: garmentContentType === "image/png" ? "garment.png" : "garment.jpg",
          contentType: garmentContentType,
        }),
      ]);

      const result = await clothsy.tryons.run(
        {
          person: { imageId: person.id },
          garment: { imageId: garment.id },
          ...(garmentTitle ? { title: garmentTitle } : {}),
          consent: true,
        },
        { timeoutMs: 120_000 },
      );

      response.json({ resultUrl: result.resultUrl });
    } catch (error) {
      console.error("Clothsy try-on request failed:", error);
      throw new RequestError(
        502,
        "Clothsy could not complete this try-on. Check the API key, available credits, and image quality.",
      );
    }
  },
);

app.use((error: unknown, _request: express.Request, response: express.Response, _next: express.NextFunction) => {
  if (error instanceof multer.MulterError) {
    const message =
      error.code === "LIMIT_FILE_SIZE"
        ? "Each image must be 4 MB or smaller."
        : "Upload one person photo and one garment photo.";
    response.status(400).json({ error: message });
    return;
  }

  if (error instanceof RequestError) {
    response.status(error.status).json({ error: error.message });
    return;
  }

  console.error("Unhandled server error:", error);
  response.status(500).json({ error: "Unexpected server error. Please try again." });
});

if (existsSync(clientDistDirectory)) {
  app.use(express.static(clientDistDirectory));
  app.use((request, response, next) => {
    if (request.method !== "GET" || request.path.startsWith("/api/")) {
      next();
      return;
    }
    response.sendFile(path.join(clientDistDirectory, "index.html"));
  });
}

app.listen(port, host, () => {
  console.log(`ClothLoop server listening at http://${host}:${port}`);
});
