import { v2 as cloudinary } from 'cloudinary'
import { config } from 'dotenv'
config()

cloudinary.config({

    cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
    api_key: process.env.CLOUDINARY_API_KEY,
    api_secret: process.env.CLOUDINARY_API_SECRET

})

/** Upload to cloudinary 
 * @param { BS6 string } file File to be uploaded to cloudinary
 * @returns { { message: string, status: number } }
*/
export const cloudinaryUpload = async (file) => {

    try {

        if (!file) return { message: 'No file provided', status: 404 }
        const result = await cloudinary.uploader.upload(

            file,
            { folder: 'association/logo', resource_type: 'image' }

        )

        return { url: result.url, status: 200 }

    } catch (error) { return { message: "Could'nt upload image to cloudinary", status: 500 } }

}

/** Getting public of file of cloudinary from url
 * @param { string } url Cloudinary url of file
 * @returns { { message: string, status: number } }
*/
export const cloudinaryPublicId = ( url ) => {

    const parts = url.split( '/upload/' )[1]       // v1712345678/positions/abc123.jpg
    const withoutVersion = parts.replace( /^v\d+\//, '' )   // positions/abc123.jpg
    return withoutVersion.replace( /\.[^/.]+$/, '' )        // positions/abc123

}

/** Delete a file from cloudinary
 * @param { string } url Cloudinary url of file
 * @returns { { message: string, status: number } }
*/
export const cloudinaryRemove = async ( url ) => {

    try {

        const publicId = cloudinaryPublicId( url )
        await cloudinary.uploader.destroy( publicId )
        return { message: 'Successfully deleted file', status: 200 }

    } catch ( error ) { return { message: 'Error on deleting file', status: 500 } }

}