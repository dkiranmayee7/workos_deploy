"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { motion } from "motion/react";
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

type LoginAs = "STUDENT" | "COMPANY";

export function LoginForm() {
  const router = useRouter();
  const [isLoading, setIsLoading] = useState(false);
  const [loginAs, setLoginAs] = useState<LoginAs>("STUDENT");
  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    try {
      const res = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...formData, role: loginAs }),
      });

      const data = await res.json();

      if (!res.ok) {
        toast.error(data.error || "Login failed");
        return;
      }

      toast.success("Welcome back!");
      router.push("/dashboard");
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
            Sign in to continue
          </p>
        </div>

        {/* Login As Toggle */}
        <div className="mb-6">
          <label className="block text-sm font-medium text-gray-700 mb-3">
            Sign in as
          </label>
          <div className="grid grid-cols-2 gap-3">
            <button
              type="button"
              onClick={() => setLoginAs("STUDENT")}
              className={`relative flex items-center justify-center gap-2 p-3 rounded-xl border-2 transition-all ${
                loginAs === "STUDENT"
                  ? "border-[#800020] bg-[#800020]/5"
                  : "border-gray-200 hover:border-gray-300 bg-white"
              }`}
            >
              <div
                className={`h-8 w-8 rounded-full flex items-center justify-center ${
                  loginAs === "STUDENT" ? "bg-[#800020]" : "bg-gray-100"
                }`}
              >
                <IconUser
                  className={`h-4 w-4 ${loginAs === "STUDENT" ? "text-white" : "text-gray-500"}`}
                />
              </div>
              <span
                className={`font-medium ${loginAs === "STUDENT" ? "text-[#800020]" : "text-gray-700"}`}
              >
                Student
              </span>
              {loginAs === "STUDENT" && (
                <motion.div
                  layoutId="loginAsIndicator"
                  className="absolute top-2 right-2 h-2.5 w-2.5 bg-[#800020] rounded-full"
                />
              )}
            </button>

            <button
              type="button"
              onClick={() => setLoginAs("COMPANY")}
              className={`relative flex items-center justify-center gap-2 p-3 rounded-xl border-2 transition-all ${
                loginAs === "COMPANY"
                  ? "border-[#800020] bg-[#800020]/5"
                  : "border-gray-200 hover:border-gray-300 bg-white"
              }`}
            >
              <div
                className={`h-8 w-8 rounded-full flex items-center justify-center ${
                  loginAs === "COMPANY" ? "bg-[#800020]" : "bg-gray-100"
                }`}
              >
                <IconBuilding
                  className={`h-4 w-4 ${loginAs === "COMPANY" ? "text-white" : "text-gray-500"}`}
                />
              </div>
              <span
                className={`font-medium ${loginAs === "COMPANY" ? "text-[#800020]" : "text-gray-700"}`}
              >
                Company
              </span>
              {loginAs === "COMPANY" && (
                <motion.div
                  layoutId="loginAsIndicator"
                  className="absolute top-2 right-2 h-2.5 w-2.5 bg-[#800020] rounded-full"
                />
              )}
            </button>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5">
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

          <button
            type="submit"
            disabled={isLoading}
            className="relative group/btn bg-[#800020] w-full text-white rounded-lg h-11 font-medium hover:bg-[#9a1a3a] transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {isLoading ? (
              <span className="flex items-center justify-center">
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                Signing in...
              </span>
            ) : (
              <>
                Sign in as {loginAs === "COMPANY" ? "Company" : "Student"}{" "}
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
            <span className="bg-white px-2 text-gray-400">or</span>
          </div>
        </div>

        <div className="mt-6 text-center">
          <p className="text-sm text-gray-500">
            Don&apos;t have an account?{" "}
            <Link
              href="/signup"
              className="font-medium text-[#800020] hover:underline transition-colors"
            >
              Sign up
            </Link>
          </p>
        </div>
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
