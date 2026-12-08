import { useFormik } from "formik"
import toast from 'react-hot-toast'
import { toastStyle } from "../../lib/toast.lib"
import { validateAddAssociation, validatePosition } from "../../utils/validate.utils"
import { useAddAssociation, useAddPosition, useUpdateAssociation, useUpdatePosition } from "../../hooks/admin/before-election.hook"

// Create association formik
export const mutatePartyFormik = ({ setLogoPreview, fileInputRef }) => {

    const { mutate: addAssociation } = useAddAssociation()
    const { mutate: updateAssociation } = useUpdateAssociation()
    return useFormik({

        initialValues: {

            fullName: '', shortName: '', logo: null,
            color: '#0865FF', description: '',
            // These are used during editing, if the data is sent for updation
            // an editing state is made true and passed the id of the document to be updated
            // and also these variables are removed when a new association is added.
            edit: false,
            id : ''

        },
        validate: validateAddAssociation,
        validateOnBlur: false,
        validateOnChange: false,
        validateOnMount: false,
        onSubmit: (values, { resetForm }) => {

            if( values?.edit ) { // Updating process

                toast.loading(`Updating ${ values?.shortName }`, { id: 'update-association', style: toastStyle })
                updateAssociation( values )

            } else { // Adding process

                toast.loading(`Adding ${ values?.shortName }`, { id: 'add-association', style: toastStyle })
                const { edit, id, ...rest } = values // Edit and id are removed on adding
                addAssociation(rest, {
    
                    onSuccess: () => {
    
                        // Resetting the form
                        if (fileInputRef?.current) fileInputRef.current.value = ''
                        setLogoPreview(null)
                        resetForm()
    
                    }
    
                })

            }

        }

    })

}

// Add position formik
export const mutatePositionFormik = () => {

    const { mutate: addPosition } = useAddPosition()
    const { mutate: updatePosition } = useUpdatePosition()
    return useFormik({

        initialValues: {

            position: '', responsibilities: [], shortName: '',
            belongsTo: false, category: null, gender: null,
            program: null, department: null, description: '',
            // These are used during editing, if the data is sent for updation
            // an editing state is made true and passed the id of the document to be updated
            // and also these variables are removed when a new association is added.
            edit: false, id: ''

        },
        validate: validatePosition,
        validateOnBlur: false,
        validateOnMount: false,
        validateOnChange: false,
        onSubmit: ( values, { resetForm } ) => {

            if( values?.edit ) { // Updating process

                toast.loading('Updating position', { id: 'update-position', style: toastStyle })
                updatePosition( values )

            } else { // Adding process

                toast.loading('Adding position', { id: 'add-position', style: toastStyle })
                const { edit, id, ...rest } = values
                addPosition( rest, { onSuccess: () => resetForm() } )

            }

        }

    })

}