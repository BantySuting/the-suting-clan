export async function compressImage(file) {

    const WIDTH = 280;
    const HEIGHT = 360;
    const TARGET_SIZE = 30000;
    const MAX_SIZE = 50000;

    const allowedTypes = [
        "image/jpeg",
        "image/png",
        "image/webp"
    ];

    // Validate the image format
    if (!allowedTypes.includes(file.type)) {
        throw new Error("Please select a JPG, PNG or WebP image.");
    }

    // Load the selected image
    const image = await createImageBitmap(file);

    const canvas = document.createElement("canvas");

    canvas.width = WIDTH;
    canvas.height = HEIGHT;

    const ctx = canvas.getContext("2d");

    // Calculate the crop without stretching the image
    const scale = Math.max(
        WIDTH / image.width,
        HEIGHT / image.height
    );

    const width = image.width * scale;
    const height = image.height * scale;

    const x = (WIDTH - width) / 2;
    const y = (HEIGHT - height) / 2;

    // Draw the resized image
    ctx.fillStyle = "#ffffff";
    ctx.fillRect(0, 0, WIDTH, HEIGHT);
    ctx.drawImage(image, x, y, width, height);

    image.close();

    // Compress the image
    let quality = 0.9;
    let blob;

    do {
        blob = await new Promise((resolve) => {
            canvas.toBlob(
                resolve,
                "image/webp",
                quality
            );
        });

        if (!blob || blob.type !== "image/webp") {
            throw new Error("Image compression failed.");
        }

        quality -= 0.1;

    } while (
        blob.size > TARGET_SIZE &&
        quality >= 0.2
    );

    // Enforce maximum file size
    if (blob.size > MAX_SIZE) {
        throw new Error("Photo exceeds the 50 KB limit.");
    }

    return new File(
        [blob],
        "passport-photo.webp",
        { type: "image/webp" }
    );
}