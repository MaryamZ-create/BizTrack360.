const multer = require('multer');
const path = require('path');
const fs = require('fs');
const crypto = require('crypto');

const uploadDirectory = path.resolve(
    __dirname,
    '../../uploads/documents'
);

fs.mkdirSync(uploadDirectory, { recursive: true });

const PDF_SIGNATURE = Buffer.from('%PDF-');

// Store files using generated unique filenames
const storage = multer.diskStorage({
    destination: (req, file, cb) => {
        cb(null, uploadDirectory);
    },

    filename: (req, file, cb) => {
        const uniqueName = `${crypto.randomUUID()}.pdf`;
        cb(null, uniqueName);
    }
});

// Validate PDF extension and MIME type
const fileFilter = (req, file, cb) => {
    const extension = path.extname(file.originalname).toLowerCase();

    if (
        extension !== '.pdf' ||
        file.mimetype !== 'application/pdf'
    ) {
        const error = new Error('Only PDF files are allowed.');
        error.statusCode = 400;
        return cb(error);
    }

    cb(null, true);
};

const upload = multer({
    storage,
    fileFilter,
    limits: {
        fileSize: 5 * 1024 * 1024,
        files: 1
    }
});

// Verify actual PDF file signature
const verifyPDFSignature = async (filePath) => {
    const handle = await fs.promises.open(filePath, 'r');

    try {
        const buffer = Buffer.alloc(1024);
        const { bytesRead } = await handle.read(
            buffer,
            0,
            buffer.length,
            0
        );

        return buffer
            .subarray(0, bytesRead)
            .indexOf(PDF_SIGNATURE) !== -1;
    } finally {
        await handle.close();
    }
};

// Upload and validate document
const uploadDocument = (req, res, next) => {
    upload.single('document')(req, res, async (error) => {
        if (error) {
            if (error instanceof multer.MulterError) {
                error.statusCode = 400;

                if (error.code === 'LIMIT_FILE_SIZE') {
                    error.message = 'PDF file must not exceed 5 MB.';
                }
            }

            return next(error);
        }

        if (!req.file) {
            return next();
        }

        try {
            const isValidPDF = await verifyPDFSignature(req.file.path);

            if (!isValidPDF) {
                const validationError = new Error(
                    'Uploaded file is not a valid PDF.'
                );
                validationError.statusCode = 400;
                throw validationError;
            }

            return next();
        } catch (validationError) {
            try {
                await fs.promises.unlink(req.file.path);
            } catch (cleanupError) {
                if (cleanupError.code !== 'ENOENT') {
                    console.error(
                        'Invalid PDF cleanup failed:',
                        cleanupError
                    );
                }
            }

            return next(validationError);
        }
    });
};

module.exports = {
    uploadDocument
};