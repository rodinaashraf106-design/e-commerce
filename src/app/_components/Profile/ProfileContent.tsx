"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { User, Eye, EyeOff, Lock } from "lucide-react";
import { getToken } from "@/lib/token";
import AccountLayout from "@/app/_components/Profile/AccountLayout";

const API = "https://ecommerce.routemisr.com/api/v1/users";

function readToken(token: string) {
  try {
    return JSON.parse(atob(token.split(".")[1]));
  } catch {
    return {};
  }
}

const inputStyle =
  "mt-1 w-full rounded-lg border border-gray-200 px-3 py-2.5 text-sm outline-none focus:border-green-500";

export default function ProfileContent() {

  const [token, setToken] = useState("");
  const [userId, setUserId] = useState("");
  const [role, setRole] = useState("");

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [profileMsg, setProfileMsg] = useState("");
  const [profileOk, setProfileOk] = useState(true);

  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [passwordMsg, setPasswordMsg] = useState("");
  const [passwordOk, setPasswordOk] = useState(true);

  useEffect(() => {
    async function loadUser() {
      const t = getToken();
      if (t) {
        const data = readToken(t);
        setToken(t);
        setUserId(data.id || "");
        setRole(data.role || "user");
        setName(data.name || "");
      }
    }
    loadUser();
  }, []);

  async function saveProfile(e: React.FormEvent) {
    e.preventDefault();
    setProfileMsg("");

    const body: { name?: string; email?: string; phone?: string } = {};
    if (name) body.name = name;
    if (email) body.email = email;
    if (phone) body.phone = phone;

    try {
      const res = await fetch(`${API}/updateMe/`, {
        method: "PUT",
        headers: { "Content-Type": "application/json", token: token },
        body: JSON.stringify(body),
      });
      const data = await res.json();
      if (data.message === "success") {
        setProfileOk(true);
        setProfileMsg("Profile updated successfully");
      } else {
        setProfileOk(false);
        setProfileMsg(data.errors?.msg || data.message || "Something went wrong");
      }
    } catch {
      setProfileOk(false);
      setProfileMsg("Something went wrong");
    }
  }

  async function changePassword(e: React.FormEvent) {
    e.preventDefault();
    setPasswordMsg("");

    if (newPassword.length < 6) {
      setPasswordOk(false);
      setPasswordMsg("Password must be at least 6 characters");
      return;
    }
    if (newPassword !== confirmPassword) {
      setPasswordOk(false);
      setPasswordMsg("Passwords do not match");
      return;
    }

    try {
      const res = await fetch(`${API}/changeMyPassword`, {
        method: "PUT",
        headers: { "Content-Type": "application/json", token: token },
        body: JSON.stringify({
          currentPassword: currentPassword,
          password: newPassword,
          rePassword: confirmPassword,
        }),
      });
      const data = await res.json();
      if (data.message === "success") {
        setPasswordOk(true);
        setPasswordMsg("Password changed successfully");
        setCurrentPassword("");
        setNewPassword("");
        setConfirmPassword("");
      } else {
        setPasswordOk(false);
        setPasswordMsg(data.errors?.msg || data.message || "Something went wrong");
      }
    } catch {
      setPasswordOk(false);
      setPasswordMsg("Something went wrong");
    }
  }

  if (!token) {
    return (
      <main className="py-20 text-center">
        <p className="text-gray-500">Please sign in to see your account</p>
        <Link href="/signin" className="mt-4 inline-block rounded-lg bg-green-600 px-6 py-2.5 font-semibold text-white">
          Sign In
        </Link>
      </main>
    );
  }

  return (
    <AccountLayout active="settings">
      <div>
          <h2 className="text-xl font-bold text-gray-900">Account Settings</h2>
          <p className="text-sm text-gray-500">Update your profile information and change your password</p>

          <form onSubmit={saveProfile} className="mt-6 rounded-xl border border-gray-200 p-4 sm:p-5">
            <div className="mb-4 flex items-center gap-3">
              <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-green-100 text-green-600">
                <User size={18} />
              </span>
              <div>
                <h3 className="font-semibold text-gray-900">Profile Information</h3>
                <p className="text-xs text-gray-500">Update your personal details</p>
              </div>
            </div>

            <div className="space-y-4">
              <div>
                <label className="text-sm font-medium">Full Name</label>
                <input value={name} onChange={(e) => setName(e.target.value)} placeholder="Enter your name" className={inputStyle} />
              </div>
              <div>
                <label className="text-sm font-medium">Email Address</label>
                <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="Enter your email" className={inputStyle} />
              </div>
              <div>
                <label className="text-sm font-medium">Phone Number</label>
                <input type="tel" value={phone} onChange={(e) => setPhone(e.target.value)} placeholder="01xxxxxxxxx" className={inputStyle} />
              </div>
            </div>

            {profileMsg && (
              <p className={`mt-4 rounded p-2 text-sm ${profileOk ? "bg-green-50 text-green-600" : "bg-red-50 text-red-500"}`}>
                {profileMsg}
              </p>
            )}

            <button type="submit" className="mt-4 w-full rounded-lg bg-green-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-green-700 sm:w-auto">
              Save Changes
            </button>
          </form>

          <div className="mt-6 rounded-xl bg-gray-50 p-4 sm:p-5">
            <h3 className="mb-3 font-semibold text-gray-900">Account Information</h3>
            <div className="flex items-center justify-between gap-3 py-1 text-sm">
              <span className="text-gray-500">User ID</span>
              <span className="truncate rounded-full bg-green-100 px-2 py-0.5 text-xs text-green-600">{userId}</span>
            </div>
            <div className="flex items-center justify-between py-1 text-sm">
              <span className="text-gray-500">Role</span>
              <span className="rounded-full bg-green-100 px-2 py-0.5 text-xs capitalize text-green-600">{role}</span>
            </div>
          </div>

          <form onSubmit={changePassword} className="mt-6 rounded-xl border border-gray-200 p-4 sm:p-5">
            <div className="mb-4 flex items-center gap-3">
              <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-orange-100 text-orange-500">
                <Lock size={18} />
              </span>
              <div>
                <h3 className="font-semibold text-gray-900">Change Password</h3>
                <p className="text-xs text-gray-500">Update your password</p>
              </div>
            </div>

            <div className="space-y-4">
              <div>
                <label className="text-sm font-medium">Current Password</label>
                <div className="relative">
                  <input
                    type={showPassword ? "text" : "password"}
                    value={currentPassword}
                    onChange={(e) => setCurrentPassword(e.target.value)}
                    placeholder="Enter your current password"
                    className={inputStyle}
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-1/2 mt-0.5 -translate-y-1/2 text-gray-400"
                  >
                    {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                  </button>
                </div>
              </div>
              <div>
                <label className="text-sm font-medium">New Password</label>
                <input
                  type={showPassword ? "text" : "password"}
                  value={newPassword}
                  onChange={(e) => setNewPassword(e.target.value)}
                  placeholder="Enter your new password"
                  className={inputStyle}
                />
                <p className="mt-1 text-xs text-gray-400">Must be at least 6 characters</p>
              </div>
              <div>
                <label className="text-sm font-medium">Confirm New Password</label>
                <input
                  type={showPassword ? "text" : "password"}
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  placeholder="Confirm your new password"
                  className={inputStyle}
                />
              </div>
            </div>

            {passwordMsg && (
              <p className={`mt-4 rounded p-2 text-sm ${passwordOk ? "bg-green-50 text-green-600" : "bg-red-50 text-red-500"}`}>
                {passwordMsg}
              </p>
            )}

            <button type="submit" className="mt-4 w-full rounded-lg bg-orange-500 px-5 py-2.5 text-sm font-semibold text-white hover:bg-orange-600 sm:w-auto">
              Change Password
            </button>
          </form>
      </div>
    </AccountLayout>
  );
}
