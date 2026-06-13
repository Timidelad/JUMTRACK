export default function HeroSection() {
    return (
        <div className="flex flex-col gap-5 items-center rounded-[5px] mt-5 bg-linear-to-r from-[#343035] to-[#282B49]  py-[70px] px-4 lg:py-[100px]">
            <h1 className=" leading-none text-center text-[30px] font-extrabold md:w-[500px] lg:text-[50px] text-white">Never Miss a Jumia Deal Again!</h1>
            <p className="font-normal leading-none text-center text-[14px] md:w-[500px] lg:text-[20px] text-white">Track product prices and get notified instantly when they drop. Shop smarter, not harder.</p>
            <div className="flex flex-col gap-3 w-full lg:flex-row lg:items-center lg:justify-center ">
                <button className="bg-[#F97316] text-[15px] rounded-2xl text-white py-3 lg:w-[150px] font-medium">Get Started</button>
                <button className="bg-white border border-[#EDE7F9] rounded-2xl py-3 text-[#111827] lg:w-[150px] font-medium">See How It Works</button>
            </div>
        </div>
    )
}