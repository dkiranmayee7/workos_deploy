"use client";
import { useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import { motion } from "motion/react";
import {
  IconBrandGithub,
  IconCheck,
  IconLoader2,
  IconRefresh,
  IconUser,
  IconMail,
  IconBriefcase,
} from "@tabler/icons-react";
import toast from "react-hot-toast";

export default function SettingsPage() {
  const searchParams = useSearchParams();
  const [user, setUser] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [syncing, setSyncing] = useState(false);

  useEffect(() => {
    const github = searchParams.get("github");
    const error = searchParams.get("error");

    if (github === "connected") {
      toast.success("GitHub connected successfully!");
    }
    if (error === "github_auth_failed") {
      toast.error("GitHub authentication failed");
    }

    fetchUserSettings();
  }, [searchParams]);

  const fetchUserSettings = async () => {
    try {
      const res = await fetch("/api/auth/me");
      if (res.ok) {
        const data = await res.json();
        setUser(data);
      }
    } catch (error) {
      console.error("Failed to fetch user settings:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleConnectGitHub = () => {
    window.location.href = "/api/github/connect";
  };

  const handleSyncRepos = async () => {
    setSyncing(true);
    try {
      const res = await fetch("/api/github/repos/sync", { method: "POST" });
      if (res.ok) {
        toast.success("Repositories synced successfully!");
      } else {
        toast.error("Failed to sync repositories");
      }
    } catch (error) {
      toast.error("Failed to sync repositories");
    } finally {
      setSyncing(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-black flex items-center justify-center">
        <div className="h-16 w-16 rounded-full border-2 border-white/20 border-t-white animate-spin" />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-black text-white">
      {/* Background Effects */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-white/5 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-white/3 rounded-full blur-3xl" />
        <div
          className="absolute inset-0 opacity-20"
          style={{
            backgroundImage: `radial-gradient(circle at 1px 1px, rgba(255,255,255,0.15) 1px, transparent 0)`,
            backgroundSize: "40px 40px",
          }}
        />
      </div>

      <div className="relative container mx-auto px-4 py-8 max-w-4xl">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
          <h1 className="text-3xl font-bold text-white mb-2">Settings</h1>
          <p className="text-neutral-400 mb-8">Manage your account and integrations</p>

          {/* GitHub Integration */}
          <div className="rounded-2xl border border-white/10 bg-white/5 backdrop-blur-sm overflow-hidden mb-6">
            <div className="px-6 py-4 border-b border-white/10 flex items-center gap-3">
              <IconBrandGithub className="h-6 w-6 text-white" />
              <h2 className="text-xl font-semibold text-white">GitHub Integration</h2>
            </div>
            <div className="p-6">
              <div className="flex items-center justify-between">
                <div className="flex-1">
                  <p className="text-neutral-300 mb-2">
                    Connect your GitHub account to display your repositories on your profile
                  </p>
                  {user?.githubUsername && (
                    <div className="flex items-center gap-2 text-emerald-400 mt-2">
                      <IconCheck className="h-5 w-5" />
                      <span>Connected as @{user.githubUsername}</span>
                    </div>
                  )}
                </div>
                <div className="flex gap-3">
                  {user?.githubUsername ? (
                    <button
                      onClick={handleSyncRepos}
                      disabled={syncing}
                      className="inline-flex items-center gap-2 px-4 py-2.5 bg-white/10 text-white rounded-lg font-medium border border-white/10 hover:bg-white/20 transition-colors disabled:opacity-50"
                    >
                      {syncing ? (
                        <>
                          <IconLoader2 className="h-4 w-4 animate-spin" />
                          Syncing...
                        </>
                      ) : (
                        <>
                          <IconRefresh className="h-4 w-4" />
                          Sync Repos
                        </>
                      )}
                    </button>
                  ) : (
                    <button
                      onClick={handleConnectGitHub}
                      className="inline-flex items-center gap-2 px-4 py-2.5 bg-white text-black rounded-lg font-medium hover:bg-neutral-200 transition-colors"
                    >
                      <IconBrandGithub className="h-4 w-4" />
                      Connect GitHub
                    </button>
                  )}
                </div>
              </div>

              {user?.githubUsername && (
                <div className="mt-6 p-4 rounded-xl bg-white/5 border border-white/10">
                  <h3 className="font-medium text-white mb-2">Connected Features:</h3>
                  <ul className="space-y-1 text-sm text-neutral-400">
                    <li className="flex items-center gap-2">
                      <IconCheck className="h-4 w-4 text-emerald-400" />
                      Your repositories are displayed on your profile
                    </li>
                    <li className="flex items-center gap-2">
                      <IconCheck className="h-4 w-4 text-emerald-400" />
                      Automatic sync of public repositories
                    </li>
                    <li className="flex items-center gap-2">
                      <IconCheck className="h-4 w-4 text-emerald-400" />
                      Repository stats (stars, forks, language)
                    </li>
                  </ul>
                </div>
              )}
            </div>
          </div>

          {/* Account Information */}
          <div className="rounded-2xl border border-white/10 bg-white/5 backdrop-blur-sm overflow-hidden">
            <div className="px-6 py-4 border-b border-white/10">
              <h2 className="text-xl font-semibold text-white">Account Information</h2>
            </div>
            <div className="p-6 space-y-6">
              <div className="flex items-center gap-4 p-4 rounded-xl bg-white/5 border border-white/10">
                <div className="h-10 w-10 bg-white/10 rounded-lg flex items-center justify-center">
                  <IconUser className="h-5 w-5 text-neutral-400" />
                </div>
                <div>
                  <label className="text-sm font-medium text-neutral-500">Username</label>
                  <p className="text-lg font-medium text-white">{user?.username || "Not available"}</p>
                </div>
              </div>
              <div className="flex items-center gap-4 p-4 rounded-xl bg-white/5 border border-white/10">
                <div className="h-10 w-10 bg-white/10 rounded-lg flex items-center justify-center">
                  <IconMail className="h-5 w-5 text-neutral-400" />
                </div>
                <div>
                  <label className="text-sm font-medium text-neutral-500">Email</label>
                  <p className="text-lg font-medium text-white">{user?.email || "Not available"}</p>
                </div>
              </div>
              <div className="flex items-center gap-4 p-4 rounded-xl bg-white/5 border border-white/10">
                <div className="h-10 w-10 bg-white/10 rounded-lg flex items-center justify-center">
                  <IconBriefcase className="h-5 w-5 text-neutral-400" />
                </div>
                <div>
                  <label className="text-sm font-medium text-neutral-500">Account Type</label>
                  <p className="text-lg font-medium text-white">
                    {user?.role === "COMPANY" ? "Company" : "Developer"}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
