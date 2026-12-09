import { Association } from "../../models/association.model.js"
import { validateImage } from "../../util/validateFile.util.js"
import { cloudinaryRemove, cloudinaryUpload } from '../../lib/cloudinary.lib.js'
import { redisCollections, setRedisHash } from "../../lib/redis.lib.js"
import Position from "../../models/position.model.js"
import { deleteDocument, fetchAllData, getOneDocument, isAlreadyInDB, updateDocument } from "../../util/database.js"

// Add association
export const addAssociation = async (request, response) => {

    try {

        const { fullName, shortName, color, description } = request?.body
        let { logo } = request?.body

        // Checking whether the incoming data is already exist in database or not
        const matched = await isAlreadyInDB(Association, { fullName, shortName, color })
        if (matched) return response?.status(409).json({ message: `${matched} is already taken` })

        if (logo) {

            // Validating uploaded logo as valid BS6 and image size
            const imageResult = validateImage(logo)
            if (imageResult?.error) return response.status(400).json({ message: imageResult?.message })

            const cloudinary = await cloudinaryUpload(imageResult?.file)
            if (cloudinary?.error) return response.status(400).json({ message: cloudinary?.message })

            logo = cloudinary?.url

        }

        // Creating new party in DB
        const newParty = new Association({ fullName, shortName, logo, color, description })
        await newParty.save()

        if (newParty) {

            const { __v, ...rest } = newParty.toObject()
            await setRedisHash( redisCollections.associations, rest, 1800 ) // Storing the new party in Redis cache
            return response?.status(200).json({

                message: `New Association '${shortName}' created`,
                data: rest

            })

        }

    } catch (error) { return response.status(500).json({ message: "Error on adding association" }) }

}

// Get all associations
export const getAssociations = async (request, response) => { 

    // Getting all association data through database lib function
    const { data, error, message } = await fetchAllData( Association, redisCollections.associations )
    if( error ) return response.status( 500 ).json({ message })
    else return response.status( 200 ).json({ data })

}

// Remove association
export const removeAssociation = async (request, response) => {

    // Association is removed through library function
    const { id } = request?.body
    const { message, error } = await deleteDocument( id, Association, redisCollections.associations, 'Association' )
    if( error ) return response.status( 404 ).json({ message })
    else return response.status( 200 ).json({ message })

}

// Add positions
export const addPosition = async (request, response) => {

    try {

        const {

            position, responsibilities, shortName, belongsTo,
            category, program, department, gender, description

        } = request?.body

        // Checking whether the incoming data is already present in data or not
        const matched = await isAlreadyInDB(Position, { position, shortName })
        if (matched) return response?.status(409).json({ message: `${matched} is already taken` })

        const newData = new Position({ 
            
            position, responsibilities, shortName, belongsTo,
            category, program, department, gender, description
        
        })
        await newData.save()

        if( newData ) {

            const { __v, ...rest } = newData.toObject()
            await setRedisHash( redisCollections.positions, rest, 1800 )
            return response?.status( 200 ).json({ message: `${ rest?.position } added successfully`, data: rest })

        }

    } catch (error) { return response?.status(500).json({ message: 'Error on adding position' }) }

}

// Get all positions
export const getPositions = async ( request, response ) => {

    // Getting all position data through database lib function
    const { data, error, message } = await fetchAllData( Position, redisCollections.positions )
    if( error ) return response.status( 500 ).json({ message })
    else return response.status( 200 ).json({ data })

}

// Remove position
export const removePosition = async ( request, response ) => {

    const { id } = request?.body
    const { message, error } = await deleteDocument( id, Position, redisCollections.positions, 'Position' )
    if( error ) return response.status( 404 ).json({ message })
    else return response.status( 200 ).json({ message })

}

// Add candidate
export const addCandidate = async (request, response) => {

    try {

        const {
            firstName, lastName,
            email, age, department, semester, batch,
            position, association, contactNumber,
            club, role, message
        } = request?.body
        let { profileImg } = request?.body

        // Validate required fields
        if (!firstName || !lastName || !email || !age || !department || !semester || !batch || !position || !association || !contactNumber)
            return response.status(400).json({ message: 'Please fill in all required fields' })

        // Validate and upload profile image
        if (profileImg) {

            const imageResult = validateImage(profileImg)
            if (imageResult?.error) return response.status(400).json({ message: imageResult?.message })

            const cloudinary = await cloudinaryUpload(imageResult?.file)
            if (cloudinary?.error) return response.status(400).json({ message: cloudinary?.message })

            profileImg = cloudinary?.url

        } else return response.status(400).json({ message: 'Profile image is required' })

        // Creating new candidate in DB
        const newCandidate = new Candidate({

            fullName: { firstName, lastName }, profileImg, email, age, department,
            semester, batch, position, association, contactNumber,
            club, role, message

        })
        await newCandidate.save()

        if (newCandidate) {

            const { __v, ...rest } = newCandidate.toObject()
            // Adding new candidate to Redis cache
            await redisClient.hSet('candidates', rest?._id.toString(), JSON.stringify(rest))
            await redisClient.expire('candidates', 1800)
            return response.status(200).json({

                message: `Candidate '${firstName} ${lastName}' added successfully`,
                data: rest

            })

        }

    } catch (error) { return response.status(500).json({ message: 'Error on adding candidate' }) }

}

// Update association
export const updateAssociation = async ( request, response ) => {

    const { logo, id } = request?.body
    const existing = await Association.findById( id )

    if( existing.logo !== logo ) {

        // Removing existing image from cloudinary
        const remove = await cloudinaryRemove( existing.logo )
        console.log('Remove = ', remove)
        if( remove.status === 500 ) 
            return response.status( remove?.status ).json({ message: remove?.message })
            
        // Then adding the new one
        const upload = await cloudinaryUpload( logo )
        console.log('Upload = ', upload)
        if( upload.status === 500 || upload.status === 404 )
            return response.status( remove?.status ).json({ message: upload?.message }) 

        request.body.logo = upload.url

    }

    const { message, status } = await updateDocument( 
        
        Association, redisCollections.associations, 
        request?.body, 'association' 
    
    )
    return response.status( status ).json({ message })

}

// Update position
export const updatePosition = async ( request, response ) => {

    const { id, belongsTo, category } = request?.body
    const existing = await Position.findById( id )
    if( !existing ) return response?.status( 404 ).json({ message: 'Position not found' })

    // If belongs to is true ( yes ) and then it changed to false ( no ),
    // then category, gender, program and department should be null
    if( existing.belongsTo && !belongsTo ) {

        request.body = {

            ...request.body,
            category: null, gender: null,
            program: null, department: null

        }

    } 
    // If the category is changed from 'gender' to 'program', then 'gender' should be null
    else if( existing.category === 'g' && category === 'p' ) request.body.gender = null
    // If the category is changed from 'program' to 'gender',
    // then 'program' and 'department' should be null
    else if( existing.category === 'p' && category === 'g' ) {

        request.body = {

            ...request.body,
            program: null, department: null

        }

    }

    const { message, status } = await updateDocument(

        Position, redisCollections.positions,
        request.body, 'position'

    )
    return response.status( status ).json({ message })

}

// Get one association
export const getOneAssociation = async ( request, response ) => {

    const { id } = request?.params
    const { message, data, status } = await getOneDocument( 
        
        Association, redisCollections.associations,
        id, 'Association'
    
    )

    if( message ) return response.status( status ).json({ message })
    else return response.status( status ).json({ data })

}

// Get one position
export const getOnePosition = async ( request, response ) => {

    const { id } = request?.params
    const { message, data, status } = await getOneDocument( 
        
        Position, redisCollections.positions,
        id, 'Position'
    
    )

    if( message ) return response.status( status ).json({ message })
    else return response.status( status ).json({ data })

}