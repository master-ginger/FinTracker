import Form from 'next/form'
export default function Login(){
    return (
        <div className=" font-mono h-[90vh] flex justify-center items-center">
            <div className=" text-white border border-white p-10 ">
                    <div className='text-xl font-bold '>Login</div>
                    <div className='input-blocks'>
                        <div className='label-css'>Username</div>
                        <input type='text' className='input-css'/>
                    </div>
                    <div className='input-blocks'>
                        <div className='label-css'>Password </div>
                        <input type='password' className='input-css'/>
                    </div>

                    <div className='input-blocks'>
                        <button className='bg-white text-black w-full mt-3 rounded-md'>Login</button>
                    </div>


            </div>
        </div>
    )
}