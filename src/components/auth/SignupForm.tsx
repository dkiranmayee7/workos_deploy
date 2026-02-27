"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "motion/react";
import { Loader2 } from "lucide-react";
import {
  IconBrandGithub,
  IconBrandGoogle,
  IconCode,
  IconUser,
  IconBuilding,
} from "@tabler/icons-react";
import { AuthInput } from "@/components/ui/AuthInput";
import toast from "react-hot-toast";
import Link from "next/link";

type UserRole = "STUDENT" | "COMPANY";

export function SignupForm() {
  const router = useRouter();
  const [isLoading, setIsLoading] = useState(false);
  const [selectedRole, setSelectedRole] = useState<UserRole>("STUDENT");
  const [formData, setFormData] = useState({
    email: "",
    username: "",
    password: "",
    companyName: "",
    companyWebsite: "",
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    if (selectedRole === "COMPANY" && !formData.companyName.trim()) {
      toast.error("Company name is required");
      setIsLoading(false);
      return;
    }

    try {
      const res = await fetch("/api/auth/signup", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...formData,
          role: selectedRole,
        }),
      });

      const data = await res.json();
      console.log('API response:', data);

      if (!res.ok) {
        if (data.details && Array.isArray(data.details)) {
          data.details.forEach((err: { message: string }) => {
            toast.error(err.message);
          });
        } else {
          toast.error(data.error || "Signup failed");
        }
        return;
      }

      toast.success("Account created successfully!");
      if (selectedRole === "COMPANY") {
        router.push("/dashboard");
      } else {
        router.push("/assessment");
      }
      router.refresh();
    } catch (error) {
      toast.error("Something went wrong");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="w-full min-w-[500px] max-w-lg mx-auto"
    >
      <div className="rounded-2xl p-8 border border-gray-200 bg-white shadow-sm">
        <div className="flex flex-col items-center mb-8">
          <div className="h-12 w-12 bg-[#800020] rounded-xl flex items-center justify-center mb-4">
            <IconCode className="h-6 w-6 text-white" />
          </div>
          <h2 className="text-2xl font-bold text-[#800020]">workos</h2>
          <p className="text-gray-500 text-sm mt-2 text-center max-w-sm">
            Create your account to get started
          </p>
        </div>

        {/* Role Selection */}
        <div className="mb-6">
          <label className="block text-sm font-medium text-gray-700 mb-3">
            I am a
          </label>
          <div className="grid grid-cols-2 gap-3">
            <button
              type="button"
              onClick={() => setSelectedRole("STUDENT")}
              className={`relative flex flex-col items-center gap-2 p-4 rounded-xl border-2 transition-all ${
                selectedRole === "STUDENT"
                  ? "border-[#800020] bg-[#800020]/5"
                  : "border-gray-200 hover:border-gray-300 bg-white"
              }`}
            >
              <div
                className={`h-12 w-12 rounded-full flex items-center justify-center ${
                  selectedRole === "STUDENT" ? "bg-[#800020]" : "bg-gray-100"
                }`}
              >
                <IconUser
                  className={`h-6 w-6 ${selectedRole === "STUDENT" ? "text-white" : "text-gray-500"}`}
                />
              </div>
              <span
                className={`font-medium ${selectedRole === "STUDENT" ? "text-[#800020]" : "text-gray-700"}`}
              >
                Student
              </span>
              <span className="text-xs text-gray-500 text-center">
                Practice coding & find jobs
              </span>
              {selectedRole === "STUDENT" && (
                <motion.div
                  layoutId="roleIndicator"
                  className="absolute top-2 right-2 h-3 w-3 bg-[#800020] rounded-full"
                />
              )}
            </button>

            <button
              type="button"
              onClick={() => setSelectedRole("COMPANY")}
              className={`relative flex flex-col items-center gap-2 p-4 rounded-xl border-2 transition-all ${
                selectedRole === "COMPANY"
                  ? "border-[#800020] bg-[#800020]/5"
                  : "border-gray-200 hover:border-gray-300 bg-white"
              }`}
            >
              <div
                className={`h-12 w-12 rounded-full flex items-center justify-center ${
                  selectedRole === "COMPANY" ? "bg-[#800020]" : "bg-gray-100"
                }`}
              >
                <IconBuilding
                  className={`h-6 w-6 ${selectedRole === "COMPANY" ? "text-white" : "text-gray-500"}`}
                />
              </div>
              <span
                className={`font-medium ${selectedRole === "COMPANY" ? "text-[#800020]" : "text-gray-700"}`}
              >
                Company
              </span>
              <span className="text-xs text-gray-500 text-center">
                Post jobs & hire talent
              </span>
              {selectedRole === "COMPANY" && (
                <motion.div
                  layoutId="roleIndicator"
                  className="absolute top-2 right-2 h-3 w-3 bg-[#800020] rounded-full"
                />
              )}
            </button>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5">
          <AuthInput
            type="text"
            label={selectedRole === "COMPANY" ? "Company Username" : "Username"}
            placeholder={selectedRole === "COMPANY" ? "yourcompany" : "johndoe"}
            value={formData.username}
            onChange={(e) =>
              setFormData({ ...formData, username: e.target.value })
            }
            required
          />

          <AuthInput
            type="email"
            label="Email Address"
            placeholder="you@example.com"
            value={formData.email}
            onChange={(e) =>
              setFormData({ ...formData, email: e.target.value })
            }
            required
          />

          <AuthInput
            type="password"
            label="Password"
            placeholder="••••••••"
            value={formData.password}
            onChange={(e) =>
              setFormData({ ...formData, password: e.target.value })
            }
            required
          />

          {/* Company-specific fields */}
          <AnimatePresence mode="wait">
            {selectedRole === "COMPANY" && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                exit={{ opacity: 0, height: 0 }}
                className="space-y-5 overflow-hidden"
              >
                <AuthInput
                  type="text"
                  label="Company Name"
                  placeholder="Acme Corporation"
                  value={formData.companyName}
                  onChange={(e) =>
                    setFormData({ ...formData, companyName: e.target.value })
                  }
                  required
                />

                <AuthInput
                  type="url"
                  label="Company Website (Optional)"
                  placeholder="https://yourcompany.com"
                  value={formData.companyWebsite}
                  onChange={(e) =>
                    setFormData({ ...formData, companyWebsite: e.target.value })
                  }
                />
              </motion.div>
            )}
          </AnimatePresence>

          <button
            type="submit"
            disabled={isLoading}
            className="relative group/btn bg-[#800020] w-full text-white rounded-lg h-11 font-medium hover:bg-[#9a1a3a] transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {isLoading ? (
              <span className="flex items-center justify-center">
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                Creating account...
              </span>
            ) : (
              <>
                {selectedRole === "COMPANY"
                  ? "Create Company Account"
                  : "Sign up"}{" "}
                &rarr;
                <BottomGradient />
              </>
            )}
          </button>
        </form>

        <div className="relative my-6">
          <div className="absolute inset-0 flex items-center">
            <div className="w-full border-t border-gray-200"></div>
          </div>
          <div className="relative flex justify-center text-sm">
            <span className="bg-white px-2 text-gray-400">
              or continue with
            </span>
          </div>
        </div>

        <div className="mt-6 text-center">
          <p className="text-sm text-gray-500">
            Already have an account?{" "}
            <Link
              href="/login"
              className="font-medium text-[#800020] hover:underline transition-colors"
            >
              Sign in
            </Link>
          </p>
        </div>

        <p className="text-xs text-gray-400 text-center mt-4">
          By clicking on sign up, you agree to our{" "}
          <a href="#" className="underline hover:text-gray-600">
            Terms of Service
          </a>{" "}
          and{" "}
          <a href="#" className="underline hover:text-gray-600">
            Privacy Policy
          </a>
        </p>
      </div>
    </motion.div>
  );
}

const BottomGradient = () => {
  return (
    <>
      <span className="group-hover/btn:opacity-100 block transition duration-500 opacity-0 absolute h-px w-full -bottom-px inset-x-0 bg-gradient-to-r from-transparent via-[#800020]/50 to-transparent" />
      <span className="group-hover/btn:opacity-100 blur-sm block transition duration-500 opacity-0 absolute h-px w-1/2 mx-auto -bottom-px inset-x-10 bg-gradient-to-r from-transparent via-[#800020]/50 to-transparent" />
    </>
  );
};
