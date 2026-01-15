"use client";

import { useState } from "react";
import Image from "next/image";
import { useRouter } from "next/navigation";

import { Button } from "@/src/components/ui/button";
import { Input } from "@/src/components/ui/input";
import { loginUser } from "@/src/lib/api/auth/auth.api";
import { setAccessToken } from "@/src/lib/auth/token";
import { ROUTES } from "@/src/constants/app";

export default function Login() {
  const router = useRouter();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");

  const handleUserLogin = async () => {
    if (!email || !password) {
      setError("Please enter E-mail and password");
      return;
    }

    setIsLoading(true);
    setError("");

    try {
      const response = await loginUser({
        userName: email,
        password: password,
      });
      if (!response?.token) {
        throw new Error("Not able to login. Please try again.");
      }

      // Debug: Log token before storing
      console.log("Token received from API:", {
        token: response.token,
        tokenLength: response.token?.length,
        tokenPreview: response.token?.substring(0, 30) + "...",
        tokenParts: response.token?.split('.').length
      });

      setAccessToken(response.token);
      
      // Verify token was stored
      const storedToken = typeof window !== 'undefined' 
        ? localStorage.getItem("userdetails") 
        : null;
      console.log("Token stored successfully:", storedToken ? "Yes" : "No");
      if (storedToken) {
        console.log("Stored token length:", storedToken.length);
      }

      if(response.isFirstLogin){
        router.push(ROUTES.CHANGE_PASSWORD);
        return;
      }

      router.push(ROUTES.DASHBOARD);
    } catch (err: any) {
      console.error("Login failed:", err);

      const errorMessage =
        err?.response?.data?.error ||
        err?.message ||
        "Login failed. Please try again.";

      setError(errorMessage);
    } finally {
      setIsLoading(false);
    }
  };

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

      {/* Login Form */}
      <div className="absolute inset-0 flex items-center justify-center p-4">
        <div className="w-full max-w-[380px] bg-white rounded-lg shadow-lg p-6 sm:p-8">
          
          {/* Logo */}
          <div className="flex justify-center mb-6">
            <Image
              src="/assets/images/Ixora_Logo.svg"
              alt="IXORA Logo"
              width={120}
              height={50}
            />
          </div>

          <form
            onSubmit={(e) => {
              e.preventDefault();
              handleUserLogin();
            }}
          >
            {/* Email */}
            <label className="flex flex-col text-sm font-medium text-gray-700">
              Email
              <Input
                type="email"
                placeholder="Enter your email"
                className="mt-1"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                disabled={isLoading}
              />
            </label>

            {/* Password */}
            <label className="flex flex-col text-sm font-medium text-gray-700 mt-3">
              Password
              <Input
                type="password"
                placeholder="Enter your password"
                className="mt-1"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                disabled={isLoading}
              />
            </label>

            {/* Error */}
            {error && (
              <div className="mt-4 p-3 bg-red-50 border border-red-200 rounded-md">
                <p className="text-sm text-red-600">{error}</p>
              </div>
            )}

            {/* Login Button */}
            <Button
              type="submit"
              className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2.5 mt-5 disabled:opacity-50"
              disabled={isLoading}
            >
              {isLoading ? "Logging in..." : "Login"}
            </Button>
          </form>

          {/* Forgot Password */}
          <div className="text-center mt-4">
            <a
              href="#"
              className="text-sm text-blue-600 hover:underline"
            >
              Forgot your password?
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
