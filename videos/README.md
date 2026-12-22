# Product video library

This folder contains the 40 supplied video clips. The clear filenames are local working names; each original WhatsApp filename, duration, resolution, file size, and SHA-256 hash is recorded in `VIDEO_FILES` near the top of [`js/products.js`](../js/products.js).

`js/products.js` is the source of truth for product media. It associates each video with a product ID, makes one clip primary, and keeps other clips that show the same lighter as alternate gallery videos. Video tags are muted and are only created after a shopper selects a video thumbnail.

The manifest includes matched products, pending identification placeholders, and media that has not been confidently matched. Pending products are not shown in the public shop. Keep uncertain files unassigned until their designs are confirmed.

All clip SHA-256 values are distinct. Clips that look alike visually are retained as potentially useful alternate sides; they were not deleted.
