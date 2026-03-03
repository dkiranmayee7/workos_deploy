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
  IconUnlink,
} from "@tabler/icons-react";
import toast from "react-hot-toast";

export default function SettingsPage() {
  const searchParams = useSearchParams();
  const [user, setUser] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [syncing, setSyncing] = useState(false);
  const [disconnecting, setDisconnecting] = useState(false);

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

  const handleDisconnectGitHub = async () => {
    setDisconnecting(true);
    try {
      const res = await fetch("/api/github/disconnect", { method: "POST" });
      if (res.ok) {
        toast.success("GitHub disconnected successfully");
        setUser((prev: any) => ({
          ...prev,
          githubUsername: null,
          githubAccessToken: null,
        }));
      } else {
        toast.error("Failed to disconnect GitHub");
      }
    } catch (error) {
      toast.error("Failed to disconnect GitHub");
    } finally {
      setDisconnecting(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-white flex items-center justify-center">
        <div className="h-16 w-16 rounded-full border-2 border-gray-200 border-t-[#800020] animate-spin" />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white">
      {/* Background Effects */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-gray-100 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-gray-50 rounded-full blur-3xl" />
      </div>

      <div className="relative container mx-auto px-4 py-8 max-w-4xl">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Settings</h1>
          <p className="text-gray-500 mb-8">Manage your account and integrations</p>

          {/* GitHub Integration - Only for Students/Developers */}
          {user?.role !== "COMPANY" && (
          <div className="rounded-2xl border border-gray-200 bg-white shadow-sm overflow-hidden mb-6">
            <div className="px-6 py-4 border-b border-gray-200 flex items-center gap-3">
              <IconBrandGithub className="h-6 w-6 text-gray-700" />
              <h2 className="text-xl font-semibold text-gray-900">GitHub Integration</h2>
            </div>
            <div className="p-6">
              <div className="flex items-center justify-between">
                <div className="flex-1">
                  <p className="text-gray-600 mb-2">
                    Connect your GitHub account to display your repositories on your profile
                  </p>
                  {user?.githubUsername && (
                    <div className="flex items-center gap-2 text-green-600 mt-2">
                      <IconCheck className="h-5 w-5" />
                      <span>Connected as @{user.githubUsername}</span>
                    </div>
                  )}
                </div>
                <div className="flex gap-3">
                  {user?.githubUsername ? (
                    <>
                      <button
                        onClick={handleSyncRepos}
                        disabled={syncing || disconnecting}
                        className="inline-flex items-center gap-2 px-4 py-2.5 bg-gray-100 text-gray-700 rounded-lg font-medium border border-gray-200 hover:bg-gray-200 transition-colors disabled:opacity-50"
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
                      <button
                        onClick={handleDisconnectGitHub}
                        disabled={disconnecting || syncing}
                        className="inline-flex items-center gap-2 px-4 py-2.5 bg-red-50 text-red-600 rounded-lg font-medium border border-red-200 hover:bg-red-100 transition-colors disabled:opacity-50"
                      >
                        {disconnecting ? (
                          <>
                            <IconLoader2 className="h-4 w-4 animate-spin" />
                            Disconnecting...
                          </>
                        ) : (
                          <>
                            <IconUnlink className="h-4 w-4" />
                            Disconnect
                          </>
                        )}
                      </button>
                    </>
                  ) : (
                    <button
                      onClick={handleConnectGitHub}
                      className="inline-flex items-center gap-2 px-4 py-2.5 bg-[#800020] text-white rounded-lg font-medium hover:bg-[#9a1a3a] transition-colors"
                    >
                      <IconBrandGithub className="h-4 w-4" />
                      Connect GitHub
                    </button>
                  )}
                </div>
              </div>

              {user?.githubUsername && (
                <div className="mt-6 p-4 rounded-xl bg-gray-50 border border-gray-200">
                  <h3 className="font-medium text-gray-900 mb-2">Connected Features:</h3>
                  <ul className="space-y-1 text-sm text-gray-600">
                    <li className="flex items-center gap-2">
                      <IconCheck className="h-4 w-4 text-green-500" />
                      Your repositories are displayed on your profile
                    </li>
                    <li className="flex items-center gap-2">
                      <IconCheck className="h-4 w-4 text-green-500" />
                      Automatic sync of public repositories
                    </li>
                    <li className="flex items-center gap-2">
                      <IconCheck className="h-4 w-4 text-green-500" />
                      Repository stats (stars, forks, language)
                    </li>
                  </ul>
                </div>
              )}
            </div>
          </div>
          )}

          {/* Account Information */}
          <div className="rounded-2xl border border-gray-200 bg-white shadow-sm overflow-hidden">
            <div className="px-6 py-4 border-b border-gray-200">
              <h2 className="text-xl font-semibold text-gray-900">Account Information</h2>
            </div>
            <div className="p-6 space-y-6">
              <div className="flex items-center gap-4 p-4 rounded-xl bg-gray-50 border border-gray-200">
                <div className="h-10 w-10 bg-gray-200 rounded-lg flex items-center justify-center">
                  <IconUser className="h-5 w-5 text-gray-500" />
                </div>
                <div>
                  <label className="text-sm font-medium text-gray-500">Username</label>
                  <p className="text-lg font-medium text-gray-900">{user?.username || "Not available"}</p>
                </div>
              </div>
              <div className="flex items-center gap-4 p-4 rounded-xl bg-gray-50 border border-gray-200">
                <div className="h-10 w-10 bg-gray-200 rounded-lg flex items-center justify-center">
                  <IconMail className="h-5 w-5 text-gray-500" />
                </div>
                <div>
                  <label className="text-sm font-medium text-gray-500">Email</label>
                  <p className="text-lg font-medium text-gray-900">{user?.email || "Not available"}</p>
                </div>
              </div>
              <div className="flex items-center gap-4 p-4 rounded-xl bg-gray-50 border border-gray-200">
                <div className="h-10 w-10 bg-gray-200 rounded-lg flex items-center justify-center">
                  <IconBriefcase className="h-5 w-5 text-gray-500" />
                </div>
                <div>
                  <label className="text-sm font-medium text-gray-500">Account Type</label>
                  <p className="text-lg font-medium text-gray-900">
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
