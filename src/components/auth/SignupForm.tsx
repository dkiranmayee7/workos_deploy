"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { motion } from "motion/react";
import { Loader2 } from "lucide-react";
import { IconBrandGithub, IconBrandGoogle, IconCode } from "@tabler/icons-react";
import { AuthInput } from "@/components/ui/AuthInput";
import toast from "react-hot-toast";
import Link from "next/link";

export function SignupForm() {
  const router = useRouter();
  const [isLoading, setIsLoading] = useState(false);
  const [formData, setFormData] = useState({
    email: "",
    username: "",
    password: "",
    role: "USER",
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    try {
      const res = await fetch("/api/auth/signup", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      const data = await res.json();

      if (!res.ok) {
        toast.error(data.error || "Signup failed");
        return;
      }

      toast.success("Account created successfully!");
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
      <div className="rounded-2xl p-8 border border-white/10 bg-white/5 backdrop-blur-sm">
        <div className="flex flex-col items-center mb-8">
          <div className="h-12 w-12 bg-white rounded-xl flex items-center justify-center mb-4">
            <IconCode className="h-6 w-6 text-black" />
          </div>
          <h2 className="text-2xl font-bold text-white">workos</h2>
          <p className="text-neutral-400 text-sm mt-2 text-center max-w-sm">
            Create your developer account
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5">
          <AuthInput
            type="text"
            label="Username"
            placeholder="johndoe"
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

          <button
            type="submit"
            disabled={isLoading}
            className="relative group/btn bg-white w-full text-black rounded-lg h-11 font-medium hover:bg-neutral-200 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {isLoading ? (
              <span className="flex items-center justify-center">
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                Creating account...
              </span>
            ) : (
              <>
                Sign up &rarr;
                <BottomGradient />
              </>
            )}
          </button>
        </form>

        <div className="relative my-6">
          <div className="absolute inset-0 flex items-center">
            <div className="w-full border-t border-white/10"></div>
          </div>
          <div className="relative flex justify-center text-sm">
            <span className="bg-transparent px-2 text-neutral-500">
              or continue with
            </span>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <button
            type="button"
            className="relative group/btn flex items-center justify-center w-full rounded-lg h-10 font-medium border border-white/10 bg-white/5 hover:bg-white/10 transition-colors"
          >
            <IconBrandGithub className="h-4 w-4 mr-2 text-white" />
            <span className="text-white text-sm">GitHub</span>
            <BottomGradient />
          </button>
          <button
            type="button"
            className="relative group/btn flex items-center justify-center w-full rounded-lg h-10 font-medium border border-white/10 bg-white/5 hover:bg-white/10 transition-colors"
          >
            <IconBrandGoogle className="h-4 w-4 mr-2 text-white" />
            <span className="text-white text-sm">Google</span>
            <BottomGradient />
          </button>
        </div>

        <div className="mt-6 text-center">
          <p className="text-sm text-neutral-400">
            Already have an account?{" "}
            <Link
              href="/login"
              className="font-medium text-white hover:underline transition-colors"
            >
              Sign in
            </Link>
          </p>
        </div>

        <p className="text-xs text-neutral-500 text-center mt-4">
          By clicking on sign up, you agree to our{" "}
          <a href="#" className="underline hover:text-white">
            Terms of Service
          </a>{" "}
          and{" "}
          <a href="#" className="underline hover:text-white">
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
      <span className="group-hover/btn:opacity-100 block transition duration-500 opacity-0 absolute h-px w-full -bottom-px inset-x-0 bg-gradient-to-r from-transparent via-white/50 to-transparent" />
      <span className="group-hover/btn:opacity-100 blur-sm block transition duration-500 opacity-0 absolute h-px w-1/2 mx-auto -bottom-px inset-x-10 bg-gradient-to-r from-transparent via-white/50 to-transparent" />
    </>
  );
};
