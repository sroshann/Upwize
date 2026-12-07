import toast from 'react-hot-toast'
import { toastStyle } from '../../lib/toast.lib'
import { useRemoveAssociation } from '../../hooks/admin/before-election.hook'
import { useNavigate } from 'react-router-dom'

/**
 * @param { Array } association It is the list items to be displayed
 * @param { boolean } edit It defines whether this component is rendered for recently added or total 
 * @returns 
 */
function AddedParties({ associations, edit = false }) {

    const { mutate } = useRemoveAssociation()
    const navigate = useNavigate()
    const handleRemove = (id) => {

        toast.loading('Removing association', { id: 'remove-association', style: toastStyle })
        mutate(id)

    }

    return (
        <section className="w-full py-10">
            <div className="mx-auto">

                {/* Cards grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
                    {associations.map(item => (
                        <div
                            key={item?._id}
                            className="bg-white w-[97%] md:w-full mx-auto rounded-xl md:rounded-2xl p-5 flex flex-col gap-4 shadow-lg transition-transform duration-300 md:hover:scale-102"
                        >
                            {/* Top row: logo · names · color */}
                            <div className="flex items-center gap-3">

                                {/* Logo */}
                                <div
                                    className="w-14 h-14 rounded-xl flex items-center justify-center flex-shrink-0 overflow-hidden bg-white border border-[#E0E0E0]"
                                >
                                    {item.logo ? (
                                        <img
                                            src={item.logo}
                                            alt={`${item.fullName} logo`}
                                            className="w-full h-full object-contain"
                                        />
                                    ) : (
                                        <span className="text-2xl font-bold text-[#0865FF] select-none">
                                            {item.shortName?.[0] || item.fullName?.[0] || '?'}
                                        </span>
                                    )}
                                </div>

                                <section>

                                    <p className="text-[#1a1a2e] text-sm font-bold leading-tight truncate">
                                        {item.fullName}
                                    </p>
                                    <section className="flex justify-center gap-1 items-center w-fit">

                                        {/* Names */}
                                        <p className="text-[#616161] text-xs font-medium mt-0.5 truncate">
                                            {item.shortName}
                                        </p>

                                        {/* Color swatch */}
                                        <div className="flex-shrink-0 flex flex-col items-center gap-1">
                                            <span
                                                className="w-4 h-4 rounded-full border-1 border-white shadow-md block pt-2"
                                                style={{ backgroundColor: item.color }}
                                            />
                                        </div>

                                    </section>

                                </section>

                            </div>

                            {/* Description */}
                            <p className="text-[#616161] text-[13px] leading-[1.5] line-clamp-3 flex-1">
                                {item.description || <span className="italic text-[#aaa]">No description provided.</span>}
                            </p>

                            <section className='flex gap-x-2'>

                                { edit && <button
                                    type="button"
                                    onClick={ () => navigate(`/admin/add/party?edit=true&id=${ item?._id }`) }
                                    className={`w-full mt-auto bg-linear-to-b from-[#474747] to-[#131313] hover:from-blue-600 hover:to-blue-800 text-white text-sm font-semibold py-2.5 transition-all duration-300 hover:-translate-y-0.5 cursor-pointer ${edit ? "rounded-2xl" : "rounded-full"}`}
                                    >Edit</button> }
                                <button
                                    type="button"
                                    onClick={() => handleRemove(item?._id)}
                                    className={`w-full mt-auto bg-linear-to-b from-[#474747] to-[#131313] hover:from-red-600 hover:to-red-800 text-white text-sm font-semibold py-2.5 rounded-2xl transition-all duration-1000 hover:-translate-y-0.5 cursor-pointer ${edit ? "rounded-2xl" : "rounded-full"}`}
                                >Remove</button>

                            </section>
                        </div>
                    ))}
                </div>

            </div>
        </section>
    )
}

export default AddedParties