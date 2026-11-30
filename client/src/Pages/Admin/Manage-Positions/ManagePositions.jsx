import React, { useMemo, useState } from 'react'
import backgroundImage from '../../../assets/Common/Shape Image.png'
import { useGetPositions } from '../../../hooks/admin/before-election.hook'
import { useNavigate } from 'react-router-dom'
import AddedPositions from '../../../components/Added positions/AddedPositions'

function ManagePositions() {

    const [searchQuery, setSearchQuery] = useState('')
    const { data: positions = [] } = useGetPositions()
    const navigate = useNavigate()

    // An empty string is contained in every string, 
    // so searching with an empty query matches every item and returns the full list.
    const filtered = useMemo(() => {

        const query = searchQuery.trim().toLowerCase()
        return positions.filter(position =>
            position?.position?.toLowerCase().includes(query) ||
            position?.shortName?.toLowerCase().includes(query)
        )

    }, [positions, searchQuery])

    return (
        <section
            className="bg-gradient-to-b from-[#0865FF] to-white text-black min-h-screen flex flex-col antialiased relative"
            style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
        >
            {/* Background Grid Image */}
            <div
                className="absolute inset-0 bg-cover bg-center bg-no-repeat z-0 pointer-events-none"
                style={{ backgroundImage: `url(${backgroundImage})` }}
            />

            {/* Main Content */}
            <main className="flex-grow flex flex-col px-5 md:px-10 lg:px-16 xl:px-20 pt-10 md:pt-12 pb-16 relative z-10 w-full">

                {/* ── Top Header Section ── */}
                {/* Desktop layout: title+subheading left, search+button right */}
                <div className="w-full max-w-7xl mx-auto">

                    <div className="hidden md:flex justify-between gap-6 w-full">
                        <div className="flex flex-col">
                            <h1 className="text-[72px] lg:text-[96px] xl:text-[110px] font-bold leading-none tracking-[-0.03em] text-white">
                                Positions
                            </h1>
                            <p className="text-white/90 text-base lg:text-[1.10rem] font-normal mt-1 max-w">
                                Manage your positions with ease, from creation to updates.
                            </p>
                        </div>

                        <div className="flex items-center gap-3 flex-shrink-0">
                            <div className="relative flex items-center">
                                <span className="absolute left-3 text-[#616161] flex items-center pointer-events-none">
                                    <svg
                                        xmlns="http://www.w3.org/2000/svg"
                                        width="18"
                                        height="18"
                                        viewBox="0 0 24 24"
                                        fill="none"
                                        stroke="currentColor"
                                        strokeWidth="2"
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                    >
                                        <circle cx="11" cy="11" r="8" />
                                        <line x1="21" y1="21" x2="16.65" y2="16.65" />
                                    </svg>
                                </span>
                                <input
                                    type="text"
                                    placeholder="Search association"
                                    value={searchQuery}
                                    onChange={(e) => setSearchQuery(e.target.value)}
                                    className="bg-white text-[#000000] placeholder-[#616161] text-sm font-medium pl-10 pr-4 py-3 rounded-full w-52 lg:w-64 outline-none border border-transparent focus:border-[#0865FF] transition-colors shadow-sm"
                                    style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
                                />
                            </div>

                            <button
                                className="flex items-center gap-1 px-5 py-3 bg-linear-to-b from-[#474747] to-[#131313] hover:bg-[#0101DB] text-white text-sm font-medium py-2.5 rounded-full transition-all duration-300 hover:-translate-y-0.5 cursor-pointer"
                                style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
                                onClick={ () => navigate('/admin/add/position') }
                            >
                                <svg
                                    xmlns="http://www.w3.org/2000/svg"
                                    width="16"
                                    height="16"
                                    viewBox="0 0 24 24"
                                    fill="none"
                                    stroke="currentColor"
                                    strokeWidth="2.2"
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                >
                                    <line x1="12" y1="5" x2="12" y2="19" />
                                    <line x1="5" y1="12" x2="19" y2="12" />
                                </svg>
                                Create new
                            </button>
                        </div>
                    </div>

                    {/* Mobile layout: stacked */}
                    <div className="flex md:hidden flex-col gap-3 w-full">

                        <section>

                            {/* Title */}
                            <h1 className="text-[54px] font-bold leading-none tracking-[-0.02em] text-white text-center">
                                Positions
                            </h1>
                            {/* Subheading */}
                            <p className="text-white/90 w-[90%] text-[14px] leading-[18px] font-normal text-center mt-1 m-auto">
                                Manage your positions with ease, from creation to updates.
                            </p>

                        </section>

                        {/* Search + Create New row */}
                        <div className="flex items-center gap-2 w-full">
                            {/* Search Input */}
                            <div className="relative flex items-center flex-1 min-w-0">
                                <span className="absolute left-3 text-[#616161] flex items-center pointer-events-none">
                                    <svg
                                        xmlns="http://www.w3.org/2000/svg"
                                        width="16"
                                        height="16"
                                        viewBox="0 0 24 24"
                                        fill="none"
                                        stroke="currentColor"
                                        strokeWidth="2"
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                    >
                                        <circle cx="11" cy="11" r="8" />
                                        <line x1="21" y1="21" x2="16.65" y2="16.65" />
                                    </svg>
                                </span>
                                <input
                                    type="text"
                                    placeholder="Search association"
                                    value={searchQuery}
                                    onChange={(e) => setSearchQuery(e.target.value)}
                                    className="bg-white text-[#000000] placeholder-[#616161] text-sm font-medium pl-9 pr-3 py-2.5 rounded-full w-full outline-none border border-transparent focus:border-[#0865FF] transition-colors shadow-sm"
                                    style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
                                />
                            </div>

                            {/* Create New Button */}
                            <button
                                className="flex items-center gap-1.5 bg-linear-to-b from-[#474747] to-[#131313] text-white text-xs font-semibold px-4 py-2.5 rounded-full transition-colors duration-200 whitespace-nowrap flex-shrink-0"
                                style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
                                onClick={ () => navigate('/admin/add/position') }
                            >
                                <svg
                                    xmlns="http://www.w3.org/2000/svg"
                                    width="14"
                                    height="14"
                                    viewBox="0 0 24 24"
                                    fill="none"
                                    stroke="currentColor"
                                    strokeWidth="2.5"
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                >
                                    <line x1="12" y1="5" x2="12" y2="19" />
                                    <line x1="5" y1="12" x2="19" y2="12" />
                                </svg>
                                Create new
                            </button>
                        </div>
                    </div>
                </div>

                { filtered && filtered.length > 0 && <AddedPositions positions={ filtered } edit={ true } /> }

            </main>
        </section>
    )
}

export default ManagePositions
