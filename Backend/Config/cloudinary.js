import { v2 as cloudinary } from 'cloudinary'
import multer from 'multer'
import path from 'node:path'

cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key:    process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,
})

/* ------------------------------------------------------------------ */
/* Custom Multer storage that pipes directly to Cloudinary            */
/* ------------------------------------------------------------------ */
const allowedExt  = new Set(['.jpg', '.jpeg', '.png', '.webp', '.gif'])
const allowedMime = new Set(['image/jpeg', 'image/png', 'image/webp', 'image/gif'])

const cloudinaryStorage = {
  _handleFile(_req, file, cb) {
    const ext = path.extname(file.originalname).toLowerCase()
    if (!allowedExt.has(ext) || !allowedMime.has(file.mimetype)) {
      return cb(new Error('Only JPG, PNG, WEBP or GIF images are accepted.'))
    }

    let done = false
    const finish = (err, info) => {
      if (done) return
      done = true
      cb(err, info)
    }

    const stream = cloudinary.uploader.upload_stream(
      {
        folder:          'happymart',
        resource_type:   'auto',
        use_filename:    true,
        unique_filename: true,
        transformation:  [{ width: 1200, crop: 'limit', quality: 'auto:good' }],
      },
      (err, result) => {
        if (err) return finish(err)
        finish(null, {
          fieldname:    file.fieldname,
          originalname: file.originalname,
          mimetype:     file.mimetype,
          size:         result.bytes,
          filename:     result.public_id,
          path:         result.secure_url,   // ← this becomes f.path in controllers
          public_id:    result.public_id,
        })
      }
    )

    stream.on('error', finish)
    file.stream.on('error', (e) => stream.destroy(e))
    file.stream.pipe(stream)
  },

  _removeFile(_req, file, cb) {
    if (file.public_id) {
      cloudinary.uploader.destroy(file.public_id, cb)
    } else {
      cb(null)
    }
  },
}

const upload = multer({
  storage: cloudinaryStorage,
  limits:  { fileSize: 10 * 1024 * 1024 },
})

export { cloudinary, upload }
