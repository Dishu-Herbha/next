'use client';
import Image from 'next/image';
import PropTypes from 'prop-types';

const PrimaryButtonIcon = ({ title, onClick }) => (

    // A relative container is used to position the two layers.
    <div className="relative inline-flex w-full">
        {/* Layer 1: The Offset Border (sits in the back) */}
        <div
            className="
                    absolute
                    inset-0
                    bg-white
                    border-2
                    border-black
                    rounded
                "
        ></div>

        {/* Layer 2: The Main Button (sits on top) */}
        <button
            className=" text-neutral-950
                    flex items-center justify-center gap-2 
                    bg-white text-base font-medium font-fira leading-normal
                    px-6 py-3 rounded
                    border-2 border-black
                    -translate-x-1 -translate-y-1   
                    active:translate-x-0 active:translate-y-0
                    transition-transform duration-150 ease-in-out
                    focus:outline-none w-full
                "
            onClick={onClick}
        >
            {title}
            {/* No span is needed here, Image will align automatically */}
            <Image src="/icons/whatsapp-icon.svg" alt="whatsapp-icon" width={20} height={20} />
        </button>
    </div >
);

PrimaryButtonIcon.propTypes = {
    title: PropTypes.string.isRequired,
    onClick: PropTypes.func.isRequired,
    isLoading: PropTypes.bool,
};

export default PrimaryButtonIcon;