import Image from 'next/image';
import { Suspense } from 'react';

const Login = () => {
    return (
        <div className="flex justify-between min-h-screen">
            {/* Left section */}
            <div className="w-full md:w-1/2 flex justify-center">
                <div className="flex flex-col items-center justify-center w-3/5">
                    <div className="flex flex-col items-center py-2 w-full">
                        <h1 className="text-2xl font-bold">เข้าสู่ระบบ</h1>
                        <p className="opacity-70">กรอก อีเมลล์ และรหัสผ่าน เพื่อเข้าสู่</p>
                    </div>

                    <Suspense fallback={<div>Loading form...</div>}>
                        {/* <LoginForm /> */}
                    </Suspense>
                </div>
            </div>

            {/* Right section */}
            <div className="hidden md:block md:w-1/2 bg-gray-300 border">
                <div className="flex justify-center items-center h-full">
                    <div className="relative w-full min-h-full">
                        <Image
                            src={'/bg-login.png'}
                            alt="image"
                            fill
                            quality={100}
                            className="object-cover min-h-full"
                        />
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Login;