
export default function Background() {
    return (
        <div className="absolute inset-0 overflow-hidden -z-10">

            <div className="absolute -top-40 -left-32 w-[520px] h-[520px] rounded-full bg-primary/20 blur-3xl" />
            <div className="absolute top-1/3 -right-40 w-[480px] h-[480px] rounded-full bg-[#CFEBE0] blur-3xl" />
            <div className="absolute -bottom-40 left-1/3 w-[420px] h-[420px] rounded-full bg-primary/10 blur-3xl" />
        </div>
    )
}
