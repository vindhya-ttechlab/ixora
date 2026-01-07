import { Button } from "@/src/components/ui/button";
import { Input } from "@/src/components/ui/input";
import Image from "next/image";

export default function Login() {
  return (
    <div className="relative min-h-screen w-full overflow-hidden">
      {/* Background Image */}
      <Image
        src="/assets/images/HRMS_Login.jpg"
        alt="Background"
        fill
        priority
        className="object-cover"
      />

      {/* Login Form Container */}
      <div className="absolute inset-0 flex items-center justify-center p-4">
        <div className="w-full max-w-[380px] bg-white rounded-lg shadow-lg p-6 sm:p-8">
          {/* Logo */}
          <div className="flex justify-center mb-6 sm:mb-8">
            <Image
              src="/assets/images/Ixora_Logo.svg"
              alt="IXORA Logo"
              width={120}
              height={50}
              className="h-auto"
            />
          </div>

          {/* Email / Username Input */}
          {/* <div className="mb-5 sm:mb-6">
            <label
              htmlFor="email"
              className="block text-sm font-medium text-gray-700 mb-2"
            >
              Email / Username
            </label>
            <input
              id="email"
              type="text"
              placeholder=""
              className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition"
            />
          </div> */}
          <label className="flex flex-col text-sm font-medium text-gray-700">
            Email
            <Input
              type="email"
              placeholder="Enter your email"
              className="mt-1"
            />
          </label>

          <label className="flex flex-col text-sm font-medium text-gray-700 mt-2">
            Password
            <Input
              type="password"
              placeholder="Enter your Password"
              className="mt-1"
            />
          </label>


          {/* Password Input */}
          {/* <div className="mb-6 sm:mb-8">
            <label
              htmlFor="password"
              className="block text-sm font-medium text-gray-700 mb-2"
            >
              Password
            </label>
            <input
              id="password"
              type="password"
              placeholder=""
              className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition"
            />
          </div> */}

          {/* Login Button */}
          <Button
            variant="default"
            type="submit"
            className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2.5 sm:py-3 rounded-md mb-4 mt-4 transition duration-200"
          >
            Login
          </Button>

          {/* Forgot Password Link */}
          <div className="text-center">
            <a
              href="#"
              className="text-sm text-blue-600 hover:text-blue-800 hover:underline"
            >
              Forgot your password?
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
