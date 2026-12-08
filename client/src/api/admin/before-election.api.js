import { axiosInstance } from "../../lib/axios.lib"

/** Adding association
 * 
 * @param { Object } data The data to be added
 * @returns { response?.data: Object }
 */
export const addAssociation = async (data) => {

    const response = await axiosInstance.post('/admin/before-election/association', data)
    return response?.data

}

/** Get all association
 * 
 * @returns { data: Object }
 */
export const getAssociations = async () => {

    const response = await axiosInstance.get('/admin/before-election/association')
    const { data } = response?.data
    return data

}

/** Removing position
 * 
 * @param { string } id Id of document to be deleted
 * @returns { message: string }
 */
export const removeAssociation = async (id) => {

    // Syntax of delete is different
    const response = await axiosInstance.delete('/admin/before-election/association', { data: { id } })
    const { message } = response?.data
    return message

}

/** Get all positions
 * 
 * @returns { data: Object }
 */
export const getPositions = async () => {

    const response = await axiosInstance.get('/admin/before-election/position')
    const { data } = response?.data
    return data

}

/** Adding candidate
 * 
 * @param { Object } data The data to be added
 * @returns { response?.data: Object }
 */
export const addCandidate = async (data) => {

    const response = await axiosInstance.post('/admin/before-election/add-candidate', data)
    return response?.data

}

/** Adding position
 * 
 * @param { Object } data The data to be added
 * @returns { response?.data: Object }
 */
export const addPosition = async ( data ) => {

    const response = await axiosInstance.post('/admin/before-election/position', data)
    return response?.data

}

/** Removing position
 * 
 * @param { string } id Id of document to be deleted
 * @returns { message: string }
 */
export const removePosition = async ( id ) => {

    const response = await axiosInstance.delete('/admin/before-election/position', { data: { id } })
    const { message } = response?.data
    return message

}

/** Update association
 * 
 * @param { Object } data The data to be updated
 * @returns { message: string }
 */
export const updateAssociation = async( data ) => {

    const response = await axiosInstance.put('/admin/before-election/association', data)
    const { message } = response?.data
    return message

}

// Update position
export const updatePosition = async( data ) => {

    const response = await axiosInstance.put('/admin/before-election/position', data)
    const { message } = response?.data
    return message

}

/** Get one association
 * @param { string } id The id of data to be fetched
 * @returns { response?.body: Object }
 */
export const getOneAssociation = async ( id ) => {

    if( !id ) return null
    const response = await axiosInstance.get(`/admin/before-election/association/${ id }`)
    const { data } =  response?.data
    return data

}

/** Get one position
 * @param { string } id The id of data to be fetched
 * @returns { response?.body: Object }
 */
export const getOnePosition = async ( id ) => {

    if( !id ) return null
    const response = await axiosInstance.get(`/admin/before-election/position/${ id }`)
    const { data } = response?.data
    return data

}