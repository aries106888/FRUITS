import os

# Resolve the upload folder from this file, not from the current working
# directory: Passenger on Alwaysdata may start the app from the site root.
UPLOAD_FOLDER = os.path.join(os.path.dirname(os.path.abspath(__file__)), "static", "images")


def upload_photo(photo):
    # Create the folder if it does not exist
    os.makedirs(UPLOAD_FOLDER, exist_ok=True)

    # Keep only the base name so a client cannot write outside the folder
    filename = os.path.basename(photo.filename or "")
    if not filename:
        raise ValueError("Uploaded photo has no filename")

    # Save the image
    photo.save(os.path.join(UPLOAD_FOLDER, filename))

    # Return the image file name
    return filename
