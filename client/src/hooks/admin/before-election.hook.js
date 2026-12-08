import { useMutation, useQuery } from '@tanstack/react-query'
import {

    addAssociation, addPosition, getAssociations, getOneAssociation, 
    getOnePosition, getPositions, removeAssociation, removePosition,
    updateAssociation, updatePosition

} from '../../api/admin/before-election.api'
import { toastStyle } from '../../lib/toast.lib'
import toast from 'react-hot-toast'
import { queryClient, queryKeys } from '../../lib/tanstack'
import { useNavigate } from 'react-router-dom'

// Adding association
export const useAddAssociation = () => {

    const { mutate } = useMutation({

        mutationFn: addAssociation,
        onSuccess: ({ message, data }) => {

            queryClient.invalidateQueries({ queryKey: queryKeys.associations() })
            queryClient.setQueryData(queryKeys.rcntAssociations(), (old = []) => [...old, data])
            toast.success(message, { style: toastStyle })
        },
        onError: error => toast.error(error?.response?.data?.message || 'Something went wrong', { style: toastStyle }),
        onSettled: () => toast.remove('add-association')

    })

    return { mutate }

}

// Removing association
export const useRemoveAssociation = () => {

    const { mutate } = useMutation({

        mutationFn: removeAssociation,
        onSuccess: (message, id) => {

            // Association is also removed from recent assocaition cache
            queryClient.setQueryData(queryKeys.rcntAssociations(), (old = []) =>
                old.filter(association => association._id !== id)
            )
            queryClient.invalidateQueries({ queryKey: queryKeys.associations() })
            toast.success(message, { style: toastStyle })

        },
        onError: error => toast.error(error?.response?.data?.message || 'Something went wrong', { style: toastStyle }),
        onSettled: () => toast.remove('remove-association')

    })

    return { mutate }

}

// Getting all associations from server
export const useGetAssociations = () => {

    return useQuery({

        queryKey: queryKeys.associations(),
        queryFn: getAssociations,
        staleTime: 1000 * 60 * 30, // 30 min

    })

}

// Getting recent associations from cache
export const useGetRecentAssociations = () => {

    return useQuery({

        queryKey: queryKeys.rcntAssociations(),
        queryFn: () => { },
        enabled: false,

    })

}

// Getting all positions
export const useGetPositions = () => {

    return useQuery({

        queryKey: queryKeys.positions(),
        queryFn: getPositions,
        staleTime: 1000 * 60 * 30, // 30 min

    })

}

// Getting recent positions from cache
export const useGetRecentPositions = () => {

    return useQuery({

        queryKey: queryKeys.rcntPositions(),
        queryFn: () => { },
        enabled: false

    })

}

// Adding positions
export const useAddPosition = () => {

    const { mutate } = useMutation({

        mutationFn: addPosition,
        onSuccess: ({ message, data }) => {

            queryClient.invalidateQueries({ queryKey: queryKeys.positions() })
            queryClient.setQueryData(queryKeys.rcntPositions(), (old = []) => [...old, data])
            toast.success(message, { style: toastStyle })

        },
        onError: error => toast.error(error?.response?.data?.message || 'Something went wrong', { style: toastStyle }),
        onSettled: () => toast.remove('add-position')

    })

    return { mutate }

}

// Remove position
export const useRemovePosition = () => {

    const { mutate } = useMutation({

        mutationFn: removePosition,
        onSuccess: ( message, id ) => {

            queryClient.invalidateQueries({ queryKey: queryKeys.positions() })
            // Recent positions
            queryClient.setQueryData( queryKeys.rcntPositions(), ( old = [] ) => 
                old.filter( position => position._id !== id )
            )
            toast.success( message, { style: toastStyle } )

        },
        onError: ( error ) => toast.error( error?.response?.data?.message || 'Something went wrong', { style: toastStyle } ),
        onSettled: () => toast.remove('remove-position')

    })

    return { mutate }

}

// Get one position
export const useGetOneAssociation = ( id ) => {

    return useQuery({

        queryKey: queryKeys.singleAssociation(id),
        queryFn: () => getOneAssociation( id ),
        staleTime: 1000 * 60 * 5, // 5 min

    })

}

// Get one position
export const useGetOnePosition = ( id ) => {

    return useQuery({

        queryKey: queryKeys.singlePosition(id),
        queryFn: () => getOnePosition( id ),
        staleTime: 1000 * 60 * 5, // 5 min

    })

}

// Update association
export const useUpdateAssociation = () => {

    const navigate = useNavigate()
    const { mutate } = useMutation({

        mutationFn: updateAssociation,
        onSuccess: ( message ) => {

            queryClient.invalidateQueries({ queryKey: queryKeys.associations() })
            queryClient.invalidateQueries({ queryKey: queryKeys.singleAssociation() })
            navigate('/admin/manage/associations')
            toast.success( message, { style: toastStyle } )

        },
        onError: ( error ) => toast.error( error?.response?.data?.message || 'Something went wrong', { style: toastStyle } ),
        onSettled: () => toast.remove('update-association')

    })

    return { mutate }

}

// Update position
export const useUpdatePosition = () => {

    const { mutate } = useMutation({

        mutationFn: updatePosition,
        onSuccess: ( message ) => {

            queryClient.invalidateQueries({ queryKey: queryKeys.positions() })
            queryClient.invalidateQueries({ queryKey: queryKeys.singlePosition() })
            toast.success( message, { style: toastStyle } )

        },
        onError: ( error ) => toast.error( error?.response?.data?.message || 'Something went wrong', { style: toastStyle } ),
        onSettled: () => toast.remove('update-position')

    })

    return { mutate }

}