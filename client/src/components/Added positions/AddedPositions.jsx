import { labelOf } from '../../utils/display.utils'
import { GENDER_OPTIONS, CATEGORY_OPTIONS } from './AddedPositionData'
import { PROGRAM_OPTIONS, DEPARTMENT_OPTIONS } from '../../constants/collegeData.constant'
import toast from 'react-hot-toast'
import { toastStyle } from '../../lib/toast.lib'
import { useRemovePosition } from '../../hooks/admin/before-election.hook'
import { useNavigate } from 'react-router-dom'

/**
 * @param { Array } association It is the list items to be displayed
 * @param { boolean } edit It defines whether this component is rendered for recently added or total 
 * @returns 
 */
function AddedPositions({ positions, edit = false }) {

    const navigate = useNavigate()
    const { mutate } = useRemovePosition()
    const handleRemove = (id) => {

        toast.loading('Removing position', { id:'remove-position', style: toastStyle })
        mutate( id )

    }

    return (
        <section className="w-full py-10">
            <div className="mx-auto">

                {/* Cards grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
                    {positions.map(item => (
                        <div
                            key={item._id}
                            className="bg-white w-[95%] md:w-full mx-auto rounded-xl md:rounded-2xl p-5 flex flex-col gap-y-2 shadow-lg transition-transform duration-300 md:hover:scale-102"
                        >
                            {/* Top row */}
                            <div className="flex flex-col gap-2">

                                <section className="flex items-center gap-2 w-full">

                                    <p className="text-[#1a1a2e] text-sm font-bold leading-tight truncate">
                                        {item.position}
                                    </p>
                                    {/* Short name */}
                                    {item?.shortName && <p className="text-[#616161] text-xs font-medium mt-0.5 truncate">
                                        {item.shortName}
                                    </p>}

                                </section>
                                <section className="flex flex-wrap justify-start gap-x-1 gap-y-1.5 items-center w-fit">{item?.responsibilities &&

                                    item.responsibilities?.map((res, index) => (

                                        <span key={index} className="inline-flex items-center gap-1.5 bg-[#0865FF]/10 text-[#0865FF] text-[12px] font-semibold px-3 py-1 rounded-full">
                                            {res}
                                        </span>

                                    ))

                                }</section>

                            </div>

                            {item?.category && <>

                                <section>

                                    <section className="flex justify-center gap-1 items-center w-fit">

                                        {/* Category — decoded from 'p'/'g' to 'Program'/'Gender' */}
                                        <p className="text-red-600 text-xs font-medium mt-0.5 truncate">
                                            {labelOf(CATEGORY_OPTIONS, item.category)}
                                        </p>

                                        {/* Gender — decoded from 'm'/'f' to 'Male'/'Female' */}
                                        {item?.gender && <p className="text-red-600 text-xs font-medium mt-0.5 truncate">
                                            {labelOf(GENDER_OPTIONS, item.gender)}
                                        </p>}

                                        {/* Program — decoded from 'ug'/'pg' to 'Undergraduate'/'Postgraduate' */}
                                        {item?.program && <p className="text-red-600 text-xs font-medium mt-0.5 truncate">
                                            {labelOf(PROGRAM_OPTIONS, item.program)}
                                        </p>}

                                    </section>
                                    <section>
                                        
                                        {/* Department — decoded from 'CSE' to 'Computer Science Engineering' etc. */}
                                        {item?.department && <p className="text-red-600 text-xs font-medium mt-0.5 truncate">
                                            {labelOf(DEPARTMENT_OPTIONS, item.department)}
                                        </p>}
                                        
                                    </section>

                                </section>

                            </>}

                            {/* Description */}
                            <p className="text-[#616161] text-[13px] leading-[1.5] line-clamp-3 flex-1">
                                {item.description || <span className="italic text-[#aaa]">No description provided.</span>}
                            </p>

                            <section className='flex gap-x-2'>

                                { edit && <button
                                    type="button"
                                    onClick={ () => navigate(`/admin/add/position?edit=true&id=${ item?._id }`) }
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

export default AddedPositions