import {useForm} from 'react-hook-form'
import { useState } from 'react'
function Form(){
    const {register,handleSubmit,setError,formState:{errors}}=useForm()
    const [users,setusers]=useState([])

    const submitForm=(obj)=>{
        const year = new Date(obj.dob).getFullYear()
        if(year > 2020){
            setError("dob",{
                type:'manual',
                message:"Date of birth cannot be after 2020"
            })
            return
        }
        setusers([...users,obj])
    }
    return (
        <div className='w-full max-w-2xl mx-auto px-4 py-6'>
            <h1 className='text-2xl font-bold mb-6 text-center text-gray-800'>Registration Form</h1>
            <form action="" onSubmit={handleSubmit(submitForm)} className='bg-white shadow-md rounded-lg p-6 mb-8'>
                <div className='mb-4'>
                    <label className='block text-sm font-medium text-gray-700 mb-1'>First Name</label>
                    <input
                        type="text"
                        {...register("FirstName",{required:true,minLength:3})}
                        placeholder='First Name'
                        className='w-full px-3 py-2 border-2 border-gray-300 rounded-md bg-gray-100 focus:outline-none focus:border-blue-500'
                    />
                    {errors?.FirstName?.type==='required' && <p className='text-red-500 text-sm mt-1'>First name is required</p>}
                    {errors?.FirstName?.type==='minLength' && <p className='text-red-500 text-sm mt-1'>First name must be at least 3 characters</p>}
                </div>

                <div className='mb-4'>
                    <label className='block text-sm font-medium text-gray-700 mb-1'>Last Name</label>
                    <input
                        type="text"
                        {...register("LastName",{required:true,minLength:3})}
                        placeholder='Last Name'
                        className='w-full px-3 py-2 border-2 border-gray-300 rounded-md bg-gray-100 focus:outline-none focus:border-blue-500'
                    />
                    {errors?.LastName?.type==='required' && <p className='text-red-500 text-sm mt-1'>Last name is required</p>}
                    {errors?.LastName?.type==='minLength' && <p className='text-red-500 text-sm mt-1'>Last name must be at least 3 characters</p>}
                </div>

                <div className='mb-4'>
                    <label className='block text-sm font-medium text-gray-700 mb-1'>Email</label>
                    <input
                        type="email"
                        {...register("Email",{required:true,pattern:/^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i})}
                        placeholder='Email'
                        className='w-full px-3 py-2 border-2 border-gray-300 rounded-md bg-gray-100 focus:outline-none focus:border-blue-500'
                    />
                    {errors?.Email?.type==='required' && <p className='text-red-500 text-sm mt-1'>Email is required</p>}
                    {errors?.Email?.type==='pattern' && <p className='text-red-500 text-sm mt-1'>Email is invalid</p>}
                </div>

                <div className='mb-6'>
                    <label className='block text-sm font-medium text-gray-700 mb-1'>Date of Birth</label>
                    <input
                        type="date"
                        {...register("dob",{required:true})}
                        className='w-full px-3 py-2 border-2 border-gray-300 rounded-md bg-gray-100 focus:outline-none focus:border-blue-500'
                    />
                    {errors?.dob?.type==='required' && <p className='text-red-500 text-sm mt-1'>Date of birth is required</p>}
                    {errors?.dob?.type==='manual' && <p className='text-red-500 text-sm mt-1'>{errors.dob.message}</p>}
                </div>

                <button type="submit" className='w-full py-2 px-4 bg-yellow-400 hover:bg-yellow-500 font-semibold rounded-md transition-colors'>Register</button>
            </form>

            {/* Table */}
            {users.length > 0 && (
                <div className='mt-2'>
                    <h2 className='text-xl font-bold mb-4 text-gray-800'>Registered Users</h2>
                    <div className='overflow-x-auto rounded-lg shadow'>
                        <table className='w-full border-collapse border-2 border-gray-400'>
                            <thead>
                                <tr className='bg-blue-500 text-white'>
                                    <th className='border-2 border-gray-400 p-3 text-left font-semibold whitespace-nowrap'>First Name</th>
                                    <th className='border-2 border-gray-400 p-3 text-left font-semibold whitespace-nowrap'>Last Name</th>
                                    <th className='border-2 border-gray-400 p-3 text-left font-semibold whitespace-nowrap'>Email</th>
                                    <th className='border-2 border-gray-400 p-3 text-left font-semibold whitespace-nowrap'>Date of Birth</th>
                                </tr>
                            </thead>
                            <tbody>
                                {users.map((user,index)=>(
                                    <tr key={index} className={index % 2 === 0 ? 'bg-gray-100' : 'bg-white'}>
                                        <td className='border-2 border-gray-300 p-3'>{user.FirstName}</td>
                                        <td className='border-2 border-gray-300 p-3'>{user.LastName}</td>
                                        <td className='border-2 border-gray-300 p-3 break-all'>{user.Email}</td>
                                        <td className='border-2 border-gray-300 p-3 whitespace-nowrap'>{user.dob}</td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>
            )}
        </div>
    )
}
export default Form