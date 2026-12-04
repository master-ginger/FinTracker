export default function Login(){
    return (
        <div className="flex min-h-[80vh] items-center justify-center px-4 py-10 font-mono md:px-8">
            <div className="w-full max-w-md rounded-2xl border bg-white p-6 shadow-lg md:p-10">
                    <div className='text-2xl font-bold '>Login</div>
                    <div className='input-blocks'>
                        <div className='label-css'>Username</div>
                        <input type='text' className='input-css w-full'/>
                    </div>
                    <div className='input-blocks'>
                        <div className='label-css'>Password </div>
                        <input type='password' className='input-css w-full'/>
                    </div>

                    <div className='input-blocks'>
                        <button className='mt-3 w-full rounded-md bg-black py-2 text-white'>Login</button>
                    </div>


            </div>
        </div>
    )
}
